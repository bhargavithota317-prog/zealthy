"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { api } from "@/lib/api";
import type { Prescription } from "@/types";

export default function MedicationsPage() {
  const [prescriptions, setPrescriptions] = useState<Prescription[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadPrescriptions();
  }, []);

  const loadPrescriptions = async () => {
    try {
      const patientData = localStorage.getItem("patient");
      if (!patientData) return;

      const patient = JSON.parse(patientData);
      const data = await api.getPatient(patient.id);

      // Filter prescriptions with refills in next 3 months
      const now = new Date();
      const threeMonthsLater = new Date();
      threeMonthsLater.setMonth(now.getMonth() + 3);

      const filteredPrescriptions = data.prescriptions
        .filter((pres: Prescription) => {
          const refillDate = new Date(pres.refill_on);
          return refillDate >= now && refillDate <= threeMonthsLater;
        })
        .sort((a: Prescription, b: Prescription) => {
          return new Date(a.refill_on).getTime() - new Date(b.refill_on).getTime();
        });

      setPrescriptions(filteredPrescriptions);
    } catch (error) {
      console.error("Failed to load prescriptions:", error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <div className="text-center py-12">Loading...</div>;
  }

  return (
    <div className="px-4 sm:px-6 lg:px-8">
      <div className="mb-6">
        <Link href="/portal" className="text-blue-600 hover:text-blue-800">
          ← Back to Dashboard
        </Link>
      </div>

      <div>
        <h1 className="text-2xl font-bold text-gray-900 mb-2">
          My Medications
        </h1>
        <p className="text-gray-600 mb-6">
          Prescriptions and refills for the next 3 months
        </p>

        {prescriptions.length === 0 ? (
          <div className="bg-white shadow rounded-lg p-12 text-center">
            <p className="text-gray-500">No upcoming medication refills</p>
          </div>
        ) : (
          <div className="bg-white shadow rounded-lg overflow-hidden">
            <ul className="divide-y divide-gray-200">
              {prescriptions.map((pres) => (
                <li key={pres.id} className="p-6 hover:bg-gray-50">
                  <div className="flex items-center justify-between">
                    <div className="flex-1">
                      <div className="flex items-center">
                        <div className="flex-shrink-0">
                          <div className="h-12 w-12 bg-purple-100 rounded-full flex items-center justify-center">
                            <svg
                              className="h-6 w-6 text-purple-600"
                              fill="none"
                              stroke="currentColor"
                              viewBox="0 0 24 24"
                            >
                              <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={2}
                                d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z"
                              />
                            </svg>
                          </div>
                        </div>
                        <div className="ml-4">
                          <p className="text-lg font-medium text-gray-900">
                            {pres.medication}
                          </p>
                          <p className="text-sm text-gray-600">
                            Dosage: {pres.dosage} | Quantity: {pres.quantity}
                          </p>
                          <p className="text-sm text-gray-600">
                            Next refill:{" "}
                            {new Date(pres.refill_on).toLocaleDateString("en-US", {
                              weekday: "long",
                              year: "numeric",
                              month: "long",
                              day: "numeric",
                            })}
                          </p>
                        </div>
                      </div>
                    </div>
                    <div>
                      <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-purple-100 text-purple-800 capitalize">
                        {pres.refill_schedule}
                      </span>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </div>
  );
}
