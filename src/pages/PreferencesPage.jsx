import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  FiSliders,
  FiSun,
  FiGlobe,
  FiDollarSign,
  FiClock,
  FiShoppingBag,
  FiEye,
  FiLock,
  FiSave,
} from "react-icons/fi";
import SEO from "../components/common/SEO";
import Breadcrumb from "../components/ui/Breadcrumb";
import SettingsTabs from "../components/settings/SettingsTabs";
import PreferencesCard from "../components/preferences/PreferencesCard";
import ThemeSelector from "../components/preferences/ThemeSelector";
import CurrencySelector from "../components/preferences/CurrencySelector";
import NotificationToggle from "../components/notification/NotificationToggle";
import Loader from "../components/ui/Loader";
import {
  fetchPreferences,
  updatePreferencesAsync,
  selectUserPreferences,
  selectPreferencesLoading,
  selectPreferencesUpdating,
} from "../redux/slices/preferencesSlice";
import { setTheme } from "../redux/slices/uiSlice";

const PreferencesPage = () => {
  const dispatch = useDispatch();
  const preferences = useSelector(selectUserPreferences);
  const loading = useSelector(selectPreferencesLoading);
  const updating = useSelector(selectPreferencesUpdating);

  const [formState, setFormState] = useState({
    appearance: { theme: "dark", fontSize: "medium", compactMode: false },
    language: "en",
    currency: "INR",
    region: { country: "India", state: "Maharashtra", timeZone: "Asia/Kolkata", locale: "en-IN" },
    dateTime: { timeFormat: "12h", dateFormat: "DD/MM/YYYY" },
    shopping: {
      preferredDeliverySpeed: "standard",
      showOutOfStock: true,
      autoApplyCoupon: true,
      saveRecentlyViewed: true,
      personalizedRecommendations: true,
    },
    accessibility: { highContrast: false, largeText: false, reduceAnimations: false },
    privacy: { personalizedAds: true, marketingEmails: true, usageAnalytics: true },
  });

  useEffect(() => {
    dispatch(fetchPreferences());
  }, [dispatch]);

  useEffect(() => {
    if (preferences) {
      setFormState({
        appearance: { ...formState.appearance, ...preferences.appearance },
        language: preferences.language || "en",
        currency: preferences.currency || "INR",
        region: { ...formState.region, ...preferences.region },
        dateTime: { ...formState.dateTime, ...preferences.dateTime },
        shopping: { ...formState.shopping, ...preferences.shopping },
        accessibility: { ...formState.accessibility, ...preferences.accessibility },
        privacy: { ...formState.privacy, ...preferences.privacy },
      });
    }
  }, [preferences]);

  const handleSave = () => {
    localStorage.setItem("user_currency", formState.currency || "INR");
    localStorage.setItem("user_language", formState.language || "en");
    window.dispatchEvent(new Event("currency_changed"));
    window.dispatchEvent(new Event("language_changed"));
    dispatch(updatePreferencesAsync(formState));
  };

  return (
    <div className="container-app py-8 space-y-8 max-w-5xl mx-auto">
      <SEO
        title="User Preferences — E-Shop"
        description="Personalize theme, language, currency, and shopping preferences."
      />

      <Breadcrumb
        items={[
          { label: "Account Settings", to: "/profile" },
          { label: "Preferences", to: "/preferences" },
        ]}
      />

      {/* Module Navigation Tabs */}
      <SettingsTabs />

      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-200 dark:border-slate-800 pb-5">
        <div>
          <h1 className="text-3xl sm:text-4xl font-bold font-display text-slate-900 dark:text-white flex items-center gap-2.5">
            <FiSliders className="text-violet-500" /> User Preferences & Personalization
          </h1>
          <p className="text-slate-600 dark:text-slate-400 text-sm mt-1">
            Customize display theme, region, currency, delivery speed, and privacy controls.
          </p>
        </div>

        <button
          type="button"
          onClick={handleSave}
          disabled={updating}
          className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-violet-600 to-purple-600 hover:from-violet-500 hover:to-purple-500 text-white text-xs font-bold transition-all shadow-lg shadow-purple-950/30 disabled:opacity-50"
        >
          {updating ? <Loader size="sm" /> : <FiSave size={16} />}
          <span>{updating ? "Saving..." : "Save Preferences"}</span>
        </button>
      </div>

      {loading ? (
        <div className="space-y-6">
          {[...Array(3)].map((_, i) => (
            <div key={i} className="h-44 bg-slate-900/60 border border-slate-800 rounded-2xl animate-pulse" />
          ))}
        </div>
      ) : (
        <div className="space-y-6">
          {/* Section 1: Appearance & Display */}
          <PreferencesCard
            title="1. Appearance & Visual Theme"
            icon={FiSun}
            description="Choose dark or light theme and customize text sizing."
          >
            <div className="space-y-5">
              <ThemeSelector
                selectedTheme={formState.appearance.theme}
                onChange={(theme) => {
                  setFormState((prev) => ({
                    ...prev,
                    appearance: { ...prev.appearance, theme },
                  }));
                  dispatch(setTheme(theme));
                }}
              />

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                <div>
                  <label className="label-caps block text-xs font-semibold text-slate-300 mb-1.5">
                    Font Size
                  </label>
                  <div className="grid grid-cols-3 gap-2">
                    {["small", "medium", "large"].map((size) => (
                      <button
                        key={size}
                        type="button"
                        onClick={() =>
                          setFormState((prev) => ({
                            ...prev,
                            appearance: { ...prev.appearance, fontSize: size },
                          }))
                        }
                        className={`py-2 rounded-xl text-xs font-bold border capitalize transition-all ${
                          formState.appearance.fontSize === size
                            ? "bg-violet-600 border-violet-500 text-white"
                            : "bg-slate-950 border-slate-800 text-slate-400 hover:text-white"
                        }`}
                      >
                        {size}
                      </button>
                    ))}
                  </div>
                </div>

                <NotificationToggle
                  label="Compact Mode"
                  description="Reduce spacing & padding for higher information density"
                  checked={formState.appearance.compactMode}
                  onChange={(compactMode) =>
                    setFormState((prev) => ({
                      ...prev,
                      appearance: { ...prev.appearance, compactMode },
                    }))
                  }
                />
              </div>
            </div>
          </PreferencesCard>

          {/* Section 2: Language, Currency & Region */}
          <PreferencesCard
            title="2. Language & Currency"
            icon={FiGlobe}
            description="Set your preferred localization, display currency, and region."
          >
            <div className="space-y-5">
              <div>
                <label className="label-caps block text-xs font-semibold text-slate-300 mb-2">
                  Select Currency
                </label>
                <CurrencySelector
                  selectedCurrency={formState.currency}
                  onChange={(currency) => setFormState((prev) => ({ ...prev, currency }))}
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="label-caps block text-xs font-semibold text-slate-300 mb-1.5">
                    Language
                  </label>
                  <select
                    value={formState.language}
                    onChange={(e) => setFormState((prev) => ({ ...prev, language: e.target.value }))}
                    className="w-full px-4 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-white text-xs focus:outline-none focus:border-violet-500"
                  >
                    <option value="en">English (United States / India)</option>
                    <option value="hi">Hindi (हिंदी)</option>
                    <option value="es">Spanish (Español)</option>
                    <option value="fr">French (Français)</option>
                  </select>
                </div>

                <div>
                  <label className="label-caps block text-xs font-semibold text-slate-300 mb-1.5">
                    Time Zone
                  </label>
                  <select
                    value={formState.region.timeZone}
                    onChange={(e) =>
                      setFormState((prev) => ({
                        ...prev,
                        region: { ...prev.region, timeZone: e.target.value },
                      }))
                    }
                    className="w-full px-4 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-white text-xs focus:outline-none focus:border-violet-500 font-mono"
                  >
                    <option value="Asia/Kolkata">(UTC+05:30) IST - New Delhi, Mumbai</option>
                    <option value="America/New_York">(UTC-05:00) EST - New York</option>
                    <option value="Europe/London">(UTC+00:00) GMT - London</option>
                    <option value="Europe/Paris">(UTC+01:00) CET - Paris</option>
                  </select>
                </div>
              </div>
            </div>
          </PreferencesCard>

          {/* Section 3: Date & Time Format */}
          <PreferencesCard
            title="3. Date & Time Preferences"
            icon={FiClock}
            description="Customize timestamp formats across orders and invoices."
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="label-caps block text-xs font-semibold text-slate-300 mb-1.5">
                  Time Format
                </label>
                <div className="grid grid-cols-2 gap-2">
                  {[
                    { id: "12h", label: "12-Hour (1:30 PM)" },
                    { id: "24h", label: "24-Hour (13:30)" },
                  ].map((fmt) => (
                    <button
                      key={fmt.id}
                      type="button"
                      onClick={() =>
                        setFormState((prev) => ({
                          ...prev,
                          dateTime: { ...prev.dateTime, timeFormat: fmt.id },
                        }))
                      }
                      className={`py-2 rounded-xl text-xs font-bold border transition-all ${
                        formState.dateTime.timeFormat === fmt.id
                          ? "bg-violet-600 border-violet-500 text-white"
                          : "bg-slate-950 border-slate-800 text-slate-400 hover:text-white"
                      }`}
                    >
                      {fmt.label}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="label-caps block text-xs font-semibold text-slate-300 mb-1.5">
                  Date Format
                </label>
                <select
                  value={formState.dateTime.dateFormat}
                  onChange={(e) =>
                    setFormState((prev) => ({
                      ...prev,
                      dateTime: { ...prev.dateTime, dateFormat: e.target.value },
                    }))
                  }
                  className="w-full px-4 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-white text-xs focus:outline-none focus:border-violet-500 font-mono"
                >
                  <option value="DD/MM/YYYY">DD/MM/YYYY (31/12/2026)</option>
                  <option value="MM/DD/YYYY">MM/DD/YYYY (12/31/2026)</option>
                  <option value="YYYY/MM/DD">YYYY/MM/DD (2026/12/31)</option>
                </select>
              </div>
            </div>
          </PreferencesCard>

          {/* Section 4: Shopping Preferences */}
          <PreferencesCard
            title="4. Shopping & Express Checkout Preferences"
            icon={FiShoppingBag}
            description="Configure automated coupon application and shipping speed."
          >
            <div className="space-y-4">
              <div>
                <label className="label-caps block text-xs font-semibold text-slate-300 mb-1.5">
                  Preferred Delivery Speed
                </label>
                <div className="grid grid-cols-3 gap-3">
                  {[
                    { id: "standard", label: "Standard Shipping", desc: "3-5 days delivery" },
                    { id: "express", label: "Express Delivery", desc: "1-2 days delivery" },
                    { id: "same_day", label: "Same Day Dispatch", desc: "Delivered within 24h" },
                  ].map((speed) => (
                    <button
                      key={speed.id}
                      type="button"
                      onClick={() =>
                        setFormState((prev) => ({
                          ...prev,
                          shopping: { ...prev.shopping, preferredDeliverySpeed: speed.id },
                        }))
                      }
                      className={`p-3 rounded-xl border text-left transition-all ${
                        formState.shopping.preferredDeliverySpeed === speed.id
                          ? "bg-violet-600/10 border-violet-500 text-white shadow-sm"
                          : "bg-slate-950 border-slate-800 text-slate-400 hover:text-white"
                      }`}
                    >
                      <span className="text-xs font-bold block text-white">{speed.label}</span>
                      <span className="text-[10px] text-slate-400 block mt-0.5">{speed.desc}</span>
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                <NotificationToggle
                  label="Auto Apply Best Coupon"
                  description="Automatically calculate & apply max discount at checkout"
                  checked={formState.shopping.autoApplyCoupon}
                  onChange={(val) =>
                    setFormState((prev) => ({
                      ...prev,
                      shopping: { ...prev.shopping, autoApplyCoupon: val },
                    }))
                  }
                />

                <NotificationToggle
                  label="Show Out of Stock Items"
                  description="Display out of stock products in search results"
                  checked={formState.shopping.showOutOfStock}
                  onChange={(val) =>
                    setFormState((prev) => ({
                      ...prev,
                      shopping: { ...prev.shopping, showOutOfStock: val },
                    }))
                  }
                />

                <NotificationToggle
                  label="Save Recently Viewed Products"
                  description="Track browsing history for fast re-orders"
                  checked={formState.shopping.saveRecentlyViewed}
                  onChange={(val) =>
                    setFormState((prev) => ({
                      ...prev,
                      shopping: { ...prev.shopping, saveRecentlyViewed: val },
                    }))
                  }
                />

                <NotificationToggle
                  label="Personalized Product Recommendations"
                  description="Show curated deals based on purchase history"
                  checked={formState.shopping.personalizedRecommendations}
                  onChange={(val) =>
                    setFormState((prev) => ({
                      ...prev,
                      shopping: { ...prev.shopping, personalizedRecommendations: val },
                    }))
                  }
                />
              </div>
            </div>
          </PreferencesCard>

          {/* Section 5: Accessibility & Privacy */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <PreferencesCard
              title="5. Accessibility Controls"
              icon={FiEye}
              description="Customize accessibility features for visual comfort."
            >
              <div className="space-y-3">
                <NotificationToggle
                  label="High Contrast Mode"
                  description="Increase element outline contrast"
                  checked={formState.accessibility.highContrast}
                  onChange={(val) =>
                    setFormState((prev) => ({
                      ...prev,
                      accessibility: { ...prev.accessibility, highContrast: val },
                    }))
                  }
                />
                <NotificationToggle
                  label="Reduce Animations"
                  description="Minimize page transitions and motion"
                  checked={formState.accessibility.reduceAnimations}
                  onChange={(val) =>
                    setFormState((prev) => ({
                      ...prev,
                      accessibility: { ...prev.accessibility, reduceAnimations: val },
                    }))
                  }
                />
              </div>
            </PreferencesCard>

            <PreferencesCard
              title="6. Privacy & Data Controls"
              icon={FiLock}
              description="Manage marketing analytics & personalized ads."
            >
              <div className="space-y-3">
                <NotificationToggle
                  label="Personalized Ads"
                  description="Allow tailored shopping advertisements"
                  checked={formState.privacy.personalizedAds}
                  onChange={(val) =>
                    setFormState((prev) => ({
                      ...prev,
                      privacy: { ...prev.privacy, personalizedAds: val },
                    }))
                  }
                />
                <NotificationToggle
                  label="Usage Analytics"
                  description="Share anonymous data to improve performance"
                  checked={formState.privacy.usageAnalytics}
                  onChange={(val) =>
                    setFormState((prev) => ({
                      ...prev,
                      privacy: { ...prev.privacy, usageAnalytics: val },
                    }))
                  }
                />
              </div>
            </PreferencesCard>
          </div>

          {/* Save Action */}
          <div className="flex justify-end pt-4">
            <button
              type="button"
              onClick={handleSave}
              disabled={updating}
              className="flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-violet-600 to-purple-600 hover:from-violet-500 hover:to-purple-500 text-white text-xs font-bold shadow-lg shadow-purple-950/30 transition-all disabled:opacity-50"
            >
              {updating ? <Loader size="sm" /> : <FiSave size={16} />}
              <span>{updating ? "Saving Preferences..." : "Save Preferences"}</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default PreferencesPage;
