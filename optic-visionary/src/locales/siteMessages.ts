import type { SiteLang } from "@/contexts/LanguageContext";
import { fr } from "./fr";
import { en } from "./en";
import { ar } from "./ar";

export const siteMessages: Record<SiteLang, typeof fr> = {
  fr,
  en,
  ar,
};
