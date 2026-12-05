"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { SupportPageHeader } from "@/components/support-page-header";

export default function ContactPreferencesPage() {
  const router = useRouter();
  const [name, setName] = useState("");
  const [consent, setConsent] = useState(false);

  return (
    <div className="min-h-screen bg-warmCream">
      <main className="max-w-7xl mx-auto px-6 py-12">
        <div className="bg-white rounded-lg shadow-sm p-8 md:p-12">
          <SupportPageHeader title="Contact Preferences and Consent" backHref="/requested-support" />

          {/* Form fields */}
          <div className="space-y-6">
            {/* Name field - optional */}
            <div>
              <p className="text-zinc-500 text-sm mb-2">
                Your name (optional)
              </p>
              <input
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Enter your name if you wish"
                className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:ring-2 focus:ring-deepTeal focus:outline-none"
                aria-label="Your name"
              />
            </div>

            {/* Consent */}
            <div>
              <p className="text-zinc-600 text-sm mb-4">
                By checking this box, you consent to ናታ providing your information
                for assistance or referral purposes.
              </p>
              <label className="flex items-center gap-2">
                <input
                  type="checkbox"
                  checked={consent}
                  onChange={(e) => setConsent(e.target.checked)}
                  className="rounded border-gray-500 focus:ring-2 focus:ring-deepTeal"
                  aria-label="Consent to share information"
                />
                I consent to share my information for assistance and referral
              </label>
            </div>

            {/* Anonymous disclosure option */}
            <div>
              <p className="text-zinc-500 text-sm mb-4">
                You can also make an anonymous disclosure without providing your name.
              </p>
              <label className="flex items-center gap-2">
                <input
                  type="radio"
                  name="disclosureType"
                  checked={!name && !consent}
                  onChange={() => setName("")}
                  className="rounded border-gray-500 focus:ring-2 focus:ring-deepTeac"
                  aria-label="Anonymous disclosure"
                />
                Anonymous disclosure
              </label>
            </div>
          </div>

          <button
            onClick={() => router.push("/review-and-submit")}
            disabled={!consent}
            className={!consent
              ? "w-full bg-gray-200 text-gray-600 px-6 py-3 rounded-lg font-medium cursor-not-allowed"
              : "w-full bg-deepTeal text-white px-6 py-3 rounded-lg font-medium hover:bg-[#206a5f] transition-colors"
            }
            aria-label="Continue to review"
          >
            Continue
          </button>
        </div>
      </main>

    </div>
  );
}