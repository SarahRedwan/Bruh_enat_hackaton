"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { SupportPageHeader } from "@/components/support-page-header";

export default function ReviewAndSubmitPage() {
  const router = useRouter();
  const [submissionData, setSubmissionData] = useState({
    category: "",
    experience: "",
    name: "",
    consent: false,
    anonymous: false,
  });

  return (
    <div className="min-h-screen bg-warmCream">
      <main className="max-w-7xl mx-auto px-6 py-12">
        <div className="bg-white rounded-lg shadow-sm p-8 md:p-12">
          <SupportPageHeader title="Review and Submit" backHref="/contact-preferences" />

          {/* Summary of disclosure */}
          <div className="space-y-6">
            <div className="p-4 bg-gray-50 rounded-lg mb-4">
              <h3 className="font-medium text-deepCharcoal mb-2">Category</h3>
              <p className="text-zinc-600">{submissionData.category || "Not specified"}</p>
            </div>

            <div className="p-4 bg-gray-50 rounded-lg mb-4">
              <h3 className="font-medium text-deepCharcoal mb-2">Experience shared</h3>
              <p className="text-zinc-600 truncated-line">{submissionData.experience || "Not provided"}</p>
            </div>

            {submissionData.name || submissionData.anonymous ? (
              <div className="p-4 bg-gray-50 rounded-lg mb-4">
                <h3 className="font-medium text-deepCharcoal mb-2">Contact</h3>
                {submissionData.anonymous ? (
                  <p className="text-zinc-600">Anonymous disclosure</p>
                ) : submissionData.name ? (
                  <p className="text-zinc-600">{submissionData.name}</p>
                ) : (
                  <p className="text-zinc-600">No name provided</p>
                )}
              </div>
            ) : null}

            <div className="p-4 bg-gray-50 rounded-lg">
              <h3 className="font-medium text-deepCharcoal mb-2">Consent</h3>
              <p className="text-zinc-600">{submissionData.consent ? "Provided" : "Not provided"}</p>
            </div>
          </div>

          <button
            onClick={() => router.push("/submission-confirmation")}
            className="w-full bg-deepTeal text-white px-6 py-3 rounded-lg font-medium hover:bg-[#206a5f] transition-colors"
            aria-label="Submit disclosure"
          >
            Submit
          </button>
        </div>
      </main>

    </div>
  );
}