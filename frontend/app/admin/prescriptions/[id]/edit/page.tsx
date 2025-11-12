"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import { api } from "@/lib/api";

export default function EditPrescriptionPage() {
  const params = useParams();
  const router = useRouter();
  const [formData, setFormData] = useState({
    medication: "",
    dosage: "",
    quantity: "1",
    refill_on: "",
    refill_schedule: "monthly",
  });
  const [medications, setMedications] = useState<string[]>([]);
  const [dosages, setDosages] = useState<string[]>([]);
  const [patientId, setPatientId] = useState<number | null>(null);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    loadData();
  }, [params.id]);

  const loadData = async () => {
    try {
      const [medsData, dosagesData, presData] = await Promise.all([
        api.getMedications(),
        api.getDosages(),
        api.getPrescriptions(),
      ]);

      setMedications(medsData.medications);
      setDosages(dosagesData.dosages);

      const prescription = presData.find((p: any) => p.id === Number(params.id));
      if (prescription) {
        setPatientId(prescription.patient_id);
        setFormData({
          medication: prescription.medication,
          dosage: prescription.dosage,
          quantity: prescription.quantity.toString(),
          refill_on: prescription.refill_on,
          refill_schedule: prescription.refill_schedule,
        });
      }
    } catch (error) {
      console.error("Failed to load data:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);

    try {
      const data = {
        medication: formData.medication,
        dosage: formData.dosage,
        quantity: Number(formData.quantity),
        refill_on: formData.refill_on,
        refill_schedule: formData.refill_schedule,
      };
      await api.updatePrescription(Number(params.id), data);
      router.push(`/admin/patients/${patientId}`);
    } catch (error) {
      alert("Failed to update prescription");
      setSubmitting(false);
    }
  };

  if (loading) {
    return <div className="text-center py-12">Loading...</div>;
  }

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
        <h1 className="text-2xl font-bold text-gray-900 mb-6">Edit Prescription</h1>

        <form onSubmit={handleSubmit} className="bg-white shadow rounded-lg p-6 space-y-4">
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
              disabled={submitting}
              className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 disabled:opacity-50"
            >
              {submitting ? "Saving..." : "Save Changes"}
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
