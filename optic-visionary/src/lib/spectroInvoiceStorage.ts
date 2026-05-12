import { SITE_BRAND } from "@/lib/siteInfo";
import type { CheckoutBooking } from "@/lib/spectroAdminStorage";

const PROFILE_KEY = "spectro_admin_invoice_profile";
const SEQ_KEY = "spectro_admin_invoice_seq";

const MAX_LOGO_FILE_BYTES = 4 * 1024 * 1024;
const MAX_LOGO_DATA_URL_CHARS = 550_000;

export interface InvoiceProfile {
  businessName: string;
  logoDataUrl: string;
  email: string;
  phone: string;
  address: string;
  matriculeFiscal: string;
  rc: string;
  footerNote: string;
}

export interface InvoiceSeqState {
  year: number;
  seq: number;
}

export function defaultInvoiceProfile(): InvoiceProfile {
  return {
    businessName: "",
    logoDataUrl: "",
    email: "",
    phone: "",
    address: "",
    matriculeFiscal: "",
    rc: "",
    footerNote: "",
  };
}

export function getInvoiceProfile(): InvoiceProfile {
  try {
    const raw = localStorage.getItem(PROFILE_KEY);
    if (!raw) return defaultInvoiceProfile();
    const parsed = JSON.parse(raw) as Partial<InvoiceProfile>;
    return { ...defaultInvoiceProfile(), ...parsed };
  } catch {
    return defaultInvoiceProfile();
  }
}

export function saveInvoiceProfile(p: InvoiceProfile): void {
  localStorage.setItem(PROFILE_KEY, JSON.stringify(p));
}

/** Display name: saved raison sociale or site brand. */
export function resolvedBusinessName(profile: InvoiceProfile): string {
  const n = profile.businessName.trim();
  return n || SITE_BRAND;
}

function readSeq(): InvoiceSeqState {
  const y = new Date().getFullYear();
  try {
    const raw = localStorage.getItem(SEQ_KEY);
    if (!raw) return { year: y, seq: 1 };
    const parsed = JSON.parse(raw) as InvoiceSeqState;
    if (typeof parsed.year !== "number" || typeof parsed.seq !== "number") return { year: y, seq: 1 };
    return parsed;
  } catch {
    return { year: y, seq: 1 };
  }
}

function writeSeq(s: InvoiceSeqState): void {
  localStorage.setItem(SEQ_KEY, JSON.stringify(s));
}

export function formatInvoiceCode(year: number, seq: number): string {
  return `FAC-${year}-${String(seq).padStart(5, "0")}`;
}

/** Next number that will be assigned on print (no write). */
export function peekNextInvoiceCode(): string {
  const y = new Date().getFullYear();
  const s = readSeq();
  if (s.year !== y) return formatInvoiceCode(y, 1);
  return formatInvoiceCode(y, s.seq);
}

/** Reserve and return the invoice code; increments counter. */
export function consumeNextInvoiceCode(): string {
  const y = new Date().getFullYear();
  let s = readSeq();
  if (s.year !== y) {
    s = { year: y, seq: 1 };
  }
  const code = formatInvoiceCode(y, s.seq);
  writeSeq({ year: y, seq: s.seq + 1 });
  return code;
}

export async function compressLogoToDataUrl(file: File): Promise<string> {
  if (!file.type.startsWith("image/")) {
    throw new Error("not_image");
  }
  if (file.size > MAX_LOGO_FILE_BYTES) {
    throw new Error("too_large");
  }
  const bitmap = await createImageBitmap(file);
  const maxEdge = 320;
  const scale = Math.min(1, maxEdge / Math.max(bitmap.width, bitmap.height));
  const w = Math.max(1, Math.round(bitmap.width * scale));
  const h = Math.max(1, Math.round(bitmap.height * scale));
  const canvas = document.createElement("canvas");
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("no_canvas");
  ctx.fillStyle = "#ffffff";
  ctx.fillRect(0, 0, w, h);
  ctx.drawImage(bitmap, 0, 0, w, h);
  bitmap.close();
  const dataUrl = canvas.toDataURL("image/jpeg", 0.86);
  if (dataUrl.length > MAX_LOGO_DATA_URL_CHARS) {
    throw new Error("output_too_large");
  }
  return dataUrl;
}

export interface InvoiceDraftLine {
  id: string;
  description: string;
  quantity: number;
  unitPrice: number;
}

function newLineId(): string {
  return `ln_${Date.now()}_${Math.random().toString(36).slice(2, 9)}`;
}

export function emptyDraftLine(): InvoiceDraftLine {
  return { id: newLineId(), description: "", quantity: 1, unitPrice: 0 };
}

export function draftLinesFromBooking(b: CheckoutBooking): InvoiceDraftLine[] {
  const lines: InvoiceDraftLine[] = b.items.map((it) => ({
    id: newLineId(),
    description: it.name,
    quantity: it.quantity,
    unitPrice: it.unitPrice,
  }));
  if (b.shipping > 0) {
    lines.push({
      id: newLineId(),
      description: "Frais de livraison",
      quantity: 1,
      unitPrice: b.shipping,
    });
  }
  return lines;
}

/** Suggested TVA % from booking (0 if not derivable). */
export function suggestedTaxPercentFromBooking(b: CheckoutBooking): number {
  if (b.subtotal <= 0 || b.tax <= 0) return 0;
  return Math.round((b.tax / b.subtotal) * 1000) / 10;
}
