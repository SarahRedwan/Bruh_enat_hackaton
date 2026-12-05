"use client";

import { ArrowLeft } from "lucide-react";
import { useRouter } from "next/navigation";

interface SupportPageHeaderProps {
  title: string;
  backHref?: string;
}

export function SupportPageHeader({ title, backHref }: SupportPageHeaderProps) {
  const router = useRouter();

  return (
    <div className="flex items-center justify-between gap-3 mb-8 pb-5 border-b border-[#edf1ef]">
      {backHref ? (
        <button
          onClick={() => router.push(backHref)}
          className="inline-flex items-center gap-2 rounded-md px-3 py-2 text-sm font-medium text-deepTeal hover:bg-softSage transition-colors"
          aria-label="Go back"
        >
          <ArrowLeft className="h-5 w-5" aria-hidden="true" />
          Back
        </button>
      ) : (
        <span />
      )}

      <h1 className="text-xl sm:text-2xl font-semibold text-deepCharcoal text-center">{title}</h1>

      <button
        onClick={() => router.push("/")}
        aria-label="Quick exit"
        className="bg-[#f0c6ba] text-deepCharcoal px-4 py-2 rounded-md text-sm font-bold hover:bg-softCoral transition-colors"
      >
        Quick Exit
      </button>
    </div>
  );
}
