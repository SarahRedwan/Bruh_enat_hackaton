"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { Accessibility, Menu, X } from "lucide-react";
import { useSitePreferences, type Language, type TextSize } from "./site-preferences";

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [accessibilityOpen, setAccessibilityOpen] = useState(false);
  const [isReading, setIsReading] = useState(false);
  const { language, setLanguage, textSize, setTextSize, highContrast, setHighContrast } = useSitePreferences();
  const router = useRouter();

  const labels = {
    en: { wellbeing: "Wellbeing", support: "Get support", menu: "Menu", talk: "Talk to ናታ", accessibility: "Accessibility", textSize: "Text size", highContrast: "High contrast", readAloud: "Read this page aloud", stopReading: "Stop reading" },
    am: { wellbeing: "ደህንነት", support: "እርዳታ አግኝ", menu: "ምናሌ", talk: "ከናታ ጋር ተነጋገር", accessibility: "ተደራሽነት", textSize: "ጽሑፍ መጠን", highContrast: "ከፍተኛ ንፅፅር", readAloud: "ይህን ገጽ ጮክ ብለህ አንብብ", stopReading: "ማንበብ አቁም" },
    om: { wellbeing: "Fayyaa", support: "Gargaarsa argadhu", menu: "Menuu", talk: "ናታ waliin haasa'i", accessibility: "Salphummaa itti fayyadamaa", textSize: "Hammata barruu", highContrast: "Garagalcha olaanaa", readAloud: "Fuula kana sagalee ol ka'ii dubbisi", stopReading: "Dubbisuu dhaabi" },
    ti: { wellbeing: "ውሕስነት", support: "ደገፍ ርኸብ", menu: "ዝርዝር", talk: "ምስ ናታ ተዛረብ", accessibility: "ተበጻጽኣት", textSize: "ዓቅን ጽሑፍ", highContrast: "ልዕሊ ፍልልይ", readAloud: "እዚ ገጽ ብደው ኣንብቦ", stopReading: "ምንባብ ደው ኣብጽሕ" },
  }[language];

  const readPage = () => {
    if (!("speechSynthesis" in window)) return;
    if (isReading) {
      window.speechSynthesis.cancel();
      setIsReading(false);
      return;
    }
    const text = document.querySelector("main")?.innerText;
    if (!text) return;
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    const locale = { en: "en-US", am: "am-ET", om: "om-ET", ti: "ti-ET" }[language];
    utterance.lang = locale;
    utterance.rate = 0.92;
    utterance.onend = () => setIsReading(false);
    window.speechSynthesis.speak(utterance);
    setIsReading(true);
  };

  return (
    <header className="border-b border-[#e9eeec] bg-white sticky top-0 z-50">
      <div className="max-w-[1120px] mx-auto h-[136px] flex items-center justify-between px-6 gap-4">
        <button
          onClick={() => router.push("/")}
          className="flex items-center"
          aria-label="ናታ home"
        >
          <span className="h-[120px] w-[120px] relative rounded-[10px] overflow-hidden bg-white flex items-center justify-center">
            <Image src="/logo-nata.jpg" alt="" fill sizes="120px" className="object-contain" />
          </span>
        </button>

        <div className="hidden xl:flex items-center gap-3 shrink-0">
          <label className="sr-only" htmlFor="language-select">Change language</label>
          <select
            id="language-select"
            value={language}
            onChange={(event) => setLanguage(event.target.value as Language)}
            className="h-10 rounded-lg border border-[#cfd8d5] bg-white px-4 text-[14px] text-deepCharcoal hover:border-deepTeal transition-colors"
            aria-label="Change language"
          >
            <option value="en">English</option>
            <option value="am">Amharic</option>
            <option value="om">Afaan Oromoo</option>
            <option value="ti">Tigrinya</option>
          </select>
          <button
            onClick={() => setAccessibilityOpen(true)}
            className="h-10 inline-flex items-center gap-2 rounded-lg border border-[#cfd8d5] px-4 text-[14px] text-deepCharcoal hover:border-deepTeal transition-colors"
            aria-label="Accessibility options"
            aria-expanded={accessibilityOpen}
          >
            <Accessibility className="h-5 w-5" />
            {labels.accessibility}
          </button>
        </div>

        <button
          onClick={() => setMenuOpen(true)}
          aria-label="Open menu"
          aria-expanded={menuOpen}
          aria-haspopup="menu"
          className="md:hidden p-2 rounded-lg border border-[#e0e6e3] hover:bg-gray-50 transition-colors"
        >
          <Menu className="h-6 w-6 text-deepCharcoal" />
        </button>
      </div>

      {accessibilityOpen && (
        <div className="fixed inset-0 z-[60]" onMouseDown={() => setAccessibilityOpen(false)}>
          <section
            role="dialog"
            aria-modal="true"
            aria-labelledby="accessibility-title"
            className="absolute right-6 top-[106px] w-[min(430px,calc(100vw-48px))] rounded-[20px] border border-[#dde5e2] bg-white p-6 shadow-[0_12px_35px_rgba(38,58,56,0.16)]"
            onMouseDown={(event) => event.stopPropagation()}
          >
            <div className="mb-7 flex items-center justify-between">
              <h2 id="accessibility-title" className="text-[28px] font-bold text-deepTeal">{labels.accessibility}</h2>
              <button onClick={() => setAccessibilityOpen(false)} className="rounded-full p-2 hover:bg-softSage" aria-label="Close accessibility options">
                <X className="h-7 w-7 text-deepCharcoal" />
              </button>
            </div>

            <p className="mb-4 text-[22px] font-bold text-deepCharcoal">{labels.textSize}</p>
            <div className="grid grid-cols-3 overflow-hidden rounded-xl border border-[#bfcac7]">
              {(["small", "normal", "large"] as TextSize[]).map((size, index) => (
                <button
                  key={size}
                  onClick={() => setTextSize(size)}
                  aria-pressed={textSize === size}
                  className={`h-[82px] text-[22px] text-deepCharcoal border-r border-[#bfcac7] last:border-r-0 ${textSize === size ? "bg-deepTeal text-white" : "bg-white hover:bg-softSage"}`}
                >
                  {index === 0 ? "A−" : index === 1 ? "A" : "A+"}
                </button>
              ))}
            </div>

            <label className="mt-6 flex cursor-pointer items-center gap-4 text-[20px] font-bold text-deepCharcoal">
              <input
                type="checkbox"
                checked={highContrast}
                onChange={(event) => setHighContrast(event.target.checked)}
                className="h-10 w-10 rounded border border-deepCharcoal accent-deepTeal"
              />
              {labels.highContrast}
            </label>

            <button
              onClick={readPage}
              className="mt-5 h-[70px] w-full rounded-xl border-2 border-[#bfd0cc] bg-white text-[21px] font-bold text-deepTeal hover:bg-softSage"
            >
              {isReading ? labels.stopReading : labels.readAloud}
            </button>
          </section>
        </div>
      )}

      {/* Discreet menu: only entry point to support */}
      {menuOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/30"
          onClick={() => setMenuOpen(false)}
          aria-hidden="true"
        >
          <div
            className="absolute top-0 right-0 h-full w-full max-w-sm bg-white shadow-xl p-6"
            role="menu"
            aria-label="ናታ menu"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between mb-8">
              <span className="text-lg font-semibold text-deepCharcoal">Menu</span>
              <button
                onClick={() => setMenuOpen(false)}
                aria-label="Close menu"
                className="p-2 rounded-full hover:bg-gray-100 transition-colors"
              >
                <X className="h-6 w-6 text-deepCharcoal" />
              </button>
            </div>

            <nav className="flex flex-col gap-2" aria-label="Menu navigation">
              <label className="text-sm font-medium text-deepCharcoal" htmlFor="mobile-language-select">Change language</label>
              <select
                id="mobile-language-select"
                value={language}
                onChange={(event) => setLanguage(event.target.value as Language)}
                className="h-11 rounded-lg border border-[#cfd8d5] bg-white px-3 text-deepCharcoal"
              >
                <option value="en">English</option>
                <option value="am">Amharic</option>
                <option value="om">Afaan Oromoo</option>
                <option value="ti">Tigrinya</option>
              </select>
              <Link
                href="/"
                onClick={() => setMenuOpen(false)}
                className="rounded-lg px-3 py-3 text-deepCharcoal hover:bg-softSage transition-colors"
                role="menuitem"
              >
                Home
              </Link>

              <button
                onClick={() => {
                  setMenuOpen(false);
                  setAccessibilityOpen(true);
                }}
                className="mt-2 inline-flex items-center gap-2 rounded-lg px-3 py-3 text-deepCharcoal hover:bg-softSage"
                role="menuitem"
              >
                <Accessibility className="h-5 w-5" />
                {labels.accessibility}
              </button>
            </nav>
          </div>
        </div>
      )}
    </header>
  );
}