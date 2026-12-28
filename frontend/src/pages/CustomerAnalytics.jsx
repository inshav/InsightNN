
import Sidebar from "../components/SideBar";
import Header from "../components/Header";

import {
  Users,
  UserCheck,
  ShoppingBag,
  IndianRupee,
  TrendingUp,
  UserMinus,
} from "lucide-react";

const formatNumber = (value) =>
  Number(value).toLocaleString("en-IN", {
    maximumFractionDigits: 2,
  });

const formatCurrency = (value) =>
  `₹${formatNumber(value || 0)}`;

export default function CustomerAnalytics({
  activePage,
  setActivePage,
  analytics,
}) {
  const customerCount = analytics?.total_customers;
  const totalOrders = analytics?.total_orders;
  const totalRevenue = analytics?.total_revenue;

  const hasCustomerData =
    customerCount !== null &&
    customerCount !== undefined &&
    Number(customerCount) > 0;

  const averageOrdersPerCustomer =
    hasCustomerData &&
    totalOrders !== null &&
    totalOrders !== undefined
      ? Number(totalOrders) / Number(customerCount)
      : null;

  const averageRevenuePerCustomer =
    hasCustomerData &&
    totalRevenue !== null &&
    totalRevenue !== undefined
      ? Number(totalRevenue) / Number(customerCount)
      : null;

  const customerMetrics = [
    {
      title: "Total Customers",
      value: hasCustomerData
        ? formatNumber(customerCount)
        : "N/A",
      description: "Unique customers identified",
      icon: Users,
    },
    {
      title: "Orders per Customer",
      value:
        averageOrdersPerCustomer !== null
          ? formatNumber(averageOrdersPerCustomer)
          : "N/A",
      description: "Average orders per identified customer",
      icon: ShoppingBag,
    },
    {
      title: "Revenue per Customer",
      value:
        averageRevenuePerCustomer !== null
          ? formatCurrency(averageRevenuePerCustomer)
          : "N/A",
      description: "Average revenue per identified customer",
      icon: IndianRupee,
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
              Customer Analytics
            </h1>

            <p className="mt-1 text-sm text-[#73796C]">
              Understand your customers and their purchasing activity.
            </p>
          </section>

          {/* No Data Message */}
          {!hasCustomerData && (
            <section className="rounded-2xl border border-[#E2E9D9] bg-white p-8 text-center shadow-sm">
              <Users
                size={36}
                className="mx-auto text-[#829C62]"
              />

              <h3 className="mt-4 font-bold text-[#670626]">
                Customer Data Not Available
              </h3>

              <p className="mt-2 text-sm text-[#73796C]">
                Upload a dataset containing identifiable customer
                information to view customer analytics.
              </p>

              <button
                onClick={() => setActivePage("upload")}
                className="mt-5 rounded-lg bg-[#670626] px-5 py-2 text-sm font-semibold text-white hover:bg-[#4F041D]"
              >
                Upload Business Data
              </button>
            </section>
          )}

          {/* Customer KPI Cards */}
          {hasCustomerData && (
            <>
              <section className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">

                {customerMetrics.map((item) => {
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

                      <p className="mt-2 text-xs text-[#73796C]">
                        {item.description}
                      </p>
                    </div>
                  );
                })}

              </section>

              {/* Customer Overview */}
              <section className="rounded-2xl border border-[#E2E9D9] bg-white p-6 shadow-sm">

                <div className="flex items-center gap-2">
                  <UserCheck
                    size={22}
                    className="text-[#670626]"
                  />

                  <h3 className="font-bold text-[#670626]">
                    Customer Overview
                  </h3>
                </div>

                <p className="mt-2 text-sm text-[#73796C]">
                  Customer metrics calculated from the uploaded
                  business datasets.
                </p>

                <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2">

                  <div className="rounded-xl bg-[#BAD797]/20 p-5">
                    <p className="text-sm text-[#73796C]">
                      Identified Customers
                    </p>

                    <p className="mt-2 text-2xl font-bold text-[#670626]">
                      {formatNumber(customerCount)}
                    </p>

                    <p className="mt-1 text-xs text-[#73796C]">
                      Distinct customer identifiers
                    </p>
                  </div>

                  <div className="rounded-xl bg-[#BAD797]/20 p-5">
                    <p className="text-sm text-[#73796C]">
                      Total Orders
                    </p>

                    <p className="mt-2 text-2xl font-bold text-[#670626]">
                      {totalOrders != null
                        ? formatNumber(totalOrders)
                        : "N/A"}
                    </p>

                    <p className="mt-1 text-xs text-[#73796C]">
                      Orders identified in the sales data
                    </p>
                  </div>

                </div>

              </section>

              {/* Customer Insights */}
              <section className="rounded-2xl border border-[#E2E9D9] bg-[#BAD797]/20 p-6">

                <div className="flex items-center gap-2">
                  <TrendingUp
                    size={22}
                    className="text-[#670626]"
                  />

                  <h3 className="font-bold text-[#670626]">
                    Customer Insights
                  </h3>
                </div>

                <div className="mt-4 space-y-3 text-sm leading-6 text-[#555E4D]">

                  <p>
                    Your uploaded sales data identifies{" "}
                    <strong>{formatNumber(customerCount)}</strong>{" "}
                    unique customers.
                  </p>

                  {averageOrdersPerCustomer !== null && (
                    <p>
                      Each identified customer has an average of{" "}
                      <strong>
                        {formatNumber(averageOrdersPerCustomer)}
                      </strong>{" "}
                      orders in the uploaded sales records.
                    </p>
                  )}

                  {averageRevenuePerCustomer !== null && (
                    <p>
                      Average revenue per identified customer is{" "}
                      <strong>
                        {formatCurrency(averageRevenuePerCustomer)}
                      </strong>.
                    </p>
                  )}

                </div>

              </section>

              {/* Future Analytics */}
              <section className="rounded-2xl border border-[#E2E9D9] bg-white p-6 shadow-sm">

                <div className="flex items-center gap-2">
                  <UserMinus
                    size={22}
                    className="text-[#670626]"
                  />

                  <h3 className="font-bold text-[#670626]">
                    Additional Customer Analytics
                  </h3>
                </div>

                <p className="mt-3 text-sm leading-6 text-[#73796C]">
                  Customer age distribution, churn rate, retention,
                  repeat-purchase behavior, and customer lifetime
                  value require additional customer attributes and
                  historical transaction analysis. These metrics
                  are not yet calculated by the backend.
                </p>

              </section>
            </>
          )}

          {/* Footer */}
          <p className="text-center text-xs text-[#73796C]">
            InsightNN · Customer Intelligence
          </p>

        </main>
      </div>
    </div>
  );
}
