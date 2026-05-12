import { useCallback, useEffect, useMemo, useState } from "react";
import { createPortal, flushSync } from "react-dom";
import { format, parseISO } from "date-fns";
import { fr } from "date-fns/locale";
import { FileText, Plus, Printer, RefreshCw, Trash2 } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { EMAIL, PHONE_DISPLAY, SITE_BRAND } from "@/lib/siteInfo";
import { formatTND } from "@/lib/spectroAdminAnalytics";
import type { CheckoutBooking } from "@/lib/spectroAdminStorage";
import {
  compressLogoToDataUrl,
  consumeNextInvoiceCode,
  draftLinesFromBooking,
  emptyDraftLine,
  getInvoiceProfile,
  peekNextInvoiceCode,
  resolvedBusinessName,
  saveInvoiceProfile,
  suggestedTaxPercentFromBooking,
  type InvoiceDraftLine,
  type InvoiceProfile,
} from "@/lib/spectroInvoiceStorage";

type Lang = "fr" | "en" | "ar";

function money(n: number) {
  return n.toFixed(2);
}

export interface InvoicePrintModel {
  invoiceCode: string;
  invoiceDateLabel: string;
  businessName: string;
  logoDataUrl: string;
  email: string;
  phone: string;
  address: string;
  mf: string;
  rc: string;
  clientName: string;
  clientPhone: string;
  clientEmail: string;
  clientAddress: string;
  lines: { description: string; quantity: number; unitPrice: number; lineTotal: number }[];
  subtotalLines: number;
  discountAmount: number;
  subtotalAfterDiscount: number;
  taxPercent: number;
  taxAmount: number;
  total: number;
  footerNote: string;
  invoiceNotes: string;
}

function buildPrintModel(
  profile: InvoiceProfile,
  invoiceCode: string,
  invoiceDateIso: string,
  clientName: string,
  clientPhone: string,
  clientEmail: string,
  clientAddress: string,
  lines: InvoiceDraftLine[],
  discountAmount: number,
  taxPercent: number,
  invoiceNotes: string,
): InvoicePrintModel {
  let subtotalLines = 0;
  const plines = lines.map((ln) => {
    const lineTotal = Math.round(ln.quantity * ln.unitPrice * 100) / 100;
    subtotalLines += lineTotal;
    return {
      description: ln.description.trim() || "—",
      quantity: ln.quantity,
      unitPrice: ln.unitPrice,
      lineTotal,
    };
  });
  subtotalLines = Math.round(subtotalLines * 100) / 100;
  const disc = Math.min(Math.max(0, discountAmount), subtotalLines);
  const subAfter = Math.round((subtotalLines - disc) * 100) / 100;
  const taxAmount = Math.round(subAfter * (Math.max(0, taxPercent) / 100) * 100) / 100;
  const total = Math.round((subAfter + taxAmount) * 100) / 100;
  let dateLabel = invoiceDateIso;
  try {
    dateLabel = format(parseISO(`${invoiceDateIso}T12:00:00`), "d MMMM yyyy", { locale: fr });
  } catch {
    /* keep iso */
  }
  return {
    invoiceCode,
    invoiceDateLabel: dateLabel,
    businessName: resolvedBusinessName(profile),
    logoDataUrl: profile.logoDataUrl,
    email: profile.email.trim(),
    phone: profile.phone.trim(),
    address: profile.address.trim(),
    mf: profile.matriculeFiscal.trim(),
    rc: profile.rc.trim(),
    clientName: clientName.trim(),
    clientPhone: clientPhone.trim(),
    clientEmail: clientEmail.trim(),
    clientAddress: clientAddress.trim(),
    lines: plines,
    subtotalLines,
    discountAmount: disc,
    subtotalAfterDiscount: subAfter,
    taxPercent,
    taxAmount,
    total,
    footerNote: profile.footerNote.trim(),
    invoiceNotes: invoiceNotes.trim(),
  };
}

function InvoicePrintSheet({
  model,
  forPrint = false,
}: {
  model: InvoicePrintModel;
  forPrint?: boolean;
}) {
  return (
    <div
      id={forPrint ? "spectro-invoice-print-sheet" : undefined}
      className="spectro-invoice-print-sheet-portal text-[11pt] leading-snug text-slate-900"
      dir="ltr"
    >
      <div className="flex items-start justify-between gap-4 border-b border-slate-300 pb-4">
        <div className="flex min-w-0 flex-1 items-start gap-3">
          {model.logoDataUrl ? (
            <img src={model.logoDataUrl} alt="" className="h-16 w-auto max-w-[140px] object-contain" />
          ) : null}
          <div>
            <h1 className="text-xl font-bold tracking-tight text-slate-900">{model.businessName}</h1>
            {model.address ? <p className="mt-1 whitespace-pre-wrap text-[10pt] text-slate-600">{model.address}</p> : null}
            <div className="mt-2 space-y-0.5 text-[10pt] text-slate-600">
              {model.phone ? <p>Tél. {model.phone}</p> : null}
              {model.email ? <p>{model.email}</p> : null}
              {model.mf ? <p>MF : {model.mf}</p> : null}
              {model.rc ? <p>RC : {model.rc}</p> : null}
            </div>
          </div>
        </div>
        <div className="text-right">
          <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">Facture</p>
          <p className="mt-1 font-mono text-lg font-bold text-slate-900">{model.invoiceCode}</p>
          <p className="mt-2 text-sm text-slate-600">{model.invoiceDateLabel}</p>
        </div>
      </div>

      <div className="mt-6 grid grid-cols-2 gap-6">
        <div>
          <p className="text-xs font-semibold uppercase text-slate-500">Client</p>
          <p className="mt-1 font-semibold text-slate-900">{model.clientName || "—"}</p>
          {model.clientAddress ? (
            <p className="mt-1 whitespace-pre-wrap text-[10pt] text-slate-600">{model.clientAddress}</p>
          ) : null}
          {model.clientPhone ? <p className="mt-1 text-[10pt] text-slate-600">{model.clientPhone}</p> : null}
          {model.clientEmail ? <p className="text-[10pt] text-slate-600">{model.clientEmail}</p> : null}
        </div>
      </div>

      <table className="mt-8 w-full border-collapse text-left text-[10pt]">
        <thead>
          <tr className="border-b border-slate-400">
            <th className="py-2 pr-2 font-semibold text-slate-800">Désignation</th>
            <th className="w-16 py-2 text-right font-semibold text-slate-800">Qté</th>
            <th className="w-24 py-2 text-right font-semibold text-slate-800">P.U.</th>
            <th className="w-28 py-2 text-right font-semibold text-slate-800">Montant</th>
          </tr>
        </thead>
        <tbody>
          {model.lines.map((row, i) => (
            <tr key={i} className="border-b border-slate-200">
              <td className="py-2 pr-2 align-top text-slate-800">{row.description}</td>
              <td className="py-2 text-right tabular-nums text-slate-700">{row.quantity}</td>
              <td className="py-2 text-right tabular-nums text-slate-700">{money(row.unitPrice)}</td>
              <td className="py-2 text-right tabular-nums font-medium text-slate-900">{money(row.lineTotal)}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <div className="mt-6 ml-auto w-full max-w-xs space-y-1 text-[10pt]">
        <div className="flex justify-between text-slate-700">
          <span>Sous-total</span>
          <span className="tabular-nums">{money(model.subtotalLines)} TND</span>
        </div>
        {model.discountAmount > 0 ? (
          <div className="flex justify-between text-slate-700">
            <span>Remise</span>
            <span className="tabular-nums">−{money(model.discountAmount)} TND</span>
          </div>
        ) : null}
        <div className="flex justify-between text-slate-700">
          <span>Base HT</span>
          <span className="tabular-nums">{money(model.subtotalAfterDiscount)} TND</span>
        </div>
        {model.taxPercent > 0 ? (
          <div className="flex justify-between text-slate-700">
            <span>TVA ({money(model.taxPercent)}%)</span>
            <span className="tabular-nums">{money(model.taxAmount)} TND</span>
          </div>
        ) : null}
        <div className="flex justify-between border-t border-slate-400 pt-2 text-sm font-bold text-slate-900">
          <span>Total TTC</span>
          <span className="tabular-nums">{money(model.total)} TND</span>
        </div>
      </div>

      {model.invoiceNotes ? (
        <div className="mt-8 border-t border-slate-200 pt-4 text-[10pt] text-slate-600">
          <p className="font-semibold text-slate-800">Notes</p>
          <p className="mt-1 whitespace-pre-wrap">{model.invoiceNotes}</p>
        </div>
      ) : null}

      {model.footerNote ? (
        <div className="mt-10 border-t border-slate-200 pt-3 text-center text-[9pt] text-slate-500">{model.footerNote}</div>
      ) : null}
    </div>
  );
}

const COPY: Record<
  Lang,
  {
    title: string;
    profileCard: string;
    composerCard: string;
    saveProfile: string;
    siteDefaults: string;
    businessName: string;
    logo: string;
    email: string;
    phone: string;
    address: string;
    mf: string;
    rc: string;
    footer: string;
    client: string;
    clientName: string;
    importBooking: string;
    importNone: string;
    date: string;
    discount: string;
    tax: string;
    notes: string;
    lines: string;
    designation: string;
    qty: string;
    unit: string;
    addLine: string;
    preview: string;
    print: string;
    newDraft: string;
    nextNumber: string;
    printHint: string;
    saved: string;
    logoErr: string;
    previewTitle: string;
    close: string;
  }
> = {
  fr: {
    title: "Facture",
    profileCard: "En-tête (magasin)",
    composerCard: "Nouvelle facture",
    saveProfile: "Enregistrer l’en-tête",
    siteDefaults: "Remplir depuis le site",
    businessName: "Raison sociale (optionnel)",
    logo: "Logo",
    email: "E-mail",
    phone: "Téléphone",
    address: "Adresse",
    mf: "Matricule fiscal (optionnel)",
    rc: "RC (optionnel)",
    footer: "Pied de page (toutes factures)",
    client: "Client",
    clientName: "Nom",
    importBooking: "Importer depuis une réservation",
    importNone: "— Choisir —",
    date: "Date",
    discount: "Remise (TND)",
    tax: "TVA %",
    notes: "Notes (cette facture)",
    lines: "Lignes",
    designation: "Désignation",
    qty: "Qté",
    unit: "P.U. TND",
    addLine: "Ligne",
    preview: "Aperçu",
    print: "Imprimer / PDF",
    newDraft: "Nouvelle facture",
    nextNumber: "Prochain numéro",
    printHint: "Le numéro est réservé à l’ouverture de l’impression. Utilisez « Enregistrer au format PDF » dans la boîte d’impression.",
    saved: "En-tête enregistré.",
    logoErr: "Logo trop lourd ou format non supporté.",
    previewTitle: "Aperçu facture",
    close: "Fermer",
  },
  en: {
    title: "Invoice",
    profileCard: "Header (shop)",
    composerCard: "New invoice",
    saveProfile: "Save header",
    siteDefaults: "Fill from website",
    businessName: "Business name (optional)",
    logo: "Logo",
    email: "Email",
    phone: "Phone",
    address: "Address",
    mf: "Tax ID (optional)",
    rc: "Trade register (optional)",
    footer: "Footer (all invoices)",
    client: "Client",
    clientName: "Name",
    importBooking: "Import from a booking",
    importNone: "— Select —",
    date: "Date",
    discount: "Discount (TND)",
    tax: "VAT %",
    notes: "Notes (this invoice)",
    lines: "Lines",
    designation: "Description",
    qty: "Qty",
    unit: "Unit TND",
    addLine: "Line",
    preview: "Preview",
    print: "Print / PDF",
    newDraft: "New invoice",
    nextNumber: "Next number",
    printHint: "The number is reserved when the print dialog opens. Choose “Save as PDF” in the print dialog.",
    saved: "Header saved.",
    logoErr: "Logo too large or unsupported format.",
    previewTitle: "Invoice preview",
    close: "Close",
  },
  ar: {
    title: "فاتورة",
    profileCard: "ترويسة المتجر",
    composerCard: "فاتورة جديدة",
    saveProfile: "حفظ الترويسة",
    siteDefaults: "تعبئة من الموقع",
    businessName: "الاسم التجاري (اختياري)",
    logo: "الشعار",
    email: "البريد",
    phone: "الهاتف",
    address: "العنوان",
    mf: "المعرف الجبائي (اختياري)",
    rc: "السجل التجاري (اختياري)",
    footer: "تذييل (كل الفواتير)",
    client: "العميل",
    clientName: "الاسم",
    importBooking: "استيراد من حجز",
    importNone: "— اختر —",
    date: "التاريخ",
    discount: "خصم (د.ت)",
    tax: "الضريبة %",
    notes: "ملاحظات (هذه الفاتورة)",
    lines: "البنود",
    designation: "البيان",
    qty: "الكمية",
    unit: "س.و د.ت",
    addLine: "سطر",
    preview: "معاينة",
    print: "طباعة / PDF",
    newDraft: "فاتورة جديدة",
    nextNumber: "الرقم التالي",
    printHint: "يُحجز الرقم عند فتح نافذة الطباعة. اختر «حفظ كـ PDF» من الطابعة.",
    saved: "تم حفظ الترويسة.",
    logoErr: "الشعار كبير جداً أو الصيغة غير مدعومة.",
    previewTitle: "معاينة الفاتورة",
    close: "إغلاق",
  },
};

export function InvoiceFactureSection({ bookings, lang }: { bookings: CheckoutBooking[]; lang: Lang }) {
  const t = COPY[lang];
  const [profile, setProfile] = useState<InvoiceProfile>(() => getInvoiceProfile());
  const [nextCode, setNextCode] = useState(() => peekNextInvoiceCode());
  const [invoiceDate, setInvoiceDate] = useState(() => format(new Date(), "yyyy-MM-dd"));
  const [clientName, setClientName] = useState("");
  const [clientPhone, setClientPhone] = useState("");
  const [clientEmail, setClientEmail] = useState("");
  const [clientAddress, setClientAddress] = useState("");
  const [lines, setLines] = useState<InvoiceDraftLine[]>(() => [emptyDraftLine()]);
  const [discountAmount, setDiscountAmount] = useState(0);
  const [taxPercent, setTaxPercent] = useState(19);
  const [invoiceNotes, setInvoiceNotes] = useState("");
  const [previewOpen, setPreviewOpen] = useState(false);
  const [printSnapshot, setPrintSnapshot] = useState<InvoicePrintModel | null>(null);

  const refreshNextCode = useCallback(() => setNextCode(peekNextInvoiceCode()), []);

  useEffect(() => {
    setProfile(getInvoiceProfile());
    refreshNextCode();
  }, [refreshNextCode]);

  const liveModel = useMemo(
    () =>
      buildPrintModel(
        profile,
        nextCode,
        invoiceDate,
        clientName,
        clientPhone,
        clientEmail,
        clientAddress,
        lines,
        discountAmount,
        taxPercent,
        invoiceNotes,
      ),
    [
      profile,
      nextCode,
      invoiceDate,
      clientName,
      clientPhone,
      clientEmail,
      clientAddress,
      lines,
      discountAmount,
      taxPercent,
      invoiceNotes,
    ],
  );

  const onSaveProfile = () => {
    saveInvoiceProfile(profile);
    toast.success(t.saved);
  };

  const onSiteDefaults = () => {
    setProfile((p) => ({
      ...p,
      email: p.email.trim() || EMAIL,
      phone: p.phone.trim() || PHONE_DISPLAY,
      businessName: p.businessName.trim() || SITE_BRAND,
    }));
    toast.success(lang === "en" ? "Filled from site." : lang === "ar" ? "تم التعبئة من الموقع." : "Champs site appliqués.");
  };

  const onLogoFile = async (file: File | null) => {
    if (!file) return;
    try {
      const url = await compressLogoToDataUrl(file);
      setProfile((p) => ({ ...p, logoDataUrl: url }));
    } catch {
      toast.error(t.logoErr);
    }
  };

  const updateLine = (id: string, patch: Partial<InvoiceDraftLine>) => {
    setLines((prev) => prev.map((ln) => (ln.id === id ? { ...ln, ...patch } : ln)));
  };

  const removeLine = (id: string) => {
    setLines((prev) => (prev.length <= 1 ? prev : prev.filter((ln) => ln.id !== id)));
  };

  const addLine = () => setLines((prev) => [...prev, emptyDraftLine()]);

  const resetDraft = () => {
    setInvoiceDate(format(new Date(), "yyyy-MM-dd"));
    setClientName("");
    setClientPhone("");
    setClientEmail("");
    setClientAddress("");
    setLines([emptyDraftLine()]);
    setDiscountAmount(0);
    setTaxPercent(19);
    setInvoiceNotes("");
    refreshNextCode();
  };

  const onImportBooking = (bookingId: string) => {
    if (!bookingId) return;
    const b = bookings.find((x) => x.id === bookingId);
    if (!b) return;
    setClientName(b.customerName);
    setClientPhone(b.phone);
    setClientEmail(b.email ?? "");
    setClientAddress(b.address);
    const dl = draftLinesFromBooking(b);
    setLines(dl.length ? dl : [emptyDraftLine()]);
    const sug = suggestedTaxPercentFromBooking(b);
    setTaxPercent(sug > 0 ? sug : 0);
    try {
      setInvoiceDate(format(parseISO(b.createdAt), "yyyy-MM-dd"));
    } catch {
      setInvoiceDate(format(new Date(), "yyyy-MM-dd"));
    }
    toast.success(lang === "en" ? "Booking imported." : lang === "ar" ? "تم استيراد الحجز." : "Réservation importée.");
  };

  const runPrint = () => {
    const code = consumeNextInvoiceCode();
    const model = buildPrintModel(
      profile,
      code,
      invoiceDate,
      clientName,
      clientPhone,
      clientEmail,
      clientAddress,
      lines,
      discountAmount,
      taxPercent,
      invoiceNotes,
    );
    flushSync(() => {
      setPrintSnapshot(model);
    });
    document.body.classList.add("spectro-print-invoice");
    const cleanup = () => {
      document.body.classList.remove("spectro-print-invoice");
      setPrintSnapshot(null);
      refreshNextCode();
      window.removeEventListener("afterprint", cleanup);
    };
    window.addEventListener("afterprint", cleanup);
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        window.print();
      });
    });
    toast.message(
      lang === "en" ? "Print dialog" : lang === "ar" ? "نافذة الطباعة" : "Impression",
      { description: t.printHint },
    );
  };

  const portalNode =
    typeof document !== "undefined" ? document.body : null;

  return (
    <div className="space-y-6">
      <div>
        <h2 className="spectro-admin-title flex items-center gap-2">
          <FileText className="h-5 w-5 text-[#E4A098]" />
          {t.title}
        </h2>
        <p className="spectro-admin-subtitle mt-1 max-w-3xl">
          {lang === "en"
            ? "Configure your shop header once, compose lines, preview, then print or save as PDF for your client."
            : lang === "ar"
              ? "اضبط ترويسة المتجر مرة واحدة، أضف البنود، ثم اطبع أو احفظ PDF للعميل."
              : "Configurez l’en-tête une fois, saisissez les lignes, aperçu puis impression ou PDF pour le client."}
        </p>
      </div>

      <div className="spectro-admin-card p-5">
        <h3 className="spectro-admin-title mb-4">{t.profileCard}</h3>
        <div className="grid gap-4 md:grid-cols-2">
          <div className="grid gap-1.5">
            <Label className="text-slate-300">{t.businessName}</Label>
            <Input
              value={profile.businessName}
              onChange={(e) => setProfile((p) => ({ ...p, businessName: e.target.value }))}
              placeholder={SITE_BRAND}
              className="border-white/10 bg-[#0b0e14] text-white"
            />
          </div>
          <div className="grid gap-1.5">
            <Label className="text-slate-300">{t.logo}</Label>
            <Input
              type="file"
              accept="image/*"
              className="cursor-pointer border-white/10 bg-[#0b0e14] text-sm text-slate-300 file:mr-2 file:rounded file:border-0 file:bg-[#E4A098]/20 file:px-2 file:py-1 file:text-[#E4A098]"
              onChange={(e) => void onLogoFile(e.target.files?.[0] ?? null)}
            />
            {profile.logoDataUrl ? (
              <img src={profile.logoDataUrl} alt="" className="mt-2 h-14 w-auto max-w-[120px] rounded border border-white/10 object-contain" />
            ) : null}
          </div>
          <div className="grid gap-1.5">
            <Label className="text-slate-300">{t.email}</Label>
            <Input
              value={profile.email}
              onChange={(e) => setProfile((p) => ({ ...p, email: e.target.value }))}
              className="border-white/10 bg-[#0b0e14] text-white"
              type="email"
            />
          </div>
          <div className="grid gap-1.5">
            <Label className="text-slate-300">{t.phone}</Label>
            <Input
              value={profile.phone}
              onChange={(e) => setProfile((p) => ({ ...p, phone: e.target.value }))}
              className="border-white/10 bg-[#0b0e14] text-white"
            />
          </div>
          <div className="grid gap-1.5 md:col-span-2">
            <Label className="text-slate-300">{t.address}</Label>
            <Textarea
              value={profile.address}
              onChange={(e) => setProfile((p) => ({ ...p, address: e.target.value }))}
              rows={3}
              className="border-white/10 bg-[#0b0e14] text-white"
            />
          </div>
          <div className="grid gap-1.5">
            <Label className="text-slate-300">{t.mf}</Label>
            <Input
              value={profile.matriculeFiscal}
              onChange={(e) => setProfile((p) => ({ ...p, matriculeFiscal: e.target.value }))}
              className="border-white/10 bg-[#0b0e14] text-white"
            />
          </div>
          <div className="grid gap-1.5">
            <Label className="text-slate-300">{t.rc}</Label>
            <Input
              value={profile.rc}
              onChange={(e) => setProfile((p) => ({ ...p, rc: e.target.value }))}
              className="border-white/10 bg-[#0b0e14] text-white"
            />
          </div>
          <div className="grid gap-1.5 md:col-span-2">
            <Label className="text-slate-300">{t.footer}</Label>
            <Textarea
              value={profile.footerNote}
              onChange={(e) => setProfile((p) => ({ ...p, footerNote: e.target.value }))}
              rows={2}
              className="border-white/10 bg-[#0b0e14] text-white"
              placeholder="Merci de votre confiance — …"
            />
          </div>
        </div>
        <div className="mt-4 flex flex-wrap gap-2">
          <Button type="button" onClick={onSaveProfile} className="bg-[#E4A098] text-[#0b0e14] hover:bg-[#E4A098]/90">
            {t.saveProfile}
          </Button>
          <Button type="button" variant="outline" onClick={onSiteDefaults} className="border-white/15 text-slate-200">
            <RefreshCw className="mr-2 h-4 w-4" />
            {t.siteDefaults}
          </Button>
        </div>
      </div>

      <div className="spectro-admin-card p-5">
        <h3 className="spectro-admin-title mb-4">{t.composerCard}</h3>
        <div className="mb-4 flex flex-wrap items-center gap-3 text-sm text-slate-400">
          <span>
            {t.nextNumber}: <span className="font-mono font-semibold text-[#E4A098]">{nextCode}</span>
          </span>
        </div>

        {bookings.length > 0 ? (
          <div className="mb-4 grid gap-1.5 max-w-md">
            <Label className="text-slate-300">{t.importBooking}</Label>
            <Select onValueChange={onImportBooking}>
              <SelectTrigger className="border-white/10 bg-[#0b0e14] text-white">
                <SelectValue placeholder={t.importNone} />
              </SelectTrigger>
              <SelectContent>
                {bookings.map((b) => (
                  <SelectItem key={b.id} value={b.id}>
                    {b.customerName} — {formatTND(b.total)} — {format(parseISO(b.createdAt), "dd/MM/yyyy", { locale: fr })}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        ) : null}

        <div className="grid gap-4 md:grid-cols-2">
          <div className="grid gap-1.5 md:col-span-2">
            <Label className="text-slate-300">{t.client}</Label>
          </div>
          <div className="grid gap-1.5">
            <Label className="text-slate-300">{t.clientName}</Label>
            <Input
              value={clientName}
              onChange={(e) => setClientName(e.target.value)}
              className="border-white/10 bg-[#0b0e14] text-white"
            />
          </div>
          <div className="grid gap-1.5">
            <Label className="text-slate-300">{t.phone}</Label>
            <Input
              value={clientPhone}
              onChange={(e) => setClientPhone(e.target.value)}
              className="border-white/10 bg-[#0b0e14] text-white"
            />
          </div>
          <div className="grid gap-1.5">
            <Label className="text-slate-300">{t.email}</Label>
            <Input
              value={clientEmail}
              onChange={(e) => setClientEmail(e.target.value)}
              className="border-white/10 bg-[#0b0e14] text-white"
              type="email"
            />
          </div>
          <div className="grid gap-1.5">
            <Label className="text-slate-300">{t.date}</Label>
            <Input
              type="date"
              value={invoiceDate}
              onChange={(e) => setInvoiceDate(e.target.value)}
              className="border-white/10 bg-[#0b0e14] text-white"
            />
          </div>
          <div className="grid gap-1.5 md:col-span-2">
            <Label className="text-slate-300">{t.address}</Label>
            <Textarea
              value={clientAddress}
              onChange={(e) => setClientAddress(e.target.value)}
              rows={2}
              className="border-white/10 bg-[#0b0e14] text-white"
            />
          </div>
          <div className="grid gap-1.5">
            <Label className="text-slate-300">{t.discount}</Label>
            <Input
              type="number"
              min={0}
              step={0.01}
              value={discountAmount || ""}
              onChange={(e) => setDiscountAmount(Number(e.target.value) || 0)}
              className="border-white/10 bg-[#0b0e14] text-white"
            />
          </div>
          <div className="grid gap-1.5">
            <Label className="text-slate-300">{t.tax}</Label>
            <Input
              type="number"
              min={0}
              step={0.5}
              value={taxPercent || ""}
              onChange={(e) => setTaxPercent(Number(e.target.value) || 0)}
              className="border-white/10 bg-[#0b0e14] text-white"
            />
          </div>
          <div className="grid gap-1.5 md:col-span-2">
            <Label className="text-slate-300">{t.notes}</Label>
            <Textarea
              value={invoiceNotes}
              onChange={(e) => setInvoiceNotes(e.target.value)}
              rows={2}
              className="border-white/10 bg-[#0b0e14] text-white"
            />
          </div>
        </div>

        <div className="mt-6">
          <Label className="text-slate-300">{t.lines}</Label>
          <div className="mt-2 space-y-2">
            {lines.map((ln) => (
              <div key={ln.id} className="flex flex-wrap items-end gap-2 rounded-lg border border-white/[0.06] bg-[#0b0e14]/50 p-3">
                <div className="min-w-[180px] flex-1 grid gap-1">
                  <span className="text-xs text-slate-500">{t.designation}</span>
                  <Input
                    value={ln.description}
                    onChange={(e) => updateLine(ln.id, { description: e.target.value })}
                    className="border-white/10 bg-[#0b0e14] text-white"
                  />
                </div>
                <div className="w-20 grid gap-1">
                  <span className="text-xs text-slate-500">{t.qty}</span>
                  <Input
                    type="number"
                    min={0}
                    step={1}
                    value={ln.quantity}
                    onChange={(e) => updateLine(ln.id, { quantity: Math.max(0, Number(e.target.value) || 0) })}
                    className="border-white/10 bg-[#0b0e14] text-white"
                  />
                </div>
                <div className="w-28 grid gap-1">
                  <span className="text-xs text-slate-500">{t.unit}</span>
                  <Input
                    type="number"
                    min={0}
                    step={0.01}
                    value={ln.unitPrice || ""}
                    onChange={(e) => updateLine(ln.id, { unitPrice: Math.max(0, Number(e.target.value) || 0) })}
                    className="border-white/10 bg-[#0b0e14] text-white"
                  />
                </div>
                <Button
                  type="button"
                  variant="ghost"
                  size="icon"
                  className="text-slate-500 hover:text-red-400"
                  onClick={() => removeLine(ln.id)}
                  aria-label="Remove line"
                >
                  <Trash2 className="h-4 w-4" />
                </Button>
              </div>
            ))}
          </div>
          <Button type="button" variant="outline" size="sm" className="mt-2 border-white/15 text-slate-200" onClick={addLine}>
            <Plus className="mr-1 h-4 w-4" />
            {t.addLine}
          </Button>
        </div>

        <div className="mt-6 flex flex-wrap gap-2 border-t border-white/[0.06] pt-4">
          <Button type="button" variant="outline" onClick={() => setPreviewOpen(true)} className="border-white/15 text-slate-200">
            {t.preview}
          </Button>
          <Button type="button" onClick={runPrint} className="bg-[#E4A098] text-[#0b0e14] hover:bg-[#E4A098]/90">
            <Printer className="mr-2 h-4 w-4" />
            {t.print}
          </Button>
          <Button type="button" variant="secondary" onClick={resetDraft} className="bg-white/10 text-white hover:bg-white/15">
            {t.newDraft}
          </Button>
        </div>
      </div>

      <Dialog open={previewOpen} onOpenChange={setPreviewOpen}>
        <DialogContent className="max-h-[90vh] max-w-[640px] overflow-y-auto border-white/10 bg-[#12151c] text-white">
          <DialogHeader>
            <DialogTitle>{t.previewTitle}</DialogTitle>
          </DialogHeader>
          <div className="rounded-lg border border-white/10 bg-white p-6 text-slate-900">
            <InvoicePrintSheet model={{ ...liveModel, invoiceCode: nextCode }} />
          </div>
          <DialogFooter className="gap-2 sm:gap-0">
            <Button variant="outline" onClick={() => setPreviewOpen(false)}>
              {t.close}
            </Button>
            <Button
              className="bg-[#E4A098] text-[#0b0e14]"
              onClick={() => {
                setPreviewOpen(false);
                runPrint();
              }}
            >
              <Printer className="mr-2 h-4 w-4" />
              {t.print}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {portalNode && printSnapshot
        ? createPortal(<InvoicePrintSheet model={printSnapshot} forPrint />, portalNode)
        : null}

      <style>{`
        @media screen {
          #spectro-invoice-print-sheet {
            position: fixed;
            left: -12000px;
            top: 0;
            width: 210mm;
            min-height: 260mm;
            padding: 12mm;
            background: white;
            box-sizing: border-box;
          }
        }
      `}</style>
    </div>
  );
}
