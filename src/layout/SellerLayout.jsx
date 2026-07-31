import { NavLink, Outlet, useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  FiGrid, FiPackage, FiArchive, FiShoppingBag, FiDollarSign,
  FiCreditCard, FiBarChart2, FiChevronRight, FiLogOut,
} from "react-icons/fi";
import { useSelector } from "react-redux";
import { selectSellerMetrics } from "../redux/slices/sellerSlice";

const NAV_ITEMS = [
  { to: "/seller/dashboard", icon: FiGrid, label: "Dashboard" },
  { to: "/seller/products", icon: FiPackage, label: "My Products" },
  { to: "/seller/inventory", icon: FiArchive, label: "Inventory" },
  { to: "/seller/orders", icon: FiShoppingBag, label: "Orders" },
  { to: "/seller/earnings", icon: FiDollarSign, label: "Earnings" },
  { to: "/seller/payouts", icon: FiCreditCard, label: "Payouts" },
  { to: "/seller/analytics", icon: FiBarChart2, label: "Analytics" },
];

const SellerLayout = () => {
  const navigate = useNavigate();
  const metrics = useSelector(selectSellerMetrics);

  return (
    <div className="flex min-h-screen" style={{ background: "#0a0a16" }}>
      {/* ── Sidebar ─────────────────────────────────────────────────────── */}
      <div
        className="hidden md:flex flex-col w-60 shrink-0 sticky top-0 h-screen overflow-y-auto"
        style={{
          background: "rgba(15,15,30,0.98)",
          borderRight: "1px solid rgba(255,255,255,0.07)",
        }}
      >
        {/* Logo / Store Name */}
        <div
          className="p-5 flex items-center gap-3"
          style={{ borderBottom: "1px solid rgba(255,255,255,0.07)" }}
        >
          <div
            className="w-9 h-9 rounded-xl flex items-center justify-center shrink-0"
            style={{ background: "linear-gradient(135deg, #8b5cf6, #6d28d9)" }}
          >
            <FiShoppingBag size={18} color="#fff" />
          </div>
          <div>
            <p className="text-xs font-black" style={{ color: "#f1f5f9" }}>
              Seller Portal
            </p>
            {metrics?.sellerStatus && (
              <span
                className="text-[9px] uppercase font-bold px-1.5 py-0.5 rounded"
                style={{
                  background: metrics.sellerStatus === "APPROVED" ? "rgba(52,211,153,0.15)" : "rgba(245,158,11,0.15)",
                  color: metrics.sellerStatus === "APPROVED" ? "#34d399" : "#f59e0b",
                }}
              >
                {metrics.sellerStatus}
              </span>
            )}
          </div>
        </div>

        {/* Nav Items */}
        <nav className="flex-1 p-3 space-y-1">
          {NAV_ITEMS.map(({ to, icon: Icon, label }) => (
            <NavLink
              key={to}
              to={to}
              end={to === "/seller/dashboard"}
              className={({ isActive }) =>
                `flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all group ${
                  isActive ? "active-nav" : ""
                }`
              }
              style={({ isActive }) => ({
                background: isActive ? "rgba(139,92,246,0.18)" : "transparent",
                color: isActive ? "#a78bfa" : "rgba(255,255,255,0.55)",
                border: isActive ? "1px solid rgba(139,92,246,0.25)" : "1px solid transparent",
              })}
            >
              {({ isActive }) => (
                <>
                  <Icon size={16} />
                  <span className="flex-1">{label}</span>
                  {isActive && <FiChevronRight size={12} style={{ opacity: 0.6 }} />}
                </>
              )}
            </NavLink>
          ))}
        </nav>

        {/* Bottom: Back to Store */}
        <div className="p-3" style={{ borderTop: "1px solid rgba(255,255,255,0.07)" }}>
          <button
            onClick={() => navigate("/")}
            className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm transition-all"
            style={{ color: "rgba(255,255,255,0.4)" }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = "rgba(255,255,255,0.05)";
              e.currentTarget.style.color = "rgba(255,255,255,0.7)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = "transparent";
              e.currentTarget.style.color = "rgba(255,255,255,0.4)";
            }}
          >
            <FiLogOut size={16} />
            Back to Store
          </button>
        </div>
      </div>

      {/* ── Main Content ─────────────────────────────────────────────────── */}
      <div className="flex-1 overflow-x-hidden">
        {/* Mobile nav bar */}
        <div
          className="md:hidden flex items-center gap-2 px-4 py-3 overflow-x-auto"
          style={{
            background: "rgba(15,15,30,0.98)",
            borderBottom: "1px solid rgba(255,255,255,0.07)",
          }}
        >
          {NAV_ITEMS.map(({ to, icon: Icon, label }) => (
            <NavLink
              key={to}
              to={to}
              end={to === "/seller/dashboard"}
              className="shrink-0 flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold"
              style={({ isActive }) => ({
                background: isActive ? "rgba(139,92,246,0.2)" : "rgba(255,255,255,0.05)",
                color: isActive ? "#a78bfa" : "rgba(255,255,255,0.5)",
                border: `1px solid ${isActive ? "rgba(139,92,246,0.3)" : "transparent"}`,
              })}
            >
              <Icon size={12} />
              {label}
            </NavLink>
          ))}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={location.pathname}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            className="p-4 md:p-6 lg:p-8"
          >
            <Outlet />
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
};

export default SellerLayout;
