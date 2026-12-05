"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { SupportPageHeader } from "@/components/support-page-header";

export default function ExperienceDetailsPage() {
  const router = useRouter();
  const [experience, setExperience] = useState<string>("");

  return (
    <div className="min-h-screen bg-warmCream">
      <main className="max-w-7xl mx-auto px-6 py-12">
        <div className="bg-white rounded-lg shadow-sm p-8 md:p-12">
          <SupportPageHeader title="Experience Details" backHref="/incident-category" />

          {/* Experience text area */}
          <div className="mb-8">
            <p className="text-zinc-600 text-sm mb-2">
              Write what happened in as much detail as you are comfortable sharing.
            </p>
            <textarea
              value={experience}
              onChange={(e) => setExperience(e.target.value)}
              placeholder="Write your experience here..."
              className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:ring-2 focus:ring-deepTeal focus:outline-none resize-y min-h-64"
              aria-label="Experience details"
              rows={4}
            ></textarea>
          </div>

          <button
            onClick={() => router.push("/requested-support")}
            className="w-full bg-deepTeal text-white px-6 py-3 rounded-lg font-medium hover:bg-[#206a5f] transition-colors"
            aria-label="Continue to requested support"
          >
            Continue
          </button>
        </div>
      </main>

    </div>
  );
}