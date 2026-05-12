import { useState, useEffect, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ShoppingCart, Menu, X, ChevronDown, Eye, LayoutGrid } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { useCart } from "@/contexts/CartContext";
import { useTranslation } from "@/hooks/useTranslation";
import { useSiteLanguage } from "@/contexts/LanguageContext";
import { LanguageSwitcher } from "@/components/layout/LanguageSwitcher";
import { listAllShopCategorySlugs, labelForShopCategorySlug, type SiteLang } from "@/lib/spectroAdminStorage";

interface NavbarProps {
  forceDarkText?: boolean;
}

export function Navbar({ forceDarkText = false }: NavbarProps) {
  const { t } = useTranslation();
  const { lang } = useSiteLanguage();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeSubmenu, setActiveSubmenu] = useState<string | null>(null);
  const [shopSlugs, setShopSlugs] = useState(() => listAllShopCategorySlugs());
  const { getTotalItems } = useCart();
  const cartItemCount = getTotalItems();

  useEffect(() => {
    const refresh = () => setShopSlugs(listAllShopCategorySlugs());
    refresh();
    window.addEventListener("spectro-admin-storage", refresh);
    return () => window.removeEventListener("spectro-admin-storage", refresh);
  }, []);

  const navLinks = useMemo(
    () => [
      { name: t("nav.home"), href: "/" },
      {
        name: t("nav.shop"),
        href: "/shop",
        submenu: shopSlugs.map((slug) => ({
          name: labelForShopCategorySlug(slug, lang as SiteLang, t),
          href: `/shop/${slug}`,
        })),
      },
      { name: t("nav.about"), href: "/about" },
      { name: t("nav.contact"), href: "/contact" },
    ],
    [t, lang, shopSlugs],
  );

  // Use dark text if scrolled OR if forceDarkText is set (for light background pages)
  const useDarkText = forceDarkText || isScrolled;
  /** Cyan pill on dark transparent header; muted pill on light/scrolled bar */
  const langOnDark = !useDarkText;

  /** On transparent hero, outline buttons default to white bg + accent hover — keep dark squircle, no flash on hover/active/focus */
  const heroIconBtnClass =
    "!bg-zinc-950/85 !text-white border-white/20 shadow-none rounded-xl backdrop-blur-sm " +
    "hover:!bg-zinc-950/85 hover:!text-white hover:border-white/25 " +
    "active:!bg-zinc-950/85 active:!text-white " +
    "focus-visible:!bg-zinc-950/85 focus-visible:!text-white focus-visible:ring-1 focus-visible:ring-white/30 focus-visible:ring-offset-0 focus-visible:border-white/25";

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled
        ? "bg-background/95 backdrop-blur-md shadow-lg"
        : "bg-transparent"
        }`}
    >
      <nav className="container mx-auto px-4 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2">
            <div className="flex items-center gap-1">
              <Eye className={`w-8 h-8 ${useDarkText ? "text-primary" : "text-primary-foreground"}`} />
              <span
                className={`text-xl font-display font-bold tracking-wide ${useDarkText ? "text-foreground" : "text-primary-foreground"
                  }`}
              >
                BENNANI OPTIC
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <div
                key={link.name}
                className="relative"
                onMouseEnter={() => link.submenu && setActiveSubmenu(link.name)}
                onMouseLeave={() => setActiveSubmenu(null)}
              >
                <Link
                  to={link.href}
                  className={`nav-link flex items-center gap-1 ${useDarkText ? "text-foreground hover:text-primary" : "nav-link-light"
                    }`}
                >
                  {link.name}
                  {link.submenu && <ChevronDown className="w-4 h-4" />}
                </Link>

                {/* Submenu */}
                <AnimatePresence>
                  {link.submenu && activeSubmenu === link.name && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 10 }}
                      transition={{ duration: 0.2 }}
                      className="absolute top-full left-0 mt-2 w-48 bg-card rounded-xl shadow-lg overflow-hidden"
                    >
                      {link.submenu.map((sublink) => (
                        <Link
                          key={sublink.name}
                          to={sublink.href}
                          className="block px-4 py-3 text-sm text-foreground hover:bg-muted transition-colors"
                        >
                          {sublink.name}
                        </Link>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>

          {/* Desktop Actions */}
          <div className="hidden lg:flex items-center gap-3">
            <LanguageSwitcher onDark={langOnDark} />
            <Link to="/admin/login" aria-label={t("nav.adminLogin")} title={t("nav.adminLogin")}>
              <Button
                variant="outline"
                size="icon"
                className={`relative ${!useDarkText ? heroIconBtnClass : ""}`}
              >
                <LayoutGrid className="w-5 h-5" strokeWidth={1.75} />
              </Button>
            </Link>
            <Link to="/cart">
              <Button
                variant="outline"
                size="icon"
                className={`relative ${!useDarkText ? heroIconBtnClass : ""}`}
              >
                <ShoppingCart className="w-5 h-5" strokeWidth={1.75} />
                {cartItemCount > 0 && (
                  <span className="absolute -top-1 -right-1 w-5 h-5 bg-primary text-on-primary text-xs rounded-full flex items-center justify-center font-bold">
                    {cartItemCount > 99 ? "99+" : cartItemCount}
                  </span>
                )}
              </Button>
            </Link>
          </div>

          {/* Mobile: language + menu */}
          <div className="flex items-center gap-2 lg:hidden">
            <LanguageSwitcher onDark={langOnDark} />
            <Link to="/admin/login" aria-label={t("nav.adminLogin")} title={t("nav.adminLogin")}>
              <Button variant="outline" size="icon" className={!useDarkText ? heroIconBtnClass : ""}>
                <LayoutGrid className="w-5 h-5" strokeWidth={1.75} />
              </Button>
            </Link>
            <button
              type="button"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className={`p-2 ${useDarkText ? "text-foreground" : "text-primary-foreground"}`}
              aria-label={isMobileMenuOpen ? "Close menu" : "Open menu"}
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="lg:hidden bg-card rounded-b-2xl overflow-hidden"
            >
              <div className="py-4 px-4 space-y-2">
                {navLinks.map((link) => (
                  <Link
                    key={link.name}
                    to={link.href}
                    className="block py-3 px-4 text-foreground hover:bg-muted rounded-lg transition-colors"
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    {link.name}
                  </Link>
                ))}
                <div className="pt-4 border-t border-border flex justify-center items-center gap-3">
                  <Link to="/admin/login" onClick={() => setIsMobileMenuOpen(false)}>
                    <Button variant="outline" size="icon" aria-label={t("nav.adminLogin")}>
                      <LayoutGrid className="w-5 h-5" strokeWidth={1.75} />
                    </Button>
                  </Link>
                  <Link to="/cart" onClick={() => setIsMobileMenuOpen(false)}>
                    <Button variant="outline" size="icon">
                      <ShoppingCart className="w-5 h-5" />
                    </Button>
                  </Link>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </motion.header>
  );
}
