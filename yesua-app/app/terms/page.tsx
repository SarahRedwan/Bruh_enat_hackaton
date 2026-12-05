import Link from "next/link";

export default function TermsPage() {
  return (
    <main className="min-h-screen bg-warmCream px-6 py-12">
      <div className="mx-auto max-w-3xl rounded-lg bg-white p-8 shadow-sm md:p-12">
        <Link
          href="/"
          className="mb-8 inline-flex text-sm font-medium text-deepTeal hover:underline"
        >
          Back to ናታ
        </Link>

        <h1 className="mb-6 text-3xl font-semibold text-deepCharcoal">Terms of Service</h1>

        <div className="space-y-5 text-zinc-600 leading-relaxed">
          <p>
            ናታ provides wellbeing information and optional support resources. The service does
            not replace professional medical, psychological, legal, or emergency care.
          </p>
          <p>
            You decide what to share. Your use of the site should be voluntary, lawful, and
            respectful of other people&apos;s privacy and safety.
          </p>
          <p>
            If you are in immediate danger, contact local emergency services or a trusted
            support service in your area.
          </p>
        </div>
      </div>
    </main>
  );
}
