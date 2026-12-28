
import Sidebar from "../components/SideBar";
import Header from "../components/Header";
import KPICard from "../components/KPICard";
import ChartCard from "../components/ChartCard";

import {
  ArrowUpRight,
  BrainCircuit,
  Upload,
  Sparkles,
} from "lucide-react";

export default function Dashboard({
  activePage,
  setActivePage,
  analytics,
}) {
  // Use actual backend analytics when available.
  const data = analytics || {};

  // Backend KPI values
  const totalRevenue = Number(data.total_revenue) || 0;
  const totalOrders = Number(data.total_orders) || 0;
  const totalCustomers = Number(data.total_customers) || 0;
  const averageOrderValue =
    Number(data.average_order_value) || 0;

  // Revenue chart data
  const monthlyRevenue = data.monthly_revenue || [];

  const hasData = analytics && Object.keys(analytics).length > 0;

  return (
    <div className="min-h-screen bg-[#F8FAF5]">

      {/* Sidebar */}
      <Sidebar
        activePage={activePage}
        setActivePage={setActivePage}
      />

      {/* Main Dashboard */}
      <div className="ml-64 min-h-screen">

        {/* Header */}
        <Header />

        <main className="space-y-8 p-8">

          {/* Page Introduction */}
          <section className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div>
              <h1 className="text-2xl font-bold text-[#670626]">
                Dashboard Overview
              </h1>

              <p className="mt-1 text-sm text-[#73796C]">
                Here's what's happening with your business.
              </p>
            </div>

            <div className="flex items-center gap-2 rounded-lg border border-[#E2E9D9] bg-white px-4 py-2">
              <span
                className={`h-2 w-2 rounded-full ${
                  hasData ? "bg-[#557A38]" : "bg-yellow-500"
                }`}
              />

              <span className="text-xs font-medium text-[#73796C]">
                {hasData ? "Uploaded Business Data" : "Awaiting Business Data"}
              </span>
            </div>
          </section>

          {/* KPI CARDS */}
          <section>
            <div className="mb-4">
              <h2 className="text-sm font-semibold text-[#670626]">
                Business Performance
              </h2>

              <p className="mt-1 text-xs text-[#73796C]">
                Key metrics at a glance
              </p>
            </div>

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">

              <KPICard
                title="Total Revenue"
                value={`₹${totalRevenue.toLocaleString("en-IN", {
                  maximumFractionDigits: 2,
                })}`}
                change={0}
                description="Total business revenue"
                type="revenue"
              />

              <KPICard
                title="Total Orders"
                value={totalOrders.toLocaleString("en-IN")}
                change={0}
                description="Total orders received"
                type="profit"
              />

              <KPICard
                title="Total Customers"
                value={totalCustomers.toLocaleString("en-IN")}
                change={0}
                description="Unique customers"
                type="churn"
              />

              <KPICard
                title="Average Order Value"
                value={`₹${averageOrderValue.toLocaleString("en-IN", {
                  maximumFractionDigits: 2,
                })}`}
                change={0}
                description="Revenue per order"
                type="departments"
              />

            </div>
          </section>

          {/* REVENUE ANALYTICS */}
          <section>
            <div className="mb-4">
              <h2 className="text-sm font-semibold text-[#670626]">
                Revenue Analytics
              </h2>

              <p className="mt-1 text-xs text-[#73796C]">
                Understand how your business revenue changes over time.
              </p>
            </div>

            {monthlyRevenue.length > 0 ? (
              <ChartCard data={monthlyRevenue} />
            ) : (
              <div className="rounded-xl border border-dashed border-[#BAD797] bg-white p-10 text-center">
                <p className="text-sm font-medium text-[#670626]">
                  No revenue data available yet.
                </p>

                <p className="mt-2 text-xs text-[#73796C]">
                  Upload your business data to generate revenue analytics.
                </p>
              </div>
            )}
          </section>

          {/* AI BUSINESS SUMMARY */}
          <section className="overflow-hidden rounded-2xl border border-[#BAD797] bg-white shadow-sm">

            <div className="flex flex-col gap-5 p-6 md:flex-row md:items-center md:justify-between">

              <div className="flex items-start gap-4">

                <div className="rounded-xl bg-[#BAD797]/50 p-3 text-[#670626]">
                  <BrainCircuit size={27} />
                </div>

                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="font-bold text-[#670626]">
                      {hasData ? "Your Business Analytics Are Ready" : "Welcome to InsightNN"}
                    </h3>

                    <Sparkles
                      size={16}
                      className="text-[#8AAE5D]"
                    />
                  </div>

                  <p className="mt-2 max-w-2xl text-sm leading-6 text-[#73796C]">
                    {hasData
                      ? "Your business analytics have been updated using your uploaded data. Explore your revenue, orders, customers, and average order value."
                      : "Your business intelligence workspace is ready. Upload your business documents to discover revenue trends, customer behavior, business performance, and AI-powered recommendations."}
                  </p>
                </div>

              </div>

              <button
                onClick={() => setActivePage("upload")}
                className="flex shrink-0 items-center justify-center gap-2 rounded-lg bg-[#670626] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#4F041D]"
              >
                <Upload size={17} />
                Upload Business Data
                <ArrowUpRight size={16} />
              </button>

            </div>

            <div className="h-1 w-full bg-[#BAD797]" />

          </section>

          {/* Footer */}
          <footer className="border-t border-[#E2E9D9] pt-5 text-center text-xs text-[#73796C]">
            InsightNN · Intelligent Business Analytics
          </footer>

        </main>
      </div>
    </div>
  );
}
