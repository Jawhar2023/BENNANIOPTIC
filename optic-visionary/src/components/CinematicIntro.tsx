import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useTranslation } from "@/hooks/useTranslation";

export default function CinematicIntro({
  onComplete,
}: {
  onComplete: () => void;
}) {
  const { t } = useTranslation();
  const [show, setShow] = useState(true);
  const [focus, setFocus] = useState(false);

  useEffect(() => {
    // simulate camera focusing add cinematik intro
    setTimeout(() => setFocus(true), 1800);

    const timer = setTimeout(() => {
      setShow(false);
      setTimeout(onComplete, 700);
    }, 5200);

    return () => clearTimeout(timer);
  }, [onComplete]);

  const handleSkip = () => {
    setShow(false);
    setTimeout(onComplete, 700);
  };

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.7 }}
          className="fixed inset-0 z-[100] flex items-center justify-center overflow-hidden"
          style={{
            background:
              "radial-gradient(circle at center, #0a5f6d 0%, #064a54 60%, #000 100%)",
          }}
        >
          {/* CAMERA BLUR → SHARP */}
          <motion.div
            animate={{
              filter: focus ? "blur(0px)" : "blur(18px)",
              scale: focus ? 1 : 1.08,
            }}
            transition={{ duration: 1.4, ease: "easeOut" }}
            className="absolute inset-0"
          />

          {/* SCAN LIGHT */}
          <motion.div
            initial={{ x: "-120%" }}
            animate={{ x: "220%" }}
            transition={{ duration: 2.5, ease: "easeInOut" }}
            className="absolute inset-y-0 w-44 blur-3xl"
            style={{ backgroundColor: "rgba(11, 135, 155, 0.2)" }}
          />

          {/* GLASSES WITH REFRACTION */}
          <div className="relative flex items-center justify-center">
            {/* LEFT LENS */}
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.8, duration: 1 }}
              className="absolute w-[90px] h-[90px] rounded-full border-2"
              style={{
                borderColor: "#0B879B",
                backdropFilter: "blur(8px) brightness(1.2)",
                boxShadow: "0 0 25px rgba(11, 135, 155, 0.6)",
              }}
            />

            {/* RIGHT LENS */}
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.8, duration: 1 }}
              className="absolute w-[90px] h-[90px] rounded-full border-2 translate-x-[120px]"
              style={{
                borderColor: "#0B879B",
                backdropFilter: "blur(8px) brightness(1.2)",
                boxShadow: "0 0 25px rgba(11, 135, 155, 0.6)",
              }}
            />

            {/* BRIDGE */}
            <motion.div
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ delay: 1.1, duration: 0.6 }}
              className="absolute w-[40px] h-[2px]"
              style={{ backgroundColor: "#0B879B" }}
            />
          </div>

          {/* BRAND TEXT */}
          <div className="text-center relative z-10 mt-48">
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{
                opacity: 1,
                y: 0,
              }}
              transition={{ delay: 2.2, duration: 0.9 }}
              className="text-5xl md:text-7xl font-semibold tracking-[0.3em]"
              style={{
                color: "#0B879B",
                textShadow: "0 0 30px rgba(11, 135, 155, 0.9)",
              }}
            >
              SPECTRO VISION +
            </motion.h1>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 2.8 }}
              className="mt-4 text-xs uppercase tracking-[0.6em]"
              style={{ color: "rgba(11, 135, 155, 0.7)" }}
            >
              {t("cinematic.tagline")}
            </motion.p>
          </div>

          {/* FOCUS FLASH */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: focus ? [0, 0.5, 0] : 0 }}
            transition={{ duration: 0.8 }}
            className="absolute inset-0 blur-2xl"
            style={{ backgroundColor: "#0B879B" }}
          />

          {/* SKIP */}
          <motion.button
            onClick={handleSkip}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 2 }}
            className="absolute bottom-10 right-10 text-xs uppercase tracking-widest px-4 py-2 rounded-full transition-colors hover:opacity-100"
            style={{
              color: "rgba(11, 135, 155, 0.7)",
              borderColor: "rgba(11, 135, 155, 0.3)",
            }}
          >
            {t("cinematic.skip")}
          </motion.button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
