import { useEffect, useMemo, useRef, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import {
  LayoutDashboard,
  Eye,
  CalendarCheck,
  Users,
  BarChart3,
  ChevronLeft,
  ChevronRight,
  Plus,
  Search,
  DollarSign,
  Activity,
  Trash2,
  Pencil,
  LogOut,
  Phone,
  Mail,
  MapPin,
  Package,
  FileSpreadsheet,
  FileDown,
} from "lucide-react";
import { toast } from "sonner";
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Line,
  LineChart,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useSpectroAdminData } from "@/hooks/useSpectroAdminData";
import { logoutAdmin } from "@/lib/adminAuth";
import {
  addManualCustomer,
  addOpticProduct,
  deleteBooking,
  deleteManualCustomer,
  deleteOpticProduct,
  syncShopCatalogToAdminOptics,
  updateBookingStatus,
  updateOpticProduct,
  type BookingStatus,
  type CheckoutBooking,
  type OpticProduct,
} from "@/lib/spectroAdminStorage";
import { SHOP_CATALOG } from "@/data/shopCatalog";
import {
  formatReceivedAt,
  formatTND,
  getMonthlyBookingStats,
  getProductMixForPie,
  getTotalRevenueTND,
} from "@/lib/spectroAdminAnalytics";
import { cn } from "@/lib/utils";
import {
  downloadBookingTemplateExcel,
  downloadBookingsExportExcel,
} from "@/lib/bookingExcelExport";
import { processProductPhoto, type ProductImageVariant } from "@/lib/imagePipeline";

type TabId = "overview" | "optic" | "bookings" | "customers" | "analytics";

type Lang = "fr" | "en" | "ar";

const TAB_LABELS: Record<TabId, Record<Lang, string>> = {
  overview: { fr: "Vue d'ensemble", en: "Overview", ar: "نظرة عامة" },
  optic: { fr: "Optique", en: "Optic", ar: "بصريات" },
  bookings: { fr: "Réservations", en: "Bookings", ar: "الحجوزات" },
  customers: { fr: "Clients", en: "Customers", ar: "العملاء" },
  analytics: { fr: "Analytique", en: "Analytics", ar: "التحليلات" },
};

const BACK_LINK: Record<Lang, string> = {
  fr: "← Retour au site",
  en: "← Back to site",
  ar: "← العودة للموقع",
};

const sidebarItems: { id: TabId; icon: typeof LayoutDashboard; label: string }[] = [
  { id: "overview", icon: LayoutDashboard, label: "Overview" },
  { id: "optic", icon: Eye, label: "Optic" },
  { id: "bookings", icon: CalendarCheck, label: "Bookings" },
  { id: "customers", icon: Users, label: "Customers" },
  { id: "analytics", icon: BarChart3, label: "Analytics" },
];

/** DriveX-style tooltip: dark panel + cyan border */
const chartTooltipStyle = {
  background: "#0f1419",
  border: "1px solid rgba(0, 229, 255, 0.18)",
  borderRadius: "8px",
  color: "#f1f5f9",
  fontSize: "12px",
} as const;

const ACCENT_CYAN = "#00e5ff";

const statusColors: Record<BookingStatus, string> = {
  pending: "bg-amber-500/20 text-amber-400",
  confirmed: "bg-cyan-500/20 text-cyan-400",
  completed: "bg-primary/20 text-primary",
  cancelled: "bg-destructive/20 text-destructive",
};

const CATEGORY_LABELS: Record<OpticProduct["category"], string> = {
  men: "Homme",
  women: "Femme",
  kids: "Enfant",
  sport: "Sport",
  sun: "Solaire",
  other: "Autre",
};

export function SpectroAdminDashboard() {
  const navigate = useNavigate();
  const location = useLocation();
  const { bookings, optics, manualCustomers, derivedCustomers, refresh } = useSpectroAdminData();
  const [collapsed, setCollapsed] = useState(false);
  const [activeTab, setActiveTab] = useState<TabId>("overview");
  const [lang, setLang] = useState<Lang>("fr");

  useEffect(() => {
    const tab = (location.state as { defaultTab?: TabId } | null)?.defaultTab;
    if (tab && sidebarItems.some((s) => s.id === tab)) {
      setActiveTab(tab);
    }
  }, [location.state]);

  useEffect(() => {
    syncShopCatalogToAdminOptics(SHOP_CATALOG);
  }, []);

  const totalBookings = bookings.length;
  const revenue = getTotalRevenueTND(bookings);
  const pending = bookings.filter((b) => b.status === "pending").length;
  const monthlyChart = useMemo(() => getMonthlyBookingStats(bookings), [bookings]);
  const pieMix = useMemo(() => getProductMixForPie(bookings), [bookings]);
  const recent = bookings.slice(0, 8);

  return (
    <div dir={lang === "ar" ? "rtl" : "ltr"} className="spectro-admin dark min-h-screen font-sans antialiased">
      <motion.aside
        animate={{ width: collapsed ? 72 : 240 }}
        className="fixed bottom-0 left-0 top-0 z-40 flex flex-col border-r border-white/[0.06] bg-[#12151c]"
      >
        <div className="flex h-16 items-center gap-2 border-b border-white/[0.06] px-4">
          <div className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-lg bg-[#00e5ff]/10">
            <Eye className="h-5 w-5 text-[#00e5ff]" strokeWidth={2.25} />
          </div>
          {!collapsed && (
            <span className="font-display text-lg font-bold tracking-wide text-white">
              SPECTRO <span className="text-[#00e5ff]">+</span>
            </span>
          )}
        </div>
        <nav className="flex-1 space-y-1 px-2 py-4">
          {sidebarItems.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setActiveTab(item.id)}
              className={cn(
                "flex w-full items-center gap-3 rounded-lg py-2.5 pl-3 pr-3 text-sm transition-colors",
                activeTab === item.id
                  ? "border-l-2 border-[#00e5ff] bg-[#00e5ff]/10 font-semibold text-[#00e5ff]"
                  : "border-l-2 border-transparent text-slate-400 hover:bg-white/[0.04] hover:text-slate-200",
              )}
            >
              <item.icon className="h-5 w-5 flex-shrink-0" />
              {!collapsed && <span>{TAB_LABELS[item.id][lang]}</span>}
            </button>
          ))}
        </nav>
        <div className="space-y-1 border-t border-white/[0.06] p-2">
          <button
            type="button"
            onClick={() => {
              logoutAdmin();
              navigate("/admin/login", { replace: true });
              toast.success("Déconnexion");
            }}
            className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm text-slate-400 transition-colors hover:bg-white/[0.04] hover:text-red-400"
          >
            <LogOut className="h-5 w-5 shrink-0" />
            {!collapsed && (
              <span>
                {lang === "fr" ? "Déconnexion" : lang === "ar" ? "خروج" : "Log out"}
              </span>
            )}
          </button>
          <button
            type="button"
            onClick={() => setCollapsed(!collapsed)}
            className="flex w-full items-center justify-center rounded-lg p-2 text-slate-500 hover:bg-white/[0.04] hover:text-slate-300"
          >
            {collapsed ? <ChevronRight className="h-4 w-4" /> : <ChevronLeft className="h-4 w-4" />}
          </button>
        </div>
      </motion.aside>

      <main
        className="min-h-screen transition-all duration-300"
        style={{ marginLeft: collapsed ? 72 : 240 }}
      >
        <header className="flex h-16 items-center justify-between border-b border-white/[0.06] bg-[#0b0e14]/90 px-6 backdrop-blur-md">
          <h1 className="font-display text-xl font-semibold tracking-tight text-white">
            {TAB_LABELS[activeTab][lang]}
          </h1>
          <div className="flex items-center gap-4">
            <div className="flex rounded-full border border-white/10 bg-black/20 p-0.5 text-xs font-medium">
              {(["fr", "en", "ar"] as const).map((l) => (
                <button
                  key={l}
                  type="button"
                  onClick={() => setLang(l)}
                  className={cn(
                    "rounded-full px-3 py-1.5 uppercase tracking-wide transition-all",
                    lang === l
                      ? "bg-[#00e5ff] font-semibold text-[#0b0e14] shadow-[0_0_16px_rgba(0,229,255,0.35)]"
                      : "text-slate-500 hover:text-slate-300",
                  )}
                >
                  {l}
                </button>
              ))}
            </div>
            <Link
              to="/"
              className="text-sm text-slate-400 transition-colors hover:text-[#00e5ff]"
            >
              {BACK_LINK[lang]}
            </Link>
          </div>
        </header>

        <div className="p-6">
          {activeTab === "overview" && (
            <OverviewSection
              totalBookings={totalBookings}
              revenue={revenue}
              pending={pending}
              fleetCount={optics.length}
              monthlyChart={monthlyChart}
              pieMix={pieMix}
              recent={recent}
            />
          )}
          {activeTab === "optic" && <OpticSection optics={optics} onChanged={refresh} />}
          {activeTab === "bookings" && (
            <BookingsSection bookings={bookings} onChanged={refresh} lang={lang} />
          )}
          {activeTab === "customers" && (
            <CustomersSection
              derived={derivedCustomers}
              manual={manualCustomers}
              onChanged={refresh}
            />
          )}
          {activeTab === "analytics" && <AnalyticsSection bookings={bookings} />}
        </div>
      </main>
    </div>
  );
}

function OverviewSection({
  totalBookings,
  revenue,
  pending,
  fleetCount,
  monthlyChart,
  pieMix,
  recent,
}: {
  totalBookings: number;
  revenue: number;
  pending: number;
  fleetCount: number;
  monthlyChart: ReturnType<typeof getMonthlyBookingStats>;
  pieMix: ReturnType<typeof getProductMixForPie>;
  recent: CheckoutBooking[];
}) {
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard tone="blue" icon={CalendarCheck} label="Total commandes" value={String(totalBookings)} />
        <StatCard tone="emerald" icon={DollarSign} label="Chiffre d'affaires (hors annulés)" value={formatTND(revenue)} />
        <StatCard tone="violet" icon={Activity} label="En attente" value={String(pending)} />
        <StatCard tone="amber" icon={Package} label="Références optique (catalogue)" value={String(fleetCount)} />
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <div className="spectro-admin-card p-5">
          <h3 className="spectro-admin-title">Revenus (12 derniers mois)</h3>
          <p className="spectro-admin-subtitle mb-4">
            Basé sur les commandes enregistrées depuis « Finaliser la commande ».
          </p>
          <ResponsiveContainer width="100%" height={280}>
            <AreaChart data={monthlyChart}>
              <defs>
                <linearGradient id="colorRev" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor={ACCENT_CYAN} stopOpacity={0.4} />
                  <stop offset="95%" stopColor={ACCENT_CYAN} stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.06)" />
              <XAxis dataKey="month" stroke="#64748b" fontSize={11} angle={-35} textAnchor="end" height={56} />
              <YAxis stroke="#64748b" fontSize={12} tickFormatter={(v) => `${v} TND`} />
              <Tooltip
                contentStyle={chartTooltipStyle}
                formatter={(value: number, name: string) =>
                  name === "revenue" ? [formatTND(value), "Revenus"] : [value, "Commandes"]
                }
              />
              <Area
                type="monotone"
                dataKey="revenue"
                name="revenue"
                stroke={ACCENT_CYAN}
                fill="url(#colorRev)"
                strokeWidth={2.5}
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        <div className="spectro-admin-card p-5">
          <h3 className="spectro-admin-title">Commandes par produit</h3>
          <p className="spectro-admin-subtitle mb-4">
            Répartition des articles (quantités) sur les commandes.
          </p>
          {pieMix.length === 0 ? (
            <p className="py-16 text-center text-sm text-slate-500">Aucune donnée.</p>
          ) : (
            <>
              <ResponsiveContainer width="100%" height={280}>
                <PieChart>
                  <Pie data={pieMix} cx="50%" cy="50%" innerRadius={60} outerRadius={100} dataKey="value" strokeWidth={0}>
                    {pieMix.map((entry, index) => (
                      <Cell key={`${entry.name}-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip contentStyle={chartTooltipStyle} />
                </PieChart>
              </ResponsiveContainer>
              <div className="mt-2 flex flex-wrap justify-center gap-3">
                {pieMix.map((t) => (
                  <div key={t.name} className="flex items-center gap-1.5 text-xs text-slate-400">
                    <span className="h-2 w-2 rounded-full" style={{ background: t.color }} />
                    {t.name} ({t.value})
                  </div>
                ))}
              </div>
            </>
          )}
        </div>
      </div>

      <div className="overflow-hidden spectro-admin-card">
        <div className="border-b border-white/[0.06] p-5">
          <h3 className="spectro-admin-title">Commandes récentes</h3>
          <p className="spectro-admin-subtitle mt-1">
            Depuis « Finaliser la commande » sur le site
          </p>
        </div>
        <div className="overflow-x-auto">
          {recent.length === 0 ? (
            <p className="p-8 text-center text-sm text-slate-500">Aucune commande pour le moment.</p>
          ) : (
            <table className="w-full min-w-[900px] text-xs">
              <thead>
                <tr className="border-b border-white/[0.06] bg-black/20">
                  <th className="p-3 text-left font-medium uppercase tracking-wide text-slate-500">ID</th>
                  <th className="p-3 text-left font-medium uppercase tracking-wide text-slate-500">Nom</th>
                  <th className="p-3 text-left font-medium uppercase tracking-wide text-slate-500">Téléphone</th>
                  <th className="p-3 text-left font-medium uppercase tracking-wide text-slate-500">Articles</th>
                  <th className="p-3 text-left font-medium uppercase tracking-wide text-slate-500">Statut</th>
                  <th className="p-3 text-right font-medium uppercase tracking-wide text-slate-500">Total</th>
                </tr>
              </thead>
              <tbody>
                {recent.map((b) => (
                  <tr key={b.id} className="border-b border-white/[0.04] transition-colors hover:bg-white/[0.03]">
                    <td className="p-3 font-mono text-[#00e5ff]">{b.id}</td>
                    <td className="p-3 text-white">{b.customerName}</td>
                    <td className="p-3 text-slate-400">{b.phone}</td>
                    <td className="max-w-[200px] p-3 text-slate-400">
                      {b.items.map((i) => `${i.quantity}× ${i.name}`).join(", ")}
                    </td>
                    <td className="p-3">
                      <span className={cn("rounded-full px-2 py-0.5 text-[10px] font-medium capitalize", statusColors[b.status])}>
                        {b.status}
                      </span>
                    </td>
                    <td className="p-3 text-right font-semibold text-white">{formatTND(b.total)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>
    </div>
  );
}

const statToneIcon: Record<"blue" | "emerald" | "violet" | "amber", string> = {
  blue: "bg-sky-500/15 text-sky-400 ring-1 ring-sky-500/20",
  emerald: "bg-emerald-500/15 text-emerald-400 ring-1 ring-emerald-500/20",
  violet: "bg-violet-500/15 text-violet-400 ring-1 ring-violet-500/20",
  amber: "bg-amber-500/15 text-amber-400 ring-1 ring-amber-500/20",
};

function StatCard({
  icon: Icon,
  label,
  value,
  tone,
}: {
  icon: React.ComponentType<{ className?: string }>;
  label: string;
  value: string;
  tone: keyof typeof statToneIcon;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      className="spectro-admin-card p-5 shadow-[0_4px_24px_rgba(0,0,0,0.35)]"
    >
      <div className="mb-3 flex items-center justify-between">
        <div className={cn("flex h-10 w-10 items-center justify-center rounded-lg", statToneIcon[tone])}>
          <Icon className="h-5 w-5" />
        </div>
        <span className="text-[10px] font-semibold uppercase tracking-wider text-emerald-400/90">live</span>
      </div>
      <p className="font-display text-3xl font-bold tracking-tight text-white">{value}</p>
      <p className="mt-1.5 text-xs leading-snug text-slate-400">{label}</p>
    </motion.div>
  );
}

function OpticSection({ optics, onChanged }: { optics: OpticProduct[]; onChanged: () => void }) {
  const [q, setQ] = useState("");
  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState<OpticProduct | null>(null);
  const fileRef = useRef<HTMLInputElement>(null);
  const [form, setForm] = useState({
    name: "",
    brand: "",
    sku: "",
    category: "other" as OpticProduct["category"],
    price: "",
    stock: "",
    image: "",
  });
  const [photoData, setPhotoData] = useState("");
  const [isPhotoProcessing, setIsPhotoProcessing] = useState(false);
  const [photoError, setPhotoError] = useState("");
  const [generatedUrls, setGeneratedUrls] = useState<{ squareUrl: string; portraitUrl: string } | null>(null);
  const [selectedVariant, setSelectedVariant] = useState<ProductImageVariant | null>(null);

  const clearPhotoPreview = () => {
    if (photoData.startsWith("blob:")) URL.revokeObjectURL(photoData);
    setPhotoData("");
  };

  const reset = () => {
    setEditing(null);
    clearPhotoPreview();
    setPhotoError("");
    setGeneratedUrls(null);
    setSelectedVariant(null);
    setIsPhotoProcessing(false);
    setForm({ name: "", brand: "", sku: "", category: "other", price: "", stock: "", image: "" });
    if (fileRef.current) fileRef.current.value = "";
  };

  const openNew = () => {
    reset();
    setOpen(true);
  };

  const openEdit = (p: OpticProduct) => {
    setEditing(p);
    setForm({
      name: p.name,
      brand: p.brand,
      sku: p.sku,
      category: p.category,
      price: String(p.price),
      stock: String(p.stock),
      image: p.image.startsWith("data:") ? "" : p.image,
    });
    setPhotoError("");
    setGeneratedUrls(null);
    setSelectedVariant(null);
    setPhotoData(p.image.startsWith("data:") ? p.image : "");
    setOpen(true);
  };

  const filtered = useMemo(() => {
    const s = q.trim().toLowerCase();
    if (!s) return optics;
    return optics.filter((p) => `${p.brand} ${p.name} ${p.sku}`.toLowerCase().includes(s));
  }, [optics, q]);

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const price = Number(form.price);
    const stock = Number(form.stock);
    if (!form.name.trim() || !form.brand.trim() || !form.sku.trim()) {
      toast.error("Champs requis");
      return;
    }
    if (Number.isNaN(price) || price <= 0 || Number.isNaN(stock) || stock < 0) {
      toast.error("Prix ou stock invalide");
      return;
    }
    const generatedImage =
      selectedVariant && generatedUrls
        ? selectedVariant === "square"
          ? generatedUrls.squareUrl
          : generatedUrls.portraitUrl
        : "";
    const img = generatedImage || photoData || form.image.trim();
    if (!img) {
      toast.error("Ajoutez une image (fichier ou URL)");
      return;
    }
    if (editing) {
      updateOpticProduct(editing.id, {
        name: form.name.trim(),
        brand: form.brand.trim(),
        sku: form.sku.trim(),
        category: form.category,
        price,
        stock,
        image: img,
      });
      toast.success("Produit mis à jour");
    } else {
      addOpticProduct({
        name: form.name.trim(),
        brand: form.brand.trim(),
        sku: form.sku.trim(),
        category: form.category,
        price,
        stock,
        image: img,
      });
      toast.success("Produit ajouté");
    }
    setOpen(false);
    reset();
    onChanged();
  };

  useEffect(() => {
    return () => {
      if (photoData.startsWith("blob:")) URL.revokeObjectURL(photoData);
    };
  }, [photoData]);

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative max-w-md flex-1">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500" />
          <Input
            placeholder="Rechercher une monture, une marque, SKU…"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            className="border-white/10 bg-black/25 pl-10 text-white placeholder:text-slate-600"
          />
        </div>
        <Button
          type="button"
          className="gap-2 bg-[#00e5ff] font-semibold text-[#0b0e14] shadow-[0_0_20px_rgba(0,229,255,0.25)] hover:bg-[#33ebff]"
          onClick={openNew}
        >
          <Plus className="h-4 w-4" />
          Nouveau produit optique
        </Button>
      </div>

      <Dialog
        open={open}
        onOpenChange={(v) => {
          setOpen(v);
          if (!v) reset();
        }}
      >
        <DialogContent className="dark max-h-[90vh] overflow-y-auto border-white/10 bg-[#12151c] p-6 text-white shadow-2xl sm:max-w-lg [&>button]:text-slate-400 [&>button]:hover:bg-white/10 [&>button]:hover:text-white">
          <form onSubmit={onSubmit}>
            <DialogHeader>
              <DialogTitle className="text-xl font-semibold tracking-tight text-white">
                {editing ? "Modifier le produit" : "Nouveau produit optique"}
              </DialogTitle>
              <DialogDescription className="text-sm text-slate-400">
                Montures, solaires ou accessoires — stock local (navigateur).
              </DialogDescription>
            </DialogHeader>
            <div className="grid gap-3 py-4">
              <div className="grid gap-1.5">
                <Label className="text-slate-300">Marque</Label>
                <Input
                  value={form.brand}
                  onChange={(e) => setForm((f) => ({ ...f, brand: e.target.value }))}
                  required
                  className="border-white/10 bg-[#0b0e14] text-white placeholder:text-slate-500 focus-visible:border-[#00e5ff]/40 focus-visible:ring-[#00e5ff] focus-visible:ring-offset-0 focus-visible:ring-offset-[#12151c]"
                />
              </div>
              <div className="grid gap-1.5">
                <Label className="text-slate-300">Nom / modèle</Label>
                <Input
                  value={form.name}
                  onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
                  required
                  className="border-white/10 bg-[#0b0e14] text-white placeholder:text-slate-500 focus-visible:border-[#00e5ff]/40 focus-visible:ring-[#00e5ff] focus-visible:ring-offset-0 focus-visible:ring-offset-[#12151c]"
                />
              </div>
              <div className="grid gap-1.5">
                <Label className="text-slate-300">SKU</Label>
                <Input
                  value={form.sku}
                  onChange={(e) => setForm((f) => ({ ...f, sku: e.target.value }))}
                  required
                  className="border-white/10 bg-[#0b0e14] text-white placeholder:text-slate-500 focus-visible:border-[#00e5ff]/40 focus-visible:ring-[#00e5ff] focus-visible:ring-offset-0 focus-visible:ring-offset-[#12151c]"
                />
              </div>
              <div className="grid gap-1.5">
                <Label className="text-slate-300">Catégorie</Label>
                <Select value={form.category} onValueChange={(v) => setForm((f) => ({ ...f, category: v as OpticProduct["category"] }))}>
                  <SelectTrigger className="border-white/10 bg-[#0b0e14] text-white focus:ring-[#00e5ff] focus:ring-offset-0 focus:ring-offset-[#12151c] [&>span]:text-white">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent className="border-white/10 bg-[#1a1f2a] text-white">
                    {(Object.keys(CATEGORY_LABELS) as OpticProduct["category"][]).map((c) => (
                      <SelectItem key={c} value={c} className="focus:bg-white/10 focus:text-white">
                        {CATEGORY_LABELS[c]}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div className="grid gap-1.5">
                  <Label className="text-slate-300">Prix (TND)</Label>
                  <Input
                    type="number"
                    min={0}
                    step={0.01}
                    value={form.price}
                    onChange={(e) => setForm((f) => ({ ...f, price: e.target.value }))}
                    required
                    className="border-white/10 bg-[#0b0e14] text-white placeholder:text-slate-500 focus-visible:border-[#00e5ff]/40 focus-visible:ring-[#00e5ff] focus-visible:ring-offset-0 focus-visible:ring-offset-[#12151c]"
                  />
                </div>
                <div className="grid gap-1.5">
                  <Label className="text-slate-300">Stock</Label>
                  <Input
                    type="number"
                    min={0}
                    value={form.stock}
                    onChange={(e) => setForm((f) => ({ ...f, stock: e.target.value }))}
                    required
                    className="border-white/10 bg-[#0b0e14] text-white placeholder:text-slate-500 focus-visible:border-[#00e5ff]/40 focus-visible:ring-[#00e5ff] focus-visible:ring-offset-0 focus-visible:ring-offset-[#12151c]"
                  />
                </div>
              </div>
              <div className="grid gap-1.5">
                <Label className="text-slate-300">Image</Label>
                <input
                  ref={fileRef}
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={async (e) => {
                    const file = e.target.files?.[0];
                    if (!file) return;
                    setPhotoError("");
                    setIsPhotoProcessing(true);
                    try {
                      const result = await processProductPhoto(file);
                      clearPhotoPreview();
                      setPhotoData(result.removedPreviewUrl);
                      setGeneratedUrls({ squareUrl: result.squareUrl, portraitUrl: result.portraitUrl });
                      setSelectedVariant("square");
                      setForm((f) => ({ ...f, image: result.squareUrl }));
                      toast.success("Image traitée et générée (fond blanc).");
                    } catch (err) {
                      const msg = err instanceof Error ? err.message : "Erreur de traitement d'image.";
                      setPhotoError(msg);
                      toast.error(msg);
                    } finally {
                      setIsPhotoProcessing(false);
                      if (fileRef.current) fileRef.current.value = "";
                    }
                  }}
                />
                <Button
                  type="button"
                  variant="outline"
                  disabled={isPhotoProcessing}
                  onClick={() => fileRef.current?.click()}
                  className="border-white/15 bg-[#0b0e14] text-slate-200 hover:bg-white/5 hover:text-white"
                >
                  {isPhotoProcessing ? "Traitement en cours..." : "Importer & traiter l'image"}
                </Button>
                {photoError && <p className="text-xs text-red-300">{photoError}</p>}
                <Input
                  placeholder="Ou URL https://…"
                  value={form.image}
                  onChange={(e) => {
                    setForm((f) => ({ ...f, image: e.target.value }));
                    if (e.target.value.trim()) {
                      clearPhotoPreview();
                      setGeneratedUrls(null);
                      setSelectedVariant(null);
                    }
                  }}
                  disabled={isPhotoProcessing}
                  className="border-white/10 bg-[#0b0e14] text-white placeholder:text-slate-500 focus-visible:border-[#00e5ff]/40 focus-visible:ring-[#00e5ff] focus-visible:ring-offset-0 focus-visible:ring-offset-[#12151c] disabled:opacity-50"
                />
                {generatedUrls && (
                  <div className="mt-2 grid gap-2 sm:grid-cols-2">
                    <div className="rounded-md border border-white/10 bg-[#0b0e14] p-2">
                      <img src={generatedUrls.squareUrl} alt="" className="h-24 w-full rounded object-cover" />
                      <Button
                        type="button"
                        variant={selectedVariant === "square" ? "default" : "outline"}
                        size="sm"
                        className="mt-2 w-full"
                        onClick={() => {
                          setSelectedVariant("square");
                          setForm((f) => ({ ...f, image: generatedUrls.squareUrl }));
                        }}
                      >
                        Utiliser carré
                      </Button>
                    </div>
                    <div className="rounded-md border border-white/10 bg-[#0b0e14] p-2">
                      <img src={generatedUrls.portraitUrl} alt="" className="h-24 w-full rounded object-cover" />
                      <Button
                        type="button"
                        variant={selectedVariant === "portrait" ? "default" : "outline"}
                        size="sm"
                        className="mt-2 w-full"
                        onClick={() => {
                          setSelectedVariant("portrait");
                          setForm((f) => ({ ...f, image: generatedUrls.portraitUrl }));
                        }}
                      >
                        Utiliser portrait
                      </Button>
                    </div>
                  </div>
                )}
                {(photoData || form.image) && (
                  <img src={photoData || form.image} alt="" className="mt-2 max-h-32 rounded-md object-contain ring-1 ring-white/10" />
                )}
              </div>
            </div>
            <DialogFooter className="gap-2 sm:gap-0">
              <Button
                type="button"
                variant="outline"
                onClick={() => setOpen(false)}
                className="border-white/15 bg-transparent text-slate-200 hover:bg-white/10 hover:text-white"
              >
                Annuler
              </Button>
              <Button
                type="submit"
                className="bg-[#00e5ff] font-semibold text-[#0b0e14] shadow-[0_0_20px_rgba(0,229,255,0.2)] hover:bg-[#33ebff]"
              >
                {editing ? "Enregistrer" : "Ajouter"}
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>

      <div className="overflow-hidden spectro-admin-card">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-white/[0.06] bg-black/20">
                <th className="p-4 text-left font-medium text-slate-500">Produit</th>
                <th className="p-4 text-left font-medium text-slate-500">Catégorie</th>
                <th className="p-4 text-left font-medium text-slate-500">Prix</th>
                <th className="p-4 text-left font-medium text-slate-500">Stock</th>
                <th className="p-4 text-right font-medium text-slate-500">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((p) => (
                <tr key={p.id} className="border-b border-white/[0.04] hover:bg-white/[0.03]">
                  <td className="p-4">
                    <div className="flex items-center gap-3">
                      <img src={p.image} alt="" className="h-10 w-16 rounded-md object-cover ring-1 ring-white/10" />
                      <div>
                        <p className="font-semibold text-white">{p.name}</p>
                        <p className="text-xs text-slate-500">{p.brand}</p>
                        <p className="text-[11px] text-slate-600">{p.sku}</p>
                      </div>
                    </div>
                  </td>
                  <td className="p-4 text-slate-400">{CATEGORY_LABELS[p.category]}</td>
                  <td className="p-4 font-semibold tabular-nums text-[#00e5ff]">{formatTND(p.price)}</td>
                  <td className="p-4">{p.stock}</td>
                  <td className="p-4 text-right">
                    <button type="button" className="rounded-lg p-2 hover:bg-muted" onClick={() => openEdit(p)} title="Modifier">
                      <Pencil className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      className="rounded-lg p-2 text-destructive hover:bg-destructive/10"
                      onClick={() => {
                        if (!confirm(`Supprimer « ${p.name} » ?`)) return;
                        deleteOpticProduct(p.id);
                        toast.success("Produit supprimé");
                        onChanged();
                      }}
                      title="Supprimer"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {filtered.length === 0 && (
            <p className="p-8 text-center text-sm text-muted-foreground">Aucun produit. Ajoutez une monture ou une lunette.</p>
          )}
        </div>
      </div>
    </div>
  );
}

const BOOKING_FILTERS: Array<"all" | BookingStatus> = ["all", "pending", "confirmed", "completed", "cancelled"];

function BookingsSection({
  bookings,
  onChanged,
  lang,
}: {
  bookings: CheckoutBooking[];
  onChanged: () => void;
  lang: Lang;
}) {
  const [filter, setFilter] = useState<"all" | BookingStatus>("all");
  const filtered = useMemo(() => {
    if (filter === "all") return bookings;
    return bookings.filter((b) => b.status === filter);
  }, [bookings, filter]);

  const exportLabels = {
    template: lang === "fr" ? "Modèle Excel" : lang === "ar" ? "نموذج Excel" : "Excel template",
    exportAll: lang === "fr" ? "Exporter tout" : lang === "ar" ? "تصدير الكل" : "Export all",
    templateOk:
      lang === "fr"
        ? "Modèle Excel téléchargé"
        : lang === "ar"
          ? "تم تنزيل نموذج Excel"
          : "Excel template downloaded",
    exportOk:
      lang === "fr"
        ? "Export Excel généré"
        : lang === "ar"
          ? "تم إنشاء ملف Excel"
          : "Excel export created",
  } as const;

  return (
    <div className="spectro-admin-card">
      <div className="flex flex-col gap-3 border-b border-white/[0.06] p-5 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h3 className="spectro-admin-title">Toutes les commandes</h3>
          <p className="spectro-admin-subtitle">
            Enregistrées depuis le formulaire « Finaliser la commande » (checkout).
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <Button
            type="button"
            variant="outline"
            size="sm"
            className="border-white/10 bg-[#0b1118] text-slate-100 hover:bg-[#0d1520] hover:text-white"
            onClick={() => {
              downloadBookingTemplateExcel(lang);
              toast.success(exportLabels.templateOk);
            }}
          >
            <FileSpreadsheet className="mr-1.5 h-4 w-4" />
            {exportLabels.template}
          </Button>
          <Button
            type="button"
            variant="outline"
            size="sm"
            className="border-white/10 bg-[#0b1118] text-slate-100 hover:bg-[#0d1520] hover:text-white"
            onClick={() => {
              downloadBookingsExportExcel(bookings, lang);
              toast.success(exportLabels.exportOk);
            }}
          >
            <FileDown className="mr-1.5 h-4 w-4" />
            {exportLabels.exportAll}
          </Button>
          {BOOKING_FILTERS.map((s) => (
            <button
              key={s}
              type="button"
              onClick={() => setFilter(s)}
              className={cn(
                "rounded-lg px-3 py-1.5 text-xs font-medium capitalize",
                filter === s
                  ? "bg-[#00e5ff] font-medium text-[#0b0e14]"
                  : "bg-white/[0.06] text-slate-400 hover:text-white",
              )}
            >
              {s}
            </button>
          ))}
        </div>
      </div>
      <div className="space-y-4 p-4">
        {filtered.length === 0 ? (
          <p className="p-8 text-center text-sm text-muted-foreground">Aucune commande pour ce filtre.</p>
        ) : (
          filtered.map((b) => (
            <div key={b.id} className="rounded-xl border border-white/[0.06] bg-[#0f1219] p-5">
              <div className="mb-4 flex flex-col gap-3 border-b border-white/[0.06] pb-4 sm:flex-row sm:items-start sm:justify-between">
                <div>
                  <p className="font-mono text-sm font-semibold text-[#00e5ff]">{b.id}</p>
                  <p className="mt-1 text-xs text-slate-400">
                    Reçu le {formatReceivedAt(b.createdAt)} · Total{" "}
                    <span className="font-semibold text-foreground">{formatTND(b.total)}</span>
                  </p>
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-xs text-muted-foreground">Statut</span>
                  <Select
                    value={b.status}
                    onValueChange={(v) => {
                      updateBookingStatus(b.id, v as BookingStatus);
                      toast.success("Statut mis à jour");
                      onChanged();
                    }}
                  >
                    <SelectTrigger className="h-9 w-[160px] text-xs">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="pending">pending</SelectItem>
                      <SelectItem value="confirmed">confirmed</SelectItem>
                      <SelectItem value="completed">completed</SelectItem>
                      <SelectItem value="cancelled">cancelled</SelectItem>
                    </SelectContent>
                  </Select>
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    className="text-destructive"
                    onClick={() => {
                      deleteBooking(b.id);
                      toast.success("Commande supprimée");
                      onChanged();
                    }}
                  >
                    <Trash2 className="mr-1 h-4 w-4" />
                    Supprimer
                  </Button>
                </div>
              </div>
              <p className="mb-3 text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                Détails (formulaire checkout)
              </p>
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                <div>
                  <p className="text-xs text-muted-foreground">Nom complet</p>
                  <p className="text-sm">{b.customerName}</p>
                </div>
                <div>
                  <p className="flex items-center gap-1 text-xs text-muted-foreground">
                    <Mail className="h-3.5 w-3.5" /> E-mail
                  </p>
                  <p className="text-sm text-primary">{b.email || "—"}</p>
                </div>
                <div>
                  <p className="flex items-center gap-1 text-xs text-muted-foreground">
                    <Phone className="h-3.5 w-3.5" /> Téléphone
                  </p>
                  <p className="text-sm">{b.phone}</p>
                </div>
                <div className="sm:col-span-2">
                  <p className="flex items-center gap-1 text-xs text-muted-foreground">
                    <MapPin className="h-3.5 w-3.5" /> Adresse
                  </p>
                  <p className="text-sm">{b.address}</p>
                </div>
              </div>
              <div className="mt-4 border-t border-border pt-4">
                <p className="mb-2 text-xs font-semibold text-muted-foreground">Articles</p>
                <ul className="space-y-1 text-sm">
                  {b.items.map((line) => (
                    <li key={`${b.id}-${line.id}-${line.name}`}>
                      {line.quantity} × {line.name} — {formatTND(line.unitPrice * line.quantity)}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

function CustomersSection({
  derived,
  manual,
  onChanged,
}: {
  derived: ReturnType<typeof import("@/lib/spectroAdminStorage").deriveCustomersFromBookings>;
  manual: import("@/lib/spectroAdminStorage").ManualCustomer[];
  onChanged: () => void;
}) {
  const [q, setQ] = useState("");
  const [open, setOpen] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");

  const rows = useMemo(() => {
    const fromCheckout = derived.map((c) => ({
      id: `ck-${c.key}`,
      name: c.name,
      email: c.email || "—",
      phone: c.phone,
      address: c.address || "—",
      source: "Commande",
      bookings: c.bookingCount,
      joined: c.joined,
      isManual: false,
      manualId: undefined as string | undefined,
    }));
    const fromManual = manual.map((m) => ({
      id: m.id,
      name: m.name,
      email: m.email,
      phone: m.phone,
      address: m.address || "—",
      source: "Manuel",
      bookings: 0,
      joined: m.createdAt.slice(0, 10),
      isManual: true,
      manualId: m.id,
    }));
    const merged = [...fromManual, ...fromCheckout];
    const s = q.trim().toLowerCase();
    if (!s) return merged;
    return merged.filter((r) => {
      const phone = "phone" in r && r.phone ? String(r.phone).toLowerCase() : "";
      return (
        r.name.toLowerCase().includes(s) ||
        r.email.toLowerCase().includes(s) ||
        phone.includes(s)
      );
    });
  }, [derived, manual, q]);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    addManualCustomer({ name, email, phone, address: address || undefined });
    toast.success("Client ajouté");
    setOpen(false);
    setName("");
    setEmail("");
    setPhone("");
    setAddress("");
    onChanged();
  };

  return (
    <div className="space-y-6">
      <div className="spectro-admin-card">
        <div className="flex flex-col gap-3 border-b border-white/[0.06] p-5 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h3 className="spectro-admin-title">Clients</h3>
            <p className="spectro-admin-subtitle">
              Clients issus des commandes en ligne + saisie manuelle.
            </p>
          </div>
          <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                placeholder="Rechercher…"
                value={q}
                onChange={(e) => setQ(e.target.value)}
                className="w-full border-white/10 bg-black/25 pl-10 text-white placeholder:text-slate-600 sm:w-56"
              />
            </div>
            <Button
              type="button"
              className="gap-2 bg-[#00e5ff] font-semibold text-[#0b0e14] shadow-[0_0_20px_rgba(0,229,255,0.25)] hover:bg-[#33ebff]"
              onClick={() => setOpen(true)}
            >
              <Plus className="h-4 w-4" />
              Nouveau client
            </Button>
          </div>
        </div>

        <Dialog open={open} onOpenChange={setOpen}>
          <DialogContent className="dark max-h-[90vh] overflow-y-auto border-white/10 bg-[#12151c] p-6 text-white shadow-2xl sm:max-w-lg [&>button]:text-slate-400 [&>button]:hover:bg-white/10 [&>button]:hover:text-white">
            <form onSubmit={submit}>
              <DialogHeader>
                <DialogTitle className="text-xl font-semibold tracking-tight text-white">Nouveau client</DialogTitle>
                <DialogDescription className="text-sm text-slate-400">
                  Ajoutez un contact manuel (stocké localement dans le navigateur).
                </DialogDescription>
              </DialogHeader>
              <div className="grid gap-3 py-4">
                <div className="grid gap-1.5">
                  <Label className="text-slate-300">Nom</Label>
                  <Input
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                    className="border-white/10 bg-[#0b0e14] text-white placeholder:text-slate-500 focus-visible:border-[#00e5ff]/40 focus-visible:ring-[#00e5ff] focus-visible:ring-offset-0 focus-visible:ring-offset-[#12151c]"
                  />
                </div>
                <div className="grid gap-1.5">
                  <Label className="text-slate-300">E-mail</Label>
                  <Input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    className="border-white/10 bg-[#0b0e14] text-white placeholder:text-slate-500 focus-visible:border-[#00e5ff]/40 focus-visible:ring-[#00e5ff] focus-visible:ring-offset-0 focus-visible:ring-offset-[#12151c]"
                  />
                </div>
                <div className="grid gap-1.5">
                  <Label className="text-slate-300">Téléphone</Label>
                  <Input
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    required
                    className="border-white/10 bg-[#0b0e14] text-white placeholder:text-slate-500 focus-visible:border-[#00e5ff]/40 focus-visible:ring-[#00e5ff] focus-visible:ring-offset-0 focus-visible:ring-offset-[#12151c]"
                  />
                </div>
                <div className="grid gap-1.5">
                  <Label className="text-slate-300">Adresse</Label>
                  <Input
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    className="border-white/10 bg-[#0b0e14] text-white placeholder:text-slate-500 focus-visible:border-[#00e5ff]/40 focus-visible:ring-[#00e5ff] focus-visible:ring-offset-0 focus-visible:ring-offset-[#12151c]"
                  />
                </div>
              </div>
              <DialogFooter className="gap-2 sm:gap-0">
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => setOpen(false)}
                  className="border-white/15 bg-transparent text-slate-200 hover:bg-white/10 hover:text-white"
                >
                  Annuler
                </Button>
                <Button
                  type="submit"
                  className="bg-[#00e5ff] font-semibold text-[#0b0e14] shadow-[0_0_20px_rgba(0,229,255,0.2)] hover:bg-[#33ebff]"
                >
                  Enregistrer
                </Button>
              </DialogFooter>
            </form>
          </DialogContent>
        </Dialog>

        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-white/[0.06] bg-black/20">
                <th className="p-4 text-left font-medium text-slate-500">Customer</th>
                <th className="p-4 text-left font-medium text-slate-500">Adresse</th>
                <th className="p-4 text-left font-medium text-slate-500">Source</th>
                <th className="p-4 text-left font-medium text-slate-500">Commandes</th>
                <th className="p-4 text-left font-medium text-slate-500">Joined</th>
                <th className="p-4 text-right font-medium text-slate-500">Actions</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((r) => (
                <tr key={r.id} className="border-b border-white/[0.04] hover:bg-white/[0.03]">
                  <td className="p-4">
                    <p className="font-semibold text-white">{r.name}</p>
                    <p className="text-xs text-slate-500">{r.email}</p>
                    {r.phone ? <p className="text-xs text-slate-500">{r.phone}</p> : null}
                  </td>
                  <td className="max-w-[200px] p-4 text-xs text-slate-400">{r.address}</td>
                  <td className="p-4 capitalize text-slate-400">{r.source}</td>
                  <td className="p-4 text-slate-300">{r.bookings}</td>
                  <td className="whitespace-nowrap p-4 text-slate-500">{r.joined}</td>
                  <td className="p-4 text-right">
                    {r.isManual && r.manualId ? (
                      <button
                        type="button"
                        className="text-destructive hover:underline"
                        onClick={() => {
                          deleteManualCustomer(r.manualId!);
                          toast.success("Client supprimé");
                          onChanged();
                        }}
                      >
                        <Trash2 className="inline h-4 w-4" />
                      </button>
                    ) : (
                      "—"
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

function AnalyticsSection({ bookings }: { bookings: CheckoutBooking[] }) {
  const monthly = useMemo(() => getMonthlyBookingStats(bookings), [bookings]);

  return (
    <div className="space-y-6">
      <p className="text-sm text-slate-400">
        Données issues des commandes enregistrées (12 derniers mois). Revenus hors statut annulé.
      </p>
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <div className="spectro-admin-card p-5">
          <h3 className="spectro-admin-title">Tendances des commandes</h3>
          <p className="spectro-admin-subtitle mb-4">Nombre de commandes par mois.</p>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={monthly}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.06)" />
              <XAxis dataKey="month" stroke="#64748b" fontSize={11} angle={-35} textAnchor="end" height={56} />
              <YAxis stroke="#64748b" allowDecimals={false} />
              <Tooltip contentStyle={chartTooltipStyle} />
              <Bar dataKey="bookings" name="bookings" fill="#a855f7" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
        <div className="spectro-admin-card p-5">
          <h3 className="spectro-admin-title">Évolution du chiffre d&apos;affaires</h3>
          <p className="spectro-admin-subtitle mb-4">Revenus cumulés par mois (hors annulés).</p>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={monthly}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.06)" />
              <XAxis dataKey="month" stroke="#64748b" fontSize={11} angle={-35} textAnchor="end" height={56} />
              <YAxis stroke="#64748b" tickFormatter={(v) => `${v} TND`} />
              <Tooltip contentStyle={chartTooltipStyle} formatter={(v: number) => [formatTND(v), "Revenus"]} />
              <Line
                type="monotone"
                dataKey="revenue"
                name="revenue"
                stroke={ACCENT_CYAN}
                strokeWidth={2.5}
                dot={{ fill: ACCENT_CYAN, r: 4 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}
