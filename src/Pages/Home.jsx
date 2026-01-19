import { useMemo, useState } from "react";
import {
  Coins,
  Wallet,
  ShoppingBag,
  Warehouse,
  TrendingUp,
  ArrowUpRight,
  ChevronRight,
  Download,
  MoreVertical,
  Users,
  Package,
  CreditCard,
  BarChart3,
} from "lucide-react";

import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  LineChart,
  Line,
  Area,
  AreaChart,
} from "recharts";

import StatCard from "../components/ui/StatCard";

const money = (n) => new Intl.NumberFormat("uz-UZ").format(n) + " so'm";

function Segmented({ value, onChange, items }) {
  return (
    <div className="inline-flex rounded-xl border border-zinc-200 bg-white p-1 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
      {items.map((it) => {
        const active = it.value === value;
        return (
          <button
            key={it.value}
            onClick={() => onChange(it.value)}
            className={[
              "rounded-lg px-4 py-2 text-sm font-medium transition-all duration-200",
              active
                ? "bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-md"
                : "text-zinc-600 hover:bg-zinc-50 dark:text-zinc-300 dark:hover:bg-zinc-800",
            ].join(" ")}
          >
            {it.label}
          </button>
        );
      })}
    </div>
  );
}

export default function Home() {
  const [range, setRange] = useState("week");

  const stats = useMemo(() => {
    const soldCount = 38;
    const revenue = 128_500_000;
    const expenses = 12_300_000;
    const profit = revenue - expenses;
    const inStock = 74;

    return { soldCount, revenue, expenses, profit, inStock };
  }, []);

  const chartData = useMemo(() => {
    if (range === "week") {
      return [
        { name: "Du", sold: 5, profit: 12, revenue: 4500000 },
        { name: "Se", sold: 4, profit: 10, revenue: 3800000 },
        { name: "Ch", sold: 6, profit: 15, revenue: 5200000 },
        { name: "Pa", sold: 3, profit: 8, revenue: 2800000 },
        { name: "Ju", sold: 8, profit: 18, revenue: 6200000 },
        { name: "Sh", sold: 7, profit: 16, revenue: 5800000 },
        { name: "Ya", sold: 5, profit: 11, revenue: 4600000 },
      ];
    }

    if (range === "month") {
      return [
        { name: "1-hafta", sold: 18, profit: 40, revenue: 15000000 },
        { name: "2-hafta", sold: 22, profit: 52, revenue: 18000000 },
        { name: "3-hafta", sold: 14, profit: 36, revenue: 12000000 },
        { name: "4-hafta", sold: 20, profit: 48, revenue: 16500000 },
      ];
    }

    return [
      { name: "Yan", sold: 60, profit: 120, revenue: 45000000 },
      { name: "Fev", sold: 48, profit: 95, revenue: 38000000 },
      { name: "Mar", sold: 70, profit: 140, revenue: 52000000 },
      { name: "Apr", sold: 66, profit: 132, revenue: 48000000 },
      { name: "May", sold: 58, profit: 110, revenue: 42000000 },
      { name: "Iyun", sold: 62, profit: 128, revenue: 46000000 },
    ];
  }, [range]);

  const topModels = useMemo(
    () => [
      { model: "iPhone 13", sold: 12, share: 31, price: "8,500,000", color: "bg-blue-500" },
      { model: "Samsung A54", sold: 8, share: 21, price: "4,200,000", color: "bg-green-500" },
      { model: "Redmi Note 12", sold: 7, share: 18, price: "3,800,000", color: "bg-red-500" },
      { model: "iPhone 11", sold: 6, share: 16, price: "5,900,000", color: "bg-purple-500" },
      { model: "Poco X5", sold: 5, share: 14, price: "3,200,000", color: "bg-yellow-500" },
    ],
    []
  );

  const performanceData = [
    { metric: "Conversion Rate", value: "3.2%", change: "+0.4%", icon: TrendingUp },
    { metric: "Avg Order Value", value: "1,240,000", change: "+5.2%", icon: CreditCard },
    { metric: "Customer Satisfaction", value: "4.8", change: "+0.3", icon: Users },
    { metric: "Return Rate", value: "2.1%", change: "-0.8%", icon: Package },
  ];

  return (
    <div className="space-y-6 p-4 md:p-6">
      {/* Header */}
      <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
        <div>
          <div className="flex items-center gap-2 text-sm text-zinc-500 dark:text-zinc-400">
            <span>Asosiy</span>
            <ChevronRight size={14} />
            <span className="text-zinc-900 dark:text-zinc-100">Dashboard</span>
          </div>
          <h1 className="mt-2 text-2xl font-bold text-zinc-900 dark:text-zinc-100 md:text-3xl">
            Dashboard
          </h1>
          <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400 md:text-base">
            Sotuv, foyda, chiqim va ombor bo'yicha tezkor ko'rsatkichlar
          </p>
        </div>

        <div className="flex items-center gap-3">
          <Segmented
            value={range}
            onChange={setRange}
            items={[
              { label: "Hafta", value: "week" },
              { label: "Oy", value: "month" },
              { label: "Yil", value: "year" },
            ]}
          />
          <button className="flex items-center gap-2 rounded-xl bg-white px-4 py-2.5 text-sm font-medium text-zinc-700 shadow-sm transition-all hover:shadow-md dark:bg-zinc-900 dark:text-zinc-200 dark:hover:bg-zinc-800">
            <Download size={18} />
            Export
          </button>
          <button className="rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 px-5 py-2.5 text-sm font-medium text-white shadow-lg transition-all hover:from-blue-700 hover:to-indigo-700 hover:shadow-xl">
            <BarChart3 size={18} className="inline mr-2" />
            Analytics
          </button>
        </div>
      </div>

      {/* Stat Cards */}
      <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard
          title="Sotilgan (joriy davr)"
          value={`${stats.soldCount} ta`}
          hint="Tahlil uchun filtrlar keyin qo'shiladi"
          icon={ShoppingBag}
          delta={+8.4}
          trendColor="green"
          gradient="from-green-500 to-emerald-500"
        />
        <StatCard
          title="Umumiy tushum"
          value={money(stats.revenue)}
          hint="Sotuvlar yig'indisi"
          icon={Wallet}
          delta={+4.1}
          trendColor="blue"
          gradient="from-blue-500 to-cyan-500"
        />
        <StatCard
          title="Chiqim"
          value={money(stats.expenses)}
          hint="Transport / ustaxona / reklama…"
          icon={Coins}
          delta={-1.6}
          trendColor="red"
          gradient="from-orange-500 to-red-500"
        />
        <StatCard
          title="Ombor qoldiq"
          value={`${stats.inStock} ta`}
          hint="Rusumlar bo'yicha keyin ko'rsatamiz"
          icon={Warehouse}
          delta={+2.0}
          trendColor="purple"
          gradient="from-purple-500 to-pink-500"
        />
      </section>

      {/* Charts and Analytics */}
      <section className="grid gap-6 lg:grid-cols-3">
        {/* Main Chart */}
        <div className="lg:col-span-2 rounded-2xl border border-zinc-200 bg-white p-6 shadow-lg dark:border-zinc-800 dark:bg-zinc-900">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
            <div>
              <h2 className="text-lg font-bold text-zinc-900 dark:text-zinc-100">
                Sotuv & Foyda dinamikasi
              </h2>
              <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">
                Bar chart (demo). Keyin real ma'lumot bilan ulangan bo'ladi.
              </p>
            </div>

            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2">
                <div className="h-3 w-3 rounded-full bg-blue-500"></div>
                <span className="text-sm text-zinc-600 dark:text-zinc-400">Sotuvlar</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="h-3 w-3 rounded-full bg-green-500"></div>
                <span className="text-sm text-zinc-600 dark:text-zinc-400">Foyda</span>
              </div>
              <div className="rounded-xl bg-gradient-to-r from-blue-50 to-indigo-50 px-4 py-2 dark:from-zinc-800 dark:to-zinc-800">
                <div className="flex items-center gap-2">
                  <TrendingUp size={18} className="text-blue-600 dark:text-blue-400" />
                  <span className="text-sm font-semibold text-blue-600 dark:text-blue-400">
                    Sof foyda:
                  </span>
                  <span className="font-bold text-zinc-900 dark:text-zinc-100">
                    {money(stats.profit)}
                  </span>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-6 h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData} margin={{ top: 10, right: 10, left: 0, bottom: 10 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,0,0,0.1)" vertical={false} />
                <XAxis 
                  dataKey="name" 
                  tickLine={false} 
                  axisLine={false}
                  tick={{ fill: '#666', fontSize: 12 }}
                />
                <YAxis 
                  tickLine={false} 
                  axisLine={false}
                  tick={{ fill: '#666', fontSize: 12 }}
                />
                <Tooltip
                  contentStyle={{
                    borderRadius: 12,
                    border: '1px solid rgba(0,0,0,0.1)',
                    background: 'white',
                    boxShadow: '0 10px 25px rgba(0,0,0,0.1)',
                    padding: '12px',
                  }}
                  formatter={(value) => [value, '']}
                />
                <Bar 
                  dataKey="sold" 
                  name="Sotilgan (ta)" 
                  fill="rgba(59, 130, 246, 0.8)"
                  radius={[8, 8, 0, 0]}
                />
                <Bar 
                  dataKey="profit" 
                  name="Foyda (shartli)" 
                  fill="rgba(34, 197, 94, 0.8)"
                  radius={[8, 8, 0, 0]}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Top Models */}
        <div className="rounded-2xl border border-zinc-200 bg-white p-6 shadow-lg dark:border-zinc-800 dark:bg-zinc-900">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-lg font-bold text-zinc-900 dark:text-zinc-100">
                Top rusumlar
              </h2>
              <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">
                Davr bo'yicha eng ko'p sotilgan
              </p>
            </div>

            <button className="group flex items-center gap-1 rounded-lg px-3 py-2 text-sm font-medium text-blue-600 hover:bg-blue-50 dark:text-blue-400 dark:hover:bg-blue-900/20">
              Batafsil
              <ArrowUpRight 
                size={14} 
                className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" 
              />
            </button>
          </div>

          <div className="mt-6 space-y-4">
            {topModels.map((m, index) => (
              <div 
                key={m.model} 
                className="group rounded-xl border border-zinc-100 bg-gradient-to-r from-white to-zinc-50 p-4 transition-all hover:shadow-md dark:border-zinc-800 dark:from-zinc-900 dark:to-zinc-900/50 dark:hover:shadow-lg dark:hover:shadow-blue-900/10"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className={`h-10 w-10 rounded-lg ${m.color} flex items-center justify-center`}>
                      <span className="text-sm font-bold text-white">{index + 1}</span>
                    </div>
                    <div>
                      <p className="font-semibold text-zinc-900 dark:text-zinc-100">
                        {m.model}
                      </p>
                      <p className="text-sm text-zinc-500 dark:text-zinc-400">{m.price} so'm</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <span className="rounded-full bg-blue-100 px-3 py-1 text-sm font-bold text-blue-700 dark:bg-blue-900/30 dark:text-blue-400">
                      {m.sold} ta
                    </span>
                  </div>
                </div>

                <div className="mt-3">
                  <div className="mb-1 flex justify-between text-sm">
                    <span className="text-zinc-600 dark:text-zinc-400">Ulush</span>
                    <span className="font-semibold text-zinc-900 dark:text-zinc-100">{m.share}%</span>
                  </div>
                  <div className="h-2 w-full overflow-hidden rounded-full bg-zinc-200 dark:bg-zinc-800">
                    <div
                      className={`h-full rounded-full transition-all duration-500 ${m.color}`}
                      style={{ width: `${m.share}%` }}
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Performance Metrics */}
      <section className="rounded-2xl border border-zinc-200 bg-white p-6 shadow-lg dark:border-zinc-800 dark:bg-zinc-900">
        <h2 className="text-lg font-bold text-zinc-900 dark:text-zinc-100">
          Qo'shimcha ko'rsatkichlar
        </h2>
        <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">
          Tizim samaradorligi va mijozlar bilan ishlash ko'rsatkichlari
        </p>

        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {performanceData.map((item) => {
            const Icon = item.icon;
            const isPositive = item.change.startsWith('+');
            
            return (
              <div 
                key={item.metric} 
                className="rounded-xl border border-zinc-100 bg-gradient-to-br from-white to-zinc-50 p-4 dark:border-zinc-800 dark:from-zinc-900 dark:to-zinc-900/50"
              >
                <div className="flex items-start justify-between">
                  <div>
                    <p className="text-sm text-zinc-600 dark:text-zinc-400">{item.metric}</p>
                    <p className="mt-2 text-2xl font-bold text-zinc-900 dark:text-zinc-100">
                      {item.value}
                    </p>
                  </div>
                  <div className={`rounded-lg p-2 ${
                    isPositive 
                      ? 'bg-green-100 text-green-600 dark:bg-green-900/30 dark:text-green-400'
                      : 'bg-red-100 text-red-600 dark:bg-red-900/30 dark:text-red-400'
                  }`}>
                    <Icon size={20} />
                  </div>
                </div>
                <div className={`mt-4 flex items-center gap-1 text-sm font-medium ${
                  isPositive ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'
                }`}>
                  <span>{item.change}</span>
                  <span>o'tgan davrga nisbatan</span>
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}