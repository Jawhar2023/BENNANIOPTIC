import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from "react";

export type SiteLang = "fr" | "en" | "ar";

const STORAGE_KEY = "spectro_site_lang";

type LanguageContextType = {
  lang: SiteLang;
  setLang: (lang: SiteLang) => void;
};

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

function readStoredLang(): SiteLang {
  try {
    const s = localStorage.getItem(STORAGE_KEY);
    if (s === "fr" || s === "en" || s === "ar") return s;
  } catch {
    /* ignore */
  }
  return "fr";
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<SiteLang>(() => readStoredLang());

  const setLang = useCallback((next: SiteLang) => {
    setLangState(next);
    try {
      localStorage.setItem(STORAGE_KEY, next);
    } catch {
      /* ignore */
    }
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang === "fr" ? "fr" : lang === "ar" ? "ar" : "en";
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
  }, [lang]);

  return <LanguageContext.Provider value={{ lang, setLang }}>{children}</LanguageContext.Provider>;
}

export function useSiteLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    throw new Error("useSiteLanguage must be used within LanguageProvider");
  }
  return ctx;
}
