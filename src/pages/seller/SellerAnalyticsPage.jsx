import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { motion } from "framer-motion";
import {
  FiBarChart2,
  FiTrendingUp,
  FiShoppingBag,
  FiPackage,
  FiCalendar,
  FiRefreshCw,
} from "react-icons/fi";
import SEO from "../../components/common/SEO";
import { fetchSellerAnalytics, selectSellerAnalytics } from "../../redux/slices/sellerSlice";
import { formatCurrency } from "../../utils/formatters";

const PERIOD_OPTIONS = [
  { value: "7d", label: "7 Days" },
  { value: "30d", label: "30 Days" },
  { value: "90d", label: "90 Days" },
  { value: "1y", label: "1 Year" },
];

const SellerAnalyticsPage = () => {
  const dispatch = useDispatch();
  const analytics = useSelector(selectSellerAnalytics);
  const loading = useSelector((s) => s.seller.analyticsLoading);

  const [period, setPeriod] = useState("30d");

  useEffect(() => {
    dispatch(fetchSellerAnalytics({ period }));
  }, [dispatch, period]);

  const chartData = analytics?.chartData || [];
  const topProducts = analytics?.topProducts || [];

  // Calculate totals
  const totalRevenue = chartData.reduce((acc, curr) => acc + curr.revenue, 0);
  const totalOrders = chartData.reduce((acc, curr) => acc + curr.orders, 0);
  const aov = totalOrders > 0 ? totalRevenue / totalOrders : 0;

  // Max for chart bar scaling
  const maxRevenue = Math.max(...chartData.map((d) => d.revenue), 100);

  return (
    <>
      <SEO title="Analytics — Seller Portal | E-Shop" description="Seller performance analytics and sales trends" />

      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold" style={{ color: "#f1f5f9" }}>
              Seller Performance Analytics
            </h1>
            <p className="text-xs mt-1" style={{ color: "rgba(255,255,255,0.45)" }}>
              Revenue trends, top performing products, and sales statistics.
            </p>
          </div>

          <div className="flex items-center gap-2">
            <FiCalendar size={14} style={{ color: "rgba(255,255,255,0.4)" }} />
            <select
              value={period}
              onChange={(e) => setPeriod(e.target.value)}
              className="text-xs rounded-xl px-3 py-2 outline-none font-semibold"
              style={{
                background: "rgba(255,255,255,0.06)",
                border: "1px solid rgba(255,255,255,0.1)",
                color: "#e2e8f0",
              }}
            >
              {PERIOD_OPTIONS.map((opt) => (
                <option key={opt.value} value={opt.value} style={{ background: "#1e1e30" }}>
                  {opt.label}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Metrics Overview */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div
            className="p-5 rounded-2xl space-y-2"
            style={{ background: "rgba(139,92,246,0.08)", border: "1px solid rgba(139,92,246,0.25)" }}
          >
            <span className="text-[11px] font-bold uppercase tracking-wider" style={{ color: "#a78bfa" }}>
              Period Revenue
            </span>
            <div className="text-3xl font-black" style={{ color: "#f1f5f9" }}>
              {formatCurrency(totalRevenue)}
            </div>
            <p className="text-[11px]" style={{ color: "rgba(255,255,255,0.4)" }}>
              Total seller earnings in {period}
            </p>
          </div>

          <div
            className="p-5 rounded-2xl space-y-2"
            style={{ background: "rgba(52,211,153,0.08)", border: "1px solid rgba(52,211,153,0.25)" }}
          >
            <span className="text-[11px] font-bold uppercase tracking-wider" style={{ color: "#34d399" }}>
              Completed Orders
            </span>
            <div className="text-3xl font-black" style={{ color: "#f1f5f9" }}>
              {totalOrders}
            </div>
            <p className="text-[11px]" style={{ color: "rgba(255,255,255,0.4)" }}>
              Orders fulfilled
            </p>
          </div>

          <div
            className="p-5 rounded-2xl space-y-2"
            style={{ background: "rgba(245,158,11,0.08)", border: "1px solid rgba(245,158,11,0.25)" }}
          >
            <span className="text-[11px] font-bold uppercase tracking-wider" style={{ color: "#f59e0b" }}>
              Average Order Value (AOV)
            </span>
            <div className="text-3xl font-black" style={{ color: "#f1f5f9" }}>
              {formatCurrency(aov)}
            </div>
            <p className="text-[11px]" style={{ color: "rgba(255,255,255,0.4)" }}>
              Revenue per order
            </p>
          </div>
        </div>

        {/* Revenue Trend Chart */}
        <div
          className="p-6 rounded-3xl space-y-4"
          style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.08)" }}
        >
          <h2 className="text-base font-bold flex items-center gap-2" style={{ color: "#f1f5f9" }}>
            <FiTrendingUp size={16} style={{ color: "#8b5cf6" }} />
            Sales & Revenue Trend ({period})
          </h2>

          {loading ? (
            <div className="h-48 flex items-center justify-center text-xs" style={{ color: "rgba(255,255,255,0.4)" }}>
              Loading analytics chart...
            </div>
          ) : chartData.length === 0 ? (
            <div className="h-48 flex items-center justify-center text-xs" style={{ color: "rgba(255,255,255,0.4)" }}>
              No sales data recorded in this period.
            </div>
          ) : (
            <div className="h-56 flex items-end gap-1 pt-6 overflow-x-auto">
              {chartData.map((d, i) => {
                const pct = Math.max(5, Math.round((d.revenue / maxRevenue) * 100));

                return (
                  <div key={i} className="flex-1 flex flex-col items-center gap-2 group min-w-[20px]">
                    <div className="w-full relative flex items-end justify-center h-40">
                      <motion.div
                        initial={{ height: 0 }}
                        animate={{ height: `${pct}%` }}
                        transition={{ duration: 0.5, delay: i * 0.01 }}
                        className="w-full rounded-t-lg transition-all group-hover:brightness-125"
                        style={{
                          background: "linear-gradient(180deg, #8b5cf6 0%, rgba(109,40,217,0.4) 100%)",
                        }}
                      />
                    </div>
                    <span className="text-[9px] font-mono" style={{ color: "rgba(255,255,255,0.3)" }}>
                      {d.date.slice(5)}
                    </span>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Top Products Table */}
        <div
          className="p-6 rounded-3xl space-y-4"
          style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.08)" }}
        >
          <h2 className="text-base font-bold flex items-center gap-2" style={{ color: "#f1f5f9" }}>
            <FiPackage size={16} style={{ color: "#34d399" }} />
            Top Performing Products
          </h2>

          {topProducts.length === 0 ? (
            <p className="text-xs" style={{ color: "rgba(255,255,255,0.4)" }}>
              No top products available yet.
            </p>
          ) : (
            <div className="space-y-2">
              {topProducts.map((p, idx) => (
                <div
                  key={idx}
                  className="flex items-center justify-between p-3 rounded-2xl text-xs"
                  style={{ background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.05)" }}
                >
                  <div className="flex items-center gap-3">
                    <span className="font-mono font-bold w-5" style={{ color: "#a78bfa" }}>
                      #{idx + 1}
                    </span>
                    <span className="font-semibold" style={{ color: "#e2e8f0" }}>
                      {p.name}
                    </span>
                  </div>

                  <div className="flex items-center gap-4">
                    <span style={{ color: "rgba(255,255,255,0.5)" }}>{p.units} units sold</span>
                    <span className="font-bold" style={{ color: "#34d399" }}>
                      {formatCurrency(p.revenue)}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </>
  );
};

export default SellerAnalyticsPage;
