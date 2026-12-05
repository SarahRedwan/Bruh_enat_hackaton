"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { SupportPageHeader } from "@/components/support-page-header";

export default function RequestedSupportPage() {
  const router = useRouter();
  const [supportType, setSupportType] = useState<string>("");

  const supportTypes: { value: string; label: string }[] = [
    { value: "medical", label: "Medical assistance" },
    { value: "psychological", label: "Psychological support" },
    { value: "legal", label: "Legal assistance" },
    { value: "shelter", label: "Shelter and protection services" },
  ];

  return (
    <div className="min-h-screen bg-warmCream">
      <main className="max-w-7xl mx-auto px-6 py-12">
        <div className="bg-white rounded-lg shadow-sm p-8 md:p-12">
          <SupportPageHeader title="Requested Support" backHref="/experience-details" />
          <div>
            <button
              onClick={() => router.push("/")}
              aria-label="Quick exit"
              className="bg-softCoral text-deepCharcoal px-4 py-2 rounded-lg text-sm font-medium hover:bg-red-400 transition-colors"
            >
              Quick Exit
            </button>
          </div>

          {/* Support type selection */}
          <div className="mb-8">
            <p className="text-zinc-600 text-sm mb-4">
              What type of support are you requesting?
            </p>

            {supportTypes.map((type) => (
              <div
                key={type.value}
                className="group bg-gray-50 rounded-lg p-4 mb-3 cursor-pointer select-none"
                onClick={() => setSupportType(type.value)}
                role="button"
                tabIndex={0}
                aria-label={type.label}
              >
                <span
                  className={supportType === type.value
                    ? "bg-deepTeal text-white rounded px-3 py-1 text-sm mr-2"
                    : "text-zinc-600 rounded px-3 py-1 text-sm mr-2"}
                >
                  {type.label}
                </span>
              </div>
            ))}
          </div>

          <button
            onClick={() => router.push("/contact-preferences")}
            disabled={!supportType}
            className={!supportType
              ? "w-full bg-gray-200 text-gray-600 px-6 py-3 rounded-lg font-medium cursor-not-allowed"
              : "w-full bg-deepTeal text-white px-6 py-3 rounded-lg font-medium hover:bg-[#206a5f] transition-colors"
            }
            aria-label="Continue to contact preferences"
          >
            Continue
          </button>
        </div>
      </main>

    </div>
  );
}