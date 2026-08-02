import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  FiLock,
  FiDownload,
  FiTrash2,
  FiShield,
  FiFileText,
  FiSave,
  FiActivity,
  FiExternalLink,
} from "react-icons/fi";
import SEO from "../components/common/SEO";
import Breadcrumb from "../components/ui/Breadcrumb";
import SettingsTabs from "../components/settings/SettingsTabs";
import PrivacyCard from "../components/privacy/PrivacyCard";
import NotificationToggle from "../components/notification/NotificationToggle";
import ActivityTimeline from "../components/privacy/ActivityTimeline";
import PrivacyClearModal from "../components/privacy/PrivacyClearModal";
import Loader from "../components/ui/Loader";
import {
  fetchPrivacySettings,
  updatePrivacySettingsAsync,
  exportUserDataAsync,
  fetchActivityAsync,
  clearSearchHistoryAsync,
  clearBrowsingHistoryAsync,
  clearRecentlyViewedAsync,
  selectPrivacySettings,
  selectUserActivity,
  selectPrivacyLoading,
  selectPrivacyUpdating,
  selectDataExporting,
} from "../redux/slices/privacySlice";

const PrivacyPage = () => {
  const dispatch = useDispatch();
  const privacySettings = useSelector(selectPrivacySettings);
  const activity = useSelector(selectUserActivity);
  const loading = useSelector(selectPrivacyLoading);
  const updating = useSelector(selectPrivacyUpdating);
  const exporting = useSelector(selectDataExporting);

  const [clearTarget, setClearTarget] = useState(null);

  const [formState, setFormState] = useState({
    profileVisibility: "private",
    personalizedAds: true,
    marketingEmails: true,
    productRecommendationPersonalization: true,
    analyticsConsent: true,
  });

  useEffect(() => {
    dispatch(fetchPrivacySettings());
    dispatch(fetchActivityAsync());
  }, [dispatch]);

  useEffect(() => {
    if (privacySettings) {
      setFormState({
        profileVisibility: privacySettings.profileVisibility || "private",
        personalizedAds: privacySettings.personalizedAds ?? true,
        marketingEmails: privacySettings.marketingEmails ?? true,
        productRecommendationPersonalization:
          privacySettings.productRecommendationPersonalization ?? true,
        analyticsConsent: privacySettings.analyticsConsent ?? true,
      });
    }
  }, [privacySettings]);

  const handleSave = () => {
    dispatch(updatePrivacySettingsAsync(formState));
  };

  const handleExport = () => {
    dispatch(exportUserDataAsync());
  };

  const handleConfirmClear = async () => {
    if (clearTarget === "search") {
      await dispatch(clearSearchHistoryAsync());
    } else if (clearTarget === "browsing") {
      await dispatch(clearBrowsingHistoryAsync());
    } else if (clearTarget === "recentlyViewed") {
      await dispatch(clearRecentlyViewedAsync());
    }
    setClearTarget(null);
  };

  return (
    <div className="container-app py-8 space-y-8 max-w-5xl mx-auto">
      <SEO
        title="Privacy & Data — Monolith"
        description="Control your privacy settings, GDPR data exports, and history management."
      />

      <Breadcrumb
        items={[
          { label: "Account Settings", to: "/profile" },
          { label: "Privacy & Data", to: "/privacy" },
        ]}
      />

      <SettingsTabs />

      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/10 pb-5">
        <div>
          <h1 className="text-3xl sm:text-4xl font-bold font-display tracking-tight text-white flex items-center gap-3">
            <FiLock className="text-pink-500" /> Privacy & Data Management
          </h1>
          <p className="text-slate-400 text-sm mt-1">
            Manage your personal data, privacy preferences, GDPR data exports, and activity logs.
          </p>
        </div>

        <button
          type="button"
          onClick={handleSave}
          disabled={updating}
          className="btn-primary text-xs py-3 px-6"
        >
          {updating ? <Loader size="sm" /> : <FiSave size={16} />}
          <span>{updating ? "Saving..." : "Save Privacy Settings"}</span>
        </button>
      </div>

      {loading ? (
        <div className="space-y-6">
          {[...Array(3)].map((_, i) => (
            <div key={i} className="h-44 bg-[#121326] border border-white/10 rounded-2xl animate-pulse" />
          ))}
        </div>
      ) : (
        <div className="space-y-6">
          {/* Section 1: Profile & Advertising Privacy */}
          <PrivacyCard
            title="1. Profile Privacy & Data Consent"
            icon={FiShield}
            description="Control who can see your profile and manage personalized advertising consent."
          >
            <div className="space-y-5">
              <div>
                <label className="label-caps block text-slate-400 mb-2">
                  Profile Visibility
                </label>
                <div className="grid grid-cols-2 gap-3 max-w-md">
                  {[
                    { id: "private", label: "Private (Recommended)", desc: "Hidden from other buyers" },
                    { id: "public", label: "Public", desc: "Visible on review leaderboards" },
                  ].map((v) => (
                    <button
                      key={v.id}
                      type="button"
                      onClick={() => setFormState((prev) => ({ ...prev, profileVisibility: v.id }))}
                      className={`p-3.5 border rounded-xl text-left transition-all ${
                        formState.profileVisibility === v.id
                          ? "bg-pink-600 text-white border-pink-500 shadow-md"
                          : "bg-[#171833] border-white/10 text-slate-300 hover:border-pink-500/40"
                      }`}
                    >
                      <span className="text-xs font-bold block">{v.label}</span>
                      <span className={`text-[10px] block mt-0.5 ${formState.profileVisibility === v.id ? "text-slate-200" : "text-slate-400"}`}>{v.desc}</span>
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-2">
                <NotificationToggle
                  label="Personalized Ads"
                  description="Allow tailored promotions based on your shopping cart"
                  checked={formState.personalizedAds}
                  onChange={(val) => setFormState((prev) => ({ ...prev, personalizedAds: val }))}
                />
                <NotificationToggle
                  label="Marketing & Promotional Emails"
                  description="Receive discount offers & weekly campaign news"
                  checked={formState.marketingEmails}
                  onChange={(val) => setFormState((prev) => ({ ...prev, marketingEmails: val }))}
                />
                <NotificationToggle
                  label="Recommendation Personalization"
                  description="Use purchase history for homepage product suggestions"
                  checked={formState.productRecommendationPersonalization}
                  onChange={(val) =>
                    setFormState((prev) => ({
                      ...prev,
                      productRecommendationPersonalization: val,
                    }))
                  }
                />
                <NotificationToggle
                  label="Usage & Performance Analytics"
                  description="Share anonymous telemetry data to optimize app speed"
                  checked={formState.analyticsConsent}
                  onChange={(val) => setFormState((prev) => ({ ...prev, analyticsConsent: val }))}
                />
              </div>
            </div>
          </PrivacyCard>

          {/* Section 2: Data Export & Portability (GDPR Download) */}
          <PrivacyCard
            title="2. Download & Export My Personal Data (GDPR)"
            icon={FiDownload}
            description="Export a complete machine-readable JSON copy of all data linked to your account."
          >
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 p-4 bg-[#171833] border border-white/10 rounded-xl">
              <div className="space-y-1">
                <h4 className="text-xs font-bold text-white">Full User Data Package</h4>
                <p className="text-[11px] text-slate-400">
                  Includes profile metadata, saved addresses, complete order history, wishlist items, payment methods, and product reviews.
                </p>
              </div>

              <button
                type="button"
                onClick={handleExport}
                disabled={exporting}
                className="btn-primary text-xs py-2.5 px-5 shrink-0"
              >
                {exporting ? <Loader size="sm" /> : <FiDownload size={14} />}
                <span>{exporting ? "Generating Export..." : "Download My Data (JSON)"}</span>
              </button>
            </div>
          </PrivacyCard>

          {/* Section 3: History & Data Purge Controls */}
          <PrivacyCard
            title="3. Activity & History Purge Controls"
            icon={FiTrash2}
            description="Clear cached search queries, browsing logs, and recently viewed products."
          >
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div className="p-4 bg-[#171833] border border-white/10 rounded-xl space-y-3 flex flex-col justify-between">
                <div>
                  <h4 className="text-xs font-bold text-white">Search History</h4>
                  <p className="text-[11px] text-slate-400 mt-1">Clear past search query suggestions.</p>
                </div>
                <button
                  type="button"
                  onClick={() => setClearTarget("search")}
                  className="btn-outline text-xs py-2 w-full"
                >
                  Clear Search History
                </button>
              </div>

              <div className="p-4 bg-[#171833] border border-white/10 rounded-xl space-y-3 flex flex-col justify-between">
                <div>
                  <h4 className="text-xs font-bold text-white">Browsing History</h4>
                  <p className="text-[11px] text-slate-400 mt-1">Clear visited product category pages.</p>
                </div>
                <button
                  type="button"
                  onClick={() => setClearTarget("browsing")}
                  className="btn-outline text-xs py-2 w-full"
                >
                  Clear Browsing History
                </button>
              </div>

              <div className="p-4 bg-[#171833] border border-white/10 rounded-xl space-y-3 flex flex-col justify-between">
                <div>
                  <h4 className="text-xs font-bold text-white">Recently Viewed</h4>
                  <p className="text-[11px] text-slate-400 mt-1">Clear recently viewed product items.</p>
                </div>
                <button
                  type="button"
                  onClick={() => setClearTarget("recentlyViewed")}
                  className="btn-outline text-xs py-2 w-full"
                >
                  Clear Recently Viewed
                </button>
              </div>
            </div>
          </PrivacyCard>

          {/* Section 4: Security & Activity Timeline */}
          <PrivacyCard
            title="4. Account Sessions & Login Activity"
            icon={FiActivity}
            description="Monitor signed-in devices and recent IP address access logs."
          >
            <ActivityTimeline activity={activity} />
          </PrivacyCard>

          {/* Section 5: Legal & Policy Resources */}
          <PrivacyCard
            title="5. Legal & Privacy Policies"
            icon={FiFileText}
            description="Review official platform terms and privacy guidelines."
          >
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {[
                { title: "Privacy Policy", url: "#" },
                { title: "Terms of Service", url: "#" },
                { title: "Cookie Policy", url: "#" },
                { title: "Data Retention", url: "#" },
              ].map((p) => (
                <a
                  key={p.title}
                  href={p.url}
                  className="p-3 bg-[#171833] border border-white/10 rounded-xl hover:border-pink-500/50 text-xs font-semibold text-white flex items-center justify-between transition-colors"
                >
                  <span>{p.title}</span>
                  <FiExternalLink size={12} className="text-slate-400" />
                </a>
              ))}
            </div>
          </PrivacyCard>

          {/* Save Action */}
          <div className="flex justify-end pt-4">
            <button
              type="button"
              onClick={handleSave}
              disabled={updating}
              className="btn-primary text-xs py-3 px-8"
            >
              {updating ? <Loader size="sm" /> : <FiSave size={16} />}
              <span>{updating ? "Saving Privacy Settings..." : "Save Privacy Settings"}</span>
            </button>
          </div>
        </div>
      )}

      <PrivacyClearModal
        isOpen={Boolean(clearTarget)}
        onClose={() => setClearTarget(null)}
        onConfirm={handleConfirmClear}
        title={
          clearTarget === "search"
            ? "Clear Search History"
            : clearTarget === "browsing"
            ? "Clear Browsing History"
            : "Clear Recently Viewed Products"
        }
        description={`Are you sure you want to clear your ${clearTarget} history data? This action cannot be undone.`}
      />
    </div>
  );
};

export default PrivacyPage;
