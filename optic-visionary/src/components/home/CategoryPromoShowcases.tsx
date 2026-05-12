import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { useTranslation } from "@/hooks/useTranslation";
import { cn } from "@/lib/utils";
import familyOffer from "@/assets/Family_try_new_glasses_happy_202605050049.jpeg";
import categoryEyeglasses from "@/assets/luneete_de_vue_202605050101.jpeg";
import categoryAccessories from "@/assets/accesoire_202605050102.jpeg";
import categoryLenses from "@/assets/contact_lences_202605050103.jpeg";
import editorialNeon from "@/assets/Woman_wearing_eyeglasses_neon_202605050107.jpeg";
import editorialCouple from "@/assets/Man_and_woman_wearing_eyeglasses_202605050109.jpeg";
import editorialUrban from "@/assets/Man_wearing_eyeglasses_urban_city_202605050108.jpeg";

/**
 * Three promotional blocks under « Par catégorie » — split hero, pill category row,
 * and editorial cards (lifestyle → product on hover), inspired by premium eyewear sites.
 */
export function CategoryPromoShowcases() {
  const { t } = useTranslation();

  const strip = [
    {
      href: "/shop/eyeglasses",
      label: t("categoryShowcases.stripPill1"),
      kicker: t("categoryShowcases.stripKicker1"),
      lifestyle: categoryEyeglasses,
    },
    {
      href: "/shop/eyeglasses",
      label: t("categoryShowcases.stripPill2"),
      kicker: t("categoryShowcases.stripKicker2"),
      lifestyle: familyOffer,
    },
    {
      href: "/shop/lenses",
      label: t("categoryShowcases.stripPill3"),
      kicker: t("categoryShowcases.stripKicker3"),
      lifestyle: categoryLenses,
    },
    {
      href: "/shop/accessories",
      label: t("categoryShowcases.stripPill4"),
      kicker: t("categoryShowcases.stripKicker4"),
      lifestyle: categoryAccessories,
    },
  ] as const;

  const editorial = [
    {
      href: "/shop/eyeglasses",
      kicker: t("categoryShowcases.editorial1Kicker"),
      title: t("categoryShowcases.editorial1Title"),
      cta: t("categoryShowcases.editorial1Btn"),
      lifestyle: editorialNeon,
    },
    {
      href: "/shop/eyeglasses",
      kicker: t("categoryShowcases.editorial2Kicker"),
      title: t("categoryShowcases.editorial2Title"),
      cta: t("categoryShowcases.editorial2Btn"),
      lifestyle: editorialCouple,
    },
    {
      href: "/shop/eyeglasses",
      kicker: t("categoryShowcases.editorial3Kicker"),
      title: t("categoryShowcases.editorial3Title"),
      cta: t("categoryShowcases.editorial3Btn"),
      lifestyle: editorialUrban,
    },
  ] as const;

  return (
    <div className="space-y-20 bg-background pb-20 pt-4 md:space-y-24 md:pb-28">
      {/* 1 — Family offer: editorial split with lifestyle photo + benefit pills */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#f6efe6] via-[#f1e6d6] to-[#e9d9c1] py-16 md:py-24">
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.5]"
          aria-hidden
          style={{
            background:
              "radial-gradient(60% 50% at 85% 20%, rgba(255,255,255,0.7) 0%, rgba(255,255,255,0) 60%), radial-gradient(50% 40% at 10% 90%, rgba(20,30,55,0.08) 0%, rgba(20,30,55,0) 60%)",
          }}
        />
        <div className="container relative mx-auto px-4 lg:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="flex flex-col gap-7 lg:col-span-5">
              <div className="flex items-center gap-3">
                <span className="block h-px w-10 bg-slate-900/50" aria-hidden />
                <span className="text-[11px] font-semibold uppercase tracking-[0.32em] text-slate-900/80">
                  {t("categoryShowcases.promoBadge")}
                </span>
              </div>

              <h2 className="font-display text-4xl font-semibold leading-[1.05] tracking-tight text-slate-900 md:text-5xl lg:text-6xl">
                {t("categoryShowcases.promoTitle")}
              </h2>

              <p className="max-w-lg text-base leading-relaxed text-slate-700 md:text-[17px]">
                {t("categoryShowcases.promoSub")}
              </p>

              <ul className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                {[
                  t("categoryShowcases.promoBenefit1"),
                  t("categoryShowcases.promoBenefit2"),
                  t("categoryShowcases.promoBenefit3"),
                ].map((benefit) => (
                  <li
                    key={benefit}
                    className="flex items-start gap-2 rounded-xl bg-white/65 px-3.5 py-2.5 text-[12px] font-medium text-slate-800 shadow-sm ring-1 ring-black/[0.04] backdrop-blur-sm"
                  >
                    <span
                      aria-hidden
                      className="mt-[5px] inline-block h-1.5 w-1.5 shrink-0 rounded-full bg-slate-900"
                    />
                    <span className="leading-snug">{benefit}</span>
                  </li>
                ))}
              </ul>

              <div className="flex flex-wrap gap-3 pt-1">
                <Link
                  to="/shop/eyeglasses"
                  className="inline-flex items-center justify-center rounded-full bg-slate-900 px-7 py-3.5 text-sm font-semibold text-white shadow-md transition hover:bg-slate-800 hover:shadow-lg"
                >
                  {t("categoryShowcases.promoBtnEyeglasses")}
                </Link>
                <Link
                  to="/shop/sunglasses"
                  className="inline-flex items-center justify-center rounded-full border border-slate-900/15 bg-white px-7 py-3.5 text-sm font-semibold text-slate-900 shadow-sm transition hover:border-slate-900/30 hover:shadow-md"
                >
                  {t("categoryShowcases.promoBtnSunglasses")}
                </Link>
              </div>

              <Link
                to="/shop"
                className="group/link inline-flex w-fit items-center gap-1.5 text-sm font-semibold text-slate-900 transition hover:text-slate-700"
              >
                {t("categoryShowcases.promoLink")}
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-300 group-hover/link:translate-x-1 rtl:rotate-180 rtl:group-hover/link:-translate-x-1 rtl:group-hover/link:translate-x-0"
                  aria-hidden
                />
              </Link>
            </div>

            <div className="lg:col-span-7">
              <div className="relative">
                <div className="relative overflow-hidden rounded-[28px] shadow-[0_30px_70px_-18px_rgba(15,23,42,0.4)] ring-1 ring-black/5">
                  <div className="aspect-[4/3] lg:aspect-[5/4]">
                    <img
                      src={familyOffer}
                      alt={t("categoryShowcases.promoImageAlt")}
                      className="h-full w-full object-cover"
                      loading="lazy"
                    />
                  </div>
                  <div
                    className="pointer-events-none absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-black/35 to-transparent"
                    aria-hidden
                  />
                  <div className="pointer-events-none absolute bottom-5 start-5 end-5 flex items-end justify-between gap-3 text-white">
                    <div className="font-display text-lg font-medium leading-tight drop-shadow-md md:text-xl">
                      {t("categoryShowcases.promoImageCaption")}
                    </div>
                  </div>
                </div>

                <div className="absolute -bottom-6 -start-4 hidden rounded-2xl bg-white px-5 py-4 shadow-xl ring-1 ring-black/5 md:flex md:items-center md:gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-slate-900 text-white">
                    <span className="font-display text-base font-bold leading-none">−20%</span>
                  </div>
                  <div className="flex flex-col leading-tight">
                    <span className="text-[10px] font-semibold uppercase tracking-[0.22em] text-slate-500">
                      {t("categoryShowcases.promoCardKicker")}
                    </span>
                    <span className="text-sm font-semibold text-slate-900">
                      {t("categoryShowcases.promoCardLabel")}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2 — Big editorial category cards on rich background */}
      <section className="relative overflow-hidden bg-[#0c1322] py-20 md:py-28">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 opacity-90"
          style={{
            background:
              "radial-gradient(60% 50% at 12% 0%, rgba(255,46,147,0.18) 0%, rgba(255,46,147,0) 60%), radial-gradient(50% 45% at 88% 100%, rgba(80,140,255,0.18) 0%, rgba(80,140,255,0) 65%), radial-gradient(40% 35% at 50% 50%, rgba(255,255,255,0.04) 0%, rgba(255,255,255,0) 70%)",
          }}
        />
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 opacity-[0.06]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,0.35) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.35) 1px, transparent 1px)",
            backgroundSize: "64px 64px",
          }}
        />

        <div className="container relative mx-auto px-4 lg:px-8">
          <div className="mb-12 flex flex-col items-start gap-4 md:mb-16 md:flex-row md:items-end md:justify-between md:gap-8">
            <div className="max-w-2xl">
              <div className="mb-4 flex items-center gap-3">
                <span className="block h-px w-10 bg-white/40" aria-hidden />
                <span className="text-[11px] font-semibold uppercase tracking-[0.32em] text-white/70">
                  {t("categoryShowcases.stripBadge")}
                </span>
              </div>
              <h2 className="font-display text-4xl font-semibold leading-[1.05] tracking-tight text-white md:text-5xl lg:text-[3.25rem]">
                {t("categoryShowcases.stripTitle")}
              </h2>
              <p className="mt-4 max-w-xl text-base leading-relaxed text-white/70 md:text-[17px]">
                {t("categoryShowcases.stripSub")}
              </p>
            </div>
            <Link
              to="/shop"
              className="group/all hidden shrink-0 items-center gap-2 self-end rounded-full border border-white/25 bg-white/5 px-6 py-3 text-xs font-semibold uppercase tracking-[0.22em] text-white backdrop-blur transition hover:border-white/60 hover:bg-white/10 md:inline-flex"
            >
              {t("categoryShowcases.stripAllLink")}
              <ArrowRight
                className="h-4 w-4 transition-transform duration-300 group-hover/all:translate-x-1 rtl:rotate-180 rtl:group-hover/all:-translate-x-1 rtl:group-hover/all:translate-x-0"
                aria-hidden
              />
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
            {strip.map((item, idx) => (
              <Link
                key={item.href + item.label}
                to={item.href}
                className={cn(
                  "group/pill relative aspect-[3/4] overflow-hidden rounded-[28px] ring-1 ring-white/10 shadow-[0_30px_60px_-20px_rgba(0,0,0,0.7)] transition-transform duration-500 ease-out hover:-translate-y-1.5 lg:aspect-[4/5]",
                  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ff2e93] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0c1322]",
                )}
              >
                <img
                  src={item.lifestyle}
                  alt=""
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-out group-hover/pill:scale-110"
                  loading="lazy"
                />

                <div
                  aria-hidden
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/85 via-black/35 to-transparent"
                />
                <div
                  aria-hidden
                  className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover/pill:opacity-100"
                  style={{
                    background:
                      "linear-gradient(180deg, rgba(255,46,147,0) 30%, rgba(255,46,147,0.18) 100%)",
                  }}
                />

                <div className="absolute start-5 top-5 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-white/85 text-[11px] font-semibold text-slate-900 shadow-md backdrop-blur">
                  {String(idx + 1).padStart(2, "0")}
                </div>

                <div className="absolute inset-x-5 bottom-5 z-10 flex items-end justify-between gap-3">
                  <div className="flex flex-col gap-1.5 text-white">
                    <span className="text-[10px] font-semibold uppercase tracking-[0.28em] text-white/75">
                      {item.kicker}
                    </span>
                    <span className="font-display text-2xl font-semibold leading-tight drop-shadow-md md:text-[1.6rem]">
                      {item.label}
                    </span>
                  </div>
                  <span
                    aria-hidden
                    className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-white/40 bg-white/10 text-white backdrop-blur transition-all duration-500 group-hover/pill:border-[#ff2e93] group-hover/pill:bg-[#ff2e93] group-hover/pill:shadow-[0_0_24px_rgba(255,46,147,0.6)]"
                  >
                    <ArrowRight className="h-4 w-4 transition-transform duration-500 group-hover/pill:translate-x-0.5 rtl:rotate-180 rtl:group-hover/pill:-translate-x-0.5 rtl:group-hover/pill:translate-x-0" />
                  </span>
                </div>
              </Link>
            ))}
          </div>

          <Link
            to="/shop"
            className="group/all mt-10 inline-flex w-full items-center justify-center gap-2 rounded-full border border-white/25 bg-white/5 px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.22em] text-white backdrop-blur transition hover:border-white/60 hover:bg-white/10 md:hidden"
          >
            {t("categoryShowcases.stripAllLink")}
            <ArrowRight
              className="h-4 w-4 transition-transform duration-300 group-hover/all:translate-x-1 rtl:rotate-180 rtl:group-hover/all:-translate-x-1 rtl:group-hover/all:translate-x-0"
              aria-hidden
            />
          </Link>
        </div>
      </section>

      {/* 3 — Editorial row: large lifestyle storytelling cards */}
      <section className="relative overflow-hidden bg-gradient-to-b from-[#fbf6f1] via-[#fbeef0] to-[#f5e3e7] py-20 md:py-28">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(55% 45% at 12% 0%, rgba(255,46,147,0.12) 0%, rgba(255,46,147,0) 60%), radial-gradient(45% 40% at 90% 100%, rgba(255,200,160,0.25) 0%, rgba(255,200,160,0) 65%)",
          }}
        />
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 opacity-[0.05]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(15,23,42,0.55) 1px, transparent 1px), linear-gradient(90deg, rgba(15,23,42,0.55) 1px, transparent 1px)",
            backgroundSize: "72px 72px",
          }}
        />

        <div className="container relative mx-auto px-4 lg:px-8">
          <div className="mb-12 flex flex-col gap-4 md:mb-16 md:flex-row md:items-end md:justify-between md:gap-8">
            <div className="max-w-2xl">
              <div className="mb-4 flex items-center gap-3">
                <span className="block h-px w-10 bg-slate-900/40" aria-hidden />
                <span className="text-[11px] font-semibold uppercase tracking-[0.32em] text-slate-800">
                  {t("categoryShowcases.editorialBadge")}
                </span>
              </div>
              <h2 className="font-display text-4xl font-semibold leading-[1.05] tracking-tight text-slate-900 md:text-5xl lg:text-[3.25rem]">
                {t("categoryShowcases.editorialTitle")}
              </h2>
            </div>
            <p className="max-w-md text-base leading-relaxed text-slate-700 md:text-[17px]">
              {t("categoryShowcases.editorialSub")}
            </p>
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-3 md:gap-6">
          {editorial.map((card, idx) => (
            <Link
              key={card.title}
              to={card.href}
              className={cn(
                "group/ed relative aspect-[3/4] overflow-hidden rounded-[28px] ring-1 ring-black/5 shadow-[0_24px_60px_-18px_rgba(15,23,42,0.45)] transition-transform duration-500 ease-out hover:-translate-y-1.5 lg:aspect-[4/5]",
                "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2",
              )}
            >
              <img
                src={card.lifestyle}
                alt=""
                className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-out group-hover/ed:scale-105"
                loading="lazy"
              />

              <div
                aria-hidden
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent"
              />

              <span className="absolute start-5 top-5 z-10 inline-flex items-center rounded-full bg-white/85 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-slate-900 shadow-md backdrop-blur">
                {String(idx + 1).padStart(2, "0")} · {card.kicker}
              </span>

              <div className="pointer-events-none absolute inset-x-6 bottom-6 z-10 flex flex-col gap-4 md:inset-x-8 md:bottom-8">
                <h3 className="font-display text-2xl font-semibold leading-[1.1] tracking-tight text-white drop-shadow-md md:text-[1.85rem] lg:text-[2.05rem]">
                  {card.title}
                </h3>
                <span className="pointer-events-auto inline-flex w-fit items-center gap-2 rounded-full bg-white px-5 py-2.5 text-xs font-semibold text-slate-900 shadow-lg transition-all duration-500 group-hover/ed:bg-slate-900 group-hover/ed:text-white md:text-sm">
                  {card.cta}
                  <ArrowRight
                    className="h-3.5 w-3.5 transition-transform duration-500 group-hover/ed:translate-x-1 rtl:rotate-180 rtl:group-hover/ed:-translate-x-1 rtl:group-hover/ed:translate-x-0"
                    aria-hidden
                  />
                </span>
              </div>
            </Link>
          ))}
          </div>
        </div>
      </section>
    </div>
  );
}
