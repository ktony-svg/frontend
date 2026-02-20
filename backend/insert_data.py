from database import SessionLocal
from models import Vehicle, User
from auth import get_password_hash

db = SessionLocal()

# -------------------------
# Create default test user
# -------------------------
email = "max.test@rodifyapp.net"
existing = db.query(User).filter_by(email=email).first()

if not existing:
    user = User(
        name="Max Test",
        email=email,
        hashed_password=get_password_hash("password123")
    )
    db.add(user)
    db.commit()
    print("Test user created:", email)
else:
    print("Test user already exists")

# -------------------------
# 19 Vehicles
# -------------------------

vehicles = [
    ("Audi", "RS7", 2022, 250, "Luxury"),
    ("BMW", "M4", 2022, 220, "Sports"),
    ("BMW", "i8 (Hybrid)", 2021, 200, "Sports"),
    ("Mercedes-Benz", "S-Class", 2023, 180, "Luxury"),
    ("Mercedes-Benz", "AMG C63", 2023, 280, "Sports"),
    ("Mercedes-Benz", "GLE", 2022, 140, "SUV"),
    ("Mercedes-Benz", "V-Class", 2021, 160, "Vans/MPVs"),
    ("Porsche", "911 Carrera", 2023, 350, "Sports"),
    ("Tesla", "Model S", 2022, 150, "Electric"),
    ("Ford", "Mustang GT", 2022, 160, "Sports"),
    ("Ford", "F150", 2023, 130, "Trucks"),
    ("Jaguar", "XJ", 2020, 190, "Luxury"),
    ("Mazda", "Demio", 2019, 50, "Economy"),
    ("Nissan", "Navara", 2021, 100, "Trucks"),
    ("Nissan", "Note", 2018, 45, "Economy"),
    ("Toyota", "Hiace", 2020, 80, "Vans/MPVs"),
    ("Toyota", "Land Cruiser 79", 2023, 110, "SUV"),
    ("Toyota", "Noah", 2021, 70, "Vans/MPVs"),
    ("Toyota", "Vitz", 2017, 40, "Economy"),
]

added = 0

for brand, model, year, price, type_ in vehicles:
    exists = db.query(Vehicle).filter_by(brand=brand, model=model).first()
    if exists:
        continue

    new_vehicle = Vehicle(
        brand=brand,
        model=model,
        year=year,
        price_per_day=price,
        type=type_,
        availability="available"
    )

    db.add(new_vehicle)
    added += 1

db.commit()
print(f"{added} vehicles inserted successfully.")
