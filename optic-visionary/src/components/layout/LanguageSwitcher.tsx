import { cn } from "@/lib/utils";
import { useSiteLanguage } from "@/contexts/LanguageContext";

type Props = {
  /** Hero / transparent header: light text on dark overlay */
  onDark: boolean;
  className?: string;
};

export function LanguageSwitcher({ onDark, className }: Props) {
  const { lang, setLang } = useSiteLanguage();

  return (
    <div
      className={cn(
        "flex rounded-full border p-0.5 text-xs font-medium",
        onDark ? "border-white/20 bg-black/25" : "border-border bg-background/90 shadow-sm",
        className,
      )}
      role="group"
      aria-label="Language"
    >
      {(["fr", "en", "ar"] as const).map((l) => (
        <button
          key={l}
          type="button"
          onClick={() => setLang(l)}
          className={cn(
            "min-w-[2.25rem] rounded-full px-2.5 py-1.5 uppercase tracking-wide transition-all",
            lang === l
              ? "bg-[#E4A098] font-semibold text-[#0b0e14] shadow-[0_0_12px_rgba(228,160,152,0.35)]"
              : onDark
                ? "text-white/80 hover:text-white"
                : "text-muted-foreground hover:text-foreground",
          )}
        >
          {l}
        </button>
      ))}
    </div>
  );
}
