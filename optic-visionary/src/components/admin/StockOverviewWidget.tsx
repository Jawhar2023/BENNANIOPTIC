import { useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  AlertTriangle,
  Boxes,
  CircleCheck,
  CircleOff,
  Minus,
  Package,
  Plus,
  TrendingDown,
} from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { cn } from "@/lib/utils";

export type StockCategory = "eyeglasses" | "sunglasses" | "lenses";

export interface StockOverviewProduct {
  id: string;
  name: string;
  category: StockCategory;
  stock: number;
  /** For “latest” ordering in the preview table */
  updatedAt: string;
}

const CATEGORY_LABEL: Record<StockCategory, string> = {
  eyeglasses: "Eyeglasses",
  sunglasses: "Sunglasses",
  lenses: "Lenses",
};

/** Default mock catalog — pass `products` prop from API in production */
const MOCK_PRODUCTS: StockOverviewProduct[] = [
  { id: "1", name: "Ray-Ban Aviator", category: "sunglasses", stock: 12, updatedAt: "2026-05-01T10:00:00Z" },
  { id: "2", name: "Oakley Sport", category: "eyeglasses", stock: 3, updatedAt: "2026-05-02T08:30:00Z" },
  { id: "3", name: "Lens Clear Soft", category: "lenses", stock: 0, updatedAt: "2026-05-02T14:00:00Z" },
  { id: "4", name: "Persol PO3019", category: "sunglasses", stock: 8, updatedAt: "2026-04-28T09:15:00Z" },
  { id: "5", name: "Daily AquaComfort", category: "lenses", stock: 2, updatedAt: "2026-05-02T11:00:00Z" },
  { id: "6", name: "Tom Ford TF5680", category: "eyeglasses", stock: 15, updatedAt: "2026-04-20T16:45:00Z" },
  { id: "7", name: "Progressive HD 1.67", category: "lenses", stock: 4, updatedAt: "2026-05-01T12:00:00Z" },
];

type StockStatus = "in" | "low" | "out";

function stockStatus(qty: number): StockStatus {
  if (qty <= 0) return "out";
  if (qty < 5) return "low";
  return "in";
}

const STATUS_STYLES: Record<
  StockStatus,
  { label: string; className: string; dot: string }
> = {
  in: {
    label: "In Stock",
    className: "border-emerald-500/25 bg-emerald-500/10 text-emerald-400",
    dot: "bg-[#22c55e]",
  },
  low: {
    label: "Low Stock",
    className: "border-[#f59e0b]/35 bg-[#f59e0b]/10 text-amber-300",
    dot: "bg-[#f59e0b]",
  },
  out: {
    label: "Out of Stock",
    className: "border-[#ef4444]/35 bg-[#ef4444]/10 text-red-300",
    dot: "bg-[#ef4444]",
  },
};

export interface StockOverviewWidgetProps {
  products?: StockOverviewProduct[];
  /** When true, shows skeleton placeholders */
  loading?: boolean;
  /** When set, − / + buttons update quantity (e.g. sale = −1, restock = +1). */
  onAdjustStock?: (productId: string, newQuantity: number) => void;
  onRestock?: () => void;
  className?: string;
}

function SummaryStat({
  icon: Icon,
  label,
  value,
  accentClass,
  loading,
}: {
  icon: React.ComponentType<{ className?: string }>;
  label: string;
  value: number;
  accentClass: string;
  loading: boolean;
}) {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.25 }}
      className="rounded-2xl border border-white/[0.08] bg-white/[0.03] p-4 shadow-[0_2px_16px_rgba(0,0,0,0.2)]"
    >
      <div className="flex items-start justify-between gap-2">
        <div className={cn("flex h-9 w-9 shrink-0 items-center justify-center rounded-xl", accentClass)}>
          <Icon className="h-4 w-4 text-white" strokeWidth={2.25} />
        </div>
      </div>
      {loading ? (
        <Skeleton className="mt-3 h-8 w-14 bg-white/10" />
      ) : (
        <p className="mt-3 font-display text-2xl font-bold tabular-nums tracking-tight text-white">{value}</p>
      )}
      <p className="mt-1 text-[11px] font-medium uppercase tracking-wide text-slate-500">{label}</p>
    </motion.div>
  );
}

function StockStepper({
  quantity,
  disabled,
  onDelta,
}: {
  quantity: number;
  disabled?: boolean;
  onDelta: (delta: number) => void;
}) {
  return (
    <div className="flex items-center justify-end gap-0.5 sm:gap-1">
      <Button
        type="button"
        variant="ghost"
        size="icon"
        disabled={disabled || quantity <= 0}
        className="h-8 w-8 shrink-0 text-slate-400 hover:bg-white/10 hover:text-white"
        onClick={() => onDelta(-1)}
        aria-label="Decrease stock by one"
      >
        <Minus className="h-4 w-4" />
      </Button>
      <span className="min-w-[2.75rem] text-center text-base font-bold tabular-nums text-white">{quantity}</span>
      <Button
        type="button"
        variant="ghost"
        size="icon"
        disabled={disabled}
        className="h-8 w-8 shrink-0 text-slate-400 hover:bg-white/10 hover:text-emerald-300"
        onClick={() => onDelta(1)}
        aria-label="Increase stock by one"
      >
        <Plus className="h-4 w-4" />
      </Button>
    </div>
  );
}

export function StockOverviewWidget({
  products = MOCK_PRODUCTS,
  loading = false,
  onAdjustStock,
  onRestock,
  className,
}: StockOverviewWidgetProps) {
  const editable = Boolean(onAdjustStock);

  const stats = useMemo(() => {
    const total = products.length;
    let inStock = 0;
    let low = 0;
    let out = 0;
    for (const p of products) {
      const s = stockStatus(p.stock);
      if (s === "in") inStock += 1;
      else if (s === "low") low += 1;
      else out += 1;
    }
    return { total, inStock, low, out };
  }, [products]);

  const totalUnits = useMemo(() => products.reduce((acc, p) => acc + Math.max(0, p.stock), 0), [products]);

  const sortedInventory = useMemo(() => {
    return [...products].sort((a, b) => b.updatedAt.localeCompare(a.updatedAt));
  }, [products]);

  const applyDelta = (id: string, current: number, delta: number) => {
    if (!onAdjustStock) return;
    const next = Math.max(0, Math.floor(current + delta));
    onAdjustStock(id, next);
    toast.success(next === 0 ? "Out of stock" : `${next} left in stock`, {
      description: delta < 0 ? "Quantity reduced" : "Quantity increased",
    });
  };

  const alertItems = useMemo(() => {
    return [...products]
      .filter((p) => p.stock < 5)
      .sort((a, b) => a.stock - b.stock)
      .slice(0, 6);
  }, [products]);

  return (
    <motion.section
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
      className={cn(
        "spectro-admin-card overflow-hidden rounded-2xl border border-white/[0.08] p-6 shadow-[0_8px_40px_rgba(0,0,0,0.35)]",
        className,
      )}
    >
      <div className="flex flex-col gap-1 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h3 className="font-display text-lg font-semibold tracking-tight text-white">Stock overview</h3>
          <p className="text-sm text-slate-500">
            {editable
              ? "Each product shows how many you have. Use − / + to record a sale or add units — remaining count updates right away."
              : "Inventory snapshot and alerts"}
          </p>
          {!loading && products.length > 0 ? (
            <p className="mt-2 text-sm tabular-nums text-emerald-200/90">
              <span className="font-semibold text-white">{totalUnits}</span> units in stock ·{" "}
              <span className="text-slate-400">{stats.total} products</span>
            </p>
          ) : null}
        </div>
        <span className="text-[10px] font-semibold uppercase tracking-wider text-emerald-400/80">Live</span>
      </div>

      {/* Summary */}
      <div className="mt-6 grid grid-cols-2 gap-3 lg:grid-cols-4">
        <SummaryStat
          icon={Boxes}
          label="Total products"
          value={stats.total}
          accentClass="bg-emerald-500/20 text-emerald-400"
          loading={loading}
        />
        <SummaryStat
          icon={CircleCheck}
          label="In stock"
          value={stats.inStock}
          accentClass="bg-[#22c55e]/20"
          loading={loading}
        />
        <SummaryStat
          icon={TrendingDown}
          label="Low stock"
          value={stats.low}
          accentClass="bg-[#f59e0b]/20"
          loading={loading}
        />
        <SummaryStat
          icon={CircleOff}
          label="Out of stock"
          value={stats.out}
          accentClass="bg-[#ef4444]/20"
          loading={loading}
        />
      </div>

      {/* Main + alert */}
      <div className="mt-8 grid gap-6 lg:grid-cols-[1fr_min(280px,100%)] lg:items-start">
        {/* Table preview */}
        <div className="min-w-0">
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-400">Inventory</h4>
            <span className="text-[10px] text-slate-600">
              {loading ? "" : `${sortedInventory.length} product${sortedInventory.length !== 1 ? "s" : ""}`}
            </span>
          </div>
          <div className="max-h-[min(480px,52vh)] overflow-x-auto overflow-y-auto rounded-xl border border-white/[0.06]">
            <table className="w-full min-w-[520px] text-left text-sm">
              <thead className="sticky top-0 z-10">
                <tr className="border-b border-white/[0.06] bg-[#151922] text-[11px] font-semibold uppercase tracking-wide text-slate-500">
                  <th className="px-4 py-3 font-medium">Product</th>
                  <th className="hidden px-2 py-3 font-medium md:table-cell">Category</th>
                  <th className="px-2 py-3 text-right font-medium">How many</th>
                  {editable ? <th className="w-[140px] px-2 py-3 text-right font-medium">Adjust</th> : null}
                  <th className="px-4 py-3 text-right font-medium">Status</th>
                </tr>
              </thead>
              <tbody>
                <AnimatePresence initial={false}>
                  {loading
                    ? Array.from({ length: 5 }).map((_, i) => (
                        <tr key={`sk-${i}`} className="border-b border-white/[0.04]">
                          <td className="px-4 py-3" colSpan={editable ? 5 : 4}>
                            <Skeleton className="h-9 w-full bg-white/10" />
                          </td>
                        </tr>
                      ))
                    : sortedInventory.length === 0 ? (
                        <tr>
                          <td colSpan={editable ? 5 : 4} className="px-4 py-12 text-center text-sm text-slate-500">
                            No products in inventory yet. Add references under Optique.
                          </td>
                        </tr>
                      )
                    : sortedInventory.map((row, i) => {
                        const st = stockStatus(row.stock);
                        const badge = STATUS_STYLES[st];
                        return (
                          <motion.tr
                            key={row.id}
                            initial={{ opacity: 0, x: -6 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0 }}
                            transition={{ delay: Math.min(i * 0.02, 0.2) }}
                            className="group border-b border-white/[0.04] transition-colors last:border-0 hover:bg-white/[0.04]"
                          >
                            <td className="px-4 py-3 font-medium text-slate-200">{row.name}</td>
                            <td className="hidden px-2 py-3 text-slate-500 md:table-cell">
                              {CATEGORY_LABEL[row.category]}
                            </td>
                            <td className="px-2 py-3 text-right">
                              <div className="flex flex-col items-end gap-0.5">
                                <span className="text-lg font-bold tabular-nums text-white">{row.stock}</span>
                                <span className="text-[10px] font-medium uppercase tracking-wide text-slate-500">
                                  in stock
                                </span>
                              </div>
                            </td>
                            {editable ? (
                              <td className="px-2 py-2">
                                <StockStepper
                                  quantity={row.stock}
                                  disabled={loading}
                                  onDelta={(d) => applyDelta(row.id, row.stock, d)}
                                />
                              </td>
                            ) : null}
                            <td className="px-4 py-3 text-right">
                              <span
                                className={cn(
                                  "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-[11px] font-semibold",
                                  badge.className,
                                )}
                              >
                                <span className={cn("h-1.5 w-1.5 rounded-full", badge.dot)} aria-hidden />
                                {badge.label}
                              </span>
                            </td>
                          </motion.tr>
                        );
                      })}
                </AnimatePresence>
              </tbody>
            </table>
          </div>
        </div>

        {/* Alert panel */}
        <aside className="flex flex-col rounded-2xl border border-[#ef4444]/25 bg-red-500/[0.07] p-4 shadow-inner">
          <div className="flex items-center gap-2 text-red-200">
            <AlertTriangle className="h-4 w-4 shrink-0 text-[#ef4444]" strokeWidth={2.25} />
            <h4 className="text-sm font-semibold">Low stock alerts</h4>
          </div>
          <p className="mt-1 text-xs leading-relaxed text-slate-500">
            Items below 5 units or out of stock need attention.
          </p>
          <ul className="mt-4 flex-1 space-y-2">
            {loading ? (
              <>
                <Skeleton className="h-12 w-full rounded-lg bg-white/10" />
                <Skeleton className="h-12 w-full rounded-lg bg-white/10" />
              </>
            ) : alertItems.length === 0 ? (
              <li className="rounded-lg border border-white/[0.06] bg-white/[0.02] px-3 py-6 text-center text-xs text-slate-500">
                <Package className="mx-auto mb-2 h-8 w-8 text-slate-600" />
                All levels healthy.
              </li>
            ) : (
              alertItems.map((p, idx) => (
                <motion.li
                  key={p.id}
                  initial={{ opacity: 0, y: 4 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.05 }}
                  className={cn(
                    "flex flex-col gap-2 rounded-xl border px-3 py-2.5 text-xs transition-shadow sm:flex-row sm:items-center sm:justify-between",
                    p.stock === 0
                      ? "border-[#ef4444]/40 bg-[#ef4444]/10 shadow-[0_0_0_1px_rgba(239,68,68,0.15)]"
                      : "border-[#f59e0b]/30 bg-[#f59e0b]/5",
                  )}
                >
                  <div className="min-w-0 flex-1">
                    <p className="truncate font-medium text-slate-200">{p.name}</p>
                    <p className="text-[10px] text-slate-500">{CATEGORY_LABEL[p.category]}</p>
                    <p className="mt-1 font-bold tabular-nums text-white">
                      {p.stock} <span className="text-[10px] font-medium uppercase text-slate-500">left</span>
                    </p>
                  </div>
                  {editable ? (
                    <StockStepper
                      quantity={p.stock}
                      disabled={loading}
                      onDelta={(d) => applyDelta(p.id, p.stock, d)}
                    />
                  ) : (
                    <span
                      className={cn(
                        "shrink-0 self-end rounded-md px-2 py-1 text-[11px] font-bold tabular-nums sm:self-center",
                        p.stock === 0 ? "bg-[#ef4444]/20 text-red-200" : "bg-[#f59e0b]/15 text-amber-200",
                      )}
                    >
                      {p.stock}
                    </span>
                  )}
                </motion.li>
              ))
            )}
          </ul>
          <Button
            type="button"
            variant="outline"
            disabled={loading}
            onClick={() => onRestock?.()}
            className="mt-4 w-full border-[#ef4444]/35 bg-[#ef4444]/10 font-semibold text-red-100 transition-colors hover:bg-[#ef4444]/20 hover:text-white"
          >
            Restock
          </Button>
        </aside>
      </div>
    </motion.section>
  );
}
