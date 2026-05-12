import { motion, useScroll, useTransform } from "framer-motion";
import { useMemo, useRef } from "react";
import { Link } from "react-router-dom";
import heroBg from "@/assets/hero-bg.jpg";
import heroVideo from "@/video/change_the_text_see_your_202605050015.mp4";
import { useSiteLanguage } from "@/contexts/LanguageContext";
import { en } from "@/locales/en";
import { fr } from "@/locales/fr";
import { ar } from "@/locales/ar";

const HERO_VIDEO_URL = heroVideo;

const LUXURY_DICT = {
  en: en.hero.luxury,
  fr: fr.hero.luxury,
  ar: ar.hero.luxury,
} as const;

const GRAIN_SVG = encodeURIComponent(
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256"><filter id="n"><feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="4" stitchTiles="stitch"/></filter><rect width="100%" height="100%" filter="url(#n)" opacity="0.5"/></svg>`
);

function headlineWords(s: string) {
  return s.trim().split(/\s+/).filter(Boolean);
}

const easeLuxury = [0.22, 1, 0.36, 1] as const;

export function HeroSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { lang } = useSiteLanguage();
  const t = LUXURY_DICT[lang];
  const isArabic = lang === "ar";
  const headlineFont = isArabic
    ? "[font-family:var(--font-arabic)]"
    : "font-display";
  const labelFont = isArabic ? "[font-family:var(--font-arabic)]" : "font-display";

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  const videoY = useTransform(scrollYProgress, [0, 1], ["0%", "28%"]);
  const videoScale = useTransform(scrollYProgress, [0, 0.5], [1, 1.08]);
  const textY = useTransform(scrollYProgress, [0, 1], ["0%", "12%"]);
  const textOpacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  const words = useMemo(() => headlineWords(t.headline), [t.headline]);
  const brandEnd = 0.6;
  const headlineStart = 0.45;
  const wordStagger = 0.15;
  const headlineEnd = headlineStart + words.length * wordStagger + 0.55;
  const subtextDelay = headlineEnd + 0.12;
  const ctaDelay = subtextDelay + 0.45;

  return (
    <section ref={containerRef} className="hero-section relative isolate">
      <motion.div
        style={{ y: videoY, scale: videoScale }}
        className="absolute inset-0 -z-30 overflow-hidden"
      >
        <video
          autoPlay
          muted
          loop
          playsInline
          poster={heroBg}
          className="pointer-events-none absolute left-1/2 top-1/2 min-h-full min-w-full -translate-x-1/2 -translate-y-1/2 scale-[1.18] object-cover object-center sm:scale-[1.12] md:scale-[1.08]"
        >
          <source src={HERO_VIDEO_URL} type="video/mp4" />
        </video>
      </motion.div>

      <div
        className="pointer-events-none absolute inset-0 -z-20 bg-gradient-to-b from-black/55 via-black/25 to-black/65"
        aria-hidden
      />

      <div
        className={`pointer-events-none absolute inset-0 -z-20 bg-gradient-to-r ${
          isArabic
            ? "from-transparent via-black/20 to-black/60 md:to-black/70"
            : "from-black/60 md:from-black/70 via-black/20 to-transparent"
        }`}
        aria-hidden
      />

      <div
        className="hero-luxury-grain pointer-events-none absolute inset-0 -z-10 opacity-[0.09] mix-blend-overlay"
        style={{
          backgroundImage: `url("data:image/svg+xml,${GRAIN_SVG}")`,
          backgroundRepeat: "repeat",
          backgroundSize: "180px 180px",
        }}
        aria-hidden
      />

      <motion.div
        aria-hidden
        className="pointer-events-none absolute top-1/2 -z-10 h-[min(80vw,520px)] w-[min(160vw,1000px)] -translate-y-1/2 rounded-full blur-[120px]"
        style={{
          background:
            "radial-gradient(closest-side, rgba(255,46,147,0.22), rgba(255,46,147,0.08) 55%, rgba(255,46,147,0) 75%)",
          [isArabic ? "right" : "left"]: "-10%",
        }}
        animate={{ x: ["-6%", "10%", "-6%"] }}
        transition={{ duration: 16, repeat: Infinity, ease: "easeInOut" }}
      />

      <motion.div
        style={{ y: textY, opacity: textOpacity }}
        className="relative z-10 flex min-h-screen w-full flex-col items-start justify-center pb-28 pt-28 text-start ps-5 pe-5 sm:pb-32 sm:pt-32 sm:ps-8 sm:pe-8 md:ps-10 lg:ps-14"
      >
        <div className="relative flex w-full max-w-[640px] flex-col items-start text-start lg:max-w-[720px]">
          <motion.span
            aria-hidden
            className={`pointer-events-none absolute -top-2 hidden h-24 w-px bg-gradient-to-b from-[#ff2e93]/80 via-white/30 to-transparent md:block ${
              isArabic ? "-right-3 lg:-right-5" : "-left-3 lg:-left-5"
            }`}
            initial={{ scaleY: 0, opacity: 0 }}
            animate={{ scaleY: 1, opacity: 1 }}
            transition={{ delay: 0.2, duration: 0.9, ease: easeLuxury }}
            style={{ transformOrigin: "top" }}
          />

          <motion.div
            className="flex items-center gap-4"
            initial={{ opacity: 0, filter: "blur(6px)", y: -6 }}
            animate={{ opacity: 1, filter: "blur(0px)", y: 0 }}
            transition={{ duration: brandEnd, ease: easeLuxury }}
          >
            <p className={`${labelFont} text-[10px] font-light uppercase tracking-[0.55em] text-white/85 sm:text-[11px]`}>
              {t.brand}
            </p>
            <motion.span
              aria-hidden
              className="block h-px bg-white/40"
              initial={{ width: 0 }}
              animate={{ width: 44 }}
              transition={{ delay: 0.15, duration: 0.7, ease: easeLuxury }}
            />
          </motion.div>

          <h1
            className={`${headlineFont} relative mt-7 flex flex-wrap items-end justify-start gap-x-[0.28em] gap-y-1 text-balance text-[2.6rem] font-bold leading-[1] text-white sm:text-6xl md:text-7xl lg:text-[6.25rem] xl:text-[7rem] ${
              isArabic ? "tracking-normal" : "tracking-[-0.025em]"
            }`}
          >
            <span className="sr-only">{t.headline}</span>
            {words.map((word, i) => (
              <motion.span
                key={`${word}-${i}`}
                aria-hidden
                className="inline-block text-white [text-shadow:0_2px_18px_rgba(0,0,0,0.6),0_0_70px_rgba(255,46,147,0.18)]"
                initial={{ opacity: 0, y: 22, filter: "blur(10px)" }}
                animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                transition={{
                  delay: headlineStart + i * wordStagger,
                  duration: 0.7,
                  ease: easeLuxury,
                }}
              >
                {word}
              </motion.span>
            ))}
          </h1>

          <motion.p
            className={`mt-7 max-w-md text-[13px] font-light leading-relaxed text-white/80 sm:max-w-lg sm:text-[15px] ${
              isArabic ? "[font-family:var(--font-arabic)] tracking-normal" : "tracking-[0.04em]"
            }`}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              delay: subtextDelay,
              duration: 0.8,
              ease: [0.16, 1, 0.3, 1],
            }}
            style={{ textShadow: "0 1px 12px rgba(0,0,0,0.6)" }}
          >
            {t.subtext}
          </motion.p>

          <motion.div
            className="mt-10 flex justify-start"
            initial={{ opacity: 0, y: 36 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: ctaDelay, duration: 0.85, ease: easeLuxury }}
          >
            <motion.div
              className="hero-luxury-cta-pulse rounded-full"
              whileHover={{ scale: 1.05 }}
              transition={{ type: "spring", stiffness: 360, damping: 22 }}
            >
              <Link
                to="/shop"
                className={`${
                  isArabic
                    ? "[font-family:var(--font-arabic)] tracking-[0.18em]"
                    : "font-display uppercase tracking-[0.32em]"
                } group relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-full border border-white/30 bg-white/[0.04] px-11 py-4 text-[11px] font-semibold text-white transition-[border-color,box-shadow,background-color] duration-500 ease-out hover:border-[#ff2e93] hover:bg-[#ff2e93]/[0.08] hover:shadow-[0_0_0_1px_rgba(255,46,147,0.55),0_0_42px_rgba(255,46,147,0.5),0_0_90px_rgba(255,46,147,0.22)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#ff2e93]`}
              >
                <span className="relative z-10">{t.cta}</span>
                <span
                  aria-hidden
                  className="relative z-10 inline-block translate-x-0 transition-transform duration-500 ease-out group-hover:translate-x-1 rtl:rotate-180 rtl:group-hover:-translate-x-1 rtl:group-hover:translate-x-0"
                >
                  →
                </span>
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </motion.div>

      <motion.div
        aria-hidden
        className={`pointer-events-none absolute bottom-8 z-10 hidden md:block ${
          isArabic ? "right-10 lg:right-14" : "left-10 lg:left-14"
        }`}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: ctaDelay + 0.6, duration: 0.8 }}
      >
        <div
          className={`flex flex-col items-start gap-2 text-[9px] text-white/55 ${
            isArabic ? "[font-family:var(--font-arabic)] tracking-[0.2em]" : "uppercase tracking-[0.45em]"
          }`}
        >
          <span>{isArabic ? "تمرير" : "Scroll"}</span>
          <motion.span
            className="block h-8 w-px bg-gradient-to-b from-white/60 to-transparent"
            animate={{ scaleY: [0.4, 1, 0.4], opacity: [0.4, 1, 0.4] }}
            style={{ transformOrigin: "top" }}
            transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
          />
        </div>
      </motion.div>
    </section>
  );
}
