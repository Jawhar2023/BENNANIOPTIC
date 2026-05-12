import { useParams } from "react-router-dom";
import { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ShoppingBag, Heart, Eye, Search, Grid, List } from "lucide-react";
import { Link } from "react-router-dom";
import { useCart } from "@/contexts/CartContext";
import { useToast } from "@/hooks/use-toast";
import { useTranslation } from "@/hooks/useTranslation";
import { useSiteLanguage } from "@/contexts/LanguageContext";
import {
  getOpticProducts,
  effectiveShopCategorySlug,
  listAllShopCategorySlugs,
  labelForShopCategorySlug,
  numericIdForOptic,
  type OpticProduct,
  type SiteLang,
} from "@/lib/spectroAdminStorage";

const categoryTitleKeys: Record<string, "nav.eyeglasses" | "nav.sunglasses" | "nav.lenses" | "nav.accessories" | "category.menName" | "category.womenName"> = {
  eyeglasses: "nav.eyeglasses",
  sunglasses: "nav.sunglasses",
  lenses: "nav.lenses",
  accessories: "nav.accessories",
  men: "category.menName",
  women: "category.womenName",
};

const ShopCategory = () => {
  const { t } = useTranslation();
  const { lang } = useSiteLanguage();
  const { category } = useParams<{ category: string }>();
  const { addItem } = useCart();
  const { toast } = useToast();
  const [searchQuery, setSearchQuery] = useState("");
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [adminOptics, setAdminOptics] = useState<OpticProduct[]>([]);
  const [knownSlugs, setKnownSlugs] = useState<string[]>(() => listAllShopCategorySlugs());

  useEffect(() => {
    const refresh = () => {
      setAdminOptics(getOpticProducts());
      setKnownSlugs(listAllShopCategorySlugs());
    };
    refresh();
    window.addEventListener("spectro-admin-storage", refresh);
    window.addEventListener("storage", refresh);
    return () => {
      window.removeEventListener("spectro-admin-storage", refresh);
      window.removeEventListener("storage", refresh);
    };
  }, []);

  const isGenderPage = category === "men" || category === "women";
  const products = useMemo(() => {
    if (!category) return [];
    if (isGenderPage) {
      const target = category as "men" | "women";
      return adminOptics
        .filter((p) => p.category === target)
        .map((p, idx) => ({
          id: numericIdForOptic(p, idx + 1),
          name: `${p.brand} ${p.name}`.trim(),
          price: p.price,
          image: p.image,
          isNew: false,
          hidePrice: Boolean(p.hidePrice),
        }));
    }
    if (!knownSlugs.includes(category)) return [];
    return adminOptics
      .filter((p) => effectiveShopCategorySlug(p) === category)
      .map((p, idx) => ({
        id: numericIdForOptic(p, idx + 1),
        name: `${p.brand} ${p.name}`.trim(),
        price: p.price,
        image: p.image,
        isNew: false,
        hidePrice: Boolean(p.hidePrice),
      }));
  }, [adminOptics, category, isGenderPage, knownSlugs]);

  if (!category || (!isGenderPage && !knownSlugs.includes(category))) {
    return (
      <div className="min-h-screen">
        <Navbar forceDarkText />
        <main className="pt-20 flex items-center justify-center min-h-[60vh]">
          <div className="text-center">
            <h1 className="text-4xl font-bold mb-4">{t("shopCategory.notFound")}</h1>
            <p className="text-muted-foreground">{t("shopCategory.notFoundHint")}</p>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  const titleKey = categoryTitleKeys[category];
  const categoryName = isGenderPage
    ? titleKey
      ? t(titleKey)
      : t("nav.shop")
    : labelForShopCategorySlug(category, lang as SiteLang, t);
  const filteredProducts = products.filter((product) =>
    product.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="min-h-screen">
      <Navbar forceDarkText />
      <main className="pt-20">
        {/* Header */}
        <section className="bg-gradient-to-br from-primary/10 via-background to-secondary/50 py-16">
          <div className="container mx-auto px-4 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-center"
            >
              <h1 className="text-4xl md:text-5xl font-display font-bold mb-4">{categoryName}</h1>
              <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
                {t("shopCategory.subtitle").replace("{{cat}}", categoryName.toLowerCase())}
              </p>
            </motion.div>
          </div>
        </section>

        {/* Filters and Search */}
        <section className="py-8 border-b">
          <div className="container mx-auto px-4 lg:px-8">
            <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
              <div className="flex-1 w-full md:max-w-md">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-5 h-5" />
                  <Input
                    type="text"
                    placeholder={t("shopCategory.searchPlaceholder")}
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-10"
                  />
                </div>
              </div>

              <div className="flex gap-2">
                <Button
                  variant={viewMode === "grid" ? "default" : "outline"}
                  size="icon"
                  onClick={() => setViewMode("grid")}
                >
                  <Grid className="w-5 h-5" />
                </Button>
                <Button
                  variant={viewMode === "list" ? "default" : "outline"}
                  size="icon"
                  onClick={() => setViewMode("list")}
                >
                  <List className="w-5 h-5" />
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* Products Grid */}
        <section className="py-12">
          <div className="container mx-auto px-4 lg:px-8">
            {filteredProducts.length === 0 ? (
              <div className="text-center py-16">
                <p className="text-muted-foreground text-lg">{t("shopCategory.noProducts")}</p>
              </div>
            ) : (
              <div className={viewMode === "grid"
                ? "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
                : "space-y-4"
              }>
                {filteredProducts.map((product, index) => (
                  <motion.div
                    key={product.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4, delay: index * 0.1 }}
                  >
                    <Card className="h-full hover:shadow-lg transition-shadow group">
                      <Link to={`/product/${product.id}`}>
                        <CardHeader className="p-0 relative cursor-pointer">
                          <div className="relative overflow-hidden rounded-t-lg">
                            <img
                              src={product.image}
                              alt={product.name}
                              className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-300"
                            />
                            {product.isNew && (
                              <Badge className="absolute top-2 right-2 bg-primary">{t("shop.newBadge")}</Badge>
                            )}
                          </div>
                        </CardHeader>
                        <CardContent className="p-4">
                          <CardTitle className="text-lg mb-2">{product.name}</CardTitle>
                          {product.hidePrice ? (
                            <p className="text-lg font-semibold text-muted-foreground">{t("shop.priceOnRequest")}</p>
                          ) : (
                            <p className="text-2xl font-bold text-primary">
                              {t("common.currency")} {product.price.toFixed(2)}
                            </p>
                          )}
                        </CardContent>
                      </Link>
                      <CardFooter className="p-4 pt-0 flex gap-2">
                        <Button variant="outline" size="icon" className="flex-1">
                          <Heart className="w-4 h-4" />
                        </Button>
                        <Link to={`/product/${product.id}`} className="flex-1">
                          <Button variant="outline" size="icon" className="w-full">
                            <Eye className="w-4 h-4" />
                          </Button>
                        </Link>
                        <Button
                          className="flex-1"
                          onClick={() => {
                            addItem({
                              id: product.id,
                              name: product.name,
                              price: product.price,
                              image: product.image,
                            }, 1);
                            toast({
                              title: t("shop.addedTitle"),
                              description: `${product.name} ${t("shop.addedDesc")}`,
                            });
                          }}
                        >
                          <ShoppingBag className="w-4 h-4 mr-2" />
                          {t("shop.addToCart")}
                        </Button>
                      </CardFooter>
                    </Card>
                  </motion.div>
                ))}
              </div>
            )}
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default ShopCategory;
