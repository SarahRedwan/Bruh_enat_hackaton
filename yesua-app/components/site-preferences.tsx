"use client";

import { createContext, useContext, useEffect, useState, type ReactNode } from "react";

export type Language = "en" | "am" | "om" | "ti";
export type TextSize = "small" | "normal" | "large";

interface SitePreferencesContextValue {
  language: Language;
  setLanguage: (language: Language) => void;
  textSize: TextSize;
  setTextSize: (size: TextSize) => void;
  highContrast: boolean;
  setHighContrast: (enabled: boolean) => void;
}

const SitePreferencesContext = createContext<SitePreferencesContextValue | null>(null);

export function SitePreferencesProvider({ children }: { children: ReactNode }) {
  const [language, setLanguageState] = useState<Language>(() => {
    if (typeof window === "undefined") return "en";
    const saved = localStorage.getItem("nata-language") as Language | null;
    return saved && ["en", "am", "om", "ti"].includes(saved) ? saved : "en";
  });
  const [textSize, setTextSizeState] = useState<TextSize>(() => {
    if (typeof window === "undefined") return "normal";
    const saved = localStorage.getItem("nata-text-size") as TextSize | null;
    return saved && ["small", "normal", "large"].includes(saved) ? saved : "normal";
  });
  const [highContrast, setHighContrastState] = useState(() => {
    if (typeof window === "undefined") return false;
    return localStorage.getItem("nata-high-contrast") === "true";
  });

  useEffect(() => {
    const root = document.documentElement;
    root.lang = language;
    root.dataset.textSize = textSize;
    root.dataset.highContrast = String(highContrast);
    localStorage.setItem("nata-language", language);
    localStorage.setItem("nata-text-size", textSize);
    localStorage.setItem("nata-high-contrast", String(highContrast));
  }, [language, textSize, highContrast]);

  const setLanguage = (value: Language) => setLanguageState(value);
  const setTextSize = (value: TextSize) => setTextSizeState(value);
  const setHighContrast = (value: boolean) => setHighContrastState(value);

  return (
    <SitePreferencesContext.Provider
      value={{ language, setLanguage, textSize, setTextSize, highContrast, setHighContrast }}
    >
      {children}
    </SitePreferencesContext.Provider>
  );
}

export function useSitePreferences() {
  const context = useContext(SitePreferencesContext);
  if (!context) {
    throw new Error("useSitePreferences must be used within SitePreferencesProvider");
  }
  return context;
}
