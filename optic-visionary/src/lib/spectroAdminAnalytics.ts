import type { CheckoutBooking } from "@/lib/spectroAdminStorage";
import { format, parseISO, startOfMonth, subMonths } from "date-fns";
import { fr } from "date-fns/locale";

export function formatTND(n: number) {
  return `${n.toFixed(2)} TND`;
}

export function formatReceivedAt(iso: string) {
  try {
    return format(parseISO(iso), "PPp", { locale: fr });
  } catch {
    return iso;
  }
}

export function getMonthlyBookingStats(bookings: CheckoutBooking[]) {
  const now = new Date();
  const keys: string[] = [];
  for (let i = 11; i >= 0; i--) {
    const d = subMonths(startOfMonth(now), i);
    keys.push(format(d, "yyyy-MM"));
  }
  const map = new Map(keys.map((k) => [k, { revenue: 0, bookings: 0 }]));
  for (const b of bookings) {
    const dt = parseISO(b.createdAt);
    const k = format(dt, "yyyy-MM");
    if (!map.has(k)) continue;
    const cell = map.get(k)!;
    if (b.status !== "cancelled") cell.revenue += b.total;
    cell.bookings += 1;
  }
  return keys.map((k) => ({
    month: format(parseISO(`${k}-01T12:00:00`), "MMM yy", { locale: fr }),
    revenue: map.get(k)!.revenue,
    bookings: map.get(k)!.bookings,
  }));
}

export function getProductMixForPie(bookings: CheckoutBooking[]) {
  const counts = new Map<string, number>();
  for (const b of bookings) {
    if (b.status === "cancelled") continue;
    for (const line of b.items) {
      const key = line.name;
      counts.set(key, (counts.get(key) ?? 0) + line.quantity);
    }
  }
  /* DriveX-style donut: neon cyan + red + accents */
  const palette = ["#00e5ff", "#ef4444", "#a855f7", "#fbbf24", "#34d399", "#818cf8"];
  const entries = [...counts.entries()].sort((a, b) => b[1] - a[1]).slice(0, 6);
  return entries.map(([name, value], i) => ({
    name: name.length > 24 ? `${name.slice(0, 22)}…` : name,
    value,
    color: palette[i % palette.length],
  }));
}

export function getTotalRevenueTND(bookings: CheckoutBooking[]) {
  return bookings.filter((b) => b.status !== "cancelled").reduce((s, b) => s + b.total, 0);
}
