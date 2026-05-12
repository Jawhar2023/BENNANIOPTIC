import { useEffect, useMemo } from "react";
import { motion } from "framer-motion";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { MapPin, Phone, Mail, Clock, MessageCircle, Facebook, Instagram, ExternalLink, Calendar } from "lucide-react";
import { useTranslation } from "@/hooks/useTranslation";
import {
  EMAIL,
  FACEBOOK_URL,
  INSTAGRAM_URL,
  MAPS_URL,
  PHONE_DISPLAY,
  PHONE_DISPLAY_COMPACT,
  PHONE_E164,
  WHATSAPP_URL,
} from "@/lib/siteInfo";
const CALENDLY_URL = "https://calendly.com/jawharchahed49/new-meeting-1?hide_landing_page_details=1&hide_gdpr_banner=1";

const Contact = () => {
  const { t } = useTranslation();

  const contactItems = useMemo(
    () => [
      {
        icon: Phone,
        label: t("contact.labelPhone"),
        value: PHONE_DISPLAY_COMPACT,
        href: `tel:+${PHONE_E164}`,
        iconClass: "text-primary",
      },
      {
        icon: MessageCircle,
        label: t("contact.labelWhatsapp"),
        value: PHONE_DISPLAY,
        href: WHATSAPP_URL,
        iconClass: "text-[#25D366]",
      },
      {
        icon: Mail,
        label: t("contact.labelEmail"),
        value: EMAIL,
        href: `mailto:${EMAIL}`,
        iconClass: "text-primary",
      },
      {
        icon: Facebook,
        label: t("contact.labelFacebook"),
        value: t("contact.valueFacebook"),
        href: FACEBOOK_URL,
        iconClass: "text-[#1877F2]",
      },
      {
        icon: Instagram,
        label: t("contact.labelInstagram"),
        value: t("contact.valueInstagram"),
        href: INSTAGRAM_URL,
        iconClass: "text-[#E1306C]",
      },
      {
        icon: MapPin,
        label: t("contact.labelAddress"),
        value: t("about.addressValue"),
        href: MAPS_URL,
        linkText: t("contact.directions"),
        iconClass: "text-primary",
      },
      {
        icon: Clock,
        label: t("contact.labelHours"),
        value: t("contact.hoursValue"),
        iconClass: "text-primary",
      },
    ],
    [t],
  );

  useEffect(() => {
    const head = document.querySelector("head");
    const script = document.createElement("script");
    script.setAttribute("src", "https://assets.calendly.com/assets/external/widget.js");
    script.setAttribute("async", "true");
    head?.appendChild(script);
    return () => {
      if (head?.contains(script)) head.removeChild(script);
    };
  }, []);

  return (
    <div className="min-h-screen bg-white">
      <Navbar forceDarkText />
      <main className="pt-20 bg-white">
        <div className="container mx-auto px-4 lg:px-8 py-12">
          <div className="grid lg:grid-cols-2 gap-10 lg:gap-14">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
              className="space-y-4"
            >
              <h2 className="text-2xl font-display font-bold text-gray-900 mb-6">{t("contact.infoTitle")}</h2>
              {contactItems.map((item, i) => (
                <motion.div
                  key={item.label}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: i * 0.05 }}
                  className="flex items-start gap-4 p-4 rounded-xl bg-gray-50 border border-gray-100 text-gray-900"
                >
                  <div className={`flex-shrink-0 ${item.iconClass}`}>
                    <item.icon className="w-6 h-6" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-medium text-gray-500">{item.label}</p>
                    {item.href ? (
                      <>
                        <a
                          href={item.href}
                          target={item.href.startsWith("http") ? "_blank" : undefined}
                          rel={item.href.startsWith("http") ? "noopener noreferrer" : undefined}
                          className="text-gray-900 font-medium hover:underline break-all"
                        >
                          {item.value}
                        </a>
                        {"linkText" in item && item.linkText && (
                          <a
                            href={item.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="mt-1 inline-flex items-center gap-1 text-sm text-primary hover:underline"
                          >
                            {item.linkText}
                            <ExternalLink className="w-3.5 h-3.5" />
                          </a>
                        )}
                      </>
                    ) : (
                      <p className="text-gray-900 font-medium whitespace-pre-line">{item.value}</p>
                    )}
                  </div>
                </motion.div>
              ))}
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
              className="space-y-4"
            >
              <h2 className="text-2xl font-display font-bold text-gray-900 mb-2">{t("contact.appointmentTitle")}</h2>
              <div className="rounded-xl border-2 border-primary/40 bg-white p-6 shadow-sm">
                <div className="flex items-center gap-2 mb-2">
                  <Calendar className="w-5 h-5 text-primary" />
                  <span className="font-semibold text-gray-900">{t("contact.onlineBooking")}</span>
                </div>
                <p className="text-sm text-gray-500 mb-1">{t("contact.chooseSlot")}</p>
                <p className="text-sm text-gray-600 mb-6">{t("contact.bookingBody")}</p>
                <div
                  className="calendly-inline-widget rounded-lg overflow-hidden bg-white"
                  data-url={CALENDLY_URL}
                  style={{ minWidth: "100%", height: "700px" }}
                />
              </div>
              <p className="text-sm text-gray-600">
                {t("contact.emergencyIntro")}{" "}
                <a href={`tel:+${PHONE_E164}`} className="font-semibold text-primary hover:underline">
                  {PHONE_DISPLAY_COMPACT}
                </a>
              </p>
            </motion.div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default Contact;
