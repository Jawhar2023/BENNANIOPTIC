import { Eye, MapPin, Phone, Mail, Clock, Facebook, Instagram, Twitter } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useTranslation } from "@/hooks/useTranslation";

export function Footer() {
  const { t } = useTranslation();

  const quickLinks = [
    { name: t("nav.eyeglasses"), href: "/shop/eyeglasses" },
    { name: t("nav.sunglasses"), href: "/shop/sunglasses" },
    { name: t("nav.lenses"), href: "/shop/lenses" },
    { name: t("nav.accessories"), href: "/shop/accessories" },
  ];

  const companyLinks = [
    { name: t("footer.linkAbout"), href: "/about" },
    { name: t("footer.linkContact"), href: "/contact" },
    { name: t("footer.linkReviews"), href: "/reviews" },
  ];

  const legalLinks = [
    { name: t("footer.legalPrivacy"), href: "/privacy" },
    { name: t("footer.legalTerms"), href: "/terms" },
    { name: t("footer.legalReturns"), href: "/returns" },
  ];

  return (
    <footer className="bg-hero-dark text-primary-foreground">
      <div className="container mx-auto px-4 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          <div>
            <Link to="/" className="flex items-center gap-2">
              <Eye className="w-8 h-8 text-primary" />
              <span className="text-xl font-display font-bold tracking-wide">SPECTRO VISION +</span>
            </Link>
            <p className="text-primary-foreground/70 mt-4 text-sm leading-relaxed">{t("footer.brandBlurb")}</p>

            <div className="flex gap-4 mt-6">
              <a
                href="https://www.facebook.com/p/Spectro-Vision--61575250482327/"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full border border-primary-foreground/20 flex items-center justify-center hover:bg-primary-foreground/10 transition-colors"
              >
                <Facebook className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="w-10 h-10 rounded-full border border-primary-foreground/20 flex items-center justify-center hover:bg-primary-foreground/10 transition-colors"
              >
                <Instagram className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="w-10 h-10 rounded-full border border-primary-foreground/20 flex items-center justify-center hover:bg-primary-foreground/10 transition-colors"
              >
                <Twitter className="w-5 h-5" />
              </a>
            </div>
          </div>

          <div>
            <h4 className="font-display font-semibold text-lg mb-6">{t("footer.columnShop")}</h4>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    to={link.href}
                    className="text-sm text-primary-foreground/70 hover:text-primary-foreground transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-display font-semibold text-lg mb-6">{t("footer.columnCompany")}</h4>
            <ul className="space-y-3">
              {companyLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    to={link.href}
                    className="text-sm text-primary-foreground/70 hover:text-primary-foreground transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-display font-semibold text-lg mb-6">{t("footer.columnContact")}</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                <span className="text-sm text-primary-foreground/70">{t("footer.address")}</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-primary flex-shrink-0" />
                <a
                  href="tel:+21670036771"
                  className="text-sm text-primary-foreground/70 hover:text-primary-foreground transition-colors"
                >
                  +216 70 036 771
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-primary flex-shrink-0" />
                <a
                  href="mailto:contact@spectrovision.tn"
                  className="text-sm text-primary-foreground/70 hover:text-primary-foreground transition-colors"
                >
                  contact@spectrovision.tn
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Clock className="w-5 h-5 text-primary flex-shrink-0" />
                <span className="text-sm text-primary-foreground/70">{t("footer.hours")}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-16 pt-8 border-t border-primary-foreground/10">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div>
              <h4 className="font-display font-semibold text-lg">{t("footer.newsletterTitle")}</h4>
              <p className="text-sm text-primary-foreground/70 mt-1">{t("footer.newsletterHint")}</p>
            </div>
            <div className="flex gap-2 max-w-md w-full md:w-auto">
              <Input
                type="email"
                placeholder={t("footer.emailPlaceholder")}
                className="bg-primary-foreground/10 border-primary-foreground/20 text-primary-foreground placeholder:text-primary-foreground/50"
              />
              <Button className="bg-primary text-primary-foreground hover:bg-primary/90">{t("footer.subscribe")}</Button>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-primary-foreground/10 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-primary-foreground/50">{t("footer.copyright")}</p>
          <div className="flex gap-6">
            {legalLinks.map((link) => (
              <Link
                key={link.href}
                to={link.href}
                className="text-xs text-primary-foreground/50 hover:text-primary-foreground/80 transition-colors"
              >
                {link.name}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
