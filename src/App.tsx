import { useCallback, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import CurrencyInput from "react-currency-input-field";
import SeoHead from "./components/seo";

type Item = {
  id: string;
  name: string;
  cost: number;
};

const defaultItems: Record<string, Item[]> = {
  materials: [
    { id: "m1", name: "Bahan Baku Utama", cost: 0 },
    { id: "m2", name: "Bahan Baku Pendukung", cost: 0 },
    { id: "m3", name: "Kemasan / Packaging", cost: 0 },
  ],
  labor: [
    { id: "l1", name: "Tenaga Kerja Produksi", cost: 0 },
    { id: "l2", name: "Gaji / Uang Lembur", cost: 0 },
  ],
  overhead: [
    { id: "o1", name: "Sewa Tempat Produksi", cost: 0 },
    { id: "o2", name: "Listrik & Air", cost: 0 },
    { id: "o3", name: "Biaya Transportasi / Ongkir", cost: 0 },
    { id: "o4", name: "Pemeliharaan Alat", cost: 0 },
    { id: "o5", name: "Biaya Lain-lain", cost: 0 },
  ],
};

function uid() {
  return Math.random().toString(36).substring(2, 10);
}

function formatCurrency(value: number) {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(value);
}

// ─── Icons (inline SVGs) ─────────────────────────────────────────────────────
const IconPlus = () => (
  <svg
    width="18"
    height="18"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2.5"
    strokeLinecap="round"
  >
    <line x1="12" y1="5" x2="12" y2="19" />
    <line x1="5" y1="12" x2="19" y2="12" />
  </svg>
);

const IconTrash = () => (
  <svg
    width="16"
    height="16"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
  >
    <polyline points="3 6 5 6 21 6" />
    <path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6" />
    <path d="M10 11v6" />
    <path d="M14 11v6" />
    <path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2" />
  </svg>
);

const IconCalculator = () => (
  <svg
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
  >
    <rect x="4" y="2" width="16" height="20" rx="2" />
    <line x1="8" y1="6" x2="16" y2="6" />
    <line x1="8" y1="10" x2="8" y2="10.01" />
    <line x1="12" y1="10" x2="12" y2="10.01" />
    <line x1="16" y1="10" x2="16" y2="10.01" />
    <line x1="8" y1="14" x2="8" y2="14.01" />
    <line x1="12" y1="14" x2="12" y2="14.01" />
    <line x1="16" y1="14" x2="16" y2="14.01" />
    <line x1="8" y1="18" x2="8" y2="18.01" />
    <line x1="12" y1="18" x2="12" y2="18.01" />
    <line x1="16" y1="18" x2="16" y2="18.01" />
  </svg>
);

const IconBox = () => (
  <svg
    width="22"
    height="22"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
  >
    <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" />
    <polyline points="3.27 6.96 12 12.01 20.73 6.96" />
    <line x1="12" y1="22.08" x2="12" y2="12" />
  </svg>
);

const IconUsers = () => (
  <svg
    width="22"
    height="22"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
  >
    <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
    <circle cx="9" cy="7" r="4" />
    <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
    <path d="M16 3.13a4 4 0 0 1 0 7.75" />
  </svg>
);

const IconZap = () => (
  <svg
    width="22"
    height="22"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
  >
    <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
  </svg>
);

const IconTrendingUp = () => (
  <svg
    width="22"
    height="22"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
  >
    <polyline points="23 6 13.5 15.5 8.5 10.5 1 18" />
    <polyline points="17 6 23 6 23 12" />
  </svg>
);

const IconInfo = () => (
  <svg
    width="18"
    height="18"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
  >
    <circle cx="12" cy="12" r="10" />
    <line x1="12" y1="16" x2="12" y2="12" />
    <line x1="12" y1="8" x2="12.01" y2="8" />
  </svg>
);

const IconChevronDown = () => (
  <svg
    width="16"
    height="16"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2.5"
    strokeLinecap="round"
  >
    <polyline points="6 9 12 15 18 9" />
  </svg>
);

const IconCheck = () => (
  <svg
    width="16"
    height="16"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="3"
    strokeLinecap="round"
  >
    <polyline points="20 6 9 17 4 12" />
  </svg>
);

const IconRefresh = () => (
  <svg
    width="16"
    height="16"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
  >
    <polyline points="23 4 23 10 17 10" />
    <path d="M20.49 15a9 9 0 1 1-2.12-9.36L23 10" />
  </svg>
);

// ─── Animated Background ─────────────────────────────────────────────────────
function AnimatedBackground() {
  return (
    <div className="fixed inset-0 -z-10 overflow-hidden">
      <div className="absolute inset-0 bg-linear-to-br from-slate-950 via-slate-900 to-slate-950" />
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-violet-600/10 rounded-full blur-3xl" />
      <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-cyan-500/8 rounded-full blur-3xl" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-150 h-150 bg-indigo-600/5 rounded-full blur-3xl" />
      <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGRlZnM+PHBhdHRlcm4gaWQ9ImciIHdpZHRoPSI2MCIgaGVpZ2h0PSI2MCIgcGF0dGVyblVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PHBhdGggZD0iTSAzMCAwIEwgMCAzMCIgc3Ryb2tlPSJ3aGl0ZSIgc3Ryb2tlLW9wYWNpdHk9IjAuMDMiIHN0cm9rZS13aWR0aD0iMSIvPjwvcGF0dGVybj48L2RlZnM+PHJlY3QgZmlsbD0idXJsKCNnKSIgd2lkdGg9IjEwMCUiIGhlaWdodD0iMTAwJSIvPjwvc3ZnPg==')] opacity-40" />
    </div>
  );
}

// ─── Input Row Component ──────────────────────────────────────────────────────
interface InputRowProps {
  item: Item;
  onUpdate: (id: string, field: string, value: string | number) => void;
  onRemove: (id: string) => void;
  canRemove: boolean;
}
function InputRow({ item, onUpdate, onRemove, canRemove }: InputRowProps) {
  const [focused, setFocused] = useState(false);

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, x: -20 }}
      transition={{ duration: 0.2 }}
      className={`group flex flex-col sm:flex-row gap-2 sm:gap-3 p-3 sm:p-3.5 rounded-xl border transition-all duration-200 ${
        focused
          ? "bg-slate-800/80 border-violet-500/40 shadow-lg shadow-violet-500/5"
          : "bg-slate-800/40 border-slate-700/40 hover:border-slate-600/50"
      }`}
    >
      <div className="flex-1">
        <input
          type="text"
          value={item.name}
          onChange={(e) => onUpdate(item.id, "name", e.target.value)}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          placeholder="Nama biaya..."
          className="w-full bg-transparent text-slate-200 text-sm sm:text-base placeholder-slate-500 outline-none font-medium"
        />
      </div>
      <div className="flex items-center gap-2 sm:gap-3">
        <div className="relative flex-1 sm:flex-initial">
          <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500 text-xs sm:text-sm font-medium">
            Rp
          </span>
          <CurrencyInput
            onFocus={() => setFocused(true)}
            onBlur={() => setFocused(false)}
            placeholder="0"
            className="w-full sm:w-36 bg-slate-900/60 border border-slate-700/50 rounded-lg pl-8 pr-3 py-2.5 text-right text-slate-200 text-sm sm:text-base placeholder-slate-600 outline-none focus:border-violet-500/50 focus:ring-1 focus:ring-violet-500/20 transition-all"
            decimalsLimit={2}
            decimalSeparator=","
            groupSeparator="."
            value={item.cost}
            onValueChange={(value) =>
              onUpdate(item.id, "cost", Number(value ?? "0"))
            }
          />
          {/* <input
            type="text"
            inputMode="numeric"
            value={
              item.cost === 0
                ? ""
                : new Intl.NumberFormat("id-ID").format(item.cost)
            }
            onChange={(e) => onUpdate(item.id, "cost", Number(e.target.value))}
            onFocus={() => setFocused(true)}
            onBlur={() => setFocused(false)}
            placeholder="0"
            className="w-full sm:w-36 bg-slate-900/60 border border-slate-700/50 rounded-lg pl-8 pr-3 py-2.5 text-right text-slate-200 text-sm sm:text-base placeholder-slate-600 outline-none focus:border-violet-500/50 focus:ring-1 focus:ring-violet-500/20 transition-all"
          /> */}
        </div>
        {canRemove && (
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={() => onRemove(item.id)}
            className="p-2 rounded-lg text-slate-500 hover:text-red-400 hover:bg-red-400/10 transition-colors opacity-0 group-hover:opacity-100"
            title="Hapus"
          >
            <IconTrash />
          </motion.button>
        )}
      </div>
    </motion.div>
  );
}

// ─── Category Section ─────────────────────────────────────────────────────────
interface CategorySectionProps {
  title: string;
  icon: React.ReactNode;
  description: string;
  items: Item[];
  onAdd: () => void;
  onUpdate: (id: string, field: string, value: string | number) => void;
  onRemove: (id: string) => void;
  colorClass: string;
  badgeColor: string;
}
function CategorySection({
  title,
  icon,
  description,
  items,
  onAdd,
  onUpdate,
  onRemove,
  colorClass,
  badgeColor,
}: CategorySectionProps) {
  const total = items.reduce((sum, item) => sum + item.cost, 0);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.4 }}
      className="bg-slate-900/60 backdrop-blur-sm border border-slate-800/60 rounded-2xl overflow-hidden"
    >
      <div className="p-5 sm:p-6 border-b border-slate-800/50">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className={`p-2.5 rounded-xl ${colorClass}`}>{icon}</div>
            <div>
              <h3 className="text-white font-semibold text-base sm:text-lg">
                {title}
              </h3>
              <p className="text-slate-500 text-xs sm:text-sm mt-0.5">
                {description}
              </p>
            </div>
          </div>
          <div className={`text-right ${badgeColor}`}>
            <p className="text-xs text-slate-400 uppercase tracking-wider font-medium">
              Total
            </p>
            <p className="text-lg sm:text-xl font-bold tabular-nums">
              {formatCurrency(total)}
            </p>
          </div>
        </div>
      </div>
      <div className="p-4 sm:p-5 space-y-2">
        <AnimatePresence>
          {items.map((item) => (
            <InputRow
              key={item.id}
              item={item}
              onUpdate={onUpdate}
              onRemove={onRemove}
              canRemove={items.length > 1}
            />
          ))}
        </AnimatePresence>
        <motion.button
          whileHover={{ scale: 1.01 }}
          whileTap={{ scale: 0.99 }}
          onClick={() => onAdd()}
          className="w-full mt-2 flex items-center justify-center gap-2 py-3 rounded-xl border-2 border-dashed border-slate-700/50 text-slate-400 hover:text-violet-400 hover:border-violet-500/30 hover:bg-violet-500/5 transition-all text-sm font-medium"
        >
          <IconPlus />
          Tambah Parameter
        </motion.button>
      </div>
    </motion.div>
  );
}

// ─── Result Card ──────────────────────────────────────────────────────────────
interface ResultCardProps {
  label: string;
  value: string;
  sublabel?: string;
  highlight?: boolean;
  icon?: React.ReactNode;
}
function ResultCard({
  label,
  value,
  sublabel,
  highlight,
  icon,
}: ResultCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.3 }}
      className={`relative overflow-hidden rounded-2xl border p-5 sm:p-6 ${
        highlight
          ? "bg-linear-to-br from-violet-600/20 via-violet-600/10 to-indigo-600/20 border-violet-500/30 shadow-lg shadow-violet-500/10"
          : "bg-slate-900/60 border-slate-800/60"
      }`}
    >
      {highlight && (
        <div className="absolute top-0 right-0 w-32 h-32 bg-violet-500/10 rounded-full blur-2xl -translate-y-1/2 translate-x-1/2" />
      )}
      <div className="relative">
        {icon && <div className="mb-3 opacity-70">{icon}</div>}
        <p className="text-slate-400 text-xs sm:text-sm font-medium uppercase tracking-wider">
          {label}
        </p>
        <p
          className={`text-2xl sm:text-3xl font-bold mt-1 tabular-nums ${highlight ? "text-white" : "text-slate-200"}`}
        >
          {value}
        </p>
        {sublabel && (
          <p className="text-slate-500 text-xs sm:text-sm mt-1">{sublabel}</p>
        )}
      </div>
    </motion.div>
  );
}

// ─── Breakdown Bar ────────────────────────────────────────────────────────────
interface BreakdownBarProps {
  items: (string | number)[][];
  total: number;
}
function BreakdownBar({ items, total }: BreakdownBarProps) {
  const maxTotal = Math.max(total, 1);
  return (
    <div className="space-y-2">
      {items.map(([label, value, color]) => (
        <div key={label} className="flex items-center gap-3">
          <span className="text-slate-400 text-xs sm:text-sm w-36 sm:w-44 truncate">
            {label}
          </span>
          <div className="flex-1 h-2.5 bg-slate-800 rounded-full overflow-hidden">
            <motion.div
              initial={{ width: 0 }}
              whileInView={{ width: `${(Number(value) / maxTotal) * 100}%` }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className={`h-full rounded-full ${color}`}
            />
          </div>
          <span className="text-slate-300 text-xs sm:text-sm font-medium tabular-nums w-24 text-right">
            {formatCurrency(Number(value))}
          </span>
        </div>
      ))}
    </div>
  );
}

// ─── FAQ Item ─────────────────────────────────────────────────────────────────
interface FAQItemProps {
  question: string;
  answer: string;
}
function FAQItem({ question, answer }: FAQItemProps) {
  const [open, setOpen] = useState(false);
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="border border-slate-800/50 rounded-xl overflow-hidden bg-slate-900/40"
    >
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between p-4 sm:p-5 text-left"
      >
        <span className="text-slate-200 font-medium text-sm sm:text-base pr-4">
          {question}
        </span>
        <motion.span
          animate={{ rotate: open ? 180 : 0 }}
          transition={{ duration: 0.2 }}
          className="text-slate-500 shrink-0"
        >
          <IconChevronDown />
        </motion.span>
      </button>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25 }}
          >
            <div className="px-4 sm:px-5 pb-4 sm:pb-5 text-slate-400 text-sm sm:text-base leading-relaxed">
              {answer}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

function App() {
  const [categories, setCategories] = useState(defaultItems);
  const [quantity, setQuantity] = useState(100);
  const [markupPercent, setMarkupPercent] = useState(30);
  const [discount, setDiscount] = useState(0);
  const [period, setPeriod] = useState("monthly");

  const updateItem = useCallback(
    (cat: string, id: string, field: string, value: string | number) => {
      setCategories((prev) => ({
        ...prev,
        [cat]: prev[cat].map((item) =>
          item.id === id ? { ...item, [field]: value } : item,
        ),
      }));
    },
    [],
  );

  const addItem = useCallback((cat: string) => {
    const names: Record<string, string> = {
      materials: "Bahan Baku",
      labor: "Tenaga Kerja",
      overhead: "Biaya Overhead",
    };
    setCategories((prev) => ({
      ...prev,
      [cat]: [...prev[cat], { id: uid(), name: names[cat], cost: 0 }],
    }));
  }, []);

  const removeItem = useCallback((cat: string, id: string) => {
    setCategories((prev) => ({
      ...prev,
      [cat]: prev[cat].filter((item) => item.id !== id),
    }));
  }, []);

  const resetAll = useCallback(() => {
    setCategories(defaultItems);
    setQuantity(100);
    setMarkupPercent(30);
    setDiscount(0);
  }, []);

  const totalMaterials = categories.materials.reduce((s, i) => s + i.cost, 0);
  const totalLabor = categories.labor.reduce((s, i) => s + i.cost, 0);
  const totalOverhead = categories.overhead.reduce((s, i) => s + i.cost, 0);
  const totalProductionCost = totalMaterials + totalLabor + totalOverhead;
  const qty = Math.max(quantity, 1);

  const hppPerUnit = totalProductionCost / qty;
  const hppTotal = totalProductionCost;
  const markupAmount = hppPerUnit * (markupPercent / 100);
  const sellingPricePerUnit = hppPerUnit + markupAmount;
  const discountAmount = sellingPricePerUnit * (discount / 100);
  const finalSellingPrice = sellingPricePerUnit - discountAmount;
  const profitPerUnit = finalSellingPrice - hppPerUnit;
  const totalRevenue = finalSellingPrice * qty;
  const totalProfit = totalRevenue - hppTotal;
  const effectiveMargin =
    hppPerUnit > 0
      ? ((finalSellingPrice - hppPerUnit) / finalSellingPrice) * 100
      : 0;

  const breakdownItems = useMemo(
    () => [
      ["Bahan Baku Langsung", totalMaterials, "bg-amber-500/80"],
      ["Tenaga Kerja Langsung", totalLabor, "bg-cyan-500/80"],
      ["Overhead Pabrik", totalOverhead, "bg-violet-500/80"],
    ],
    [totalMaterials, totalLabor, totalOverhead],
  );

  const periodLabel = {
    monthly: "per bulan",
    weekly: "per minggu",
    daily: "per hari",
    batch: "per batch",
  }[period];

  const faqs = [
    {
      question: "Apa itu HPP (Harga Pokok Produksi)?",
      answer:
        "HPP adalah total biaya yang dikeluarkan untuk memproduksi suatu produk, termasuk bahan baku, tenaga kerja langsung, dan overhead produksi. HPP per unit = Total Biaya Produksi ÷ Jumlah Unit yang Diproduksi.",
    },
    {
      question: "Mengapa HPP penting untuk UMKM?",
      answer:
        "Dengan mengetahui HPP yang akurat, Anda bisa menentukan harga jual yang tepat sehingga bisnis tetap profitable. Banyak UMKM rugi karena menjual di bawah HPP tanpa disadari.",
    },
    {
      question: "Apa itu margin laba / markup?",
      answer:
        "Markup adalah persentase keuntungan yang Anda tambahkan di atas HPP untuk menentukan harga jual. Misalnya HPP Rp 10.000 dengan markup 30%, maka harga jual = Rp 13.000.",
    },
    {
      question: "Bagaimana menentukan markup yang ideal?",
      answer:
        "Markup ideal tergantung industri, biaya operasional bisnis, dan target laba. Umumnya UMKM menggunakan markup 20%-50%. Analisis harga kompetitor juga penting untuk referensi.",
    },
    {
      question: "Apakah diskon mempengaruhi profit?",
      answer:
        "Ya, diskon mengurangi harga jual sehingga profit per unit berkurang. Pastikan Anda menghitung diskon dalam kalkulasi agar tidak menjual rugi.",
    },
    {
      question: "Bisa menambah parameter biaya lain?",
      answer:
        'Tentu! Klik "Tambah Parameter" di setiap kategori untuk menambah item biaya sesuai kebutuhan produksi Anda. Anda bisa sesuaikan sesuai jenis bisnis.',
    },
  ];

  return (
    <>
      <SeoHead />

      <div className="min-h-screen text-slate-200 selection:bg-violet-500/30">
        <AnimatedBackground />

        {/* ── Navigation ── */}
        <motion.nav
          initial={{ y: -100 }}
          animate={{ y: 0 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="fixed top-0 left-0 right-0 z-50 bg-slate-950/80 backdrop-blur-xl border-b border-slate-800/50"
        >
          <div className="max-w-6xl mx-auto px-4 sm:px-6 py-3 sm:py-4 flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="p-2 bg-linear-to-br from-violet-500 to-indigo-600 rounded-xl shadow-lg shadow-violet-500/20">
                <IconCalculator />
              </div>
              <div>
                <span className="text-white font-bold text-lg tracking-tight">
                  HPP Kalkulator
                </span>
                <span className="hidden sm:inline text-slate-500 text-sm font-normal ml-1.5">
                  untuk UMKM
                </span>
              </div>
            </div>
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={resetAll}
              className="flex items-center gap-2 px-4 py-2 rounded-xl bg-slate-800/60 border border-slate-700/50 text-slate-400 hover:text-slate-200 hover:border-slate-600 transition-all text-sm font-medium"
            >
              <IconRefresh />
              <span className="hidden sm:inline">Reset</span>
            </motion.button>
          </div>
        </motion.nav>

        {/* ── Hero Section ── */}
        <section className="pt-28 sm:pt-36 pb-8 sm:pb-12 px-4 sm:px-6">
          <div className="max-w-4xl mx-auto text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="flex flex-col items-center"
            >
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.1, duration: 0.4 }}
                className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-violet-500/10 border border-violet-500/20 text-violet-400 text-xs sm:text-sm font-medium mb-6"
              >
                <IconCheck />
                Gratis & Mudah Digunakan
              </motion.div>
              <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold text-white leading-tight tracking-tight">
                Hitung HPP Produk{" "}
                <span className="bg-linear-to-r from-violet-400 via-indigo-400 to-cyan-400 bg-clip-text text-transparent">
                  dengan Tepat
                </span>
              </h1>
              <p className="mt-4 sm:mt-6 text-slate-400 text-base sm:text-lg max-w-2xl mx-auto leading-relaxed w-full">
                Jangan lagi jual rugi! Masukkan semua biaya produksi Anda, dan
                kami bantu hitung HPP per unit serta harga jual yang ideal untuk
                produk Anda.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.5 }}
              className="mt-8 sm:mt-10 flex flex-wrap justify-center gap-3"
            >
              {[
                { icon: <IconBox />, text: "Bahan Baku" },
                { icon: <IconUsers />, text: "Tenaga Kerja" },
                { icon: <IconZap />, text: "Overhead" },
                { icon: <IconTrendingUp />, text: "Harga Jual" },
              ].map((item, i) => (
                <motion.div
                  key={i}
                  whileHover={{ y: -2 }}
                  className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-800/40 border border-slate-700/40 text-slate-300 text-sm font-medium"
                >
                  <span className="text-violet-400">{item.icon}</span>
                  {item.text}
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>

        {/* ── Calculator Section ── */}
        <section className="px-4 sm:px-6 pb-16 sm:pb-24">
          <div className="max-w-4xl mx-auto">
            {/* Period & Quantity Row */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6"
            >
              <div className="bg-slate-900/60 backdrop-blur-sm border border-slate-800/60 rounded-2xl p-5">
                <label className="text-slate-400 text-xs font-medium uppercase tracking-wider">
                  Periode Biaya
                </label>
                <div className="mt-2 relative">
                  <select
                    value={period}
                    onChange={(e) => setPeriod(e.target.value)}
                    className="w-full appearance-none bg-slate-800/60 border border-slate-700/50 rounded-xl px-4 py-3 pr-10 text-slate-200 text-sm font-medium outline-none focus:border-violet-500/50 focus:ring-1 focus:ring-violet-500/20 transition-all cursor-pointer"
                  >
                    <option value="monthly">Per Bulan</option>
                    <option value="weekly">Per Minggu</option>
                    <option value="daily">Per Hari</option>
                    <option value="batch">Per Batch</option>
                  </select>
                  <div className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 pointer-events-none">
                    <IconChevronDown />
                  </div>
                </div>
              </div>

              <div className="bg-slate-900/60 backdrop-blur-sm border border-slate-800/60 rounded-2xl p-5">
                <label className="text-slate-400 text-xs font-medium uppercase tracking-wider">
                  Jumlah Produksi ({periodLabel})
                </label>
                <div className="mt-2">
                  <input
                    type="number"
                    min="1"
                    value={quantity}
                    onChange={(e) =>
                      setQuantity(Math.max(1, parseInt(e.target.value) || 1))
                    }
                    className="w-full bg-slate-800/60 border border-slate-700/50 rounded-xl px-4 py-3 text-slate-200 text-sm font-medium outline-none focus:border-violet-500/50 focus:ring-1 focus:ring-violet-500/20 transition-all tabular-nums"
                  />
                </div>
              </div>

              <div className="bg-slate-900/60 backdrop-blur-sm border border-slate-800/60 rounded-2xl p-5">
                <label className="text-slate-400 text-xs font-medium uppercase tracking-wider">
                  Target Markup
                </label>
                <div className="mt-2 relative">
                  <input
                    type="number"
                    min="0"
                    max="500"
                    value={markupPercent}
                    onChange={(e) =>
                      setMarkupPercent(
                        Math.max(
                          0,
                          Math.min(500, parseInt(e.target.value) || 0),
                        ),
                      )
                    }
                    className="w-full bg-slate-800/60 border border-slate-700/50 rounded-xl px-4 py-3 pr-10 text-slate-200 text-sm font-medium outline-none focus:border-violet-500/50 focus:ring-1 focus:ring-violet-500/20 transition-all tabular-nums"
                  />
                  <span className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-500 text-sm font-medium">
                    %
                  </span>
                </div>
              </div>
            </motion.div>

            {/* Categories */}
            <div className="space-y-5">
              <CategorySection
                title="Biaya Bahan Baku Langsung"
                description="Semua bahan yang langsung masuk ke produk jadi"
                icon={<IconBox />}
                colorClass="bg-amber-500/10 text-amber-400"
                badgeColor="text-amber-400"
                items={categories.materials}
                onAdd={() => addItem("materials")}
                onUpdate={(id, field, value) =>
                  updateItem("materials", id, field, value)
                }
                onRemove={(id) => removeItem("materials", id)}
              />

              <CategorySection
                title="Biaya Tenaga Kerja Langsung"
                description="Gaji dan upah pekerja yang langsung memproduksi"
                icon={<IconUsers />}
                colorClass="bg-cyan-500/10 text-cyan-400"
                badgeColor="text-cyan-400"
                items={categories.labor}
                onAdd={() => addItem("labor")}
                onUpdate={(id, field, value) =>
                  updateItem("labor", id, field, value)
                }
                onRemove={(id) => removeItem("labor", id)}
              />

              <CategorySection
                title="Biaya Overhead Pabrik"
                description="Biaya tidak langsung: sewa, listrik, transportasi, dll"
                icon={<IconZap />}
                colorClass="bg-violet-500/10 text-violet-400"
                badgeColor="text-violet-400"
                items={categories.overhead}
                onAdd={() => addItem("overhead")}
                onUpdate={(id, field, value) =>
                  updateItem("overhead", id, field, value)
                }
                onRemove={(id) => removeItem("overhead", id)}
              />
            </div>

            {/* Discount Input */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="mt-6 bg-slate-900/60 backdrop-blur-sm border border-slate-800/60 rounded-2xl p-5"
            >
              <div className="flex flex-col sm:flex-row sm:items-center gap-3">
                <div className="flex items-center gap-2 text-slate-400">
                  <IconInfo />
                  <span className="text-sm font-medium">
                    Diskon ke Harga Jual (opsional)
                  </span>
                </div>
                <div className="relative w-full sm:w-40">
                  <input
                    type="number"
                    min="0"
                    max="100"
                    value={discount}
                    onChange={(e) =>
                      setDiscount(
                        Math.max(
                          0,
                          Math.min(100, parseInt(e.target.value) || 0),
                        ),
                      )
                    }
                    className="w-full bg-slate-800/60 border border-slate-700/50 rounded-xl px-4 py-2.5 pr-10 text-slate-200 text-sm font-medium outline-none focus:border-violet-500/50 focus:ring-1 focus:ring-violet-500/20 transition-all tabular-nums"
                  />
                  <span className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-500 text-sm font-medium">
                    %
                  </span>
                </div>
              </div>
            </motion.div>

            {/* ── Results Section ── */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5 }}
              className="mt-10"
            >
              <div className="flex items-center gap-3 mb-6">
                <div className="h-px flex-1 bg-linear-to-r from-transparent via-slate-700 to-transparent" />
                <h2 className="text-xl sm:text-2xl font-bold text-white">
                  Hasil Perhitungan
                </h2>
                <div className="h-px flex-1 bg-linear-to-r from-transparent via-slate-700 to-transparent" />
              </div>

              {/* Key Results Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
                <ResultCard
                  label="HPP per Unit"
                  value={formatCurrency(hppPerUnit)}
                  sublabel={`Total: ${formatCurrency(hppTotal)}`}
                  highlight
                  icon={
                    <span className="text-violet-400">
                      <IconCalculator />
                    </span>
                  }
                />
                <ResultCard
                  label="Harga Jual per Unit"
                  value={formatCurrency(sellingPricePerUnit)}
                  sublabel={`Markup: ${markupPercent}%`}
                />
                <ResultCard
                  label="Harga Jual Akhir"
                  value={formatCurrency(finalSellingPrice)}
                  sublabel={
                    discount > 0 ? `Diskon: ${discount}%` : "Tanpa diskon"
                  }
                />
                <ResultCard
                  label="Profit per Unit"
                  value={formatCurrency(profitPerUnit)}
                  sublabel={`Margin: ${effectiveMargin.toFixed(1)}%`}
                />
              </div>

              {/* Breakdown */}
              <div className="bg-slate-900/60 backdrop-blur-sm border border-slate-800/60 rounded-2xl p-5 sm:p-6 mb-6">
                <h3 className="text-white font-semibold text-base sm:text-lg mb-4">
                  Breakdown Biaya Produksi
                </h3>
                <BreakdownBar
                  items={breakdownItems}
                  total={totalProductionCost}
                />
                <div className="mt-4 pt-4 border-t border-slate-800/50 flex items-center justify-between">
                  <span className="text-slate-300 font-semibold text-sm sm:text-base">
                    Total Biaya Produksi ({periodLabel})
                  </span>
                  <span className="text-white font-bold text-lg sm:text-xl tabular-nums">
                    {formatCurrency(totalProductionCost)}
                  </span>
                </div>
              </div>

              {/* Summary Table */}
              <div className="bg-slate-900/60 backdrop-blur-sm border border-slate-800/60 rounded-2xl overflow-hidden">
                <div className="p-5 sm:p-6 border-b border-slate-800/50">
                  <h3 className="text-white font-semibold text-base sm:text-lg">
                    Ringkasan Keuangan
                  </h3>
                  <p className="text-slate-500 text-sm mt-0.5">
                    Estimasi berdasarkan {qty} unit produk
                  </p>
                </div>
                <div className="p-5 sm:p-6 space-y-3">
                  {[
                    ["Total Biaya Produksi", formatCurrency(hppTotal), false],
                    [
                      "Pendapatan Perkiraan",
                      formatCurrency(totalRevenue),
                      false,
                    ],
                    ["Total Laba", formatCurrency(totalProfit), true],
                    [
                      "Margin Laba Bersih",
                      `${effectiveMargin.toFixed(1)}%`,
                      effectiveMargin > 10,
                    ],
                  ].map(([label, value, positive], i) => (
                    <div
                      key={i}
                      className="flex items-center justify-between py-2.5 border-b border-slate-800/30 last:border-0"
                    >
                      <span className="text-slate-400 text-sm sm:text-base">
                        {label}
                      </span>
                      <span
                        className={`font-semibold text-sm sm:text-base tabular-nums ${
                          positive === true
                            ? "text-emerald-400"
                            : positive === false
                              ? "text-red-400"
                              : "text-white"
                        }`}
                      >
                        {value}
                      </span>
                    </div>
                  ))}
                </div>
                {hppPerUnit > 0 && profitPerUnit <= 0 && (
                  <div className="mx-5 sm:mx-6 mb-5 sm:mb-6 p-4 rounded-xl bg-red-500/10 border border-red-500/20 flex items-start gap-3">
                    <span className="text-red-400 mt-0.5">⚠️</span>
                    <div>
                      <p className="text-red-400 font-medium text-sm">
                        Peringatan: Profit Negatif!
                      </p>
                      <p className="text-red-400/70 text-xs sm:text-sm mt-1">
                        Dengan harga jual akhir{" "}
                        {formatCurrency(finalSellingPrice)}, produk Anda dijual
                        di bawah HPP. Coba tingkatkan markup atau turunkan biaya
                        produksi.
                      </p>
                    </div>
                  </div>
                )}
              </div>
            </motion.div>
          </div>
        </section>

        {/* ── Formula Info Section ── */}
        <section className="px-4 sm:px-6 pb-16 sm:pb-24">
          <div className="max-w-4xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-linear-to-br from-slate-900/80 to-slate-900/40 border border-slate-800/60 rounded-2xl p-6 sm:p-8"
            >
              <h2 className="text-xl sm:text-2xl font-bold text-white mb-4">
                Rumus HPP yang Digunakan
              </h2>
              <div className="space-y-4 text-slate-400 text-sm sm:text-base leading-relaxed">
                <div className="bg-slate-800/50 rounded-xl p-4 sm:p-5 font-mono text-xs sm:text-sm text-slate-300 overflow-x-auto">
                  <p>
                    HPP = (Bahan Baku Langsung + Tenaga Kerja Langsung +
                    Overhead Pabrik)
                  </p>
                  <p className="mt-2">
                    HPP per Unit = HPP ÷ Jumlah Unit Produksi
                  </p>
                  <p className="mt-2">
                    Harga Jual = HPP per Unit × (1 + Markup %)
                  </p>
                  <p className="mt-2">
                    Harga Jual Akhir = Harga Jual × (1 - Diskon %)
                  </p>
                </div>
                <div className="flex items-start gap-3">
                  <span className="text-violet-400 mt-0.5">
                    <IconInfo />
                  </span>
                  <p>
                    <strong className="text-slate-300">Tips:</strong> Semua
                    biaya yang Anda masukkan diasumsikan untuk satu periode
                    produksi ({periodLabel}). Pastikan biaya yang Anda input
                    sudah disesuaikan dengan periode yang dipilih.
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* ── FAQ Section ── */}
        <section className="px-4 sm:px-6 pb-16 sm:pb-24">
          <div className="max-w-4xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-8"
            >
              <h2 className="text-2xl sm:text-3xl font-bold text-white">
                Pertanyaan yang Sering Diajukan
              </h2>
              <p className="text-slate-400 text-sm sm:text-base mt-2">
                Semua yang perlu Anda tahu tentang HPP
              </p>
            </motion.div>
            <div className="space-y-3">
              {faqs.map((faq, i) => (
                <FAQItem key={i} question={faq.question} answer={faq.answer} />
              ))}
            </div>
          </div>
        </section>

        {/* ── CTA Section ── */}
        <section className="px-4 sm:px-6 pb-16 sm:pb-24">
          <div className="max-w-3xl mx-auto text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-linear-to-br from-violet-600/20 via-indigo-600/15 to-cyan-600/20 border border-violet-500/20 rounded-3xl p-8 sm:p-12"
            >
              <h2 className="text-2xl sm:text-3xl font-bold text-white mb-3">
                Mulai Hitung HPP Sekarang
              </h2>
              <p className="text-slate-400 text-sm sm:text-base max-w-lg mx-auto mb-6">
                Scroll ke atas dan isi data biaya produksi Anda. Gratis, tanpa
                registrasi, langsung dapat hasil.
              </p>
              <motion.button
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
                className="inline-flex items-center gap-2 px-8 py-3.5 bg-linear-to-r from-violet-600 to-indigo-600 hover:from-violet-500 hover:to-indigo-500 text-white font-semibold rounded-xl shadow-lg shadow-violet-500/25 transition-all text-sm sm:text-base"
              >
                <IconCalculator />
                Hitung HPP Saya
              </motion.button>
            </motion.div>
          </div>
        </section>

        {/* ── Footer ── */}
        <footer className="border-t border-slate-800/50 px-4 sm:px-6 py-8 sm:py-10">
          <div className="max-w-4xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <div className="p-1.5 bg-linear-to-br from-violet-500 to-indigo-600 rounded-lg">
                <IconCalculator />
              </div>
              <span className="text-slate-400 text-sm font-medium">
                HPP Kalkulator untuk UMKM
              </span>
            </div>
            <p className="text-slate-600 text-xs sm:text-sm">
              Dibuat untuk membantu UMKM Indonesia menghitung HPP dengan akurat.
            </p>
          </div>
        </footer>
      </div>
    </>
  );
}

export default App;
