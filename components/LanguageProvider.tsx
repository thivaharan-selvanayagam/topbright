"use client";

import { createContext, useContext, useEffect, useState } from "react";

export type Language = "en" | "ta";

type LanguageContextValue = {
  lang: Language;
  isTamil: boolean;
  setLang: (lang: Language) => void;
  toggleLang: () => void;
};

const LanguageContext = createContext<LanguageContextValue>({
  lang: "en",
  isTamil: false,
  setLang: () => {},
  toggleLang: () => {},
});

const STORAGE_KEY = "topbright_lang";

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLangState] = useState<Language>("en");

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved === "ta" || saved === "en") {
        setLangState(saved);
        document.documentElement.lang = saved;
      }
    } catch {
      // ignore storage errors
    }
  }, []);

  function setLang(next: Language) {
    setLangState(next);
    document.documentElement.lang = next;
    try {
      localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // ignore storage errors
    }
  }

  function toggleLang() {
    setLang(lang === "en" ? "ta" : "en");
  }

  return (
    <LanguageContext.Provider
      value={{ lang, isTamil: lang === "ta", setLang, toggleLang }}
    >
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  return useContext(LanguageContext);
}
