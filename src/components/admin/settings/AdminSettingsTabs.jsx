import { NavLink } from "react-router-dom";
import {
  FiSliders,
  FiCreditCard,
  FiTruck,
  FiMail,
  FiPackage,
  FiGrid,
  FiTag,
  FiUsers,
  FiShield,
  FiFileText,
} from "react-icons/fi";

const ADMIN_SETTINGS_TABS = [
  { label: "All Settings Hub", to: "/admin/settings", icon: FiGrid, end: true },
  { label: "1. Store Settings", to: "/admin/store-settings", icon: FiSliders },
  { label: "2. Payment Settings", to: "/admin/payment-settings", icon: FiCreditCard },
  { label: "3. Shipping Settings", to: "/admin/shipping-settings", icon: FiTruck },
  { label: "4. Email & Notifications", to: "/admin/email-settings", icon: FiMail },
  { label: "5. Inventory Settings", to: "/admin/inventory-settings", icon: FiPackage },
  { label: "6. Coupons & Offers", to: "/admin/coupon-settings", icon: FiTag },
  { label: "7. Users & Roles", to: "/admin/user-management", icon: FiUsers },
  { label: "8. CMS & Legal", to: "/admin/cms-settings", icon: FiFileText },
  { label: "9. Security & System", to: "/admin/system-settings", icon: FiShield },
];

const AdminSettingsTabs = () => {
  return (
    <div
      className="flex items-center gap-2 overflow-x-auto pb-3 mb-6 scrollbar-none font-sans"
      style={{ borderBottom: "1px solid rgba(255, 255, 255, 0.08)" }}
    >
      {ADMIN_SETTINGS_TABS.map((tab) => {
        const Icon = tab.icon;
        return (
          <NavLink
            key={tab.to}
            to={tab.to}
            end={tab.end}
            className="flex items-center gap-2 px-4 py-2.5 text-xs font-bold uppercase tracking-wider whitespace-nowrap transition-all rounded-xl"
            style={({ isActive }) =>
              isActive
                ? {
                    background: "linear-gradient(135deg, #8b5cf6, #6d28d9)",
                    color: "#ffffff",
                    boxShadow: "0 0 16px rgba(139, 92, 246, 0.4)",
                    border: "1px solid rgba(139, 92, 246, 0.5)",
                  }
                : {
                    background: "rgba(255, 255, 255, 0.04)",
                    border: "1px solid rgba(255, 255, 255, 0.08)",
                    color: "rgba(255, 255, 255, 0.65)",
                  }
            }
          >
            <Icon size={15} />
            <span>{tab.label}</span>
          </NavLink>
        );
      })}
    </div>
  );
};

export default AdminSettingsTabs;
