from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from typing import List
from app.database import get_db
from app import models, schemas

router = APIRouter()


@router.get("/", response_model=List[schemas.Prescription])
def get_prescriptions(patient_id: int = None, db: Session = Depends(get_db)):
    """Get all prescriptions, optionally filtered by patient_id"""
    query = db.query(models.Prescription)
    if patient_id:
        query = query.filter(models.Prescription.patient_id == patient_id)
    return query.all()


@router.get("/{prescription_id}", response_model=schemas.Prescription)
def get_prescription(prescription_id: int, db: Session = Depends(get_db)):
    """Get a specific prescription"""
    prescription = db.query(models.Prescription).filter(models.Prescription.id == prescription_id).first()
    if not prescription:
        raise HTTPException(status_code=404, detail="Prescription not found")
    return prescription


@router.post("/", response_model=schemas.Prescription)
def create_prescription(prescription: schemas.PrescriptionCreate, db: Session = Depends(get_db)):
    """Create a new prescription"""
    # Verify patient exists
    patient = db.query(models.Patient).filter(models.Patient.id == prescription.patient_id).first()
    if not patient:
        raise HTTPException(status_code=404, detail="Patient not found")

    db_prescription = models.Prescription(**prescription.model_dump())
    db.add(db_prescription)
    db.commit()
    db.refresh(db_prescription)
    return db_prescription


@router.put("/{prescription_id}", response_model=schemas.Prescription)
def update_prescription(prescription_id: int, prescription: schemas.PrescriptionUpdate, db: Session = Depends(get_db)):
    """Update a prescription"""
    db_prescription = db.query(models.Prescription).filter(models.Prescription.id == prescription_id).first()
    if not db_prescription:
        raise HTTPException(status_code=404, detail="Prescription not found")

    for key, value in prescription.model_dump().items():
        setattr(db_prescription, key, value)

    db.commit()
    db.refresh(db_prescription)
    return db_prescription


@router.delete("/{prescription_id}")
def delete_prescription(prescription_id: int, db: Session = Depends(get_db)):
    """Delete a prescription"""
    db_prescription = db.query(models.Prescription).filter(models.Prescription.id == prescription_id).first()
    if not db_prescription:
        raise HTTPException(status_code=404, detail="Prescription not found")

    db.delete(db_prescription)
    db.commit()
    return {"message": "Prescription deleted successfully"}
