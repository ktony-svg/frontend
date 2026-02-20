from sqlalchemy.orm import Session
from models import User, Vehicle, Booking
from schemas import UserCreate, BookingCreate
from passlib.context import CryptContext
from datetime import datetime

pwd_context = CryptContext(schemes=["bcrypt"], deprecated="auto")

def get_password_hash(password: str) -> str:
    return pwd_context.hash(password)

def verify_password(plain: str, hashed: str) -> bool:
    return pwd_context.verify(plain, hashed)

def create_user(db: Session, user: UserCreate):
    hashed_pw = get_password_hash(user.password)
    db_user = User(
        name=user.name,
        email=user.email,
        hashed_password=hashed_pw   # ✔ MATCHES models.py
    )
    db.add(db_user)
    db.commit()
    db.refresh(db_user)
    return db_user


def get_user_by_email(db: Session, email: str):
    return db.query(User).filter(User.email == email).first()

def get_vehicles(db: Session):
    return db.query(Vehicle).all()

def get_vehicle(db: Session, vehicle_id: int):
    return db.query(Vehicle).filter(Vehicle.id == vehicle_id).first()

def create_booking(db: Session, booking: BookingCreate, user_id: int, total_cost: float):
    db_booking = Booking(
        user_id=user_id,
        vehicle_id=booking.vehicle_id,
        start_date=datetime.strptime(booking.start_date, "%Y-%m-%d").date(),
        end_date=datetime.strptime(booking.end_date, "%Y-%m-%d").date(),
        total_cost=total_cost
    )
    db.add(db_booking)
    db.commit()
    db.refresh(db_booking)
    return db_booking
