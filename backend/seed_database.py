import json
from datetime import datetime
from app.database import SessionLocal, engine, Base
from app.models import Patient, Appointment, Prescription


def seed_database():
    # Create tables
    Base.metadata.create_all(bind=engine)

    db = SessionLocal()

    try:
        # Check if data already exists
        existing_patients = db.query(Patient).count()
        if existing_patients > 0:
            print(f"Database already has {existing_patients} patients. Skipping seed.")
            return

        # Load JSON data
        with open("data.json", "r") as f:
            data = json.load(f)

        # Seed patients with their appointments and prescriptions
        for user_data in data["users"]:
            # Create patient
            patient = Patient(
                id=user_data["id"],
                name=user_data["name"],
                email=user_data["email"],
                password=user_data["password"]
            )
            db.add(patient)
            db.flush()  # Flush to get the patient id

            # Create appointments
            for apt_data in user_data["appointments"]:
                appointment = Appointment(
                    id=apt_data["id"],
                    patient_id=patient.id,
                    provider=apt_data["provider"],
                    datetime=datetime.fromisoformat(apt_data["datetime"]),
                    repeat=apt_data.get("repeat"),
                    end_date=None
                )
                db.add(appointment)

            # Create prescriptions
            for pres_data in user_data["prescriptions"]:
                prescription = Prescription(
                    id=pres_data["id"],
                    patient_id=patient.id,
                    medication=pres_data["medication"],
                    dosage=pres_data["dosage"],
                    quantity=pres_data["quantity"],
                    refill_on=datetime.strptime(pres_data["refill_on"], "%Y-%m-%d").date(),
                    refill_schedule=pres_data["refill_schedule"]
                )
                db.add(prescription)

        db.commit()
        print(f"Database seeded successfully with {len(data['users'])} patients!")

    except Exception as e:
        print(f"Error seeding database: {e}")
        db.rollback()
    finally:
        db.close()


if __name__ == "__main__":
    seed_database()
