import { NavLink } from "react-router-dom";
import { FiUser, FiShield, FiMapPin, FiCreditCard, FiBell, FiSliders, FiLock, FiShoppingBag, FiAward } from "react-icons/fi";

const tabs = [
  { label: "1. Profile Settings", to: "/profile", icon: FiUser },
  { label: "2. Account & Security", to: "/security", icon: FiShield },
  { label: "3. Address Management", to: "/addresses", icon: FiMapPin },
  { label: "4. Payment Methods", to: "/payment-methods", icon: FiCreditCard },
  { label: "5. Notifications", to: "/notifications", icon: FiBell },
  { label: "6. User Preferences", to: "/preferences", icon: FiSliders },
  { label: "7. Privacy & Data", to: "/privacy", icon: FiLock },
  { label: "8. Order & Wishlist Preferences", to: "/order-preferences", icon: FiShoppingBag },
  { label: "9. Rewards & Membership", to: "/rewards", icon: FiAward },
];

const SettingsTabs = () => {
  return (
    <div className="flex items-center gap-2 overflow-x-auto pb-3 mb-8 border-b border-line scrollbar-none">
      {tabs.map((tab) => {
        const Icon = tab.icon;
        return (
          <NavLink
            key={tab.to}
            to={tab.to}
            className={({ isActive }) =>
              `flex items-center gap-2 px-4 py-2.5 text-xs font-semibold uppercase tracking-wider whitespace-nowrap transition-all rounded-xl border ${
                isActive
                  ? "bg-gradient-to-r from-pink-500 to-purple-600 text-white border-pink-500 shadow-[0_0_15px_rgba(236,72,153,0.4)]"
                  : "bg-[#121326] border-white/10 text-slate-300 hover:bg-white/10 hover:text-white hover:border-white/20"
              }`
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

export default SettingsTabs;
