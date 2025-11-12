"use client";

import { Suspense, useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import { api } from "@/lib/api";

function NewPrescriptionContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const patientId = searchParams.get("patient_id");

  const [formData, setFormData] = useState({
    patient_id: patientId || "",
    medication: "",
    dosage: "",
    quantity: "1",
    refill_on: "",
    refill_schedule: "monthly",
  });
  const [medications, setMedications] = useState<string[]>([]);
  const [dosages, setDosages] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    loadMedicationsAndDosages();
  }, []);

  const loadMedicationsAndDosages = async () => {
    try {
      const [medsData, dosagesData] = await Promise.all([
        api.getMedications(),
        api.getDosages(),
      ]);
      setMedications(medsData.medications);
      setDosages(dosagesData.dosages);
    } catch (error) {
      console.error("Failed to load medications/dosages:", error);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const data = {
        patient_id: Number(formData.patient_id),
        medication: formData.medication,
        dosage: formData.dosage,
        quantity: Number(formData.quantity),
        refill_on: formData.refill_on,
        refill_schedule: formData.refill_schedule,
      };
      await api.createPrescription(data);
      router.push(`/admin/patients/${formData.patient_id}`);
    } catch (error) {
      alert("Failed to create prescription");
      setLoading(false);
    }
  };

  return (
    <div className="px-4 sm:px-6 lg:px-8">
      <div className="mb-6">
        <Link
          href={patientId ? `/admin/patients/${patientId}` : "/admin"}
          className="text-blue-600 hover:text-blue-800"
        >
          ← Back
        </Link>
      </div>

      <div className="max-w-2xl">
        <h1 className="text-2xl font-bold text-gray-900 mb-6">
          Create New Prescription
        </h1>

        <form onSubmit={handleSubmit} className="bg-white shadow rounded-lg p-6 space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Patient ID
            </label>
            <input
              type="number"
              required
              value={formData.patient_id}
              onChange={(e) => setFormData({ ...formData, patient_id: e.target.value })}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Medication
            </label>
            <select
              required
              value={formData.medication}
              onChange={(e) => setFormData({ ...formData, medication: e.target.value })}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="">Select medication</option>
              {medications.map((med) => (
                <option key={med} value={med}>
                  {med}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Dosage
            </label>
            <select
              required
              value={formData.dosage}
              onChange={(e) => setFormData({ ...formData, dosage: e.target.value })}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="">Select dosage</option>
              {dosages.map((dos) => (
                <option key={dos} value={dos}>
                  {dos}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Quantity
            </label>
            <input
              type="number"
              required
              min="1"
              value={formData.quantity}
              onChange={(e) => setFormData({ ...formData, quantity: e.target.value })}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Refill Date
            </label>
            <input
              type="date"
              required
              value={formData.refill_on}
              onChange={(e) => setFormData({ ...formData, refill_on: e.target.value })}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Refill Schedule
            </label>
            <select
              required
              value={formData.refill_schedule}
              onChange={(e) => setFormData({ ...formData, refill_schedule: e.target.value })}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="weekly">Weekly</option>
              <option value="monthly">Monthly</option>
            </select>
          </div>

          <div className="flex gap-3 pt-4">
            <button
              type="submit"
              disabled={loading}
              className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 disabled:opacity-50"
            >
              {loading ? "Creating..." : "Create Prescription"}
            </button>
            <Link
              href={patientId ? `/admin/patients/${patientId}` : "/admin"}
              className="px-4 py-2 bg-gray-200 text-gray-700 rounded-md hover:bg-gray-300"
            >
              Cancel
            </Link>
          </div>
        </form>
      </div>
    </div>
  );
}

export default function NewPrescriptionPage() {
  return (
    <Suspense fallback={<div className="p-6">Loading prescription form...</div>}>
      <NewPrescriptionContent />
    </Suspense>
  );
}
