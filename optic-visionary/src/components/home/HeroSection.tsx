import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowRight, Play, Pause } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useRef, useState } from "react";
import { Link } from "react-router-dom";
import { useTranslation } from "@/hooks/useTranslation";
import heroBg from "@/assets/hero-bg.jpg";
import heroVideo from "@/video/Woman_wearing_glasses_studio_cf12d5af41.mp4";

const HERO_VIDEO_URL = heroVideo;

const textVariants = {
  hidden: { opacity: 0, y: 50 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: i * 0.15,
      duration: 0.8,
      ease: "easeOut" as const,
    },
  }),
};

const letterVariants = {
  hidden: { opacity: 0, y: 100, rotateX: -90 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    rotateX: 0,
    transition: {
      delay: 0.3 + i * 0.05,
      duration: 0.8,
      ease: "easeOut" as const,
    },
  }),
};

const floatingCardVariants = {
  hidden: { opacity: 0, x: 100, scale: 0.9 },
  visible: {
    opacity: 1,
    x: 0,
    scale: 1,
    transition: {
      delay: 1,
      duration: 1,
      ease: "easeOut" as const,
    },
  },
};

export function HeroSection() {
  const { t, lang } = useTranslation();
  const isAr = lang === "ar";
  const containerRef = useRef<HTMLDivElement>(null);
  const [isVideoPlaying, setIsVideoPlaying] = useState(true);
  const videoRef = useRef<HTMLVideoElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 0.5], [1, 1.1]);

  const title = t("hero.title1");
  const subtitle = t("hero.title2");

  const toggleVideo = () => {
    if (videoRef.current) {
      if (isVideoPlaying) {
        videoRef.current.pause();
      } else {
        videoRef.current.play();
      }
      setIsVideoPlaying(!isVideoPlaying);
    }
  };

  return (
    <section ref={containerRef} className="hero-section">
      {/* Video Background with Parallax */}
      <motion.div
        style={{ y, scale }}
        className="absolute inset-0"
      >
        <video
          ref={videoRef}
          autoPlay
          muted
          loop
          playsInline
          className="w-full h-full object-cover"
          poster={heroBg}
        >
          <source src={HERO_VIDEO_URL} type="video/mp4" />
        </video>

        {/* Animated Gradient Overlay */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.5 }}
          className="absolute inset-0 bg-gradient-to-r from-[hsl(160,30%,5%)] via-[hsl(160,30%,5%,0.7)] to-transparent"
        />
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.5, delay: 0.3 }}
          className="absolute inset-0 bg-gradient-to-t from-[hsl(160,30%,5%)] via-transparent to-transparent"
        />
      </motion.div>

      {/* Video Control Button */}
      <motion.button
        initial={{ opacity: 0, scale: 0 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 1.5, duration: 0.5 }}
        onClick={toggleVideo}
        className="absolute bottom-8 right-8 z-20 w-12 h-12 rounded-full bg-primary/20 backdrop-blur-sm border border-primary/30 flex items-center justify-center text-primary-foreground hover:bg-primary/40 transition-all duration-300"
      >
        {isVideoPlaying ? <Pause className="w-5 h-5" /> : <Play className="w-5 h-5 ml-0.5" />}
      </motion.button>

      {/* Content */}
      <motion.div
        style={{ opacity }}
        className="relative container mx-auto px-4 lg:px-8 min-h-screen flex items-center"
      >
        <div className="w-full pt-20 flex items-start">
          {/* Main Content */}
          <div className="max-w-xl">
            {/* Letter-by-letter breaks Arabic cursive; Arabic uses whole-line animation + RTL */}
            {isAr ? (
              <>
                <div className="overflow-hidden" dir="rtl" lang="ar">
                  <motion.h1
                    custom={0}
                    variants={textVariants}
                    initial="hidden"
                    animate="visible"
                    className="hero-title hero-title-ar leading-tight block"
                  >
                    {title}
                  </motion.h1>
                </div>
                <div className="overflow-hidden" dir="rtl" lang="ar">
                  <motion.h1
                    custom={1}
                    variants={textVariants}
                    initial="hidden"
                    animate="visible"
                    className="hero-title hero-title-ar leading-tight block gradient-text"
                  >
                    {subtitle}
                  </motion.h1>
                </div>
              </>
            ) : (
              <>
                <div className="overflow-hidden">
                  <h1 className="hero-title leading-tight flex flex-wrap">
                    {title.split("").map((letter, i) => (
                      <motion.span
                        key={i}
                        custom={i}
                        variants={letterVariants}
                        initial="hidden"
                        animate="visible"
                        className="inline-block"
                      >
                        {letter}
                      </motion.span>
                    ))}
                  </h1>
                </div>

                <div className="overflow-hidden">
                  <h1 className="hero-title leading-tight flex flex-wrap">
                    {subtitle.split("").map((letter, i) => (
                      <motion.span
                        key={i}
                        custom={i + title.length}
                        variants={letterVariants}
                        initial="hidden"
                        animate="visible"
                        className="inline-block gradient-text"
                      >
                        {letter}
                      </motion.span>
                    ))}
                  </h1>
                </div>
              </>
            )}

            <motion.p
              custom={2}
              variants={textVariants}
              initial="hidden"
              animate="visible"
              dir={isAr ? "rtl" : "ltr"}
              lang={isAr ? "ar" : undefined}
              className={`hero-subtitle mt-6 max-w-md ${isAr ? "hero-subtitle-ar" : ""}`}
            >
              {t("hero.description")}
            </motion.p>

            <motion.div
              custom={3}
              variants={textVariants}
              initial="hidden"
              animate="visible"
              className="flex flex-wrap gap-4 mt-8"
            >
              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Link to="/shop">
                  <Button className="btn-hero group">
                    {t("hero.btnNew")}
                    <motion.span
                      initial={{ x: 0 }}
                      whileHover={{ x: 5 }}
                      className="inline-block ml-2"
                    >
                      <ArrowRight className="w-4 h-4" />
                    </motion.span>
                  </Button>
                </Link>
              </motion.div>

              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Link to="/shop">
                  <Button className="btn-hero-outline">{t("hero.btnCollection")}</Button>
                </Link>
              </motion.div>
            </motion.div>

            {/* Animated Stats */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.2, duration: 0.8 }}
              className="flex gap-8 mt-12"
            >
              {[
                { value: "500+", label: "Clients satisfaits" },
                { value: "50+", label: "Modèles" },
                { value: "5.0", label: "Note Google" },
              ].map((stat, i) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 1.4 + i * 0.1, duration: 0.6 }}
                  className="text-center"
                >
                  <motion.p
                    className="text-2xl md:text-3xl font-bold text-primary"
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: 1.5 + i * 0.1, type: "spring", stiffness: 200 }}
                  >
                    {stat.value}
                  </motion.p>
                  <p className="text-sm text-primary-foreground/60 mt-1">{stat.label}</p>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>
      </motion.div>

      {/* Animated Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <motion.div
          className="w-6 h-10 rounded-full border-2 border-primary-foreground/30 flex justify-center pt-2"
          animate={{ borderColor: ["rgba(255,255,255,0.3)", "rgba(255,255,255,0.6)", "rgba(255,255,255,0.3)"] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <motion.div
            animate={{ y: [0, 12, 0], opacity: [1, 0.5, 1] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
            className="w-1.5 h-1.5 rounded-full bg-primary-foreground/70"
          />
        </motion.div>
        <motion.p
          animate={{ opacity: [0.5, 1, 0.5] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="text-xs text-primary-foreground/50 mt-2 text-center"
        >
          {t("hero.scroll")}
        </motion.p>
      </motion.div>
    </section>
  );
}
