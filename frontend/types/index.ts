export interface Patient {
  id: number;
  name: string;
  email: string;
  appointments: Appointment[];
  prescriptions: Prescription[];
}

export interface PatientList {
  id: number;
  name: string;
  email: string;
}

export interface Appointment {
  id: number;
  patient_id: number;
  provider: string;
  datetime: string;
  repeat: string | null;
  end_date: string | null;
}

export interface Prescription {
  id: number;
  patient_id: number;
  medication: string;
  dosage: string;
  quantity: number;
  refill_on: string;
  refill_schedule: string;
}
