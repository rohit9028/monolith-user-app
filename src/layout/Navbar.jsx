import { useState, useRef } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { Zap, Search, Bell, ShoppingCart, User, Menu, Moon, Sun, LogOut, Package, Heart, CreditCard, Gift, RotateCcw } from "lucide-react";
import SearchBox from "../components/ui/SearchBox";
import Drawer from "../components/ui/Drawer";
import CartDrawer from "./CartDrawer";
import NotificationBell from "../components/ui/NotificationBell";
import { useClickOutside } from "../hooks/useClickOutside";
import { useAuth } from "../hooks/useAuth";
import {
  openMobileDrawer,
  closeMobileDrawer,
  openCartDrawer,
  toggleTheme,
} from "../redux/slices/uiSlice";
import { selectStoreSettings } from "../redux/slices/storeSettingsSlice";
import { NAV_LINKS } from "../constants";
import { useTranslation } from "../utils/i18n";

const Navbar = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { t } = useTranslation();
  const { isMobileDrawerOpen, theme } = useSelector((state) => state.ui);
  const storeSettings = useSelector(selectStoreSettings);
  const cartCount = useSelector((state) => {
    const items = state.cart.cart?.items || state.cart.localItems || [];
    return items.reduce((s, i) => s + i.quantity, 0);
  });
  const wishlistCount = useSelector((state) => (state.wishlist.items || []).length);
  const { isAuthenticated, user, logout } = useAuth();

  const [profileOpen, setProfileOpen] = useState(false);
  const profileRef = useRef(null);
  useClickOutside(profileRef, () => setProfileOpen(false), profileOpen);

  const handleLogout = () => {
    logout();
    setProfileOpen(false);
    navigate("/");
  };

  const logoUrl = storeSettings?.logo?.url;

  return (
    <>
      <header className="sticky top-0 z-50 bg-[#090a16]/90 backdrop-blur-xl border-b border-white/10 shadow-2xl">
        <div className="container-app flex items-center justify-between gap-3 sm:gap-6 py-3">
          <div className="flex items-center gap-3">
            <button
              className="lg:hidden p-1.5 text-slate-300 hover:text-white transition-colors rounded-lg hover:bg-white/5"
              aria-label="Open menu"
              onClick={() => dispatch(openMobileDrawer())}
            >
              <Menu className="w-6 h-6 stroke-2" />
            </button>

            {/* FlashDeal Logo */}
            <Link to="/" className="flex items-center gap-2 group">
              {logoUrl ? (
                <img src={logoUrl} alt="FlashDeal" className="h-8 w-auto object-contain" />
              ) : (
                <div className="flex items-center gap-2">
                  <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-pink-600 via-pink-500 to-rose-400 flex items-center justify-center shadow-[0_0_15px_rgba(236,72,153,0.5)] group-hover:scale-105 transition-transform">
                    <Zap className="w-5 h-5 text-white fill-white stroke-none" />
                  </div>
                  <span className="text-xl sm:text-2xl font-black tracking-tight font-display text-white">
                    Flash<span className="text-[#ec4899]">Deal</span>
                  </span>
                </div>
              )}
            </Link>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-6">
            {NAV_LINKS.map((link) => (
              <NavLink
                key={link.label}
                to={link.to}
                className={({ isActive }) =>
                  `text-sm font-medium transition-all duration-200 relative py-1 ${
                    isActive ? "text-[#ec4899]" : "text-slate-300 hover:text-white"
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    {link.label === "Shop" ? t("shop") : link.label === "Flash Sale" ? t("flashSale") : link.label}
                    {isActive && (
                      <span className="absolute -bottom-1 left-0 right-0 h-0.5 rounded-full bg-gradient-to-r from-pink-500 to-rose-400 shadow-[0_0_10px_rgba(236,72,153,0.8)]" />
                    )}
                  </>
                )}
              </NavLink>
            ))}
          </nav>

          {/* Desktop Search Bar */}
          <div className="hidden md:block flex-1 max-w-md mx-4">
            <SearchBox />
          </div>

          {/* Right Header Actions */}
          <div className="flex items-center gap-2 sm:gap-3">
            <Link
              to="/wishlist"
              aria-label="Wishlist"
              className="relative p-2 text-slate-300 hover:text-white transition-colors rounded-xl hover:bg-white/5"
            >
              <Heart className="w-5 h-5" />
              {wishlistCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-[#ec4899] text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center shadow-md">
                  {wishlistCount}
                </span>
              )}
            </Link>

            <button
              onClick={() => dispatch(openCartDrawer())}
              aria-label="Cart"
              className="relative p-2 text-slate-300 hover:text-white transition-colors rounded-xl hover:bg-white/5"
            >
              <ShoppingCart className="w-5 h-5" />
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-[#ec4899] text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center shadow-md">
                  {cartCount}
                </span>
              )}
            </button>

            {isAuthenticated && <NotificationBell />}

            {/* Profile Dropdown */}
            <div ref={profileRef} className="relative">
              <button
                onClick={() => (isAuthenticated ? setProfileOpen((o) => !o) : navigate("/login"))}
                aria-label="Account"
                className="p-2 text-slate-300 hover:text-white transition-colors rounded-xl hover:bg-white/5 flex items-center gap-1"
              >
                <User className="w-5 h-5" />
              </button>

              {profileOpen && isAuthenticated && (
                <div className="absolute right-0 mt-2 w-60 py-2 z-50 font-sans bg-[#121326]/95 backdrop-blur-2xl border border-white/10 rounded-2xl shadow-2xl">
                  <div className="px-4 py-3 border-b border-white/10">
                    <p className="text-xs font-bold text-[#ec4899] uppercase tracking-wider">
                      {user?.name || "My Account"}
                    </p>
                    <p className="text-[11px] text-slate-400 truncate mt-0.5">{user?.email}</p>
                  </div>

                  <div className="py-1">
                    {[
                      { to: "/account", icon: User, label: "My Account" },
                      { to: "/orders", icon: Package, label: "My Orders" },
                      { to: "/wallet", icon: CreditCard, label: "Wallet & Points" },
                      { to: "/gift-cards", icon: Gift, label: "Gift Cards" },
                      { to: "/returns-portal", icon: RotateCcw, label: "Return Portal" },
                    ].map(({ to, icon: Icon, label }) => (
                      <Link
                        key={to}
                        to={to}
                        onClick={() => setProfileOpen(false)}
                        className="flex items-center gap-3 px-4 py-2.5 text-xs font-medium text-slate-300 hover:text-white hover:bg-white/5 transition-colors"
                      >
                        <Icon className="w-4 h-4 text-[#ec4899]" />
                        {label}
                      </Link>
                    ))}
                  </div>

                  <div className="p-1 border-t border-white/10">
                    <button
                      onClick={handleLogout}
                      className="w-full flex items-center justify-center gap-2 px-4 py-2 text-xs font-bold text-rose-400 hover:bg-rose-500/10 rounded-xl transition-colors"
                    >
                      <LogOut className="w-4 h-4" /> Log Out
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Mobile Search Bar beneath header */}
        <div className="md:hidden px-4 pb-3">
          <SearchBox />
        </div>
      </header>

      {/* Mobile Menu Drawer */}
      <Drawer isOpen={isMobileDrawerOpen} onClose={() => dispatch(closeMobileDrawer())} title="FlashDeal" side="left">
        <nav className="flex flex-col p-4 space-y-2">
          {NAV_LINKS.map((link) => (
            <NavLink
              key={link.label}
              to={link.to}
              onClick={() => dispatch(closeMobileDrawer())}
              className="px-4 py-3 text-sm font-semibold transition-colors rounded-xl flex items-center justify-between bg-white/5 text-slate-200 border border-white/5 hover:border-pink-500/40"
            >
              <span>{link.label}</span>
              <span className="text-[#ec4899] text-xs">→</span>
            </NavLink>
          ))}

          {!isAuthenticated ? (
            <div className="flex gap-2 pt-6">
              <Link to="/login" onClick={() => dispatch(closeMobileDrawer())} className="btn-outline flex-1 text-center py-2.5 text-xs">
                Login
              </Link>
              <Link to="/register" onClick={() => dispatch(closeMobileDrawer())} className="btn-primary flex-1 text-center py-2.5 text-xs">
                Sign Up
              </Link>
            </div>
          ) : (
            <div className="pt-4 space-y-2 border-t border-white/10 mt-4">
              <div className="px-4 py-2 text-xs text-slate-400">
                Logged in as: <span className="font-bold text-white truncate">{user?.name || user?.email}</span>
              </div>
              <button
                onClick={() => {
                  dispatch(closeMobileDrawer());
                  handleLogout();
                }}
                className="w-full text-left px-4 py-2.5 text-xs font-semibold text-rose-400 hover:bg-rose-500/10 flex items-center gap-2 rounded-xl transition-colors"
              >
                <LogOut className="w-4 h-4" /> Log Out
              </button>
            </div>
          )}
        </nav>
      </Drawer>

      <CartDrawer />
    </>
  );
};

export default Navbar;

