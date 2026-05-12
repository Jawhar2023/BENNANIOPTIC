import * as XLSX from "xlsx";
import type { CheckoutBooking } from "@/lib/spectroAdminStorage";

export type BookingExportLang = "fr" | "en" | "ar";

const SHEET_NAMES: Record<BookingExportLang, string> = {
  fr: "Commandes",
  en: "Bookings",
  ar: "الحجوزات",
};

const HEADERS: Record<BookingExportLang, string[]> = {
  fr: [
    "ID commande",
    "Date (ISO)",
    "Client",
    "Téléphone",
    "E-mail",
    "Adresse",
    "Statut",
    "Articles (résumé)",
    "Sous-total",
    "Livraison",
    "TVA",
    "Total",
    "Devise",
  ],
  en: [
    "Order ID",
    "Date (ISO)",
    "Customer",
    "Phone",
    "Email",
    "Address",
    "Status",
    "Items (summary)",
    "Subtotal",
    "Shipping",
    "Tax",
    "Total",
    "Currency",
  ],
  ar: [
    "رقم الطلب",
    "التاريخ (ISO)",
    "العميل",
    "الهاتف",
    "البريد",
    "العنوان",
    "الحالة",
    "المنتجات (ملخص)",
    "المجموع الفرعي",
    "الشحن",
    "الضريبة",
    "الإجمالي",
    "العملة",
  ],
};

function itemsSummary(b: CheckoutBooking): string {
  return b.items.map((l) => `${l.quantity}× ${l.name}`).join(" | ");
}

function bookingRow(b: CheckoutBooking): (string | number)[] {
  return [
    b.id,
    b.createdAt,
    b.customerName,
    b.phone,
    b.email ?? "",
    b.address,
    b.status,
    itemsSummary(b),
    b.subtotal,
    b.shipping,
    b.tax,
    b.total,
    b.currency,
  ];
}

function stampFilename(prefix: string): string {
  const d = new Date();
  const pad = (n: number) => String(n).padStart(2, "0");
  return `${prefix}-${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}_${pad(d.getHours())}-${pad(d.getMinutes())}.xlsx`;
}

/** Empty workbook with column headers matching exports (for reference / future import). */
export function downloadBookingTemplateExcel(lang: BookingExportLang): void {
  const headers = HEADERS[lang];
  const ws = XLSX.utils.aoa_to_sheet([headers]);
  ws["!cols"] = headers.map(() => ({ wch: 18 }));
  const wb = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(wb, ws, SHEET_NAMES[lang]);
  XLSX.writeFile(wb, stampFilename(lang === "fr" ? "bennani-optic-modele-commandes" : "bennani-optic-bookings-template"));
}

/** Export all checkout bookings to a downloadable .xlsx file. */
export function downloadBookingsExportExcel(bookings: CheckoutBooking[], lang: BookingExportLang): void {
  const headers = HEADERS[lang];
  const data = bookings.map(bookingRow);
  const ws = XLSX.utils.aoa_to_sheet([headers, ...data]);
  ws["!cols"] = headers.map((h, i) => ({ wch: i === 5 || i === 7 ? 36 : 14 }));
  const wb = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(wb, ws, SHEET_NAMES[lang]);
  XLSX.writeFile(wb, stampFilename(lang === "fr" ? "bennani-optic-commandes" : "bennani-optic-bookings-export"));
}
