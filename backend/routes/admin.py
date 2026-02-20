# backend/routes/admin.py
from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session, joinedload
from database import get_db
from models import User, Booking, Vehicle
from auth import (
    create_access_token,
    validate_admin_credentials,
    verify_admin_token
)

router = APIRouter(prefix="/admin", tags=["Admin"])

# -----------------------
# ADMIN LOGIN
# -----------------------
@router.post("/login")
def admin_login(payload: dict):
    email = payload.get("email")
    password = payload.get("password")

    if not validate_admin_credentials(email, password):
        raise HTTPException(status_code=401, detail="Invalid admin credentials")

    token = create_access_token({"sub": "admin", "role": "admin"})
    return {"token": token}


# -----------------------
# ADMIN-PROTECTED ROUTES
# -----------------------
@router.get("/users", dependencies=[Depends(verify_admin_token)])
def get_users(db: Session = Depends(get_db)):
    return db.query(User).all()


@router.get("/vehicles", dependencies=[Depends(verify_admin_token)])
def get_all_vehicles(db: Session = Depends(get_db)):
    return db.query(Vehicle).all()


@router.get("/bookings", dependencies=[Depends(verify_admin_token)])
def get_all_bookings(db: Session = Depends(get_db)):
    return db.query(Booking).options(
        joinedload(Booking.vehicle),
        joinedload(Booking.user)
    ).all()


@router.get("/users/{user_id}/bookings", dependencies=[Depends(verify_admin_token)])
def get_user_bookings(user_id: int, db: Session = Depends(get_db)):
    return (
        db.query(Booking)
        .options(joinedload(Booking.vehicle))
        .filter(Booking.user_id == user_id)
        .all()
    )
