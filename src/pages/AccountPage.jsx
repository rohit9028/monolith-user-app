import { useState } from "react";
import {
  FiUser,
  FiShield,
  FiMapPin,
  FiChevronRight,
  FiSettings,
} from "react-icons/fi";
import SEO from "../components/common/SEO";
import ProfilePage from "./ProfilePage";
import SecurityPage from "./SecurityPage";
import AddressPage from "./AddressPage";

const TABS = [
  {
    id: "profile",
    label: "Profile Settings",
    icon: FiUser,
    description: "Edit your name, phone, avatar and personal details",
    color: "text-purple-400",
    bg: "bg-purple-950/60 border-purple-500/30 hover:shadow-purple-900/50",
    iconBg: "bg-purple-950/80 border-purple-500/20",
  },
  {
    id: "security",
    label: "Account & Security",
    icon: FiShield,
    description: "Manage your password, 2FA and login sessions",
    color: "text-blue-400",
    bg: "bg-blue-950/60 border-blue-500/30 hover:shadow-blue-900/50",
    iconBg: "bg-blue-950/80 border-blue-500/20",
  },
  {
    id: "addresses",
    label: "Address Management",
    icon: FiMapPin,
    description: "Save and manage shipping & billing addresses",
    color: "text-emerald-400",
    bg: "bg-emerald-950/60 border-emerald-500/30 hover:shadow-emerald-900/50",
    iconBg: "bg-emerald-950/80 border-emerald-500/20",
  },
];

const AccountPage = () => {
  const [activeTab, setActiveTab] = useState(null);

  // Render child page directly without wrapping if tab selected
  if (activeTab === "profile") {
    return (
      <div>
        <div className="container-app max-w-5xl mx-auto px-4 pt-6">
          <button
            onClick={() => setActiveTab(null)}
            className="flex items-center gap-1.5 text-xs text-purple-400 hover:text-purple-300 font-bold transition-colors mb-4"
          >
            ← Back to Account
          </button>
        </div>
        <ProfilePage />
      </div>
    );
  }

  if (activeTab === "security") {
    return (
      <div>
        <div className="container-app max-w-5xl mx-auto px-4 pt-6">
          <button
            onClick={() => setActiveTab(null)}
            className="flex items-center gap-1.5 text-xs text-blue-400 hover:text-blue-300 font-bold transition-colors mb-4"
          >
            ← Back to Account
          </button>
        </div>
        <SecurityPage />
      </div>
    );
  }

  if (activeTab === "addresses") {
    return (
      <div>
        <div className="container-app max-w-5xl mx-auto px-4 pt-6">
          <button
            onClick={() => setActiveTab(null)}
            className="flex items-center gap-1.5 text-xs text-emerald-400 hover:text-emerald-300 font-bold transition-colors mb-4"
          >
            ← Back to Account
          </button>
        </div>
        <AddressPage />
      </div>
    );
  }

  return (
    <div className="min-h-screen text-slate-100">
      <SEO title="My Account" description="Manage your profile, security and saved addresses" />

      <div className="container-app py-10 max-w-4xl mx-auto px-4">
        {/* Header */}
        <div className="mb-10">
          <h1 className="text-3xl font-black text-white flex items-center gap-2.5">
            <FiSettings className="text-purple-400" />
            Account Settings
          </h1>
          <p className="text-sm text-slate-400 mt-1.5">
            Manage your personal info, security settings, and saved addresses
          </p>
        </div>

        {/* Tiles */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {TABS.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex flex-col items-start gap-5 p-6 rounded-2xl border text-left transition-all duration-200 hover:scale-[1.02] hover:shadow-2xl shadow-lg cursor-pointer ${tab.bg}`}
            >
              <div className={`p-3.5 rounded-xl ${tab.iconBg} border ${tab.color}`}>
                <tab.icon size={26} />
              </div>
              <div className="flex-1">
                <div className="font-extrabold text-lg text-white leading-tight">{tab.label}</div>
                <p className="text-xs text-slate-400 mt-1.5 leading-relaxed">{tab.description}</p>
              </div>
              <div className={`flex items-center gap-1 text-xs font-bold ${tab.color}`}>
                Open Settings <FiChevronRight size={13} />
              </div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default AccountPage;
