import { SHOP_CATALOG } from "@/data/shopCatalog";

const BOOKINGS_KEY = "spectro_admin_checkout_bookings";
const OPTICS_KEY = "spectro_admin_optic_products";
const CUSTOMERS_KEY = "spectro_admin_customers_manual";
const SHOP_CATEGORIES_KEY = "spectro_admin_shop_categories_custom";

export const BUILTIN_SHOP_CATEGORY_SLUGS = ["eyeglasses", "sunglasses", "lenses", "accessories"] as const;
export type BuiltinShopCategorySlug = (typeof BUILTIN_SHOP_CATEGORY_SLUGS)[number];

const BUILTIN_SLUG_SET = new Set<string>(BUILTIN_SHOP_CATEGORY_SLUGS);

export interface AdminShopCategoryRow {
  slug: string;
  labelFr: string;
  labelEn: string;
  labelAr: string;
}

export type BookingStatus = "pending" | "confirmed" | "completed" | "cancelled";

export interface CheckoutBookingLine {
  id: number;
  name: string;
  quantity: number;
  unitPrice: number;
  image: string;
}

export interface CheckoutBooking {
  id: string;
  createdAt: string;
  customerName: string;
  phone: string;
  email?: string;
  address: string;
  items: CheckoutBookingLine[];
  subtotal: number;
  shipping: number;
  tax: number;
  total: number;
  currency: "TND";
  status: BookingStatus;
}

export interface OpticProduct {
  id: string;
  name: string;
  brand: string;
  sku: string;
  category: "men" | "women" | "kids" | "sport" | "sun" | "other";
  /** Storefront `/shop/{slug}` grouping; must be a built-in or custom slug. */
  shopCategorySlug?: string;
  /** When true, price is hidden on shop and product pages (cart still uses real price). */
  hidePrice?: boolean;
  price: number;
  stock: number;
  image: string;
  createdAt: string;
  updatedAt: string;
}

export interface ManualCustomer {
  id: string;
  name: string;
  email: string;
  phone: string;
  address?: string;
  /** Free-form admin notes (preferences, prescription hints, follow-ups). */
  notes?: string;
  createdAt: string;
}

function emitChange() {
  window.dispatchEvent(new CustomEvent("spectro-admin-storage"));
}

function readBookings(): CheckoutBooking[] {
  try {
    const raw = localStorage.getItem(BOOKINGS_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as CheckoutBooking[];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function writeBookings(list: CheckoutBooking[]) {
  localStorage.setItem(BOOKINGS_KEY, JSON.stringify(list));
  emitChange();
}

export function getBookings(): CheckoutBooking[] {
  return [...readBookings()].sort((a, b) => b.createdAt.localeCompare(a.createdAt));
}

export function appendCheckoutBooking(input: Omit<CheckoutBooking, "id" | "createdAt" | "status">): CheckoutBooking {
  const list = readBookings();
  const booking: CheckoutBooking = {
    ...input,
    id: `BK-${Date.now()}`,
    createdAt: new Date().toISOString(),
    status: "pending",
  };
  writeBookings([booking, ...list]);
  return booking;
}

export function updateBookingStatus(id: string, status: BookingStatus) {
  const list = readBookings();
  const idx = list.findIndex((b) => b.id === id);
  if (idx === -1) return;
  list[idx] = { ...list[idx], status };
  writeBookings(list);
}

export function deleteBooking(id: string) {
  writeBookings(readBookings().filter((b) => b.id !== id));
}

function readOptics(): OpticProduct[] {
  try {
    const raw = localStorage.getItem(OPTICS_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as OpticProduct[];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function writeOptics(list: OpticProduct[]) {
  localStorage.setItem(OPTICS_KEY, JSON.stringify(list));
  emitChange();
}

export function getOpticProducts(): OpticProduct[] {
  return [...readOptics()].sort((a, b) => b.updatedAt.localeCompare(a.updatedAt));
}

export function addOpticProduct(
  data: Omit<OpticProduct, "id" | "createdAt" | "updatedAt">,
): OpticProduct {
  const now = new Date().toISOString();
  const p: OpticProduct = {
    ...data,
    id: `OP-${Date.now()}`,
    createdAt: now,
    updatedAt: now,
  };
  writeOptics([p, ...readOptics()]);
  return p;
}

export function updateOpticProduct(id: string, data: Partial<Omit<OpticProduct, "id" | "createdAt">>) {
  const list = readOptics();
  const idx = list.findIndex((p) => p.id === id);
  if (idx === -1) return;
  list[idx] = {
    ...list[idx],
    ...data,
    updatedAt: new Date().toISOString(),
  };
  writeOptics(list);
}

export function deleteOpticProduct(id: string) {
  writeOptics(readOptics().filter((p) => p.id !== id));
}

const SHOP_SKU_PREFIX = "SHOP-";

function mapShopCategoryToOpticCategory(shopCategory: string, productId: number): OpticProduct["category"] {
  if (shopCategory === "sunglasses") return "sun";
  if (shopCategory === "eyeglasses") return productId % 2 === 0 ? "women" : "men";
  if (shopCategory === "lenses") return "kids";
  return "other";
}

/**
 * Upserts storefront products into the admin optic inventory (SKU `SHOP-{id}`).
 * Call when the user visits the shop so the admin "Optique" tab mirrors the live catalog.
 * Manual admin rows (SKU not starting with SHOP-) are preserved.
 */
type CatalogRow = {
  id: number;
  name: string;
  price: number;
  category: string;
  image: string;
  hidePrice?: boolean;
  shopCategorySlug?: string;
};

export function syncShopCatalogToAdminOptics(products: ReadonlyArray<CatalogRow>): void {
  const list = readOptics();
  const nonShop = list.filter((p) => !p.sku.startsWith(SHOP_SKU_PREFIX));
  const bySku = new Map(list.map((p) => [p.sku, p]));
  const now = new Date().toISOString();

  const shopRows: OpticProduct[] = products.map((sp) => {
    const sku = `${SHOP_SKU_PREFIX}${sp.id}`;
    const prev = bySku.get(sku);
    const imageStr = typeof sp.image === "string" ? sp.image : String(sp.image);
    const base = {
      name: sp.name,
      brand: "BENNANI OPTIC",
      sku,
      category: mapShopCategoryToOpticCategory(sp.category, sp.id),
      price: sp.price,
      image: imageStr,
      shopCategorySlug: prev?.shopCategorySlug ?? sp.shopCategorySlug ?? sp.category,
      hidePrice: prev?.hidePrice ?? Boolean(sp.hidePrice),
    };
    if (prev) {
      return { ...prev, ...base, updatedAt: now };
    }
    return {
      id: `OP-SHOP-${sp.id}`,
      ...base,
      stock: 12 + (sp.id % 18),
      createdAt: now,
      updatedAt: now,
    };
  });

  writeOptics([...shopRows, ...nonShop]);
}

function readCustomShopCategories(): AdminShopCategoryRow[] {
  try {
    const raw = localStorage.getItem(SHOP_CATEGORIES_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as AdminShopCategoryRow[];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function writeCustomShopCategories(rows: AdminShopCategoryRow[]) {
  localStorage.setItem(SHOP_CATEGORIES_KEY, JSON.stringify(rows));
  emitChange();
}

export function getCustomShopCategories(): AdminShopCategoryRow[] {
  return readCustomShopCategories();
}

export function addCustomShopCategory(row: AdminShopCategoryRow): AdminShopCategoryRow | null {
  const slug = row.slug
    .trim()
    .toLowerCase()
    .replace(/\s+/g, "-")
    .replace(/[^a-z0-9-]/g, "");
  if (!slug || BUILTIN_SLUG_SET.has(slug)) return null;
  const list = readCustomShopCategories();
  if (list.some((c) => c.slug === slug)) return null;
  const next: AdminShopCategoryRow = {
    slug,
    labelFr: row.labelFr.trim() || slug,
    labelEn: row.labelEn.trim() || row.labelFr.trim() || slug,
    labelAr: row.labelAr.trim() || row.labelFr.trim() || slug,
  };
  writeCustomShopCategories([...list, next]);
  return next;
}

export function deleteCustomShopCategory(slug: string) {
  if (BUILTIN_SLUG_SET.has(slug)) return;
  writeCustomShopCategories(readCustomShopCategories().filter((c) => c.slug !== slug));
}

export function listAllShopCategorySlugs(): string[] {
  const custom = readCustomShopCategories().map((c) => c.slug);
  return [...BUILTIN_SHOP_CATEGORY_SLUGS, ...custom];
}

export function shopCategorySlugIsKnown(slug: string): boolean {
  return BUILTIN_SLUG_SET.has(slug) || readCustomShopCategories().some((c) => c.slug === slug);
}

export function mapOpticCategoryToDefaultShopSlug(c: OpticProduct["category"]): string {
  if (c === "sun" || c === "sport") return "sunglasses";
  if (c === "other") return "accessories";
  if (c === "kids") return "lenses";
  return "eyeglasses";
}

export function effectiveShopCategorySlug(p: OpticProduct): string {
  const s = p.shopCategorySlug?.trim();
  if (s && shopCategorySlugIsKnown(s)) return s;
  return mapOpticCategoryToDefaultShopSlug(p.category);
}

export type SiteLang = "fr" | "en" | "ar";

export function labelForShopCategorySlug(slug: string, lang: SiteLang, t: (key: string) => string): string {
  if (slug === "eyeglasses") return t("shop.catEyeglasses");
  if (slug === "sunglasses") return t("shop.catSunglasses");
  if (slug === "lenses") return t("shop.catLenses");
  if (slug === "accessories") return t("shop.catAccessories");
  const row = readCustomShopCategories().find((c) => c.slug === slug);
  if (row) {
    if (lang === "ar") return row.labelAr;
    if (lang === "en") return row.labelEn;
    return row.labelFr;
  }
  return slug;
}

function readManualCustomers(): ManualCustomer[] {
  try {
    const raw = localStorage.getItem(CUSTOMERS_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as ManualCustomer[];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function writeManualCustomers(list: ManualCustomer[]) {
  localStorage.setItem(CUSTOMERS_KEY, JSON.stringify(list));
  emitChange();
}

export function getManualCustomers(): ManualCustomer[] {
  return [...readManualCustomers()].sort((a, b) => b.createdAt.localeCompare(a.createdAt));
}

export function addManualCustomer(data: Omit<ManualCustomer, "id" | "createdAt">) {
  const c: ManualCustomer = {
    ...data,
    id: `CU-${Date.now()}`,
    createdAt: new Date().toISOString(),
  };
  writeManualCustomers([c, ...readManualCustomers()]);
  return c;
}

export function updateManualCustomer(id: string, data: Partial<Omit<ManualCustomer, "id" | "createdAt">>) {
  const list = readManualCustomers();
  const idx = list.findIndex((c) => c.id === id);
  if (idx === -1) return;
  list[idx] = { ...list[idx], ...data };
  writeManualCustomers(list);
}

export function deleteManualCustomer(id: string) {
  writeManualCustomers(readManualCustomers().filter((c) => c.id !== id));
}

export interface DerivedCustomerRow {
  key: string;
  name: string;
  email: string;
  phone: string;
  address?: string;
  source: "checkout";
  bookingCount: number;
  joined: string;
}

export interface CustomerProfile {
  key: string;
  name: string;
  email: string;
  phone: string;
  address: string;
  notes: string;
  source: "manual" | "checkout";
  manualId?: string;
  joined: string;
  bookings: CheckoutBooking[];
  totalSpentTND: number;
  bookingCount: number;
  lastOrderAt?: string;
  paidBookings: number;
  pendingBookings: number;
  cancelledBookings: number;
}

function normaliseKey(input: string): string {
  return input.trim().toLowerCase();
}

function bookingMatchesContact(b: CheckoutBooking, email: string, phone: string): boolean {
  const ne = normaliseKey(email);
  const np = normaliseKey(phone);
  const be = normaliseKey(b.email ?? "");
  const bp = normaliseKey(b.phone);
  if (ne && be && ne === be) return true;
  if (np && bp && np === bp) return true;
  return false;
}

function computeProfileStats(bookings: CheckoutBooking[]) {
  let totalSpent = 0;
  let paid = 0;
  let pending = 0;
  let cancelled = 0;
  let last: string | undefined = undefined;
  for (const b of bookings) {
    if (b.status === "cancelled") {
      cancelled += 1;
    } else {
      totalSpent += b.total;
      if (b.status === "completed") paid += 1;
      else pending += 1;
    }
    if (!last || b.createdAt > last) last = b.createdAt;
  }
  return {
    totalSpentTND: Math.round(totalSpent * 100) / 100,
    paidBookings: paid,
    pendingBookings: pending,
    cancelledBookings: cancelled,
    lastOrderAt: last,
  };
}

export function getCustomerProfileForManual(
  manualId: string,
  bookings: CheckoutBooking[],
): CustomerProfile | null {
  const m = readManualCustomers().find((c) => c.id === manualId);
  if (!m) return null;
  const linked = bookings
    .filter((b) => bookingMatchesContact(b, m.email, m.phone))
    .sort((a, b) => b.createdAt.localeCompare(a.createdAt));
  const stats = computeProfileStats(linked);
  return {
    key: `manual:${m.id}`,
    name: m.name,
    email: m.email || "",
    phone: m.phone || "",
    address: m.address?.trim() || "",
    notes: m.notes?.trim() || "",
    source: "manual",
    manualId: m.id,
    joined: m.createdAt.slice(0, 10),
    bookings: linked,
    bookingCount: linked.length,
    ...stats,
  };
}

export function getCustomerProfileForDerivedKey(
  derivedKey: string,
  bookings: CheckoutBooking[],
): CustomerProfile | null {
  const derived = deriveCustomersFromBookings(bookings).find((c) => c.key === derivedKey);
  if (!derived) return null;
  const linked = bookings
    .filter((b) => bookingMatchesContact(b, derived.email, derived.phone))
    .sort((a, b) => b.createdAt.localeCompare(a.createdAt));
  const stats = computeProfileStats(linked);
  return {
    key: `derived:${derived.key}`,
    name: derived.name,
    email: derived.email || "",
    phone: derived.phone || "",
    address: derived.address?.trim() || "",
    notes: "",
    source: "checkout",
    joined: derived.joined,
    bookings: linked,
    bookingCount: linked.length || derived.bookingCount,
    ...stats,
  };
}

export function deriveCustomersFromBookings(bookings: CheckoutBooking[]): DerivedCustomerRow[] {
  const map = new Map<string, DerivedCustomerRow>();
  const sorted = [...bookings].sort((a, b) => a.createdAt.localeCompare(b.createdAt));
  for (const b of sorted) {
    const key = (b.email?.trim().toLowerCase() || b.phone.trim()) || b.id;
    const existing = map.get(key);
    const name = b.customerName;
    const email = b.email?.trim() || "—";
    const phone = b.phone.trim();
    if (!existing) {
      map.set(key, {
        key,
        name,
        email: email === "—" ? "" : email,
        phone,
        address: b.address,
        source: "checkout",
        bookingCount: 1,
        joined: b.createdAt.slice(0, 10),
      });
    } else {
      existing.bookingCount += 1;
      existing.joined = b.createdAt.slice(0, 10);
      existing.name = name;
      existing.phone = phone;
      if (b.email?.trim()) existing.email = b.email.trim();
      if (b.address?.trim()) existing.address = b.address;
    }
  }
  return [...map.values()].sort((a, b) => b.joined.localeCompare(a.joined));
}

const GENERIC_PRODUCT_COPY =
  "Quality eyewear selected by our opticians. Visit the store or contact us for lens options and fitting.";

/**
 * Derives a stable numeric route id from any optic product `id` string.
 * Used by both the shop listing (link target) and the product details
 * resolver (lookup), so newly-added admin products survive the round-trip.
 */
export function numericIdFromOpticStringId(id: string): number {
  const digits = id.replace(/\D/g, "");
  return digits ? Number(digits) : 0;
}

/**
 * Same numeric id derivation used everywhere: prefer the SHOP-<n> sku
 * suffix when present (catalog-synced products), otherwise digits from the
 * `id` field, otherwise the provided fallback.
 */
export function numericIdForOptic(p: OpticProduct, fallback: number): number {
  if (p.sku.startsWith(SHOP_SKU_PREFIX)) {
    const n = Number(p.sku.slice(SHOP_SKU_PREFIX.length));
    if (n > 0) return n;
  }
  return numericIdFromOpticStringId(p.id) || fallback;
}

function findOpticByNumericId(productId: number): OpticProduct | undefined {
  const optics = readOptics();
  const prefixed = optics.find((p) => p.sku === `${SHOP_SKU_PREFIX}${productId}`);
  if (prefixed) return prefixed;
  return optics.find((p) => numericIdFromOpticStringId(p.id) === productId);
}

function defaultFeaturesForCategory(c: OpticProduct["category"]): string[] {
  if (c === "sun")
    return [
      "100% UV400 protection",
      "Anti-glare lens treatment",
      "Lightweight, balanced fit",
      "Premium frame finish",
    ];
  if (c === "sport")
    return [
      "Impact-resistant lenses",
      "Non-slip grip on temples",
      "100% UV protection",
      "Built for movement",
    ];
  if (c === "kids")
    return [
      "Flexible, durable frame",
      "Hypoallergenic materials",
      "Comfortable for all-day wear",
      "Scratch-resistant lenses",
    ];
  if (c === "other")
    return [
      "Crafted to complement your eyewear",
      "Premium materials",
      "Designed in store",
    ];
  return [
    "Premium frame material",
    "Anti-reflective lens coating available",
    "UV protection on tinted lenses",
    "Professional fitting at our boutique",
  ];
}

function defaultSpecsForOptic(p: OpticProduct): Record<string, string> {
  return {
    brand: p.brand || "—",
    model: p.name || "—",
    sku: p.sku || "—",
    category: p.category,
  };
}

function descriptionForOptic(p: OpticProduct): string {
  const brand = p.brand?.trim();
  const name = p.name?.trim();
  if (brand && name) {
    return `${brand} ${name} — selected by our opticians at BENNANI OPTIC. Visit the store for prescription lens options, professional fitting and personalised advice.`;
  }
  return GENERIC_PRODUCT_COPY;
}

export interface ResolvedStorefrontProduct {
  id: number;
  name: string;
  price: number;
  category: string;
  image: string;
  images: string[];
  isNew: boolean;
  hidePrice: boolean;
  rating: number;
  reviews: number;
  description: string;
  features: string[];
  specifications: Record<string, string>;
  inStock: boolean;
  stock: number;
}

export function resolveStorefrontProductDetail(
  productId: number,
  staticFallback: Partial<ResolvedStorefrontProduct> | null | undefined,
): ResolvedStorefrontProduct | null {
  const catalogRow = SHOP_CATALOG.find((p) => p.id === productId);
  const optic = findOpticByNumericId(productId);
  if (!catalogRow && !optic) return null;

  const s = staticFallback ?? {};
  const name = optic ? `${optic.brand} ${optic.name}`.trim() : catalogRow?.name ?? s.name ?? "Product";
  const price = optic?.price ?? catalogRow?.price ?? s.price ?? 0;
  const imgFromCatalog = catalogRow?.image
    ? typeof catalogRow.image === "string"
      ? catalogRow.image
      : String(catalogRow.image)
    : "";
  const img = optic?.image || imgFromCatalog || s.image || "";
  const category = optic ? effectiveShopCategorySlug(optic) : catalogRow?.category ?? s.category ?? "eyeglasses";
  const hidePrice =
    optic != null ? Boolean(optic.hidePrice) : Boolean(catalogRow?.hidePrice) || Boolean(s.hidePrice);
  const isNew = catalogRow?.isNew ?? s.isNew ?? false;
  const stock = optic?.stock ?? s.stock ?? 10;

  const images = s.images && s.images.length > 0 ? s.images : img ? [img] : [];

  // Admin-only products (no static fallback row) get sensible category-aware defaults
  // so the details page shows a real description, features and specs instead of
  // empty/"—" placeholders.
  const adminOnly = !catalogRow && !!optic;
  const description = s.description
    ?? (adminOnly && optic ? descriptionForOptic(optic) : GENERIC_PRODUCT_COPY);
  const features = s.features?.length
    ? s.features
    : optic
      ? defaultFeaturesForCategory(optic.category)
      : [GENERIC_PRODUCT_COPY];
  const specifications = s.specifications && Object.keys(s.specifications).length
    ? s.specifications
    : optic
      ? defaultSpecsForOptic(optic)
      : { frame: "—", lens: "—" };

  return {
    id: productId,
    name,
    price,
    category,
    image: images[0] ?? img,
    images: images.length ? images : [img],
    isNew,
    hidePrice,
    rating: s.rating ?? 4.8,
    reviews: s.reviews ?? 0,
    description,
    features,
    specifications,
    inStock: s.inStock !== false && stock > 0,
    stock,
  };
}
