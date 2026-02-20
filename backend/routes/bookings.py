# backend/routes/bookings.py

from fastapi import APIRouter, Depends, Header, HTTPException, status
from sqlalchemy.orm import Session, joinedload
from typing import Optional, List

from database import get_db
from models import Booking, Vehicle
from schemas import BookingCreate, BookingResponse
from auth import decode_access_token   


router = APIRouter(prefix="/bookings", tags=["Bookings"])


# --------------------------------------------------------
#   Extract user ID from Bearer token (FIXED VERSION)
# --------------------------------------------------------
def _get_user_id_from_auth(authorization: Optional[str] = Header(None)) -> int:
    if not authorization:
        raise HTTPException(status_code=401, detail="Missing token")

    try:
        scheme, token = authorization.split(" ")

        if scheme.lower() != "bearer":
            raise HTTPException(status_code=401, detail="Invalid auth format")

        payload = decode_access_token(token)

        # ✅ FIXED — your JWT uses "sub", not "user_id"
        user_id = payload.get("sub")

        if not user_id:
            raise HTTPException(status_code=401, detail="Invalid token payload")

        return int(user_id)

    except Exception:
        raise HTTPException(status_code=401, detail="Invalid or expired token")


# --------------------------------------------------------
#   Create Booking  (Protected Route)
# --------------------------------------------------------
@router.post("/", response_model=BookingResponse)
def create_booking(
    data: BookingCreate,
    db: Session = Depends(get_db),
    user_id: int = Depends(_get_user_id_from_auth)
):
    # Check vehicle exists
    vehicle = db.query(Vehicle).filter_by(id=data.vehicle_id).first()
    if not vehicle:
        raise HTTPException(status_code=404, detail="Vehicle not found")

    # Create booking
    new_booking = Booking(
        user_id=user_id,
        vehicle_id=data.vehicle_id,
        start_date=data.start_date,
        end_date=data.end_date,
        total_cost=data.total_cost,
        status="confirmed"
    )

    db.add(new_booking)
    db.commit()
    db.refresh(new_booking)

    return new_booking


# --------------------------------------------------------
#   Get My Bookings (Protected Route)
# --------------------------------------------------------
@router.get("/me", response_model=List[BookingResponse])
def get_my_bookings(
    db: Session = Depends(get_db),
    user_id: int = Depends(_get_user_id_from_auth)
):
    bookings = (
        db.query(Booking)
        .options(joinedload(Booking.vehicle))
        .filter(Booking.user_id == user_id)
        .all()
    )
    return bookings

@router.put("/{booking_id}/cancel", response_model=BookingResponse)
def cancel_booking(
    booking_id: int,
    db: Session = Depends(get_db),
    user_id: int = Depends(_get_user_id_from_auth)
):
    booking = db.query(Booking).filter(
        Booking.id == booking_id,
        Booking.user_id == user_id
    ).first()

    if not booking:
        raise HTTPException(status_code=404, detail="Booking not found")

    booking.status = "cancelled"
    db.commit()
    db.refresh(booking)

    return booking
