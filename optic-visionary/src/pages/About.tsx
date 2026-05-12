import { motion } from "framer-motion";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Eye, Award, Users, Heart, MapPin, Clock, Phone, Mail } from "lucide-react";
import storeImage from "@/assets/about-store.png";
import { useTranslation } from "@/hooks/useTranslation";
import { EMAIL, MAPS_EMBED_URL, MAPS_URL, PHONE_DISPLAY, PHONE_E164 } from "@/lib/siteInfo";

const About = () => {
  const { t } = useTranslation();

  const values = [
    {
      icon: Award,
      title: t("about.v1Title"),
      description: t("about.v1Desc"),
    },
    {
      icon: Users,
      title: t("about.v2Title"),
      description: t("about.v2Desc"),
    },
    {
      icon: Heart,
      title: t("about.v3Title"),
      description: t("about.v3Desc"),
    },
  ];

  const stats = [
    { label: t("about.statYears"), value: "15+" },
    { label: t("about.statClients"), value: "10 000+" },
    { label: t("about.statModels"), value: "500+" },
    { label: t("about.statExperts"), value: "12+" },
  ];

  return (
    <div className="min-h-screen">
      <Navbar forceDarkText />
      <main className="pt-20">
        <section className="bg-gradient-to-br from-primary/10 via-background to-secondary/50 py-20">
          <div className="container mx-auto px-4 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-center max-w-3xl mx-auto"
            >
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 mb-6">
                <Eye className="w-8 h-8 text-primary" />
              </div>
              <h1 className="text-4xl md:text-5xl font-display font-bold mb-6">{t("about.heroTitle")}</h1>
              <p className="text-muted-foreground text-lg leading-relaxed">{t("about.heroLead")}</p>
            </motion.div>
          </div>
        </section>

        <section className="py-16 border-b">
          <div className="container mx-auto px-4 lg:px-8">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              {stats.map((stat, index) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className="text-center"
                >
                  <div className="text-4xl md:text-5xl font-bold text-primary mb-2">{stat.value}</div>
                  <div className="text-sm text-muted-foreground">{stat.label}</div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        <section className="py-16">
          <div className="container mx-auto px-4 lg:px-8">
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6 }}
              >
                <h2 className="text-3xl md:text-4xl font-display font-bold mb-6">{t("about.storyTitle")}</h2>
                <div className="space-y-4 text-muted-foreground leading-relaxed">
                  <p>{t("about.storyP1")}</p>
                  <p>{t("about.storyP2")}</p>
                  <p>{t("about.storyP3")}</p>
                </div>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6 }}
                className="relative"
              >
                <img
                  src={storeImage}
                  alt={t("about.storeAlt")}
                  className="aspect-[3/4] w-full max-h-[min(640px,70vh)] rounded-2xl object-cover object-center shadow-xl md:max-h-none md:aspect-[4/5]"
                />
              </motion.div>
            </div>
          </div>
        </section>

        <section className="py-16 bg-muted/50">
          <div className="container mx-auto px-4 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-center mb-12"
            >
              <h2 className="text-3xl md:text-4xl font-display font-bold mb-4">{t("about.valuesTitle")}</h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">{t("about.valuesLead")}</p>
            </motion.div>
            <div className="grid md:grid-cols-3 gap-8">
              {values.map((value, index) => (
                <motion.div
                  key={value.title}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                >
                  <Card className="h-full">
                    <CardHeader>
                      <div className="inline-flex items-center justify-center w-12 h-12 rounded-lg bg-primary/10 mb-4">
                        <value.icon className="w-6 h-6 text-primary" />
                      </div>
                      <CardTitle>{value.title}</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <CardDescription className="text-base">{value.description}</CardDescription>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        <section className="py-16">
          <div className="container mx-auto px-4 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-center mb-12"
            >
              <h2 className="text-3xl md:text-4xl font-display font-bold mb-4">{t("about.visitTitle")}</h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">{t("about.visitLead")}</p>
            </motion.div>
            <div className="max-w-4xl mx-auto">
              <Card>
                <CardContent className="p-8">
                  <div className="grid md:grid-cols-2 gap-8">
                    <div className="space-y-6">
                      <div className="flex items-start gap-4">
                        <MapPin className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
                        <div>
                          <h3 className="font-semibold mb-1">{t("about.addressLabel")}</h3>
                          <p className="text-muted-foreground">{t("about.addressValue")}</p>
                          <a
                            href={MAPS_URL}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-sm text-primary hover:underline inline-flex items-center gap-1 mt-1"
                          >
                            {t("about.directions")}
                          </a>
                        </div>
                      </div>
                      <div className="flex items-start gap-4">
                        <Phone className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
                        <div>
                          <h3 className="font-semibold mb-1">{t("about.phoneLabel")}</h3>
                          <p className="text-muted-foreground">
                            <a href={`tel:+${PHONE_E164}`} className="hover:text-primary">
                              {PHONE_DISPLAY}
                            </a>
                          </p>
                        </div>
                      </div>
                      <div className="flex items-start gap-4">
                        <Mail className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
                        <div>
                          <h3 className="font-semibold mb-1">{t("about.emailLabel")}</h3>
                          <p className="text-muted-foreground">
                            <a href={`mailto:${EMAIL}`} className="hover:text-primary">
                              {EMAIL}
                            </a>
                          </p>
                        </div>
                      </div>
                      <div className="flex items-start gap-4">
                        <Clock className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
                        <div>
                          <h3 className="font-semibold mb-1">{t("about.hoursLabel")}</h3>
                          <p className="text-muted-foreground">
                            {t("about.hoursSatThu")}
                            <br />
                            {t("about.hoursFri")}
                          </p>
                        </div>
                      </div>
                    </div>
                    <div className="relative h-[280px] rounded-lg overflow-hidden bg-muted">
                      <iframe
                        src={MAPS_EMBED_URL}
                        width="100%"
                        height="100%"
                        style={{ border: 0 }}
                        loading="lazy"
                        referrerPolicy="no-referrer-when-downgrade"
                        allowFullScreen
                        title={t("about.mapIframeTitle")}
                        className="absolute inset-0 h-full w-full"
                      />
                      <a
                        href={MAPS_URL}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="absolute bottom-2 right-2 rounded-md bg-primary px-3 py-1.5 text-xs font-medium text-on-primary shadow hover:bg-primary/90"
                      >
                        {t("about.openMaps")}
                      </a>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default About;
