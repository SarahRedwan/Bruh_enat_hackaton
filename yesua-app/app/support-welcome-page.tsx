"use client";

import { Leaf, Shield } from "lucide-react";
import { useRouter } from "next/navigation";
import { useSitePreferences } from "@/components/site-preferences";
import { SupportPageHeader } from "@/components/support-page-header";

export function SupportWelcomePage() {
  const router = useRouter();
  const { language } = useSitePreferences();
  const copy = {
    en: { quick: "Quick Exit", title: "Support", intro: "You're not alone. You can explore available support or choose to share your experience. You are in control of what you share.", find: "Find Support", findText: "Explore available assistance without submitting a report. Medical, psychological, legal, and shelter and protection services.", share: "Share Your Experience", shareText: "Share your story through a guided process. Sharing is optional, and it does not automatically mean filing an official police complaint." },
    am: { quick: "ፈጣን መውጫ", title: "እርዳታ", intro: "ብቻዎት አይደለም። ያለውን ድጋፍ መፈለግ ወይም ተሞክሮዎን መጋራት ይችላሉ። ምን እንደሚያጋሩ እርስዎ ይወስናሉ።", find: "እርዳታ ያግኙ", findText: "ሪፖርት ሳያቀርቡ ያለውን እርዳታ ያስሱ። የሕክምና፣ የስነ-ልቦና፣ የሕግና የመጠለያ አገልግሎቶች።", share: "ተሞክሮዎን ያጋሩ", shareText: "ተሞክሮዎን በአስተዳደር ሂደት ያጋሩ። መጋራት አማራጭ ነው።" },
    om: { quick: "Baha saffisaa", title: "Gargaarsa", intro: "Qofa keessan miti. Gargaarsa jiru qorachuu ykn muuxannoo keessan qoodachuu dandeessu. Waa qooddan keessan murteessu.", find: "Gargaarsa argadhu", findText: "Gabaasa osoo hin galchine gargaarsa jiru qoradhaa. Tajaajila yaalaa, sammuu, seeraa fi teessoo.", share: "Muuxannoo keessan qoodaa", shareText: "Muuxannoo keessan adeemsa qajeelchaa ta'een qoodaa. Qooduun filmaata dha." },
    ti: { quick: "ቅልጡፍ ውጽኢ", title: "ደገፍ", intro: "ብሕድኹም ኣይኮንኩምን። እቲ ዘሎ ደገፍ ክትድህስሱ ወይ እቲ ተመኩሮኹም ክትካፍሉ ትኽእሉ። ንምንታይ ክትካፍሉ ኣኻትኹም ትውስኑ።", find: "ደገፍ ርኸቡ", findText: "ጽሑፍ ብዘይ ምስጢን ዘሎ ሓገዝ ዳህስሱ። ሕክምና፣ ስነ-ኣእምሮ፣ ሕጊን መርገቢን።", share: "ተመኩሮኹም ኣካፍሉ", shareText: "ተመኩሮኹም ብዝመራሕ መርሕ ኣካፍሉ። ምኽፋል ኣማራጺ እዩ።" },
  }[language];

  const go = (href: string) => router.push(href);

  return (
    <div className="min-h-screen bg-warmCream">
      <main className="max-w-4xl mx-auto px-6 py-10 md:py-14">
        <div className="bg-white rounded-lg border border-[#edf1ef] p-6 sm:p-8 md:p-10">
          <SupportPageHeader title={copy.title} />

          <p className="max-w-2xl text-zinc-600 text-base md:text-lg mb-8 leading-relaxed">
            {copy.intro}
          </p>

          <div className="grid md:grid-cols-2 gap-6">
            {/* Option 1: Find Support */}
            <div className="flex flex-col bg-white rounded-lg border border-gray-100 shadow-sm p-6 md:p-8 hover:shadow-md transition-shadow">
              <div className="flex items-start gap-4 flex-1">
                <div className="w-12 h-12 rounded-lg bg-softSage flex items-center justify-center shrink-0">
                  <Leaf className="h-6 w-6 text-deepTeal" aria-hidden="true" />
                </div>
                <div>
                  <h2 className="text-xl font-semibold text-deepCharcoal mb-2">{copy.find}</h2>
                  <p className="text-zinc-600 text-sm leading-relaxed">
                    {copy.findText}
                  </p>
                </div>
              </div>
              <button
                onClick={() => go("/find-support")}
                className="mt-6 w-full rounded-md bg-deepTeal text-white px-5 py-3 font-semibold hover:bg-[#206a5f] transition-colors"
                aria-label={copy.find}
              >
                {copy.find}
              </button>
            </div>

            {/* Option 2: Share Your Experience */}
            <div className="flex flex-col bg-white rounded-lg border border-gray-100 shadow-sm p-6 md:p-8 hover:shadow-md transition-shadow">
              <div className="flex items-start gap-4 flex-1">
                <div className="w-12 h-12 rounded-lg bg-softCoral flex items-center justify-center shrink-0">
                  <Shield className="h-6 w-6 text-white" aria-hidden="true" />
                </div>
                <div>
                  <h2 className="text-xl font-semibold text-deepCharcoal mb-2">
                    {copy.share}
                  </h2>
                  <p className="text-zinc-600 text-sm leading-relaxed">
                    {copy.shareText}
                  </p>
                </div>
              </div>
              <button
                onClick={() => go("/share-experience")}
                className="mt-6 w-full rounded-md bg-softCoral text-deepCharcoal px-5 py-3 font-semibold hover:bg-[#e2a696] transition-colors"
                aria-label={copy.share}
              >
                {copy.share}
              </button>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}