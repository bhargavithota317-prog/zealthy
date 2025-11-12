"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import { api } from "@/lib/api";
import type { Patient } from "@/types";

export default function PatientDetailPage() {
  const params = useParams();
  const router = useRouter();
  const [patient, setPatient] = useState<Patient | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (params.id) {
      loadPatient();
    }
  }, [params.id]);

  const loadPatient = async () => {
    try {
      const data = await api.getPatient(Number(params.id));
      setPatient(data);
    } catch (error) {
      console.error("Failed to load patient:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteAppointment = async (appointmentId: number) => {
    if (!confirm("Are you sure you want to delete this appointment?")) return;
    try {
      await api.deleteAppointment(appointmentId);
      loadPatient();
    } catch (error) {
      alert("Failed to delete appointment");
    }
  };

  const handleDeletePrescription = async (prescriptionId: number) => {
    if (!confirm("Are you sure you want to delete this prescription?")) return;
    try {
      await api.deletePrescription(prescriptionId);
      loadPatient();
    } catch (error) {
      alert("Failed to delete prescription");
    }
  };

  if (loading) {
    return <div className="text-center py-12">Loading...</div>;
  }

  if (!patient) {
    return <div className="text-center py-12">Patient not found</div>;
  }

  return (
    <div className="px-4 sm:px-6 lg:px-8">
      <div className="mb-6">
        <Link href="/admin" className="text-blue-600 hover:text-blue-800">
          ← Back to Patients
        </Link>
      </div>

      <div className="bg-white shadow rounded-lg p-6 mb-6">
        <div className="flex justify-between items-start">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">{patient.name}</h1>
            <p className="text-gray-600">{patient.email}</p>
          </div>
          <Link
            href={`/admin/patients/${patient.id}/edit`}
            className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
          >
            Edit Patient
          </Link>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white shadow rounded-lg p-6">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-xl font-semibold">Appointments</h2>
            <Link
              href={`/admin/appointments/new?patient_id=${patient.id}`}
              className="px-3 py-1 bg-green-600 text-white text-sm rounded hover:bg-green-700"
            >
              Add
            </Link>
          </div>
          {patient.appointments.length === 0 ? (
            <p className="text-gray-500">No appointments scheduled</p>
          ) : (
            <div className="space-y-3">
              {patient.appointments.map((apt) => (
                <div key={apt.id} className="border rounded p-3">
                  <div className="flex justify-between items-start">
                    <div>
                      <p className="font-medium">{apt.provider}</p>
                      <p className="text-sm text-gray-600">
                        {new Date(apt.datetime).toLocaleString()}
                      </p>
                      {apt.repeat && (
                        <span className="inline-block mt-1 px-2 py-1 text-xs bg-blue-100 text-blue-800 rounded">
                          Repeats: {apt.repeat}
                        </span>
                      )}
                    </div>
                    <div className="flex gap-2">
                      <Link
                        href={`/admin/appointments/${apt.id}/edit`}
                        className="text-blue-600 hover:text-blue-800 text-sm"
                      >
                        Edit
                      </Link>
                      <button
                        onClick={() => handleDeleteAppointment(apt.id)}
                        className="text-red-600 hover:text-red-800 text-sm"
                      >
                        Delete
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="bg-white shadow rounded-lg p-6">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-xl font-semibold">Prescriptions</h2>
            <Link
              href={`/admin/prescriptions/new?patient_id=${patient.id}`}
              className="px-3 py-1 bg-green-600 text-white text-sm rounded hover:bg-green-700"
            >
              Add
            </Link>
          </div>
          {patient.prescriptions.length === 0 ? (
            <p className="text-gray-500">No prescriptions</p>
          ) : (
            <div className="space-y-3">
              {patient.prescriptions.map((pres) => (
                <div key={pres.id} className="border rounded p-3">
                  <div className="flex justify-between items-start">
                    <div>
                      <p className="font-medium">{pres.medication}</p>
                      <p className="text-sm text-gray-600">
                        {pres.dosage} - Qty: {pres.quantity}
                      </p>
                      <p className="text-sm text-gray-600">
                        Refill: {new Date(pres.refill_on).toLocaleDateString()}
                      </p>
                      <span className="inline-block mt-1 px-2 py-1 text-xs bg-purple-100 text-purple-800 rounded">
                        {pres.refill_schedule}
                      </span>
                    </div>
                    <div className="flex gap-2">
                      <Link
                        href={`/admin/prescriptions/${pres.id}/edit`}
                        className="text-blue-600 hover:text-blue-800 text-sm"
                      >
                        Edit
                      </Link>
                      <button
                        onClick={() => handleDeletePrescription(pres.id)}
                        className="text-red-600 hover:text-red-800 text-sm"
                      >
                        Delete
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
