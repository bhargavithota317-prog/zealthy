from fastapi import APIRouter
from app.api.endpoints import patients, appointments, prescriptions, auth, medications

router = APIRouter()

# Include endpoint routers
router.include_router(auth.router, prefix="/auth", tags=["authentication"])
router.include_router(patients.router, prefix="/patients", tags=["patients"])
router.include_router(appointments.router, prefix="/appointments", tags=["appointments"])
router.include_router(prescriptions.router, prefix="/prescriptions", tags=["prescriptions"])
router.include_router(medications.router, tags=["medications"])
