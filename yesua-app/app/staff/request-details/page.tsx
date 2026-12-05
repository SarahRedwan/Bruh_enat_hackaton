"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

type Status = "New" | "Under Review" | "Referred" | "Closed";

export default function RequestDetailsPage() {
  const router = useRouter();
  const [request, setRequest] = useState<{
    id: string;
    title: string;
    description: string;
    status: Status;
    createdAt: string;
    updatedAt?: string;
  } | null>(null);
  const [status, setStatus] = useState<Status>("New");

  useEffect(() => {
    setRequest({
      id: "req-1",
      title: "Request regarding emotional support",
      description: "User requested emotional support and counseling services",
      status: "New",
      createdAt: "2024-01-15",
    });
  }, []);

  const handleStatusUpdate = (newStatus: Status) => {
    setStatus(newStatus);
    setRequest((prev) =>
      prev ? { ...prev, status: newStatus, updatedAt: new Date().toISOString() } : prev
    );
  };

  return (
    <div className="min-h-screen bg-warmCream">
      <main className="max-w-3xl mx-auto px-6 py-12">
        <div className="bg-white rounded-lg shadow-sm p-8 md:p-12">
          <div className="flex items-center justify-between mb-8">
            <h1 className="text-2xl font-semibold text-deepCharcoal">Request Details</h1>
            <button
              onClick={() => router.push("/staff/dashboard")}
              className="text-sm text-deepTeal hover:underline"
              aria-label="Back to dashboard"
            >
              Back to Dashboard
            </button>
          </div>

          {request && (
            <div className="space-y-6">
              <div>
                <h2 className="text-lg font-medium text-deepCharcoal mb-3">Request Information</h2>
                <p className="text-zinc-500 text-sm mb-2">
                  <strong>ID:</strong> {request.id}
                </p>
                <p className="text-zinc-500 text-sm mb-2">
                  <strong>Created:</strong> {request.createdAt}
                </p>
                <p className="text-zinc-500 text-sm">
                  <strong>Current Status:</strong> {request.status}
                </p>
              </div>

              <div>
                <h2 className="text-lg font-medium text-deepCharcoal mb-3">Description</h2>
                <p className="text-zinc-600">{request.description}</p>
              </div>

              <div>
                <label
                  htmlFor="status-select"
                  className="block text-lg font-medium text-deepCharcoal mb-3"
                >
                  Update Status
                </label>
                <select
                  id="status-select"
                  value={status}
                  onChange={(e) => handleStatusUpdate(e.target.value as Status)}
                  className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:ring-2 focus:ring-deepTeal focus:outline-none"
                  aria-label="Request status"
                >
                  <option value="New">New</option>
                  <option value="Under Review">Under Review</option>
                  <option value="Referred">Referred</option>
                  <option value="Closed">Closed</option>
                </select>

                <button
                  onClick={() => router.push("/staff/dashboard")}
                  className="mt-4 w-full bg-deepTeal text-white px-6 py-3 rounded-lg font-medium hover:bg-[#206a5f] transition-colors"
                  aria-label="Save status and return to dashboard"
                >
                  Save &amp; Return to Dashboard
                </button>
              </div>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}