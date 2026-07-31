import { NavLink } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";
import {
  FiGrid,
  FiBox,
  FiTag,
  FiAward,
  FiShoppingCart,
  FiUsers,
  FiX,
  FiBarChart2,
  FiShield,
  FiFlag,
  FiSliders,
} from "react-icons/fi";
import { classNames } from "../utils/formatters";

const MAIN_LINKS = [
  { label: "Dashboard", to: "/admin", icon: FiGrid, end: true },
  { label: "Storefront Innovations", to: "/admin/storefront", icon: FiSliders },
  { label: "Products", to: "/admin/products", icon: FiBox },
  { label: "Bundle Deals", to: "/admin/bundles", icon: FiTag },
  { label: "Categories", to: "/admin/categories", icon: FiTag },
  { label: "Brands", to: "/admin/brands", icon: FiAward },
  { label: "Orders", to: "/admin/orders", icon: FiShoppingCart },
  { label: "Customers", to: "/admin/customers", icon: FiUsers },
  { label: "Seller Payouts", to: "/admin/sellers/payouts", icon: FiShield },
  { label: "Reports", to: "/admin/reports", icon: FiBarChart2 },
  { label: "Activity Logs", to: "/admin/activity-logs", icon: FiShield },
  { label: "Flagged Reviews", to: "/admin/reported-reviews", icon: FiFlag },
];

const AdminSidebar = ({ isMobileOpen, onCloseMobile }) => {
  const { user } = useAuth();
  const isSuperAdmin = user?.role?.toLowerCase() === "superadmin";
  const content = (
    <nav className="flex flex-col justify-between p-4 flex-1 overflow-y-auto">
      <div className="flex flex-col gap-1">
        {MAIN_LINKS.map(({ label, to, icon: Icon, end }) => (
          <NavLink
            key={label}
            to={to}
            end={end}
            onClick={onCloseMobile}
            className={({ isActive }) =>
              classNames(
                "flex items-center gap-3 px-4 py-3 text-sm font-medium rounded-xl transition-all duration-200",
                isActive
                  ? "text-white shadow-lg"
                  : "text-white/60 hover:text-white"
              )
            }
            style={({ isActive }) =>
              isActive
                ? {
                    background: "linear-gradient(135deg, #8b5cf6, #6d28d9)",
                    boxShadow: "0 0 20px rgba(139, 92, 246, 0.4)",
                  }
                : {}
            }
          >
            <Icon size={16} />
            {label}
          </NavLink>
        ))}
      </div>

      {/* Settings at the Very Bottom with Extra Margin & Separator */}
      <div className="mt-8 pt-4" style={{ borderTop: "1px solid rgba(255, 255, 255, 0.08)" }}>
        <NavLink
          to="/admin/settings"
          onClick={onCloseMobile}
          className={({ isActive }) =>
            classNames(
              "flex items-center gap-3 px-4 py-3 text-sm font-bold rounded-xl transition-all duration-200",
              isActive
                ? "text-white shadow-lg"
                : "text-white/80 hover:text-white"
            )
          }
          style={({ isActive }) =>
            isActive
              ? {
                  background: "linear-gradient(135deg, #8b5cf6, #6d28d9)",
                  boxShadow: "0 0 20px rgba(139, 92, 246, 0.4)",
                }
              : {}
          }
        >
          <FiSliders size={16} style={{ color: "#a78bfa" }} />
          Settings &amp; CMS
        </NavLink>
        <NavLink
          to="/admin/analytics"
          onClick={onCloseMobile}
          className={({ isActive }) =>
            classNames(
              "flex items-center gap-3 px-4 py-3 text-sm font-bold rounded-xl transition-all duration-200",
              isActive ? "text-white shadow-lg" : "text-white/80 hover:text-white"
            )
          }
          style={({ isActive }) => isActive ? { background: "linear-gradient(135deg, #0ea5e9, #0284c7)", boxShadow: "0 0 20px rgba(14, 165, 233, 0.4)" } : {}}
        >
          <FiBarChart2 size={16} style={{ color: "#38bdf8" }} />
          Business Analytics
        </NavLink>
        {isSuperAdmin && (
          <NavLink
            to="/admin/super-admin"
            onClick={onCloseMobile}
            className={({ isActive }) =>
              classNames(
                "flex items-center gap-3 px-4 py-3 text-sm font-bold rounded-xl transition-all duration-200 mt-1",
                isActive ? "text-white shadow-lg" : "text-white/80 hover:text-white"
              )
            }
            style={({ isActive }) => isActive
              ? { background: "linear-gradient(135deg, #ec4899, #be185d)", boxShadow: "0 0 20px rgba(236, 72, 153, 0.4)" }
              : { border: "1px solid rgba(236, 72, 153, 0.25)", background: "rgba(236, 72, 153, 0.05)" }
            }
          >
            <FiShield size={16} style={{ color: "#f472b6" }} />
            ⚡ Super Admin
          </NavLink>
        )}
      </div>
    </nav>
  );

  return (
    <>
      <aside
        className="hidden lg:flex flex-col w-64 shrink-0 min-h-screen h-screen sticky top-0"
        style={{
          background: "rgba(18, 18, 42, 0.95)",
          backdropFilter: "blur(20px)",
          borderRight: "1px solid rgba(139, 92, 246, 0.15)",
        }}
      >
        <div
          className="px-6 py-5 shrink-0 flex items-center gap-3"
          style={{ borderBottom: "1px solid rgba(255, 255, 255, 0.08)" }}
        >
          <img
            src="/monolith-logo.jpg"
            alt="Monolith Logo"
            className="w-10 h-10 rounded-xl object-cover shrink-0 border border-purple-500/40 shadow-lg shadow-purple-600/50"
          />
          <div>
            <span className="text-white font-black text-lg font-display leading-none block tracking-wide">
              Monolith<span style={{ color: "#8b5cf6" }}>.</span>
            </span>
            <span className="text-[10px] tracking-widest font-sans mt-0.5 block uppercase" style={{ color: "#a78bfa" }}>
              ADMIN CONTROL PANEL
            </span>
          </div>
        </div>
        {content}
      </aside>

      {isMobileOpen && (
        <div className="lg:hidden fixed inset-0 z-[100]">
          <div
            className="absolute inset-0 backdrop-blur-sm"
            style={{ background: "rgba(0, 0, 0, 0.7)" }}
            onClick={onCloseMobile}
          />
          <div
            className="absolute left-0 top-0 h-full w-72 flex flex-col"
            style={{
              background: "rgba(18, 18, 42, 0.98)",
              borderRight: "1px solid rgba(139, 92, 246, 0.2)",
            }}
          >
            <div
              className="flex items-center justify-between px-6 py-5 shrink-0"
              style={{ borderBottom: "1px solid rgba(255, 255, 255, 0.08)" }}
            >
              <div className="flex items-center gap-3">
                <img
                  src="/monolith-logo.jpg"
                  alt="Monolith Logo"
                  className="w-8 h-8 rounded-lg object-cover border border-purple-500/40"
                />
                <span className="text-white font-black text-lg font-display">Monolith</span>
                <span className="text-xs px-2 py-0.5 rounded-full" style={{ background: "rgba(139, 92, 246, 0.2)", color: "#a78bfa" }}>Admin</span>
              </div>
              <button onClick={onCloseMobile} aria-label="Close" className="text-white/60 hover:text-white">
                <FiX size={20} />
              </button>
            </div>
            {content}
          </div>
        </div>
      )}
    </>
  );
};

export default AdminSidebar;
