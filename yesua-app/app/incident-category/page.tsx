"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { SupportPageHeader } from "@/components/support-page-header";

export default function IncidentCategoryPage() {
  const router = useRouter();
  const categories = [
    { value: "medical", label: "Medical assistance" },
    { value: "psychological", label: "Psychological support" },
    { value: "legal", label: "Legal assistance" },
    { value: "shelter", label: "Shelter and protection services" },
  ];

  const [selectedCategory, setSelectedCategory] = useState("");
  const [incidentTiming, setIncidentTiming] = useState("");
  const [incidentLocation, setIncidentLocation] = useState("");
  const [immediateSafety, setImmediateSafety] = useState("");

  return (
    <div className="min-h-screen bg-warmCream">
      <main className="max-w-7xl mx-auto px-6 py-12">
        <div className="bg-white rounded-lg shadow-sm p-8 md:p-12">
          <SupportPageHeader title="Incident Category Selection" backHref="/reporting-introduction" />

          {/* Category options */}
          <div className="space-y-4">
            <p className="text-zinc-600 text-base mb-6">
              Select the type of support or incident category that best describes your situation.
            </p>

            {categories.map((category) => (
              <button
                key={category.value}
                type="button"
                className={selectedCategory === category.value
                  ? "w-full text-left bg-softSage border border-deepTeal rounded-lg p-6 transition-colors"
                  : "w-full text-left bg-gray-50 rounded-lg p-6 hover:bg-gray-100 transition-colors"
                }
                onClick={() => setSelectedCategory(category.value)}
                aria-pressed={selectedCategory === category.value}
              >
                <h3 className="text-lg font-medium text-deepCharcoal mb-1">
                  {category.label}
                </h3>
                <p className="text-zinc-500 text-sm">
                  {category.value === "medical"
                    ? "Medical assistance and counseling"
                    : category.value === "psychological"
                      ? "Psychological support and counseling"
                      : category.value === "legal"
                        ? "Legal assistance and advice"
                        : "Shelter and protection services"}
                </p>
              </button>
            ))}
          </div>

          <div className="mt-8 grid md:grid-cols-2 gap-6 border-t border-[#edf1ef] pt-7">
            <fieldset>
              <legend className="mb-3 text-sm font-semibold text-deepCharcoal">When did this happen?</legend>
              <div className="grid grid-cols-2 gap-2">
                {["Today", "This week", "More than a week ago", "Not sure"].map((choice) => (
                  <button
                    key={choice}
                    type="button"
                    onClick={() => setIncidentTiming(choice)}
                    aria-pressed={incidentTiming === choice}
                    className={incidentTiming === choice
                      ? "rounded-md bg-deepTeal px-3 py-3 text-sm font-medium text-white"
                      : "rounded-md border border-[#dfe7e4] px-3 py-3 text-sm text-deepCharcoal hover:bg-softSage transition-colors"
                    }
                  >
                    {choice}
                  </button>
                ))}
              </div>
            </fieldset>

            <fieldset>
              <legend className="mb-3 text-sm font-semibold text-deepCharcoal">Where did it happen?</legend>
              <div className="grid grid-cols-2 gap-2">
                {["Home", "Work or school", "Public place", "Online", "Not sure"].map((choice) => (
                  <button
                    key={choice}
                    type="button"
                    onClick={() => setIncidentLocation(choice)}
                    aria-pressed={incidentLocation === choice}
                    className={incidentLocation === choice
                      ? "rounded-md bg-deepTeal px-3 py-3 text-sm font-medium text-white"
                      : "rounded-md border border-[#dfe7e4] px-3 py-3 text-sm text-deepCharcoal hover:bg-softSage transition-colors"
                    }
                  >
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
                <button
                  key={choice}
                  type="button"
                  onClick={() => setImmediateSafety(choice)}
                  aria-pressed={immediateSafety === choice}
                  className={immediateSafety === choice
                    ? "rounded-md bg-softCoral px-3 py-3 text-sm font-bold text-deepCharcoal"
                    : "rounded-md border border-[#dfe7e4] px-3 py-3 text-sm text-deepCharcoal hover:bg-softSage transition-colors"
                  }
                >
                  {choice}
                </button>
              ))}
            </div>
          </fieldset>

          <button
            onClick={() => router.push("/experience-details")}
            disabled={!selectedCategory || !incidentTiming || !incidentLocation || !immediateSafety}
            className={!selectedCategory || !incidentTiming || !incidentLocation || !immediateSafety
              ? "w-full bg-gray-200 text-gray-600 px-6 py-3 rounded-lg font-medium cursor-not-allowed"
              : "w-full bg-deepTeal text-white px-6 py-3 rounded-lg font-medium hover:bg-[#206a5f] transition-colors"
            }
            aria-label="Continue to experience details"
          >
            {selectedCategory && incidentTiming && incidentLocation && immediateSafety
              ? "Continue"
              : "Complete the questions first"}
          </button>
        </div>
      </main>

    </div>
  );
}