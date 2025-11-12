"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { api } from "@/lib/api";
import type { Appointment, Prescription } from "@/types";

export default function PortalDashboard() {
  const [patient, setPatient] = useState<any>(null);
  const [upcomingAppointments, setUpcomingAppointments] = useState<Appointment[]>([]);
  const [upcomingRefills, setUpcomingRefills] = useState<Prescription[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadDashboardData();
  }, []);

  const loadDashboardData = async () => {
    try {
      const patientData = localStorage.getItem("patient");
      if (!patientData) return;

      const patient = JSON.parse(patientData);
      setPatient(patient);

      const data = await api.getPatient(patient.id);

      // Filter appointments in next 7 days
      const now = new Date();
      const sevenDaysLater = new Date();
      sevenDaysLater.setDate(now.getDate() + 7);

      const filteredAppointments = data.appointments.filter((apt: Appointment) => {
        const aptDate = new Date(apt.datetime);
        return aptDate >= now && aptDate <= sevenDaysLater;
      });

      // Filter prescriptions with refills in next 7 days
      const filteredPrescriptions = data.prescriptions.filter((pres: Prescription) => {
        const refillDate = new Date(pres.refill_on);
        return refillDate >= now && refillDate <= sevenDaysLater;
      });

      setUpcomingAppointments(filteredAppointments);
      setUpcomingRefills(filteredPrescriptions);
    } catch (error) {
      console.error("Failed to load dashboard data:", error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <div className="text-center py-12">Loading...</div>;
  }

  return (
    <div className="px-4 sm:px-6 lg:px-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Welcome, {patient?.name}</h1>
        <p className="text-gray-600 mt-1">Here is your health summary</p>
      </div>

      <div className="bg-white shadow rounded-lg p-6 mb-6">
        <h2 className="text-lg font-semibold text-gray-900 mb-3">Patient Information</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <p className="text-sm text-gray-600">Name</p>
            <p className="font-medium">{patient?.name}</p>
          </div>
          <div>
            <p className="text-sm text-gray-600">Email</p>
            <p className="font-medium">{patient?.email}</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white shadow rounded-lg p-6">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-lg font-semibold text-gray-900">
              Upcoming Appointments (Next 7 Days)
            </h2>
            <Link
              href="/portal/appointments"
              className="text-sm text-blue-600 hover:text-blue-800"
            >
              View All
            </Link>
          </div>
          {upcomingAppointments.length === 0 ? (
            <p className="text-gray-500">No appointments in the next 7 days</p>
          ) : (
            <div className="space-y-3">
              {upcomingAppointments.map((apt) => (
                <div key={apt.id} className="border rounded p-3 bg-blue-50">
                  <p className="font-medium text-gray-900">{apt.provider}</p>
                  <p className="text-sm text-gray-600">
                    {new Date(apt.datetime).toLocaleString()}
                  </p>
                  {apt.repeat && (
                    <span className="inline-block mt-1 px-2 py-1 text-xs bg-blue-200 text-blue-900 rounded">
                      Repeats: {apt.repeat}
                    </span>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="bg-white shadow rounded-lg p-6">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-lg font-semibold text-gray-900">
              Medication Refills (Next 7 Days)
            </h2>
            <Link
              href="/portal/medications"
              className="text-sm text-blue-600 hover:text-blue-800"
            >
              View All
            </Link>
          </div>
          {upcomingRefills.length === 0 ? (
            <p className="text-gray-500">No refills due in the next 7 days</p>
          ) : (
            <div className="space-y-3">
              {upcomingRefills.map((pres) => (
                <div key={pres.id} className="border rounded p-3 bg-purple-50">
                  <p className="font-medium text-gray-900">{pres.medication}</p>
                  <p className="text-sm text-gray-600">
                    {pres.dosage} - Qty: {pres.quantity}
                  </p>
                  <p className="text-sm text-gray-600">
                    Refill: {new Date(pres.refill_on).toLocaleDateString()}
                  </p>
                  <span className="inline-block mt-1 px-2 py-1 text-xs bg-purple-200 text-purple-900 rounded">
                    {pres.refill_schedule}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
