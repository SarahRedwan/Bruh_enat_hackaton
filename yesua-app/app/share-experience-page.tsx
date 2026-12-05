"use client";

import { useRouter } from "next/navigation";
import { SupportPageHeader } from "@/components/support-page-header";

export function ShareExperiencePage() {
  const router = useRouter();

  return (
    <div className="min-h-screen bg-warmCream">
      <main className="max-w-7xl mx-auto px-6 py-12">
        <div className="bg-white rounded-lg border border-[#edf1ef] p-6 sm:p-8 md:p-10">
          <SupportPageHeader title="Share Your Experience" backHref="/support-welcome" />

          {/* Introduction to sharing experience */}
          <div className="mb-7 max-w-3xl">
            <p className="text-zinc-600 text-lg mb-4 leading-relaxed">
              You can share your experience through a guided process. You have full control
              over what you disclose, and sharing is always optional.
            </p>
            <p className="text-zinc-500 text-sm">
              <strong>Important:</strong> Sharing an experience does not automatically mean
              filing an official police complaint.
            </p>
          </div>

          {/* Two options - but we're already on this path, so show the flow options */}
          <div className="grid md:grid-cols-2 gap-6">
            <div
              className="group bg-white rounded-lg border border-[#dfe9e6] p-6 md:p-7 hover:border-deepTeal transition-colors cursor-pointer"
              onClick={() => router.push("/reporting-introduction")}
              role="button"
              tabIndex={0}
              onKeyDown={(event) => {
                if (event.key === "Enter" || event.key === " ") {
                  router.push("/reporting-introduction");
                }
              }}
            >
              <h3 className="text-xl font-semibold text-deepCharcoal mb-2">
                Start Guided Disclosure
              </h3>
              <p className="text-zinc-600 text-base leading-relaxed">
                Begin the step-by-step process to share your experience. You&apos;ll go through
                several stages where you control what information to include.
              </p>
            </div>

            <div
              className="group bg-white rounded-lg border border-[#ebddd7] p-6 md:p-7 hover:border-softCoral transition-colors cursor-pointer"
              onClick={() => router.push("/experience-details")}
              role="button"
              tabIndex={0}
              onKeyDown={(event) => {
                if (event.key === "Enter" || event.key === " ") {
                  router.push("/experience-details");
                }
              }}
            >
              <h3 className="text-xl font-semibold text-deepCharcoal mb-2">
                Write Your Experience
              </h3>
              <p className="text-zinc-500 text-base leading-relaxed">
                Open a long-form writing page and describe what happened in your own words.
              </p>
            </div>
          </div>
        </div>
      </main>

    </div>
  );
}