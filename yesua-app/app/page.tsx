"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { useSitePreferences } from "@/components/site-preferences";
import { FeaturedArticle } from "@/components/featured-article";

export default function WellnessHomepage() {
  const { language } = useSitePreferences();
  const copy = {
    en: { eyebrow: "A gentle space for your wellbeing", first: "Take a moment", second: "for yourself.", intro: "Explore simple ideas for self-care, wellbeing, and personal growth—at your own pace.", explore: "Explore wellbeing", support: "Looking for support?", articles: "Featured Articles" },
    am: { eyebrow: "ለደህንነትዎ ጨዋ ቦታ", first: "አንድ ቅጽበት", second: "ለራስዎ ይውሰዱ።", intro: "ለራስ እንክብካቤ፣ ደህንነት እና የግል እድገት ቀላል ሀሳቦችን በራስዎ ፍጥነት ይማረሩ።", explore: "ደህንነትን ያስሱ", support: "እርዳታ ይፈልጋሉ?", articles: "ተለይተው የቀረቡ ጽሑፎች" },
    om: { eyebrow: "Iddoo ofii keessaniif nagaa fi tasgabbaa'u", first: "Yeroo muraasa", second: "ofii keessaniif fudhadhaa.", intro: "Yaada of irratti jaallatamaa, fayyaa fi guddina dhuunfaa irratti xiyyeeffate salphaan qoradhaa.", explore: "Fayyaa qoradhu", support: "Gargaarsa barbaaddaa?", articles: "Barreeffamoota Filataman" },
    ti: { eyebrow: "ንውሕስነትኩም ውሕስን ቦታ", first: "ሓደ እዋን", second: "ንነብስኹም ውሰዱ።", intro: "ንምእንታዊታት፣ ውሕስነትን ውልቃዊ ምዕባለን ቀሊል ሓሳባት ብናይ ነብስኹም ፍጥነት ዳህስሱ።", explore: "ውሕስነት ዳህስስ", support: "ደገፍ ትደልዩ?", articles: "ዝተመረጹ ጽሑፋት" },
  }[language];

  return (
    <div className="min-h-screen bg-white">
      <main className="flex-1">
        <section className="bg-[#fbfefd] border-b border-[#edf3f1]">
          <div className="max-w-[1120px] mx-auto min-h-[590px] px-6 grid md:grid-cols-[50%_50%] items-center">
            <div className="py-16 md:py-10 pr-6">
              <p className="text-[12px] sm:text-[13px] font-bold uppercase tracking-[0.16em] text-deepTeal mb-5">
                {copy.eyebrow}
              </p>
              <h1 className="text-[42px] sm:text-[52px] lg:text-[58px] leading-[1.05] font-semibold tracking-tight text-deepCharcoal mb-7">
                <span className="block">{copy.first}</span>
                <span className="block"><em className="text-deepTeal font-semibold">{copy.second}</em></span>
              </h1>
              <p className="max-w-[520px] text-[18px] sm:text-[20px] leading-[1.55] text-[#687573] mb-9">
                {copy.intro}
              </p>
              <div className="flex flex-wrap items-center gap-4">
                <a
                  href="#articles"
                  className="inline-flex items-center gap-3 rounded-[10px] bg-deepTeal px-7 py-[16px] text-white text-[16px] font-semibold hover:bg-[#1f6d62] transition-colors"
                >
                  {copy.explore}
                  <ArrowRight className="h-5 w-5" aria-hidden="true" />
                </a>
              </div>
            </div>

            <div className="relative h-[500px] self-end overflow-hidden md:mr-[-10px]" aria-label="Women standing together">
              <Image
                src="/cover-photo.jpg"
                alt="A woman in profile with natural hair"
                fill
                priority
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-contain object-center"
              />
            </div>
          </div>
        </section>

        <div className="max-w-7xl mx-auto px-6 py-12">

          {/* Featured Articles */}
          <section id="articles" className="space-y-6">
            <h2 className="text-2xl font-semibold text-deepCharcoal mb-6">
              {copy.articles}
            </h2>

            <div className="grid md:grid-cols-2 gap-6">
              <FeaturedArticle
                title="5 Self-Care Practices for Emotional Balance"
                image="/self-care-practices.jpg"
                excerpt="Discover simple practices to nurture your emotional well-being and find inner peace daily."
              />
              <FeaturedArticle
                title="Understanding Stress: A Guide for Modern Women"
                image="/understanding-stress.jpg"
                excerpt="Learn evidence-based techniques to manage stress and restore balance in your life."
              />
              <FeaturedArticle
                title="Mindfulness Moments: Quick Practices for Busy Days"
                image="/mindfulness-moments.jpg"
                excerpt="Find moments of calm amid your busy schedule with these quick mindfulness exercises."
              />
              <FeaturedArticle
                title="Nutrition for Wellness: Fueling Your Body Right"
                image="/nutrition-for-wellness.jpg"
                imagePosition="50% 72%"
                excerpt="Evidence-based nutrition guidance to support your overall health and vitality."
              />
            </div>
          </section>

          {/* Wellness Topics */}
          <section id="topics" className="mt-16 pt-8 border-t border-gray-200">
            <h2 className="text-2xl font-semibold text-deepCharcoal mb-6">
              Wellness Topics
            </h2>

            <div className="grid md:grid-cols-3 gap-4">
              <div className="p-6 bg-white rounded-lg shadow-sm hover:shadow-md transition-shadow">
                <h3 className="font-medium text-deepCharcoal mb-2">Emotional Health</h3>
                <p className="text-sm text-zinc-500">Resources and articles for emotional well-being</p>
              </div>
              <div className="p-6 bg-white rounded-lg shadow-sm hover:shadow-md transition-shadow">
                <h3 className="font-medium text-deepCharcoal mb-2">Physical Wellness</h3>
                <p className="text-sm text-zinc-500">Guides for healthy living and self-care</p>
              </div>
              <div className="p-6 bg-white rounded-lg shadow-sm hover:shadow-md transition-shadow">
                <h3 className="font-medium text-deepCharcoal mb-2">Relationships</h3>
                <p className="text-sm text-zinc-500">Guidance for healthy connections</p>
              </div>
            </div>
          </section>
        </div>

        <div className="border-t border-[#e9eeec] bg-white">
          <div className="max-w-7xl mx-auto px-6 py-6 flex justify-center">
            <Link
              href="/support-welcome"
              className="inline-flex items-center rounded-lg bg-deepTeal px-5 py-3 text-sm font-bold text-white shadow-[0_6px_18px_rgba(36,124,112,0.24)] hover:bg-[#e2a696] hover:text-deepCharcoal transition-colors"
              aria-label={copy.support}
            >
              {copy.support}
            </Link>
          </div>
        </div>
      </main>

      <footer className="bg-deepCharcoal py-8 mt-auto">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-4">
          <span className="text-white font-semibold">ናታ</span>
          <div className="flex gap-6 text-zinc-300 text-sm">
            <Link href="/" className="hover:text-white transition-colors" aria-label="Wellness Homepage">
              Home
            </Link>
            <Link href="/privacy" className="hover:text-white transition-colors" aria-label="Privacy Policy">
              Privacy
            </Link>
            <Link href="/terms" className="hover:text-white transition-colors" aria-label="Terms of Service">
              Terms
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}