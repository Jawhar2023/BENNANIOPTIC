import { useCallback, useMemo } from "react";
import { useSiteLanguage } from "@/contexts/LanguageContext";
import { siteMessages } from "@/locales/siteMessages";

function getString(obj: unknown, path: string): string | undefined {
  const parts = path.split(".");
  let cur: unknown = obj;
  for (const p of parts) {
    if (cur === null || cur === undefined || typeof cur !== "object") return undefined;
    cur = (cur as Record<string, unknown>)[p];
  }
  return typeof cur === "string" ? cur : undefined;
}

export function useTranslation() {
  const { lang, setLang } = useSiteLanguage();

  const t = useCallback(
    (path: string) => {
      const bundle = siteMessages[lang] as Record<string, unknown>;
      return getString(bundle, path) ?? getString(siteMessages.fr as Record<string, unknown>, path) ?? path;
    },
    [lang],
  );

  return useMemo(() => ({ t, lang, setLang }), [t, lang, setLang]);
}
