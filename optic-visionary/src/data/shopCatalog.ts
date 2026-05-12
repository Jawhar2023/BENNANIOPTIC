import product1 from "@/assets/product-1.jpg";
import product2 from "@/assets/product-2.jpg";
import product3 from "@/assets/product-3.jpg";
import product4 from "@/assets/product-4.jpg";

/** Categories used on the shop (URL params + filters). */
export type ShopCategorySlug = "eyeglasses" | "sunglasses" | "lenses" | "accessories";

export interface ShopCatalogProduct {
  id: number;
  name: string;
  price: number;
  category: ShopCategorySlug;
  image: string;
  isNew: boolean;
  /** Synced to admin; when true, storefront hides list/detail price. */
  hidePrice?: boolean;
  /** Optional override for storefront `/shop/{slug}`; defaults to `category`. */
  shopCategorySlug?: ShopCategorySlug;
}

/**
 * Single source of truth for storefront products.
 * Admin "Optique" tab is synced from this list (SKU `SHOP-{id}`) when users visit the shop.
 */
export const SHOP_CATALOG: ShopCatalogProduct[] = [
  { id: 1, name: "Noir Cat-Eye", price: 89.0, category: "eyeglasses", image: product1, isNew: true },
  { id: 2, name: "Havana Classic", price: 75.0, category: "eyeglasses", image: product2, isNew: true },
  { id: 3, name: "Aviator Gold", price: 95.0, category: "sunglasses", image: product3, isNew: true },
  { id: 4, name: "Lagoon Square", price: 68.0, category: "sunglasses", image: product4, isNew: true },
  { id: 5, name: "Vintage Round", price: 85.0, category: "eyeglasses", image: product1, isNew: false },
  { id: 6, name: "Sport Shield", price: 120.0, category: "sunglasses", image: product2, isNew: false },
  { id: 7, name: "Modern Rectangle", price: 72.0, category: "eyeglasses", image: product3, isNew: false },
  { id: 8, name: "Classic Aviator", price: 88.0, category: "sunglasses", image: product4, isNew: false },
  { id: 9, name: "Daily Contact Lenses", price: 45.0, category: "lenses", image: product1, isNew: false },
  { id: 10, name: "Monthly Contact Lenses", price: 65.0, category: "lenses", image: product2, isNew: false },
  { id: 11, name: "Colored Contact Lenses", price: 55.0, category: "lenses", image: product3, isNew: true },
  { id: 12, name: "Cleaning Kit", price: 15.0, category: "accessories", image: product1, isNew: false },
  { id: 13, name: "Eyeglass Case", price: 25.0, category: "accessories", image: product2, isNew: false },
  { id: 14, name: "Microfiber Cloth", price: 8.0, category: "accessories", image: product3, isNew: false },
  { id: 15, name: "Blue Light Shield", price: 92.0, category: "eyeglasses", image: product4, isNew: true },
  { id: 16, name: "Titanium Rimless", price: 130.0, category: "eyeglasses", image: product3, isNew: false },
  { id: 17, name: "Polarized Urban", price: 110.0, category: "sunglasses", image: product1, isNew: true },
  { id: 18, name: "Mirror Sport Pro", price: 125.0, category: "sunglasses", image: product2, isNew: false },
  { id: 19, name: "Toric Contact Lenses", price: 72.0, category: "lenses", image: product4, isNew: true },
  { id: 20, name: "Hydrogel Monthly Pack", price: 69.0, category: "lenses", image: product1, isNew: false },
  { id: 21, name: "Lens Solution 500ml", price: 18.0, category: "accessories", image: product4, isNew: false },
  { id: 22, name: "Anti-Fog Spray", price: 22.0, category: "accessories", image: product2, isNew: true },
];

/** Products shown on the main `/shop` grid. */
export const SHOP_HOME_PRODUCTS = SHOP_CATALOG;

export const SHOP_BY_CATEGORY: Record<ShopCategorySlug, ShopCatalogProduct[]> = {
  eyeglasses: SHOP_CATALOG.filter((p) => p.category === "eyeglasses"),
  sunglasses: SHOP_CATALOG.filter((p) => p.category === "sunglasses"),
  lenses: SHOP_CATALOG.filter((p) => p.category === "lenses"),
  accessories: SHOP_CATALOG.filter((p) => p.category === "accessories"),
};
