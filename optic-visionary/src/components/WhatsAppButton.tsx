import { useState, useRef, useEffect } from "react";
import { Facebook, X, Instagram } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const FACEBOOK_URL = "https://www.facebook.com/p/Spectro-Vision--61575250482327/";
const WHATSAPP_URL = "https://wa.me/21670036771";
/** Replace with your store’s Instagram profile URL */
const INSTAGRAM_URL = "https://www.instagram.com/";

const fabBase =
  "flex h-14 w-14 shrink-0 items-center justify-center rounded-full text-white shadow-lg transition-transform focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-transparent";

const whatsappGlow =
  "shadow-[0_0_22px_rgba(37,211,102,0.75),0_4px_14px_rgba(0,0,0,0.35)] ring-2 ring-[#25D366]/40";

function WhatsAppGlyph({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.435 9.884-9.881 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
    </svg>
  );
}

export function WhatsAppButton() {
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    };
    if (isOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    }
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [isOpen]);

  const stackVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.07, delayChildren: 0.05 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 16, scale: 0.85 },
    show: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: { type: "spring" as const, stiffness: 400, damping: 28 },
    },
  };

  return (
    <div
      ref={containerRef}
      className="fixed bottom-6 right-6 z-50 flex flex-col items-center gap-3"
    >
      <AnimatePresence>
        {isOpen && (
          <motion.div
            key="stack"
            variants={stackVariants}
            initial="hidden"
            animate="show"
            exit="hidden"
            className="flex flex-col items-center gap-3"
          >
            <motion.a
              variants={itemVariants}
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              className={`${fabBase} bg-gradient-to-br from-[#f09433] via-[#dc2743] to-[#bc1888] hover:scale-105 active:scale-95 focus-visible:ring-pink-500`}
            >
              <Instagram className="h-7 w-7" strokeWidth={1.75} />
            </motion.a>

            <motion.a
              variants={itemVariants}
              href={FACEBOOK_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Facebook"
              className={`${fabBase} bg-[#1877F2] hover:scale-105 active:scale-95 focus-visible:ring-[#1877F2] shadow-[0_4px_14px_rgba(24,119,242,0.45)]`}
            >
              <Facebook className="h-7 w-7" fill="currentColor" strokeWidth={0} />
            </motion.a>

            <motion.a
              variants={itemVariants}
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="WhatsApp"
              className={`${fabBase} bg-[#25D366] hover:scale-105 active:scale-95 focus-visible:ring-[#25D366] ${whatsappGlow}`}
            >
              <WhatsAppGlyph className="h-7 w-7" />
            </motion.a>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.button
        type="button"
        aria-label={isOpen ? "Close contact menu" : "Open contact menu"}
        aria-expanded={isOpen}
        onClick={() => setIsOpen((prev) => !prev)}
        className={`${fabBase} ${
          isOpen
            ? `bg-[#25D366] ${whatsappGlow}`
            : "bg-[#25D366] shadow-[0_4px_20px_rgba(0,0,0,0.35)] focus-visible:ring-[#25D366]"
        }`}
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ type: "spring", stiffness: 260, damping: 20 }}
        whileHover={{ scale: 1.06 }}
        whileTap={{ scale: 0.94 }}
      >
        {isOpen ? (
          <X className="h-7 w-7" strokeWidth={2.25} />
        ) : (
          <motion.span
            animate={{ scale: [1, 1.08, 1] }}
            transition={{ duration: 1.6, repeat: Infinity, repeatDelay: 1.2 }}
          >
            <WhatsAppGlyph className="h-7 w-7" />
          </motion.span>
        )}
      </motion.button>
    </div>
  );
}
