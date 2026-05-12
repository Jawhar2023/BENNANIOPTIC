import { motion, useScroll, useTransform, useInView } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { useMemo, useRef } from "react";
import { Link } from "react-router-dom";
import { useTranslation } from "@/hooks/useTranslation";
import { cn } from "@/lib/utils";
import menCategory from "@/assets/men-category.jpg";
import womenCategory from "@/assets/women-category.jpg";
import productMen from "@/assets/product-1.jpg";
import productWomen from "@/assets/product-2.jpg";

type CategoryCard = {
  id: number;
  name: string;
  description: string;
  lifestyleImage: string;
  productImage: string;
  href: string;
};

export function CategorySection() {
  const { t } = useTranslation();
  const categories = useMemo<CategoryCard[]>(
    () => [
      {
        id: 1,
        name: t("category.menName"),
        description: t("category.menDesc"),
        lifestyleImage: menCategory,
        productImage: productMen,
        href: "/shop/men",
      },
      {
        id: 2,
        name: t("category.womenName"),
        description: t("category.womenDesc"),
        lifestyleImage: womenCategory,
        productImage: productWomen,
        href: "/shop/women",
      },
    ],
    [t],
  );

  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { once: true, margin: "-100px" });

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const x1 = useTransform(scrollYProgress, [0, 1], ["-3%", "3%"]);
  const x2 = useTransform(scrollYProgress, [0, 1], ["3%", "-3%"]);

  return (
    <section ref={containerRef} className="overflow-hidden bg-background py-24">
      <div className="container mx-auto px-4 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="mb-16 text-center"
        >
          <motion.span
            initial={{ opacity: 0, scale: 0.8 }}
            animate={isInView ? { opacity: 1, scale: 1 } : {}}
            transition={{ delay: 0.2 }}
            className="text-sm font-medium uppercase tracking-widest text-primary"
          >
            {t("category.badge")}
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.3, duration: 0.8 }}
            className="section-title mt-4 text-foreground"
          >
            {t("category.title")}
          </motion.h2>
        </motion.div>

        <div className="grid gap-4 md:grid-cols-2 md:gap-6 lg:gap-8">
          {categories.map((category, index) => (
            <motion.div
              key={category.id}
              style={{ x: index === 0 ? x1 : x2 }}
              initial={{ opacity: 0, y: 48 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.75, delay: index * 0.12 }}
            >
              <Link
                to={category.href}
                className={cn(
                  "group/card relative block aspect-[3/4] cursor-pointer overflow-hidden rounded-2xl shadow-[0_20px_50px_-12px_rgba(0,0,0,0.35)] ring-1 ring-black/5 transition-shadow duration-500",
                  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background",
                  "hover:shadow-[0_28px_60px_-12px_rgba(0,0,0,0.45)]",
                )}
              >
                {/* Lifestyle (default — editorial portrait) */}
                <img
                  src={category.lifestyleImage}
                  alt={category.name}
                  className="absolute inset-0 h-full w-full object-cover transition-all duration-500 ease-out group-hover/card:scale-105 group-hover/card:opacity-0 group-focus-within/card:scale-105 group-focus-within/card:opacity-0"
                  loading="lazy"
                />

                {/* Product-only layer (hover / focus — clean product on studio tone) */}
                <div
                  className={cn(
                    "absolute inset-0 flex items-center justify-center bg-[#ebe8e4]",
                    "opacity-0 transition-opacity duration-500 ease-out",
                    "group-hover/card:opacity-100 group-focus-within/card:opacity-100",
                  )}
                >
                  <div className="relative flex h-full w-full items-center justify-center px-6 pt-4 pb-20">
                    <div
                      className="pointer-events-none absolute bottom-[22%] left-1/2 h-8 w-[42%] max-w-[220px] -translate-x-1/2 rounded-[100%] bg-black/[0.12] blur-2xl"
                      aria-hidden
                    />
                    <img
                      src={category.productImage}
                      alt=""
                      className="relative z-10 max-h-[56%] w-[90%] object-contain object-center drop-shadow-[0_24px_40px_rgba(0,0,0,0.18)] transition-transform duration-500 ease-out group-hover/card:scale-[1.03] group-focus-within/card:scale-[1.03]"
                      loading="lazy"
                      aria-hidden
                    />
                    {/* Centered name plate */}
                    <div className="absolute bottom-[14%] left-1/2 z-20 w-[88%] max-w-xs -translate-x-1/2 translate-y-2 opacity-0 transition-all duration-500 ease-out group-hover/card:translate-y-0 group-hover/card:opacity-100 group-focus-within/card:translate-y-0 group-focus-within/card:opacity-100">
                      <div className="rounded-sm bg-white/95 px-6 py-3 text-center shadow-[0_12px_40px_rgba(0,0,0,0.12)] backdrop-blur-sm">
                        <span className="font-display text-sm font-bold uppercase tracking-[0.28em] text-neutral-900 md:text-base">
                          {category.name}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Bottom title on lifestyle (bold caps over image) */}
                <div
                  className={cn(
                    "pointer-events-none absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-black/80 via-black/35 to-transparent p-8 pb-10 transition-opacity duration-500",
                    "group-hover/card:opacity-0 group-focus-within/card:opacity-0",
                  )}
                >
                  <h3 className="text-center font-display text-3xl font-bold uppercase tracking-[0.12em] text-white drop-shadow-md md:text-4xl lg:text-5xl">
                    {category.name}
                  </h3>
                  <p className="mt-3 text-center text-sm text-white/85">{category.description}</p>
                  <p className="mt-6 flex items-center justify-center gap-2 text-xs font-semibold uppercase tracking-widest text-white/90">
                    {t("category.explore")}
                    <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover/card:translate-x-1 group-focus-within/card:translate-x-1" />
                  </p>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
