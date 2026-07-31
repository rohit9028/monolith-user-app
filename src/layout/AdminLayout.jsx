import { useState } from "react";
import { Outlet, Link } from "react-router-dom";
import { FiMenu, FiLogOut } from "react-icons/fi";
import AdminSidebar from "./AdminSidebar";
import { useAuth } from "../hooks/useAuth";
import { useSocket } from "../hooks/useSocket";

const AdminLayout = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { user, token, logout } = useAuth();
  useSocket(token);

  return (
    <div
      className="flex min-h-screen"
      style={{
        background: "#0f0f1a",
        backgroundImage:
          "radial-gradient(ellipse at 20% 10%, rgba(139, 92, 246, 0.08) 0%, transparent 50%), radial-gradient(ellipse at 80% 90%, rgba(109, 40, 217, 0.06) 0%, transparent 50%)",
        backgroundAttachment: "fixed",
        color: "#e2e8f0",
      }}
    >
      <AdminSidebar
        isMobileOpen={mobileOpen}
        onCloseMobile={() => setMobileOpen(false)}
      />

      <div className="flex-1 min-w-0">
        <header
          className="sticky top-0 z-30 flex items-center justify-between px-5 sm:px-8 py-4"
          style={{
            background: "rgba(15, 15, 26, 0.85)",
            backdropFilter: "blur(20px)",
            WebkitBackdropFilter: "blur(20px)",
            borderBottom: "1px solid rgba(139, 92, 246, 0.15)",
            boxShadow: "0 4px 32px rgba(0,0,0,0.4)",
          }}
        >
          <div className="flex items-center gap-4">
            <button
              className="lg:hidden p-1 text-white/70 hover:text-purple-400 transition-colors"
              onClick={() => setMobileOpen(true)}
              aria-label="Open menu"
            >
              <FiMenu size={20} />
            </button>
            <Link
              to="/"
              className="text-xs font-semibold px-3 py-1.5 rounded-lg transition-all flex items-center gap-1"
              style={{
                background: "rgba(139, 92, 246, 0.12)",
                color: "#a78bfa",
                border: "1px solid rgba(139, 92, 246, 0.3)",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = "rgba(139, 92, 246, 0.22)";
                e.currentTarget.style.color = "#c4b5fd";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = "rgba(139, 92, 246, 0.12)";
                e.currentTarget.style.color = "#a78bfa";
              }}
            >
              ← Back to Storefront
            </Link>
          </div>

          <div className="flex items-center gap-4">
            <span
              className="text-sm font-medium hidden sm:block"
              style={{ color: "#f1f5f9" }}
            >
              {user?.name}
            </span>
            <button
              onClick={logout}
              aria-label="Logout"
              className="p-2 transition-colors rounded-lg"
              style={{ color: "#f87171" }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = "rgba(239, 68, 68, 0.15)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = "transparent";
              }}
            >
              <FiLogOut size={18} />
            </button>
          </div>
        </header>

        <main className="p-5 sm:p-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default AdminLayout;
