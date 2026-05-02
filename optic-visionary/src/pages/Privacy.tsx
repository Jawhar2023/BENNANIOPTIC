import { motion } from "framer-motion";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Card, CardContent } from "@/components/ui/card";
import { Shield } from "lucide-react";
import { useTranslation } from "@/hooks/useTranslation";
import { siteMessages } from "@/locales/siteMessages";

const Privacy = () => {
  const { t, lang } = useTranslation();
  const sections = siteMessages[lang].legal.privacySections;

  return (
    <div className="min-h-screen">
      <Navbar forceDarkText />
      <main className="pt-20">
        <section className="bg-gradient-to-br from-primary/10 via-background to-secondary/50 py-16">
          <div className="container mx-auto px-4 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-center max-w-3xl mx-auto"
            >
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 mb-6">
                <Shield className="w-8 h-8 text-primary" />
              </div>
              <h1 className="text-4xl md:text-5xl font-display font-bold mb-4">{t("legal.privacyTitle")}</h1>
              <p className="text-muted-foreground text-lg">
                {t("legal.lastUpdated")} : {t("legal.dateLine")}
              </p>
            </motion.div>
          </div>
        </section>

        <section className="py-16">
          <div className="container mx-auto px-4 lg:px-8 max-w-4xl">
            <Card>
              <CardContent className="p-8 space-y-8">
                {sections.map((section, i) => (
                  <div key={i}>
                    <h2 className="text-2xl font-bold mb-4">{section.title}</h2>
                    <p className="text-muted-foreground leading-relaxed whitespace-pre-line">{section.body}</p>
                  </div>
                ))}
                <div className="pt-4 border-t border-border">
                  <p className="text-muted-foreground leading-relaxed">
                    <strong>{t("legal.emailLabel")}:</strong> {t("legal.contactEmail")}
                    <br />
                    <strong>{t("legal.phoneLabel")}:</strong> {t("legal.contactPhone")}
                    <br />
                    <strong>{t("legal.addressLabel")}:</strong> {t("legal.contactAddress")}
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default Privacy;
