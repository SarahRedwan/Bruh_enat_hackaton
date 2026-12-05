import Link from "next/link";

export default function PrivacyPage() {
  return (
    <main className="min-h-screen bg-warmCream px-6 py-12">
      <div className="mx-auto max-w-3xl rounded-lg bg-white p-8 shadow-sm md:p-12">
        <Link
          href="/"
          className="mb-8 inline-flex text-sm font-medium text-deepTeal hover:underline"
        >
          Back to ናታ
        </Link>

        <h1 className="mb-6 text-3xl font-semibold text-deepCharcoal">Privacy Policy</h1>

        <div className="space-y-5 text-zinc-600 leading-relaxed">
          <p>
            ናታ respects your right to privacy. You choose whether to share personal information,
            and you can stop or leave the support process at any time.
          </p>
          <p>
            Information entered in the support forms is used only to provide the experience you
            request. Do not include details you are not comfortable sharing.
          </p>
          <p>
            If you share sensitive information, use a private and secure device. You may leave
            this page immediately using the Quick Exit control wherever it is available.
          </p>
        </div>
      </div>
    </main>
  );
}
