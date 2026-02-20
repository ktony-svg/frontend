from pydantic import BaseModel
from typing import Optional, List
from datetime import date

class UserCreate(BaseModel):
    name: str
    email: str
    password: str

class UserLogin(BaseModel):
    email: str
    password: str

class UserOut(BaseModel):
    id: int
    name: str
    email: str

    class Config:
        from_attributes = True


class VehicleBase(BaseModel):
    brand: str
    model: str
    year: Optional[int]
    price_per_day: float
    type: Optional[str] = None

class VehicleResponse(BaseModel):
    id: int
    brand: str
    model: str
    year: int | None = None
    type: str | None = None
    price_per_day: float
    availability: str | None = None
    img: str    # ← MISSING FIELD (add this)
    
    class Config:
        from_attributes = True


class BookingCreate(BaseModel):
    vehicle_id: int
    start_date: date        # accept ISO date from client (YYYY-MM-DD)
    end_date: date
    total_cost: float  

class BookingResponse(BaseModel):
    id: int
    start_date: date
    end_date: date
    total_cost: float
    status: str
    vehicle: VehicleResponse    # MUST use updated VehicleOut

    class Config:
        from_attributes = True
