import { useEffect, useState, useRef } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  fetchDashboardStats,
  fetchDashboardAnalytics,
  selectDashboardStats,
  selectDashboardAnalytics,
  selectDashboardStatsLoading,
  selectDashboardAnalyticsLoading,
} from "../../redux/slices/dashboardSlice";
import {
  addNotification,
  selectNotifications,
} from "../../redux/slices/notificationSlice";
import { useAuth } from "../../hooks/useAuth";
import { useSocket } from "../../hooks/useSocket";
import toast from "react-hot-toast";
import {
  FiDollarSign,
  FiShoppingBag,
  FiUsers,
  FiAlertTriangle,
  FiClock,
  FiCalendar,
} from "react-icons/fi";
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  PieChart,
  Pie,
  Cell,
  BarChart,
  Bar,
  Legend,
} from "recharts";
import SEO from "../../components/common/SEO";
import Loader from "../../components/ui/Loader";
import { formatCurrency } from "../../utils/formatters";

const COLORS = ["#8b5cf6", "#6366f1", "#ec4899", "#f59e0b", "#10b981"];

const MiniCard = ({
  icon: Icon,
  title,
  value,
  sub,
  color = "rgba(139,92,246,0.15)",
}) => (
  <div
    className="p-5 space-y-4 relative overflow-hidden transition-all duration-300"
    style={{
      background: "rgba(255, 255, 255, 0.04)",
      backdropFilter: "blur(12px)",
      border: "1px solid rgba(255, 255, 255, 0.08)",
      borderRadius: "16px",
    }}
    onMouseEnter={(e) => {
      e.currentTarget.style.border = "1px solid rgba(139, 92, 246, 0.35)";
      e.currentTarget.style.boxShadow = "0 8px 25px rgba(139, 92, 246, 0.12)";
    }}
    onMouseLeave={(e) => {
      e.currentTarget.style.border = "1px solid rgba(255, 255, 255, 0.08)";
      e.currentTarget.style.boxShadow = "none";
    }}
  >
    <div className="flex justify-between items-center">
      <span
        className="text-xs uppercase tracking-wider font-semibold"
        style={{ color: "rgba(255, 255, 255, 0.45)" }}
      >
        {title}
      </span>
      <div
        className="h-9 w-9 rounded-xl flex items-center justify-center shrink-0"
        style={{
          background: color,
          border: "1px solid rgba(139, 92, 246, 0.3)",
          color: "#a78bfa",
        }}
      >
        <Icon size={16} />
      </div>
    </div>
    <div>
      <div
        className="text-2xl font-bold font-display"
        style={{ color: "#f1f5f9" }}
      >
        {value}
      </div>
      {sub && (
        <p
          className="text-[11px] mt-1"
          style={{ color: "rgba(255, 255, 255, 0.4)" }}
        >
          {sub}
        </p>
      )}
    </div>
  </div>
);

const AdminDashboardPage = () => {
  const dispatch = useDispatch();
  const stats = useSelector(selectDashboardStats);
  const analytics = useSelector(selectDashboardAnalytics);
  const statsLoading = useSelector(selectDashboardStatsLoading);
  const analyticsLoading = useSelector(selectDashboardAnalyticsLoading);
  const liveEvents = useSelector(selectNotifications);
  const { token } = useAuth();

  // Date filters
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");

  const datesRef = useRef({ startDate, endDate });

  useEffect(() => {
    datesRef.current = { startDate, endDate };
    dispatch(fetchDashboardStats({ startDate, endDate }));
    dispatch(fetchDashboardAnalytics({ startDate, endDate }));
  }, [dispatch, startDate, endDate]);

  // Hook into Socket.IO for real-time notifications
  useSocket(token, {
    order_updated: (data) => {
      const msg = `Order #${data.orderNumber} status changed to ${data.status.toUpperCase()}`;
      toast.success(msg);
      dispatch(addNotification({ text: msg, type: "success" }));
      dispatch(fetchDashboardStats(datesRef.current));
      dispatch(fetchDashboardAnalytics(datesRef.current));
    },
    order_cancelled: (data) => {
      const msg = `Order #${data.orderNumber} was CANCELLED`;
      toast.error(msg);
      dispatch(addNotification({ text: msg, type: "error" }));
      dispatch(fetchDashboardStats(datesRef.current));
      dispatch(fetchDashboardAnalytics(datesRef.current));
    },
    order_refunded: (data) => {
      const msg = `Refund of ${formatCurrency(data.refundAmount)} processed for order #${data.orderNumber}`;
      toast.success(msg);
      dispatch(addNotification({ text: msg, type: "info" }));
      dispatch(fetchDashboardStats(datesRef.current));
      dispatch(fetchDashboardAnalytics(datesRef.current));
    },
    inventory_low_stock: () => {
      toast.warn("Inventory low stock alert received. Refreshing dashboard...");
      dispatch(fetchDashboardStats(datesRef.current));
      dispatch(fetchDashboardAnalytics(datesRef.current));
    },
    inventory_updated: () => {
      dispatch(fetchDashboardStats(datesRef.current));
      dispatch(fetchDashboardAnalytics(datesRef.current));
    },
    audit_log_created: () => {
      dispatch(fetchDashboardStats(datesRef.current));
      dispatch(fetchDashboardAnalytics(datesRef.current));
    },
  });

  if (statsLoading || analyticsLoading) {
    return (
      <div className="py-16 flex justify-center">
        <Loader />
      </div>
    );
  }

  return (
    <div className="space-y-8 pb-12">
      <SEO title="Live Admin Dashboard" />

      {/* Dashboard Filter Header */}
      <div
        className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 p-5 relative overflow-hidden"
        style={{
          background: "rgba(18, 18, 42, 0.8)",
          backdropFilter: "blur(20px)",
          border: "1px solid rgba(139, 92, 246, 0.25)",
          borderRadius: "20px",
          boxShadow: "0 10px 40px rgba(0,0,0,0.5)",
        }}
      >
        <div>
          <h1
            className="text-2xl font-bold font-display flex items-center gap-2"
            style={{ color: "#f1f5f9" }}
          >
            ⚡ Admin Control Console
          </h1>
          <p
            className="text-sm mt-0.5"
            style={{ color: "rgba(255, 255, 255, 0.5)" }}
          >
            Real-time store metrics, sales distributions and live operations
          </p>
        </div>
        <div className="flex items-center gap-2 flex-wrap">
          <div
            className="flex items-center gap-1.5 text-xs font-semibold"
            style={{ color: "#a78bfa" }}
          >
            <FiCalendar /> Filter:
          </div>
          <input
            type="date"
            className="px-3 py-1.5 rounded-lg text-xs focus:outline-none"
            style={{
              background: "rgba(255, 255, 255, 0.06)",
              border: "1px solid rgba(255, 255, 255, 0.12)",
              color: "#e2e8f0",
            }}
            value={startDate}
            onChange={(e) => setStartDate(e.target.value)}
          />
          <span
            className="text-xs"
            style={{ color: "rgba(255, 255, 255, 0.4)" }}
          >
            to
          </span>
          <input
            type="date"
            className="px-3 py-1.5 rounded-lg text-xs focus:outline-none"
            style={{
              background: "rgba(255, 255, 255, 0.06)",
              border: "1px solid rgba(255, 255, 255, 0.12)",
              color: "#e2e8f0",
            }}
            value={endDate}
            onChange={(e) => setEndDate(e.target.value)}
          />
          {(startDate || endDate) && (
            <button
              className="text-xs uppercase font-bold ml-1 transition-colors"
              style={{ color: "#a78bfa" }}
              onClick={() => {
                setStartDate("");
                setEndDate("");
              }}
            >
              Clear
            </button>
          )}
        </div>
      </div>

      {/* Stats Cards Section */}
      {stats && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          <MiniCard
            icon={FiDollarSign}
            title="Total Revenue"
            value={formatCurrency(stats.totalRevenue)}
            sub={`Month: ${formatCurrency(stats.monthlyRevenue)} | Today: ${formatCurrency(stats.todayRevenue)}`}
            color="rgba(139, 92, 246, 0.2)"
          />
          <MiniCard
            icon={FiShoppingBag}
            title="Orders Dashboard"
            value={stats.totalOrders}
            sub={`Pending: ${stats.pendingOrders} | Today: ${stats.todayOrders}`}
            color="rgba(99, 102, 241, 0.2)"
          />
          <MiniCard
            icon={FiUsers}
            title="User Hub"
            value={stats.totalCustomers}
            sub={`Active buyers: ${stats.activeCustomers}`}
            color="rgba(16, 185, 129, 0.2)"
          />
          <MiniCard
            icon={FiAlertTriangle}
            title="Inventory Warnings"
            value={stats.lowStockProducts}
            sub={`Out of Stock: ${stats.outOfStockProducts} | Active products: ${stats.totalProducts}`}
            color="rgba(245, 158, 11, 0.2)"
          />
        </div>
      )}

      {/* Charts Section */}
      {analytics && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Main Sales Trend Line chart */}
          <div
            className="lg:col-span-2 p-5 space-y-4"
            style={{
              background: "rgba(255, 255, 255, 0.04)",
              backdropFilter: "blur(12px)",
              border: "1px solid rgba(255, 255, 255, 0.08)",
              borderRadius: "20px",
            }}
          >
            <div
              className="font-semibold text-xs uppercase tracking-wider"
              style={{ color: "#a78bfa" }}
            >
              REVENUE & SALES TRENDS (LAST 30 DAYS)
            </div>
            <div className="h-[280px]">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={analytics.dailySales}>
                  <defs>
                    <linearGradient id="colorRev" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#8b5cf6" stopOpacity={0.4} />
                      <stop offset="95%" stopColor="#8b5cf6" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <XAxis
                    dataKey="name"
                    stroke="rgba(255,255,255,0.3)"
                    fontSize={10}
                    tickLine={false}
                  />
                  <YAxis
                    stroke="rgba(255,255,255,0.3)"
                    fontSize={10}
                    tickLine={false}
                  />
                  <Tooltip
                    contentStyle={{
                      background: "rgba(18, 18, 42, 0.95)",
                      border: "1px solid rgba(139, 92, 246, 0.3)",
                      borderRadius: "12px",
                      color: "#f1f5f9",
                    }}
                    formatter={(value) => formatCurrency(value)}
                  />
                  <Area
                    type="monotone"
                    dataKey="revenue"
                    stroke="#8b5cf6"
                    strokeWidth={2}
                    fillOpacity={1}
                    fill="url(#colorRev)"
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Payment Method distribution Pie Chart */}
          <div
            className="p-5 space-y-4"
            style={{
              background: "rgba(255, 255, 255, 0.04)",
              backdropFilter: "blur(12px)",
              border: "1px solid rgba(255, 255, 255, 0.08)",
              borderRadius: "20px",
            }}
          >
            <div
              className="font-semibold text-xs uppercase tracking-wider"
              style={{ color: "#a78bfa" }}
            >
              PAYMENT METHODS VOLUME
            </div>
            <div className="h-[240px] flex items-center justify-center">
              {analytics.paymentDistribution?.length === 0 ? (
                <div
                  className="text-xs"
                  style={{ color: "rgba(255, 255, 255, 0.4)" }}
                >
                  No transaction data available
                </div>
              ) : (
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={analytics.paymentDistribution}
                      cx="50%"
                      cy="50%"
                      innerRadius={50}
                      outerRadius={80}
                      paddingAngle={5}
                      dataKey="value"
                    >
                      {analytics.paymentDistribution?.map((entry, index) => (
                        <Cell
                          key={`cell-${index}`}
                          fill={COLORS[index % COLORS.length]}
                        />
                      ))}
                    </Pie>
                    <Tooltip
                      contentStyle={{
                        background: "rgba(18, 18, 42, 0.95)",
                        border: "1px solid rgba(139, 92, 246, 0.3)",
                        borderRadius: "12px",
                        color: "#f1f5f9",
                      }}
                      formatter={(val) => [`${val} orders`, "Volume"]}
                    />
                    <Legend
                      formatter={(val) => (
                        <span
                          style={{
                            color: "rgba(255,255,255,0.7)",
                            fontSize: "11px",
                          }}
                        >
                          {val}
                        </span>
                      )}
                    />
                  </PieChart>
                </ResponsiveContainer>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Category Breakdown Bar Chart & Live Stream */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {analytics?.categorySales && (
          <div
            className="lg:col-span-2 p-5 space-y-4"
            style={{
              background: "rgba(255, 255, 255, 0.04)",
              backdropFilter: "blur(12px)",
              border: "1px solid rgba(255, 255, 255, 0.08)",
              borderRadius: "20px",
            }}
          >
            <div
              className="font-semibold text-xs uppercase tracking-wider"
              style={{ color: "#a78bfa" }}
            >
              CATEGORY REVENUE BREAKDOWN
            </div>
            <div className="h-[240px]">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={analytics.categorySales}>
                  <XAxis
                    dataKey="name"
                    stroke="rgba(255,255,255,0.3)"
                    fontSize={10}
                    tickLine={false}
                  />
                  <YAxis
                    stroke="rgba(255,255,255,0.3)"
                    fontSize={10}
                    tickLine={false}
                  />
                  <Tooltip
                    contentStyle={{
                      background: "rgba(18, 18, 42, 0.95)",
                      border: "1px solid rgba(139, 92, 246, 0.3)",
                      borderRadius: "12px",
                      color: "#f1f5f9",
                    }}
                    formatter={(val) => [formatCurrency(val), "Revenue"]}
                  />
                  <Bar dataKey="value" fill="#8b5cf6" radius={[6, 6, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        )}

        {/* Live Stream Panel */}
        <div
          className="p-5 space-y-4"
          style={{
            background: "rgba(255, 255, 255, 0.04)",
            backdropFilter: "blur(12px)",
            border: "1px solid rgba(255, 255, 255, 0.08)",
            borderRadius: "20px",
          }}
        >
          <div className="flex items-center justify-between">
            <div
              className="font-semibold text-xs uppercase tracking-wider flex items-center gap-2"
              style={{ color: "#a78bfa" }}
            >
              <span className="h-2 w-2 rounded-full bg-emerald-400 animate-ping" />
              LIVE EVENT FEED
            </div>
            <span
              className="text-[10px]"
              style={{ color: "rgba(255, 255, 255, 0.4)" }}
            >
              <FiClock className="inline mr-1" />
              Real-time
            </span>
          </div>

          <div className="space-y-3 max-h-[220px] overflow-y-auto">
            {liveEvents.length === 0 ? (
              <div
                className="text-xs py-8 text-center"
                style={{ color: "rgba(255, 255, 255, 0.35)" }}
              >
                Listening for real-time WebSocket events...
              </div>
            ) : (
              liveEvents.map((evt, idx) => (
                <div
                  key={idx}
                  className="p-3 rounded-xl text-xs space-y-1"
                  style={{
                    background: "rgba(139, 92, 246, 0.08)",
                    border: "1px solid rgba(139, 92, 246, 0.2)",
                  }}
                >
                  <p className="font-medium" style={{ color: "#f1f5f9" }}>
                    {evt.text}
                  </p>
                  <p
                    className="text-[10px]"
                    style={{ color: "rgba(255, 255, 255, 0.4)" }}
                  >
                    {evt.timestamp
                      ? new Date(evt.timestamp).toLocaleTimeString()
                      : "Just now"}
                  </p>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboardPage;
