"use client";

import { useRouter } from "next/navigation";
import { SupportPageHeader } from "@/components/support-page-header";

export default function SubmissionConfirmationPage() {
  const router = useRouter();

  return (
    <div className="min-h-screen bg-warmCream">
      <main className="max-w-7xl mx-auto px-6 py-12">
        <div className="bg-white rounded-lg shadow-sm p-8 md:p-12">
          <SupportPageHeader title="Submission Confirmation" backHref="/review-and-submit" />

          {/* Confirmation message */}
          <div className="text-center mb-8">
            <p className="text-6xl font-bold text-deepTeal mb-2">
              ✓
            </p>
            <h2 className="text-3xl font-semibold text-deepCharcoal">
              Your disclosure has been submitted
            </h2>
            <p className="text-zinc-600">
              Thank you for sharing your experience. You are in control of what you
              disclose, and you can stop at any time.
            </p>
          </div>

          {/* Next steps */}
          <div className="space-y-4">
            <p className="text-zinc-600">
              <strong>What happens next:</strong> Your disclosure will be reviewed
              and you may be contacted if assistance is requested.
            </p>
            <p className="text-zinc-600">
              <strong>Important:</strong> Submitting a disclosure does not automatically
              mean filing an official police complaint.
            </p>
          </div>

          {/* Options */}
          <div className="grid grid-cols-2 gap-4">
            <button
              onClick={() => router.push("/")}
              className="w-full bg-gray-100 text-gray-800 px-6 py-3 rounded-lg font-medium hover:bg-gray-200 transition-colors"
              aria-label="Return to homepage"
            >
              Return to Homepage
            </button>
            <button
              onClick={() => router.push("/support-welcome")}
              className="w-full bg-deepTeal text-white px-6 py-3 rounded-lg font-medium hover:bg-[#206a5f] transition-colors"
              aria-label="Return to support welcome"
            >
              New Support Session
            </button>
          </div>
        </div>
      </main>

    </div>
  );
}