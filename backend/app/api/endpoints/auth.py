from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from app.database import get_db
from app import models, schemas

router = APIRouter()


@router.post("/login", response_model=schemas.LoginResponse)
def login(credentials: schemas.LoginRequest, db: Session = Depends(get_db)):
    """Patient login endpoint"""
    patient = db.query(models.Patient).filter(models.Patient.email == credentials.email).first()

    if not patient:
        raise HTTPException(status_code=401, detail="Invalid email or password")

    # Simple password check (in production, use hashed passwords)
    if patient.password != credentials.password:
        raise HTTPException(status_code=401, detail="Invalid email or password")

    return {
        "patient": patient,
        "message": "Login successful"
    }
