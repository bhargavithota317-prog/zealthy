declare global {
  interface Window {
    __ENV__?: {
      NEXT_PUBLIC_API_URL?: string;
    };
  }
}

const getApiBaseUrl = () => {
  if (typeof window !== "undefined" && window.__ENV__?.NEXT_PUBLIC_API_URL) {
    return window.__ENV__.NEXT_PUBLIC_API_URL;
  }
  if (process.env.NEXT_PUBLIC_API_URL) {
    return process.env.NEXT_PUBLIC_API_URL;
  }
  return "http://localhost:8000/api";
};

const withBase = (path: string) => `${getApiBaseUrl()}${path}`;

export const api = {
  // Auth
  login: async (email: string, password: string) => {
    const response = await fetch(withBase("/api/auth/login"), {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password }),
    });
    if (!response.ok) throw new Error("Login failed");
    return response.json();
  },

  // Patients
  getPatients: async () => {
    const response = await fetch(withBase("/api/patients/"));
    if (!response.ok) throw new Error("Failed to fetch patients");
    return response.json();
  },

  getPatient: async (id: number) => {
    const response = await fetch(withBase(`/api/patients/${id}`));
    if (!response.ok) throw new Error("Failed to fetch patient");
    return response.json();
  },

  createPatient: async (data: any) => {
    const response = await fetch(withBase("/api/patients/"), {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });
    if (!response.ok) throw new Error("Failed to create patient");
    return response.json();
  },

  updatePatient: async (id: number, data: any) => {
    const response = await fetch(withBase(`/api/patients/${id}`), {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });
    if (!response.ok) throw new Error("Failed to update patient");
    return response.json();
  },

  // Appointments
  getAppointments: async (patientId?: number) => {
    const url = patientId
      ? `${withBase("/api/appointments/")}?patient_id=${patientId}`
      : withBase("/api/appointments/");
    const response = await fetch(url);
    if (!response.ok) throw new Error("Failed to fetch appointments");
    return response.json();
  },

  createAppointment: async (data: any) => {
    const response = await fetch(withBase("/api/appointments/"), {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });
    if (!response.ok) throw new Error("Failed to create appointment");
    return response.json();
  },

  updateAppointment: async (id: number, data: any) => {
    const response = await fetch(withBase(`/api/appointments/${id}`), {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });
    if (!response.ok) throw new Error("Failed to update appointment");
    return response.json();
  },

  deleteAppointment: async (id: number) => {
    const response = await fetch(withBase(`/api/appointments/${id}`), {
      method: "DELETE",
    });
    if (!response.ok) throw new Error("Failed to delete appointment");
    return response.json();
  },

  // Prescriptions
  getPrescriptions: async (patientId?: number) => {
    const url = patientId
      ? `${withBase("/api/prescriptions/")}?patient_id=${patientId}`
      : withBase("/api/prescriptions/");
    const response = await fetch(url);
    if (!response.ok) throw new Error("Failed to fetch prescriptions");
    return response.json();
  },

  createPrescription: async (data: any) => {
    const response = await fetch(withBase("/api/prescriptions/"), {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });
    if (!response.ok) throw new Error("Failed to create prescription");
    return response.json();
  },

  updatePrescription: async (id: number, data: any) => {
    const response = await fetch(withBase(`/api/prescriptions/${id}`), {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });
    if (!response.ok) throw new Error("Failed to update prescription");
    return response.json();
  },

  deletePrescription: async (id: number) => {
    const response = await fetch(withBase(`/api/prescriptions/${id}`), {
      method: "DELETE",
    });
    if (!response.ok) throw new Error("Failed to delete prescription");
    return response.json();
  },

  // Medications
  getMedications: async () => {
    const response = await fetch(withBase("/api/medications/"));
    if (!response.ok) throw new Error("Failed to fetch medications");
    return response.json();
  },

  getDosages: async () => {
    const response = await fetch(withBase("/api/dosages/"));
    if (!response.ok) throw new Error("Failed to fetch dosages");
    return response.json();
  },
};
