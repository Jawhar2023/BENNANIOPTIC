const BOOKINGS_KEY = "spectro_admin_checkout_bookings";
const OPTICS_KEY = "spectro_admin_optic_products";
const CUSTOMERS_KEY = "spectro_admin_customers_manual";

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
export function syncShopCatalogToAdminOptics(
  products: ReadonlyArray<{ id: number; name: string; price: number; category: string; image: string }>,
): void {
  const list = readOptics();
  const shopSkus = new Set(products.map((p) => `${SHOP_SKU_PREFIX}${p.id}`));
  const nonShop = list.filter((p) => !p.sku.startsWith(SHOP_SKU_PREFIX));
  const bySku = new Map(list.map((p) => [p.sku, p]));
  const now = new Date().toISOString();

  const shopRows: OpticProduct[] = products.map((sp) => {
    const sku = `${SHOP_SKU_PREFIX}${sp.id}`;
    const prev = bySku.get(sku);
    const imageStr = typeof sp.image === "string" ? sp.image : String(sp.image);
    const base = {
      name: sp.name,
      brand: "SPECTRO+",
      sku,
      category: mapShopCategoryToOpticCategory(sp.category, sp.id),
      price: sp.price,
      image: imageStr,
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
