"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

type Status = "New" | "Under Review" | "Referred" | "Closed";

interface RequestRecord {
  id: string;
  title: string;
  status: Status;
  createdAt: string;
}

const INITIAL_REQUESTS: RequestRecord[] = [
  { id: "req-1", title: "Request regarding emotional support", status: "New", createdAt: "2024-01-15" },
  { id: "req-2", title: "Request for legal assistance", status: "Under Review", createdAt: "2024-01-18" },
  { id: "req-3", title: "Request for shelter information", status: "Referred", createdAt: "2024-01-20" },
  { id: "req-4", title: "Follow-up request for psychological support", status: "Closed", createdAt: "2024-01-22" },
];

const STATUSES: Status[] = ["New", "Under Review", "Referred", "Closed"];

export default function StaffDashboardPage() {
  const router = useRouter();
  const [requests, setRequests] = useState<RequestRecord[]>(INITIAL_REQUESTS);
  const [filter, setFilter] = useState<Status | "">("");

  const updateStatus = (id: string, status: Status) => {
    setRequests((prev) => prev.map((r) => (r.id === id ? { ...r, status } : r)));
  };

  const visible = filter ? requests.filter((r) => r.status === filter) : requests;

  return (
    <div className="min-h-screen bg-warmCream">
      <div className="max-w-5xl mx-auto px-6 py-12">
        <div className="bg-white rounded-lg shadow-sm p-6 md:p-8">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
            <div>
              <h1 className="text-2xl font-semibold text-deepCharcoal">Dashboard Overview</h1>
              <p className="text-zinc-600 text-sm">Manage and track submitted requests (synthetic demo data).</p>
            </div>
            <button
              onClick={() => router.push("/staff/login")}
              className="text-sm text-zinc-500 hover:text-deepTeal"
              aria-label="Log out"
            >
              Log out
            </button>
          </div>

          <div className="flex flex-wrap gap-2 mb-6" role="group" aria-label="Filter by status">
            <button
              onClick={() => setFilter("")}
              className={`px-3 py-2 rounded-lg text-sm font-medium ${filter === "" ? "bg-deepTeal text-white" : "border border-gray-300 text-zinc-600 hover:bg-gray-50"}`}
              aria-pressed={filter === ""}
            >
              All
            </button>
            {STATUSES.map((s) => (
              <button
                key={s}
                onClick={() => setFilter(s)}
                className={`px-3 py-2 rounded-lg text-sm font-medium ${filter === s ? "bg-deepTeal text-white" : "border border-gray-300 text-zinc-600 hover:bg-gray-50"}`}
                aria-pressed={filter === s}
              >
                {s}
              </button>
            ))}
          </div>

          <div className="space-y-4">
            {visible.map((req) => (
              <div
                key={req.id}
                className="p-4 bg-gray-50 rounded-lg border border-gray-100"
              >
                <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-3">
                  <div>
                    <h2 className="font-medium text-deepCharcoal">{req.title}</h2>
                    <p className="text-zinc-500 text-sm">Created {req.createdAt}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <label htmlFor={`status-${req.id}`} className="sr-only">
                      Change status for {req.title}
                    </label>
                    <select
                      id={`status-${req.id}`}
                      value={req.status}
                      onChange={(e) => updateStatus(req.id, e.target.value as Status)}
                      className="rounded-lg border border-gray-200 py-1 px-2 focus:ring-2 focus:ring-deepTeal"
                    >
                      {STATUSES.map((s) => (
                        <option key={s} value={s}>
                          {s}
                        </option>
                      ))}
                    </select>
                    <button
                      onClick={() => router.push("/staff/request-details")}
                      className="text-sm text-deepTeal font-medium hover:underline"
                      aria-label={`View details for ${req.title}`}
                    >
                      View
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {visible.length === 0 && (
            <p className="text-zinc-600 text-center py-8">No requests with this status.</p>
          )}
        </div>
      </div>
    </div>
  );
}