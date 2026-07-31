import React from "react";
import { Link, useLocation } from "react-router-dom";
import { Home, Grid, Heart, Package, User } from "lucide-react";
import { useSelector } from "react-redux";

const BottomNav = () => {
  const location = useLocation();
  const wishlistItems = useSelector((state) => state.wishlist?.items || []);

  const navItems = [
    { name: "Home", path: "/", icon: Home },
    { name: "Categories", path: "/products", icon: Grid },
    { name: "Wishlist", path: "/wishlist", icon: Heart, badge: wishlistItems.length },
    { name: "Orders", path: "/orders", icon: Package },
    { name: "Account", path: "/account", icon: User },
  ];

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 bg-[#0c0d1b]/95 backdrop-blur-xl border-t border-white/10 px-4 py-2 sm:hidden shadow-2xl">
      <div className="flex items-center justify-around">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive =
            item.path === "/"
              ? location.pathname === "/"
              : location.pathname.startsWith(item.path);

          return (
            <Link
              key={item.name}
              to={item.path}
              className={`flex flex-col items-center justify-center py-1 px-3 rounded-xl transition-all duration-200 relative ${
                isActive
                  ? "text-[#ec4899] font-medium scale-105"
                  : "text-slate-400 hover:text-slate-200"
              }`}
            >
              <div className="relative">
                <Icon className={`w-6 h-6 ${isActive ? "stroke-[2.5px] text-[#ec4899] drop-shadow-[0_0_10px_rgba(236,72,153,0.5)]" : "stroke-2"}`} />
                {item.badge > 0 && (
                  <span className="absolute -top-1.5 -right-2.5 bg-[#ec4899] text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center shadow-sm">
                    {item.badge}
                  </span>
                )}
              </div>
              <span className={`text-[11px] mt-1 tracking-tight ${isActive ? "font-semibold text-[#ec4899]" : "font-normal text-slate-400"}`}>
                {item.name}
              </span>
            </Link>
          );
        })}
      </div>
    </div>
  );
};

export default BottomNav;
