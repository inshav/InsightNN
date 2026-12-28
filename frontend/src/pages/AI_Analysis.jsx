
import Sidebar from "../components/SideBar";
import Header from "../components/Header";

import {
  BrainCircuit,
  TrendingUp,
  TrendingDown,
  AlertTriangle,
  Lightbulb,
  Package,
  Users,
  Truck,
  CreditCard,
} from "lucide-react";

const formatCurrency = (value) =>
  `₹${Number(value || 0).toLocaleString("en-IN", {
    maximumFractionDigits: 2,
  })}`;

const getEntries = (data) => {
  if (!data || typeof data !== "object") return [];

  return Object.entries(data)
    .map(([name, value]) => ({
      name,
      value: Number(value),
    }))
    .filter((item) => Number.isFinite(item.value));
};

function InsightCard({ title, description, icon: Icon, type = "info" }) {
  const styles = {
    info: "bg-[#BAD797]/20",
    warning: "bg-amber-50",
    success: "bg-emerald-50",
  };

  return (
    <div className="rounded-2xl border border-[#E2E9D9] bg-white p-5 shadow-sm">
      <div className="flex items-start gap-4">
        <div className={`rounded-xl p-3 ${styles[type]}`}>
          <Icon size={22} className="text-[#670626]" />
        </div>

        <div>
          <h3 className="font-bold text-[#670626]">
            {title}
          </h3>

          <p className="mt-2 text-sm leading-6 text-[#73796C]">
            {description}
          </p>
        </div>
      </div>
    </div>
  );
}

export default function AIAnalysis({
  activePage,
  setActivePage,
  analytics,
}) {
  const data = analytics || {};

  const hasData =
    analytics &&
    data.total_revenue !== null &&
    data.total_revenue !== undefined;

  const deliveryEntries = getEntries(
    data.revenue_by_delivery_type
  );

  const paymentEntries = getEntries(
    data.revenue_by_payment_mode
  );

  const topDelivery = [...deliveryEntries].sort(
    (a, b) => b.value - a.value
  )[0];

  const topPayment = [...paymentEntries].sort(
    (a, b) => b.value - a.value
  )[0];

  const monthlyRevenue = Array.isArray(data.monthly_revenue)
    ? data.monthly_revenue
    : [];

  const firstMonth = monthlyRevenue[0];
  const lastMonth = monthlyRevenue[monthlyRevenue.length - 1];

  const revenueChange =
    firstMonth &&
    lastMonth &&
    Number(firstMonth.revenue) > 0
      ? (
          ((Number(lastMonth.revenue) -
            Number(firstMonth.revenue)) /
            Number(firstMonth.revenue)) *
          100
        )
      : null;

  const insights = [];

  if (hasData) {
    insights.push({
      title: "Revenue Overview",
      description: `Your uploaded sales data generated ${formatCurrency(
        data.total_revenue
      )} in revenue across ${
        data.total_orders ?? "an unknown number of"
      } identified orders.`,
      icon: TrendingUp,
      type: "success",
    });

    if (topDelivery) {
      insights.push({
        title: "Leading Delivery Method",
        description: `${topDelivery.name} contributes the highest revenue among detected delivery methods, generating ${formatCurrency(
          topDelivery.value
        )}.`,
        icon: Truck,
        type: "info",
      });
    }

    if (topPayment) {
      insights.push({
        title: "Leading Payment Method",
        description: `${topPayment.name} is the highest-revenue payment method, contributing ${formatCurrency(
          topPayment.value
        )}.`,
        icon: CreditCard,
        type: "info",
      });
    }

    if (data.total_customers != null) {
      insights.push({
        title: "Customer Overview",
        description: `Your data contains ${Number(
          data.total_customers
        ).toLocaleString("en-IN")} unique identified customers.`,
        icon: Users,
        type: "success",
      });
    }

    if (revenueChange !== null) {
      insights.push({
        title: "Revenue Trend",
        description: `Revenue changed by ${Math.abs(
          revenueChange
        ).toFixed(1)}% between the first and last available months in the dataset. This comparison does not represent a month-over-month trend.`,
        icon: revenueChange >= 0 ? TrendingUp : TrendingDown,
        type: revenueChange >= 0 ? "success" : "warning",
      });
    }

    if (data.delayed_shipments != null) {
      insights.push({
        title: "Shipment Delay Observation",
        description: `${Number(
          data.delayed_shipments
        ).toLocaleString("en-IN")} delayed shipments were identified from the available shipment status data.`,
        icon: AlertTriangle,
        type: Number(data.delayed_shipments) > 0
          ? "warning"
          : "success",
      });
    }

    if (data.average_delay_hours != null) {
      insights.push({
        title: "Average Delivery Delay",
        description: `The average recorded delivery delay is ${Number(
          data.average_delay_hours
        ).toFixed(2)} hours.`,
        icon: Package,
        type: "info",
      });
    }
  }

  return (
    <div className="min-h-screen bg-[#F8FAF5]">
      <Sidebar
        activePage={activePage}
        setActivePage={setActivePage}
      />

      <div className="ml-64 min-h-screen">
        <Header />

        <main className="space-y-8 p-8">

          {/* Heading */}
          <section>
            <div className="flex items-center gap-3">
              <div className="rounded-xl bg-[#BAD797]/40 p-3">
                <BrainCircuit
                  size={26}
                  className="text-[#670626]"
                />
              </div>

              <div>
                <h1 className="text-2xl font-bold text-[#670626]">
                  AI Business Analysis
                </h1>

                <p className="mt-1 text-sm text-[#73796C]">
                  Discover business patterns, observations, and opportunities.
                </p>
              </div>
            </div>
          </section>

          {!hasData ? (
            <section className="rounded-2xl border border-[#E2E9D9] bg-white p-8 text-center shadow-sm">
              <BrainCircuit
                size={40}
                className="mx-auto text-[#829C62]"
              />

              <h2 className="mt-4 font-bold text-[#670626]">
                No Business Data Available
              </h2>

              <p className="mt-2 text-sm text-[#73796C]">
                Upload business datasets to generate automated insights.
              </p>

              <button
                onClick={() => setActivePage("upload")}
                className="mt-5 rounded-lg bg-[#670626] px-5 py-2 text-sm font-semibold text-white hover:bg-[#4F041D]"
              >
                Upload Business Data
              </button>
            </section>
          ) : (
            <>
              {/* Summary */}
              <section className="grid grid-cols-1 gap-5 sm:grid-cols-3">
                {[
                  {
                    title: "Total Revenue",
                    value: formatCurrency(data.total_revenue),
                  },
                  {
                    title: "Total Orders",
                    value: data.total_orders ?? "N/A",
                  },
                  {
                    title: "Total Customers",
                    value: data.total_customers ?? "N/A",
                  },
                ].map((item) => (
                  <div
                    key={item.title}
                    className="rounded-2xl border border-[#E2E9D9] bg-white p-5 shadow-sm"
                  >
                    <p className="text-sm text-[#73796C]">
                      {item.title}
                    </p>

                    <h2 className="mt-3 break-words text-2xl font-bold text-[#670626]">
                      {item.value}
                    </h2>
                  </div>
                ))}
              </section>

              {/* AI Insights */}
              <section>
                <div className="mb-5 flex items-center gap-2">
                  <Lightbulb
                    size={22}
                    className="text-[#670626]"
                  />

                  <h2 className="text-lg font-bold text-[#670626]">
                    Automated Business Insights
                  </h2>
                </div>

                <div className="grid grid-cols-1 gap-5 xl:grid-cols-2">
                  {insights.map((item, index) => (
                    <InsightCard
                      key={index}
                      {...item}
                    />
                  ))}
                </div>
              </section>

              {/* Recommendations */}
              <section className="rounded-2xl border border-[#E2E9D9] bg-[#BAD797]/20 p-6">
                <div className="flex items-center gap-2">
                  <BrainCircuit
                    size={22}
                    className="text-[#670626]"
                  />

                  <h2 className="font-bold text-[#670626]">
                    Business Recommendations
                  </h2>
                </div>

                <ul className="mt-4 space-y-3 text-sm leading-6 text-[#555E4D]">
                  {topDelivery && (
                    <li>
                      • Review the performance and operating costs of{" "}
                      <strong>{topDelivery.name}</strong> delivery services
                      before making decisions about delivery strategy.
                    </li>
                  )}

                  {topPayment && (
                    <li>
                      • Monitor{" "}
                      <strong>{topPayment.name}</strong> transactions
                      and payment processing performance.
                    </li>
                  )}

                  {Number(data.delayed_shipments || 0) > 0 && (
                    <li>
                      • Investigate delayed shipments to identify
                      possible operational bottlenecks.
                    </li>
                  )}

                  <li>
                    • Continue monitoring monthly revenue and customer
                    purchasing activity to identify meaningful trends.
                  </li>
                </ul>
              </section>
            </>
          )}

          <p className="text-center text-xs text-[#73796C]">
            InsightNN · AI Business Intelligence
          </p>

        </main>
      </div>
    </div>
  );
}
