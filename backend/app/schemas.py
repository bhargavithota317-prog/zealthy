from pydantic import BaseModel, EmailStr
from datetime import datetime, date
from typing import Optional, List


# Appointment schemas
class AppointmentBase(BaseModel):
    provider: str
    datetime: datetime
    repeat: Optional[str] = None
    end_date: Optional[date] = None


class AppointmentCreate(AppointmentBase):
    patient_id: int


class AppointmentUpdate(AppointmentBase):
    pass


class Appointment(AppointmentBase):
    id: int
    patient_id: int

    class Config:
        from_attributes = True


# Prescription schemas
class PrescriptionBase(BaseModel):
    medication: str
    dosage: str
    quantity: int
    refill_on: date
    refill_schedule: str


class PrescriptionCreate(PrescriptionBase):
    patient_id: int


class PrescriptionUpdate(PrescriptionBase):
    pass


class Prescription(PrescriptionBase):
    id: int
    patient_id: int

    class Config:
        from_attributes = True


# Patient schemas
class PatientBase(BaseModel):
    name: str
    email: EmailStr


class PatientCreate(PatientBase):
    password: str


class PatientUpdate(PatientBase):
    pass


class Patient(PatientBase):
    id: int
    appointments: List[Appointment] = []
    prescriptions: List[Prescription] = []

    class Config:
        from_attributes = True


class PatientList(PatientBase):
    id: int

    class Config:
        from_attributes = True


# Auth schemas
class LoginRequest(BaseModel):
    email: EmailStr
    password: str


class LoginResponse(BaseModel):
    patient: Patient
    message: str
