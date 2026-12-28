
import {
  Users,
  Wallet,
  Building2,
  IndianRupee,
  ShoppingCart,
  TrendingUp,
} from "lucide-react";

const iconMap = {
  revenue: IndianRupee,
  profit: Wallet,
  churn: Users,
  departments: Building2,
  orders: ShoppingCart,
  customers: Users,
  averageOrderValue: TrendingUp,
};

export default function KPICard({
  title,
  value,
  description,
  type,
}) {
  const Icon = iconMap[type] || Wallet;

  return (
    <div className="rounded-2xl border border-[#E2E9D9] bg-white p-5 shadow-sm transition-all duration-200 hover:-translate-y-1 hover:shadow-md">

      {/* Card Heading and Icon */}
      <div className="flex items-center justify-between">
        <p className="text-sm font-medium text-[#73796C]">
          {title}
        </p>

        <div className="rounded-xl bg-[#F8FAF5] p-2">
          <Icon size={20} className="text-[#670626]" />
        </div>
      </div>

      {/* KPI Value */}
      <h2 className="mt-4 text-2xl font-bold text-[#670626]">
        {value ?? "—"}
      </h2>

      {/* Description */}
      {description && (
        <p className="mt-3 text-xs text-[#73796C]">
          {description}
        </p>
      )}

    </div>
  );
}
