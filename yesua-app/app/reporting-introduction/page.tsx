"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { SupportPageHeader } from "@/components/support-page-header";

export default function ReportingIntroductionPage() {
  const router = useRouter();
  const [category, setCategory] = useState("");
  const [timing, setTiming] = useState("");
  const [location, setLocation] = useState("");
  const [safe, setSafe] = useState("");

  return (
    <div className="min-h-screen bg-warmCream">
      <main className="max-w-7xl mx-auto px-6 py-12">
        <div className="bg-white rounded-lg shadow-sm p-8 md:p-12">
          <SupportPageHeader title="Reporting Introduction" backHref="/share-experience" />

          <div>
            <p className="text-zinc-600 text-lg mb-4 leading-relaxed">
              ናታ provides a safe space where you can share your experience if you choose to.
            </p>
            <p className="text-zinc-600 text-sm mb-6">
              You have full control over what you share. You can stop at any time.
            </p>
            <p className="text-zinc-600 text-sm">
              <strong>Important:</strong> Sharing an experience does not automatically mean
              filing an official police complaint.
            </p>
          </div>

          <fieldset className="mt-6">
            <legend className="mb-3 text-sm font-semibold text-deepCharcoal">What type of support do you need?</legend>
            <div className="grid sm:grid-cols-2 gap-3">
              {["Medical assistance", "Psychological support", "Legal assistance", "Shelter and protection"].map((choice) => (
                <button
                  key={choice}
                  type="button"
                  onClick={() => setCategory(choice)}
                  aria-pressed={category === choice}
                  className={category === choice
                    ? "rounded-md bg-deepTeal px-4 py-4 text-left text-sm font-semibold text-white"
                    : "rounded-md border border-[#dfe7e4] px-4 py-4 text-left text-sm font-medium text-deepCharcoal hover:bg-softSage transition-colors"
                  }
                >
                  {choice}
                </button>
              ))}
            </div>
          </fieldset>

          <div className="mt-6 grid md:grid-cols-2 gap-6">
            <fieldset>
              <legend className="mb-3 text-sm font-semibold text-deepCharcoal">When did this happen?</legend>
              <div className="grid grid-cols-2 gap-2">
                {["Today", "This week", "Earlier", "Not sure"].map((choice) => (
                  <button key={choice} type="button" onClick={() => setTiming(choice)} aria-pressed={timing === choice}
                    className={timing === choice ? "rounded-md bg-deepTeal px-3 py-3 text-sm font-medium text-white" : "rounded-md border border-[#dfe7e4] px-3 py-3 text-sm text-deepCharcoal hover:bg-softSage transition-colors"}>
                    {choice}
                  </button>
                ))}
              </div>
            </fieldset>

            <fieldset>
              <legend className="mb-3 text-sm font-semibold text-deepCharcoal">Where did it happen?</legend>
              <div className="grid grid-cols-2 gap-2">
                {["Home", "Work or school", "Public place", "Online", "Not sure"].map((choice) => (
                  <button key={choice} type="button" onClick={() => setLocation(choice)} aria-pressed={location === choice}
                    className={location === choice ? "rounded-md bg-deepTeal px-3 py-3 text-sm font-medium text-white" : "rounded-md border border-[#dfe7e4] px-3 py-3 text-sm text-deepCharcoal hover:bg-softSage transition-colors"}>
                    {choice}
                  </button>
                ))}
              </div>
            </fieldset>
          </div>

          <fieldset className="mt-6">
            <legend className="mb-3 text-sm font-semibold text-deepCharcoal">Are you safe right now?</legend>
            <div className="grid grid-cols-3 gap-2">
              {["Yes", "No", "Not sure"].map((choice) => (
                <button key={choice} type="button" onClick={() => setSafe(choice)} aria-pressed={safe === choice}
                  className={safe === choice ? "rounded-md bg-softCoral px-3 py-3 text-sm font-bold text-deepCharcoal" : "rounded-md border border-[#dfe7e4] px-3 py-3 text-sm text-deepCharcoal hover:bg-softSage transition-colors"}>
                  {choice}
                </button>
              ))}
            </div>
          </fieldset>

          <button
            onClick={() => router.push("/experience-details")}
            disabled={!category || !timing || !location || !safe}
            className={!category || !timing || !location || !safe
              ? "mt-6 w-full bg-gray-200 text-gray-600 px-6 py-3 rounded-lg font-medium cursor-not-allowed"
              : "mt-6 w-full bg-deepTeal text-white px-6 py-3 rounded-lg font-medium hover:bg-[#206a5f] transition-colors"
            }
            aria-label="Continue to experience details"
          >
            {category && timing && location && safe ? "Continue" : "Complete the questions first"}
          </button>
        </div>
      </main>

    </div>
  );
}