
import Sidebar from "../components/SideBar";
import Header from "../components/Header";
import ChartCard from "../components/ChartCard";

import {
  IndianRupee,
  ShoppingBag,
  Package,
  TrendingUp,
  CreditCard,
  Truck,
} from "lucide-react";

const formatCurrency = (value) =>
  `₹${Number(value || 0).toLocaleString("en-IN", {
    maximumFractionDigits: 2,
  })}`;

const getBreakdownEntries = (breakdown) => {
  if (!breakdown || typeof breakdown !== "object") {
    return [];
  }

  if (Array.isArray(breakdown)) {
    return breakdown
      .map((item) => ({
        name: item.name ?? item.label ?? "Other",
        value: Number(item.value ?? item.revenue ?? 0),
      }))
      .filter((item) => Number.isFinite(item.value));
  }

  return Object.entries(breakdown)
    .map(([name, value]) => ({
      name,
      value: Number(value),
    }))
    .filter((item) => Number.isFinite(item.value));
};

function BreakdownCard({ title, subtitle, items, icon: Icon }) {
  const total = items.reduce(
    (sum, item) => sum + item.value,
    0
  );

  const colors = [
    "#670626",
    "#BAD797",
    "#A34B68",
    "#829C62",
  ];

  const maxValue = Math.max(
    ...items.map((item) => item.value),
    0
  );

  return (
    <div className="rounded-2xl border border-[#E2E9D9] bg-white p-6 shadow-sm">
      <div className="flex items-center gap-2">
        <Icon size={21} className="text-[#670626]" />
        <h3 className="font-bold text-[#670626]">
          {title}
        </h3>
      </div>

      <p className="mt-1 text-sm text-[#73796C]">
        {subtitle}
      </p>

      {items.length === 0 ? (
        <p className="mt-8 rounded-xl bg-[#F8FAF5] p-6 text-center text-sm text-[#73796C]">
          No compatible data available in the uploaded datasets.
        </p>
      ) : (
        <div className="mt-8 space-y-5">
          {items.map((item, index) => (
            <div key={item.name}>
              <div className="mb-2 flex items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                  <span
                    className="h-3 w-3 shrink-0 rounded-full"
                    style={{
                      backgroundColor:
                        colors[index % colors.length],
                    }}
                  />

                  <span className="text-sm text-[#73796C]">
                    {item.name}
                  </span>
                </div>

                <span className="text-sm font-semibold text-[#670626]">
                  {formatCurrency(item.value)}
                </span>
              </div>

              <div className="h-3 overflow-hidden rounded-full bg-[#BAD797]/30">
                <div
                  className="h-full rounded-full"
                  style={{
                    width: `${
                      maxValue > 0
                        ? (item.value / maxValue) * 100
                        : 0
                    }%`,
                    backgroundColor:
                      colors[index % colors.length],
                  }}
                />
              </div>

              <p className="mt-1 text-right text-xs text-[#73796C]">
                {total > 0
                  ? `${((item.value / total) * 100).toFixed(1)}%`
                  : "0%"}
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default function SalesAnalytics({
  activePage,
  setActivePage,
  analytics,
}) {
  const sales = analytics || {};

  const hasAnalytics =
    analytics &&
    typeof analytics.total_revenue === "number";

  const deliveryData = getBreakdownEntries(
    sales.revenue_by_delivery_type
  );

  const paymentData = getBreakdownEntries(
    sales.revenue_by_payment_mode
  );

  const monthlyRevenue = Array.isArray(
    sales.monthly_revenue
  )
    ? sales.monthly_revenue
    : [];

  const summaryCards = [
    {
      title: "Total Revenue",
      value: hasAnalytics
        ? formatCurrency(sales.total_revenue)
        : "N/A",
      icon: IndianRupee,
    },
    {
      title: "Total Orders",
      value:
        sales.total_orders != null
          ? Number(sales.total_orders).toLocaleString("en-IN")
          : "N/A",
      icon: ShoppingBag,
    },
    {
      title: "Average Order Value",
      value:
        sales.average_order_value != null
          ? formatCurrency(sales.average_order_value)
          : "N/A",
      icon: Package,
    },
  ];

  return (
    <div className="min-h-screen bg-[#F8FAF5]">

      {/* Sidebar */}
      <Sidebar
        activePage={activePage}
        setActivePage={setActivePage}
      />

      {/* Main Content */}
      <div className="ml-64 min-h-screen">

        <Header />

        <main className="space-y-8 p-8">

          {/* Page Heading */}
          <section>
            <h1 className="text-2xl font-bold text-[#670626]">
              Sales Analytics
            </h1>

            <p className="mt-1 text-sm text-[#73796C]">
              Understand your sales performance using uploaded business data.
            </p>
          </section>

          {/* No Data Message */}
          {!hasAnalytics && (
            <div className="rounded-xl border border-[#E2E9D9] bg-white p-6 text-center">
              <TrendingUp
                size={32}
                className="mx-auto text-[#829C62]"
              />

              <h3 className="mt-3 font-bold text-[#670626]">
                No Sales Data Available
              </h3>

              <p className="mt-2 text-sm text-[#73796C]">
                Upload compatible business datasets to view sales analytics.
              </p>

              <button
                onClick={() => setActivePage("upload")}
                className="mt-4 rounded-lg bg-[#670626] px-5 py-2 text-sm font-semibold text-white hover:bg-[#4F041D]"
              >
                Upload Business Data
              </button>
            </div>
          )}

          {/* Summary Cards */}
          {hasAnalytics && (
            <>
              <section className="grid grid-cols-1 gap-5 sm:grid-cols-3">

                {summaryCards.map((item) => {
                  const Icon = item.icon;

                  return (
                    <div
                      key={item.title}
                      className="rounded-2xl border border-[#E2E9D9] bg-white p-5 shadow-sm"
                    >
                      <div className="flex items-center justify-between">
                        <p className="text-sm text-[#73796C]">
                          {item.title}
                        </p>

                        <div className="rounded-xl bg-[#BAD797]/40 p-3 text-[#670626]">
                          <Icon size={21} />
                        </div>
                      </div>

                      <h2 className="mt-4 break-words text-2xl font-bold text-[#670626]">
                        {item.value}
                      </h2>
                    </div>
                  );
                })}

              </section>

              {/* Dataset Information */}
              <section className="rounded-xl border border-[#E2E9D9] bg-white p-5">
                <div className="flex items-center gap-3">
                  <div className="rounded-lg bg-[#BAD797]/40 p-3 text-[#670626]">
                    <TrendingUp size={22} />
                  </div>

                  <div>
                    <h3 className="font-bold text-[#670626]">
                      Sales Data Overview
                    </h3>

                    <p className="text-sm text-[#73796C]">
                      Sales metrics calculated from the compatible uploaded business data.
                    </p>
                  </div>
                </div>
              </section>

              {/* Monthly Revenue */}
              <section>
                <ChartCard data={monthlyRevenue} />
              </section>

              {/* Revenue Breakdowns */}
              <section className="grid grid-cols-1 gap-6 xl:grid-cols-2">

                <BreakdownCard
                  title="Revenue by Delivery Type"
                  subtitle="Understand revenue across delivery methods."
                  items={deliveryData}
                  icon={Truck}
                />

                <BreakdownCard
                  title="Revenue by Payment Mode"
                  subtitle="Understand revenue across payment methods."
                  items={paymentData}
                  icon={CreditCard}
                />

              </section>

              {/* Data Availability Note */}
              <section className="rounded-xl border border-[#E2E9D9] bg-[#BAD797]/20 p-5">
                <h3 className="font-semibold text-[#670626]">
                  Analytics Data Availability
                </h3>

                <p className="mt-2 text-sm leading-6 text-[#73796C]">
                  Sales metrics and breakdowns are calculated from
                  the columns detected in your uploaded datasets.
                  Product category and customer age analytics will
                  become available when those attributes are supported
                  by the backend analytics engine.
                </p>
              </section>
            </>
          )}

          {/* Footer */}
          <p className="text-center text-xs text-[#73796C]">
            InsightNN · Sales Intelligence
          </p>

        </main>
      </div>
    </div>
  );
}
