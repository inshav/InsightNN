
import Sidebar from "../components/SideBar";
import Header from "../components/Header";

import {
  FileText,
  IndianRupee,
  ShoppingBag,
  Users,
  TrendingUp,
  Truck,
  CreditCard,
  Database,
} from "lucide-react";

const formatCurrency = (value) =>
  `₹${Number(value || 0).toLocaleString("en-IN", {
    maximumFractionDigits: 2,
  })}`;

const formatNumber = (value) =>
  Number(value || 0).toLocaleString("en-IN");

const getEntries = (data) => {
  if (!data || typeof data !== "object") return [];

  if (Array.isArray(data)) {
    return data.map((item) => ({
      name: item.name ?? item.label ?? "Other",
      value: Number(item.value ?? item.revenue ?? 0),
    }));
  }

  return Object.entries(data).map(([name, value]) => ({
    name,
    value: Number(value),
  }));
};

function ReportSection({ title, icon: Icon, children }) {
  return (
    <section className="rounded-2xl border border-[#E2E9D9] bg-white p-6 shadow-sm">
      <div className="mb-5 flex items-center gap-2">
        <Icon size={21} className="text-[#670626]" />

        <h3 className="font-bold text-[#670626]">
          {title}
        </h3>
      </div>

      {children}
    </section>
  );
}

export default function Reports({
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

  const monthlyRevenue = Array.isArray(data.monthly_revenue)
    ? data.monthly_revenue
    : [];

  const reportCards = [
    {
      title: "Total Revenue",
      value: formatCurrency(data.total_revenue),
      icon: IndianRupee,
    },
    {
      title: "Total Orders",
      value: formatNumber(data.total_orders),
      icon: ShoppingBag,
    },
    {
      title: "Total Customers",
      value: formatNumber(data.total_customers),
      icon: Users,
    },
    {
      title: "Average Order Value",
      value: formatCurrency(data.average_order_value),
      icon: TrendingUp,
    },
  ];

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
                <FileText
                  size={26}
                  className="text-[#670626]"
                />
              </div>

              <div>
                <h1 className="text-2xl font-bold text-[#670626]">
                  Business Reports
                </h1>

                <p className="mt-1 text-sm text-[#73796C]">
                  Review your business performance and uploaded dataset analytics.
                </p>
              </div>
            </div>
          </section>

          {!hasData ? (
            <section className="rounded-2xl border border-[#E2E9D9] bg-white p-8 text-center">
              <Database
                size={38}
                className="mx-auto text-[#829C62]"
              />

              <h2 className="mt-4 font-bold text-[#670626]">
                No Report Data Available
              </h2>

              <p className="mt-2 text-sm text-[#73796C]">
                Upload business datasets to generate reports.
              </p>

              <button
                onClick={() => setActivePage("upload")}
                className="mt-5 rounded-lg bg-[#670626] px-5 py-2 text-sm font-semibold text-white"
              >
                Upload Data
              </button>
            </section>
          ) : (
            <>
              {/* KPI Summary */}
              <section>
                <h2 className="mb-5 font-bold text-[#670626]">
                  Business Performance Summary
                </h2>

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
                  {reportCards.map((item) => {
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

                        <h3 className="mt-4 break-words text-xl font-bold text-[#670626]">
                          {item.value}
                        </h3>
                      </div>
                    );
                  })}
                </div>
              </section>

              {/* Revenue Report */}
              <ReportSection
                title="Monthly Revenue Report"
                icon={TrendingUp}
              >
                {monthlyRevenue.length === 0 ? (
                  <p className="text-sm text-[#73796C]">
                    Monthly revenue information is unavailable.
                  </p>
                ) : (
                  <div className="overflow-x-auto">
                    <table className="w-full text-left text-sm">
                      <thead>
                        <tr className="border-b border-[#E2E9D9] text-[#73796C]">
                          <th className="py-3">Month</th>
                          <th className="py-3 text-right">
                            Revenue
                          </th>
                        </tr>
                      </thead>

                      <tbody>
                        {monthlyRevenue.map((item, index) => (
                          <tr
                            key={`${item.month}-${index}`}
                            className="border-b border-[#E2E9D9]/70"
                          >
                            <td className="py-3 font-medium text-[#670626]">
                              {item.month}
                            </td>

                            <td className="py-3 text-right font-semibold text-[#670626]">
                              {formatCurrency(item.revenue)}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </ReportSection>

              {/* Delivery and Payment Reports */}
              <section className="grid grid-cols-1 gap-6 xl:grid-cols-2">

                <ReportSection
                  title="Delivery Revenue Report"
                  icon={Truck}
                >
                  {deliveryEntries.length === 0 ? (
                    <p className="text-sm text-[#73796C]">
                      Delivery breakdown is unavailable.
                    </p>
                  ) : (
                    <div className="space-y-4">
                      {deliveryEntries.map((item) => (
                        <div
                          key={item.name}
                          className="flex justify-between gap-4"
                        >
                          <span className="text-sm text-[#73796C]">
                            {item.name}
                          </span>

                          <span className="text-sm font-semibold text-[#670626]">
                            {formatCurrency(item.value)}
                          </span>
                        </div>
                      ))}
                    </div>
                  )}
                </ReportSection>

                <ReportSection
                  title="Payment Revenue Report"
                  icon={CreditCard}
                >
                  {paymentEntries.length === 0 ? (
                    <p className="text-sm text-[#73796C]">
                      Payment breakdown is unavailable.
                    </p>
                  ) : (
                    <div className="space-y-4">
                      {paymentEntries.map((item) => (
                        <div
                          key={item.name}
                          className="flex justify-between gap-4"
                        >
                          <span className="text-sm text-[#73796C]">
                            {item.name}
                          </span>

                          <span className="text-sm font-semibold text-[#670626]">
                            {formatCurrency(item.value)}
                          </span>
                        </div>
                      ))}
                    </div>
                  )}
                </ReportSection>

              </section>

              {/* Dataset Information */}
              <ReportSection
                title="Dataset Information"
                icon={Database}
              >
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">

                  <div>
                    <p className="text-sm text-[#73796C]">
                      Dataset Type
                    </p>

                    <p className="mt-2 font-bold capitalize text-[#670626]">
                      {data.dataset_type || "General"}
                    </p>
                  </div>

                  <div>
                    <p className="text-sm text-[#73796C]">
                      Total Records
                    </p>

                    <p className="mt-2 font-bold text-[#670626]">
                      {formatNumber(data.row_count)}
                    </p>
                  </div>

                  <div>
                    <p className="text-sm text-[#73796C]">
                      Total Columns
                    </p>

                    <p className="mt-2 font-bold text-[#670626]">
                      {formatNumber(data.column_count)}
                    </p>
                  </div>

                </div>
              </ReportSection>
            </>
          )}

          <p className="text-center text-xs text-[#73796C]">
            InsightNN · Business Reporting
          </p>

        </main>
      </div>
    </div>
  );
}
