import { NavLink } from "react-router-dom";
import {
  LayoutDashboard,
  Warehouse,
  ShoppingBag,
  TrendingUp,
  Coins,
  Settings,
  Smartphone,
} from "lucide-react";

const navItems = [
  { title: "Dashboard", to: "/", icon: LayoutDashboard },
  { title: "Ombor", to: "/inventory", icon: Warehouse },
  { title: "Sotilgan", to: "/sold", icon: ShoppingBag, badge: "NEW" },
  { title: "Top sotuv", to: "/top-selling", icon: TrendingUp },
  { title: "Chiqimlar", to: "/expenses", icon: Coins },
  { title: "Sozlamalar", to: "/settings", icon: Settings },
];

export default function Sidebar() {
  return (
    <aside className="sticky top-0 hidden h-screen w-64 border-r border-zinc-100 bg-white md:block dark:border-zinc-800 dark:bg-zinc-900">
      {/* header */}
      <div className="p-6 pb-4">
        <div className="flex items-center gap-3">
          <div className="grid h-10 w-10 place-items-center rounded-xl bg-zinc-900 text-white dark:bg-zinc-700">
            <Smartphone size={18} />
          </div>

          <div>
            <p className="font-semibold text-zinc-900 dark:text-zinc-100">
              Phone Admin
            </p>
           
          </div>
        </div>
      </div>

   
      {/* navigation */}
      <nav className="space-y-1 px-3">
        {navItems.map((item) => {
          const Icon = item.icon;

          return (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === "/"}
              className={({ isActive }) =>
                `group flex items-center gap-3 rounded-xl px-3 py-3 text-sm transition-colors ${
                  isActive
                    ? "bg-zinc-100 text-zinc-900 dark:bg-zinc-800 dark:text-zinc-100"
                    : "text-zinc-600 hover:bg-zinc-50 hover:text-zinc-900 dark:text-zinc-400 dark:hover:bg-zinc-800/50 dark:hover:text-zinc-200"
                }`
              }
            >
              <Icon size={20} className="flex-shrink-0" />
              
              <span className="flex-1 font-medium">{item.title}</span>
              
              {item.badge && (
                <span className="rounded-full bg-zinc-900 px-2 py-0.5 text-xs font-medium text-white dark:bg-zinc-700">
                  {item.badge}
                </span>
              )}
            </NavLink>
          );
        })}
      </nav>

      
    </aside>
  );
}