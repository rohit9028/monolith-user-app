import { Link } from "react-router-dom";
import {
  FiSliders,
  FiCreditCard,
  FiTruck,
  FiMail,
  FiPackage,
  FiArrowRight,
  FiSettings,
  FiTag,
  FiUsers,
  FiShield,
  FiFileText,
} from "react-icons/fi";
import SEO from "../../components/common/SEO";
import AdminSettingsTabs from "../../components/admin/settings/AdminSettingsTabs";

const ADMIN_MODULES = [
  {
    title: "1. Store Information & Branding Settings",
    description: "Manage Store Name, Tagline, Logo, Favicon, Business GST/PAN, Address, Opening Hours, and Maintenance Mode.",
    to: "/admin/store-settings",
    icon: FiSliders,
    badge: "Core Store",
  },
  {
    title: "2. Payment Gateways & Tax Settings",
    description: "Configure Razorpay credentials, Webhook signature verification, COD charges, Tax rates, Invoices, and Refunds.",
    to: "/admin/payment-settings",
    icon: FiCreditCard,
    badge: "Payments & Tax",
  },
  {
    title: "3. Shipping Methods & Delivery Zones",
    description: "Set up Standard & Express shipping fees, free shipping threshold, Metro/National delivery zones, and courier partners.",
    to: "/admin/shipping-settings",
    icon: FiTruck,
    badge: "Logistics",
  },
  {
    title: "4. Email SMTP & Notification Settings",
    description: "Configure Nodemailer SMTP server, HTML email templates, system alerts, and push live Socket.IO broadcasts.",
    to: "/admin/email-settings",
    icon: FiMail,
    badge: "Communication",
  },
  {
    title: "5. Inventory & Stock Rules Settings",
    description: "Manage real-time stock deduction, low stock thresholds, SKU & Barcode formats, Warehouses CRUD, and stock reservation timeouts.",
    to: "/admin/inventory-settings",
    icon: FiPackage,
    badge: "Stock Control",
  },
  {
    title: "6. Coupons & Promotional Offers Settings",
    description: "Manage discount codes, BOGO/Cashback rules, Flash Sales campaigns, Referral bonuses, Loyalty points, and Stacking rules.",
    to: "/admin/coupon-settings",
    icon: FiTag,
    badge: "Promotions",
  },
  {
    title: "7. User & Role Management Settings",
    description: "Manage customer profiles, staff accounts, RBAC custom roles, module permission matrix, active sessions, and audit logs.",
    to: "/admin/user-management",
    icon: FiUsers,
    badge: "Access & RBAC",
  },
  {
    title: "8. CMS & Legal Settings",
    description: "Manage website static pages, Terms of Service, Privacy Policy, FAQs, Blogs, Announcements, SEO Metadata, and Media Assets.",
    to: "/admin/cms-settings",
    icon: FiFileText,
    badge: "CMS & Legal",
  },
  {
    title: "9. Security & System Settings",
    description: "Manage JWT token expiry, 2FA enforcement, API rate limiting, maintenance mode, cache purging, system logs, backups, and queue jobs.",
    to: "/admin/system-settings",
    icon: FiShield,
    badge: "Security & System",
  },
];

const AdminSettingsPage = () => {
  return (
    <div className="space-y-8 pb-16 font-sans">
      <SEO title="Admin Settings Hub — E-Commerce Control Panel" description="Manage store information, payment gateways, shipping rules, email templates, and inventory settings." />

      {/* Top Admin Settings Navigation Tabs */}
      <AdminSettingsTabs />

      {/* Header Banner */}
      <div
        className="p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6 relative overflow-hidden"
        style={{
          background: "rgba(18, 18, 42, 0.8)",
          backdropFilter: "blur(20px)",
          border: "1px solid rgba(139, 92, 246, 0.25)",
          borderRadius: "20px",
          boxShadow: "0 10px 40px rgba(0,0,0,0.5)",
        }}
      >
        <div className="absolute top-0 right-0 w-64 h-64 rounded-full pointer-events-none" style={{ background: "radial-gradient(circle, rgba(139,92,246,0.15) 0%, transparent 70%)", filter: "blur(40px)" }} />

        <div className="relative z-10">
          <div
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-widest mb-3"
            style={{
              background: "rgba(139, 92, 246, 0.15)",
              border: "1px solid rgba(139, 92, 246, 0.35)",
              color: "#a78bfa",
            }}
          >
            <FiSettings size={14} /> Super Admin Control Hub
          </div>
          <h1 className="text-3xl font-bold font-display tracking-tight" style={{ color: "#f1f5f9" }}>
            E-Commerce Store Settings & Operations Hub
          </h1>
          <p className="text-sm mt-1 max-w-2xl" style={{ color: "rgba(255, 255, 255, 0.5)" }}>
            Centralized control panel to manage store metadata, payment gateways, logistics, Nodemailer SMTP templates, and fulfillment inventory rules.
          </p>
        </div>
      </div>

      {/* Grid of All Admin Settings Modules */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {ADMIN_MODULES.map((module) => {
          const Icon = module.icon;
          return (
            <Link
              key={module.to}
              to={module.to}
              className="p-6 flex flex-col justify-between group space-y-4 relative transition-all duration-300"
              style={{
                background: "rgba(255, 255, 255, 0.04)",
                backdropFilter: "blur(12px)",
                border: "1px solid rgba(255, 255, 255, 0.08)",
                borderRadius: "20px",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.border = "1px solid rgba(139, 92, 246, 0.4)";
                e.currentTarget.style.boxShadow = "0 10px 30px rgba(139, 92, 246, 0.15)";
                e.currentTarget.style.transform = "translateY(-3px)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.border = "1px solid rgba(255, 255, 255, 0.08)";
                e.currentTarget.style.boxShadow = "none";
                e.currentTarget.style.transform = "translateY(0)";
              }}
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <div
                    className="p-3 rounded-xl transition-all"
                    style={{
                      background: "rgba(139, 92, 246, 0.12)",
                      border: "1px solid rgba(139, 92, 246, 0.25)",
                      color: "#a78bfa",
                    }}
                  >
                    <Icon size={24} />
                  </div>
                  <span
                    className="text-[10px] font-bold uppercase tracking-widest px-2.5 py-1 rounded-lg"
                    style={{
                      background: "rgba(255, 255, 255, 0.06)",
                      border: "1px solid rgba(255, 255, 255, 0.1)",
                      color: "rgba(255, 255, 255, 0.7)",
                    }}
                  >
                    {module.badge}
                  </span>
                </div>

                <div>
                  <h3 className="text-lg font-bold font-display transition-colors" style={{ color: "#f1f5f9" }}>
                    {module.title}
                  </h3>
                  <p className="text-xs leading-relaxed mt-1" style={{ color: "rgba(255, 255, 255, 0.45)" }}>
                    {module.description}
                  </p>
                </div>
              </div>

              <div
                className="pt-3 flex items-center justify-between text-xs font-bold transition-transform"
                style={{
                  borderTop: "1px solid rgba(255, 255, 255, 0.06)",
                  color: "#a78bfa",
                }}
              >
                <span>Manage Module</span>
                <FiArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
};

export default AdminSettingsPage;
