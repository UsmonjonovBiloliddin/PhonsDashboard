import { useMemo, useState } from "react";
import SalesFiltersBar from "../features/sales/SalesFiltersBar";
import SalesTable from "../features/sales/SalesTable";
import SaleDetailsModal from "../features/sales/SaleDetailsModal";

const demoSales = [
  {
    id: "s1",
    soldAt: "2026-01-18",
    model: "iPhone 13",
    brand: "Apple",
    storage: 128,
    color: "Midnight",
    imei: "353245110012345",
    buyPrice: 6800000,
    sellPrice: 7600000,
    customerName: "Azizbek",
    customerPhone: "+998901234567",
    note: "Aksessuar bilan",
    payment: "cash", // cash | card | transfer
  },
  {
    id: "s2",
    soldAt: "2026-01-16",
    model: "Samsung A54",
    brand: "Samsung",
    storage: 256,
    color: "Black",
    imei: "356789990076543",
    buyPrice: 3200000,
    sellPrice: 3650000,
    customerName: "Dilshod",
    customerPhone: "+998911112233",
    note: "",
    payment: "transfer",
  },
  {
    id: "s3",
    soldAt: "2026-01-12",
    model: "Redmi Note 12",
    brand: "Xiaomi",
    storage: 128,
    color: "Blue",
    imei: "861234560011223",
    buyPrice: 2100000,
    sellPrice: 2350000,
    customerName: "Malika",
    customerPhone: "+998993334455",
    note: "2 oy kafolat",
    payment: "card",
  },
];

export default function SoldPhones() {
  const [sales] = useState(demoSales);

  const [query, setQuery] = useState("");
  const [from, setFrom] = useState(""); // "YYYY-MM-DD"
  const [to, setTo] = useState(""); // "YYYY-MM-DD"
  const [payment, setPayment] = useState("all");

  const [selected, setSelected] = useState(null);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();

    return sales.filter((s) => {
      const matchQuery =
        !q ||
        s.model.toLowerCase().includes(q) ||
        s.brand.toLowerCase().includes(q) ||
        s.imei.includes(q) ||
        (s.customerName || "").toLowerCase().includes(q) ||
        (s.customerPhone || "").includes(q);

      const matchPayment = payment === "all" || s.payment === payment;

      const soldAt = s.soldAt; // ISO string
      const matchFrom = !from || soldAt >= from;
      const matchTo = !to || soldAt <= to;

      return matchQuery && matchPayment && matchFrom && matchTo;
    });
  }, [sales, query, from, to, payment]);

  const summary = useMemo(() => {
    const count = filtered.length;
    const revenue = filtered.reduce((sum, s) => sum + s.sellPrice, 0);
    const cost = filtered.reduce((sum, s) => sum + s.buyPrice, 0);
    const profit = revenue - cost;
    return { count, revenue, profit };
  }, [filtered]);

  return (
    <div className="space-y-6">
      {/* header */}
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h1 className="text-xl font-semibold text-zinc-900 dark:text-zinc-100">
            Sotilgan telefonlar
          </h1>
          <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">
            Kimga sotildi, qachon sotildi, narxlar va sof foyda.
          </p>
        </div>

        <div className="rounded-2xl border border-zinc-200 bg-white px-4 py-2 text-sm dark:border-zinc-800 dark:bg-zinc-950">
          <p className="text-xs text-zinc-500 dark:text-zinc-400">Ko‘rsatkich</p>
          <div className="mt-1 flex gap-4">
            <span className="font-semibold text-zinc-900 dark:text-zinc-100">
              {summary.count} ta
            </span>
            <span className="text-zinc-600 dark:text-zinc-300">
              Tushum: <b className="text-zinc-900 dark:text-zinc-100">{money(summary.revenue)}</b>
            </span>
            <span className="text-zinc-600 dark:text-zinc-300">
              Foyda: <b className="text-zinc-900 dark:text-zinc-100">{money(summary.profit)}</b>
            </span>
          </div>
        </div>
      </div>

      {/* filters */}
      <SalesFiltersBar
        query={query}
        onQuery={setQuery}
        from={from}
        onFrom={setFrom}
        to={to}
        onTo={setTo}
        payment={payment}
        onPayment={setPayment}
        totalShown={filtered.length}
        onClear={() => {
          setQuery("");
          setFrom("");
          setTo("");
          setPayment("all");
        }}
      />

      {/* table */}
      <SalesTable
        items={filtered}
        onRowClick={(row) => setSelected(row)}
      />

      {/* details modal */}
      <SaleDetailsModal
        open={!!selected}
        data={selected}
        onClose={() => setSelected(null)}
      />
    </div>
  );
}

function money(n) {
  return new Intl.NumberFormat("uz-UZ").format(n) + " so‘m";
}
