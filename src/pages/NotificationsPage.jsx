import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { FiBell, FiMail, FiSmartphone, FiRadio, FiClock, FiSave, FiCheckCircle } from "react-icons/fi";
import SEO from "../components/common/SEO";
import Breadcrumb from "../components/ui/Breadcrumb";
import SettingsTabs from "../components/settings/SettingsTabs";
import NotificationToggle from "../components/notification/NotificationToggle";
import NotificationHistoryList from "../components/notification/NotificationHistoryList";
import Loader from "../components/ui/Loader";
import {
  fetchNotificationSettings,
  updateNotificationSettings,
  fetchNotifications,
  markNotificationRead,
  markAllNotificationsRead,
  deleteNotificationAsync,
  clearAllNotificationsAsync,
  selectNotificationSettings,
  selectNotifications,
  selectUnreadNotificationsCount,
  selectNotificationLoading,
  selectUpdatingSettings,
} from "../redux/slices/notificationSlice";

const NotificationsPage = () => {
  const dispatch = useDispatch();
  const settings = useSelector(selectNotificationSettings);
  const notifications = useSelector(selectNotifications);
  const unreadCount = useSelector(selectUnreadNotificationsCount);
  const loading = useSelector(selectNotificationLoading);
  const updatingSettings = useSelector(selectUpdatingSettings);

  const [activeSubTab, setActiveSubTab] = useState("inbox"); // "inbox" | "preferences"

  // Local preferences form state
  const [prefs, setPrefs] = useState({
    email: {
      orderConfirmation: true,
      shippingUpdates: true,
      deliveryUpdates: true,
      refundUpdates: true,
      offers: true,
      newsletter: true,
      securityAlerts: true,
    },
    push: {
      orderUpdates: true,
      deliveryUpdates: true,
      wishlistAlerts: true,
      priceDropAlerts: true,
      flashSale: true,
      couponAlerts: true,
    },
    sms: {
      otp: true,
      orderStatus: true,
      deliveryAlerts: true,
      securityAlerts: true,
    },
    inApp: {
      orders: true,
      payments: true,
      coupons: true,
      wishlist: true,
      priceDrops: true,
      reviews: true,
    },
    frequency: "instant",
    quietHours: {
      enabled: false,
      startTime: "22:00",
      endTime: "07:00",
    },
  });

  useEffect(() => {
    dispatch(fetchNotificationSettings());
    dispatch(fetchNotifications());
  }, [dispatch]);

  useEffect(() => {
    if (settings) {
      setPrefs({
        email: { ...prefs.email, ...settings.email },
        push: { ...prefs.push, ...settings.push },
        sms: { ...prefs.sms, ...settings.sms },
        inApp: { ...prefs.inApp, ...settings.inApp },
        frequency: settings.frequency || "instant",
        quietHours: { ...prefs.quietHours, ...settings.quietHours },
      });
    }
  }, [settings]);

  const handleToggle = (channel, key, value) => {
    setPrefs((prev) => ({
      ...prev,
      [channel]: {
        ...prev[channel],
        [key]: value,
      },
    }));
  };

  const handleSaveSettings = () => {
    dispatch(updateNotificationSettings(prefs));
  };

  return (
    <div className="container-app py-8 space-y-8 max-w-5xl mx-auto">
      <SEO
        title="Notification Settings — E-Shop"
        description="Manage your notification preferences across Email, Push, SMS, and In-App channels."
      />

      <Breadcrumb
        items={[
          { label: "Account Settings", to: "/profile" },
          { label: "Notifications", to: "/notifications" },
        ]}
      />

      {/* Module Navigation Tabs */}
      <SettingsTabs />

      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-200 dark:border-slate-800 pb-5">
        <div>
          <h1 className="text-3xl sm:text-4xl font-bold font-display text-slate-900 dark:text-white flex items-center gap-2.5">
            <FiBell className="text-violet-500" /> Notifications & Preferences
          </h1>
          <p className="text-slate-600 dark:text-slate-400 text-sm mt-1">
            Control how and when you receive order updates, deals, and security alerts.
          </p>
        </div>

        {/* Sub-tab pills */}
        <div className="flex items-center gap-2 bg-slate-900 border border-slate-800 p-1.5 rounded-xl shrink-0">
          <button
            onClick={() => setActiveSubTab("inbox")}
            className={`flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-bold transition-all ${
              activeSubTab === "inbox"
                ? "bg-violet-600 text-white shadow-sm"
                : "text-slate-400 hover:text-white"
            }`}
          >
            <FiBell size={14} /> Notification Inbox {unreadCount > 0 && `(${unreadCount})`}
          </button>
          <button
            onClick={() => setActiveSubTab("preferences")}
            className={`flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-bold transition-all ${
              activeSubTab === "preferences"
                ? "bg-violet-600 text-white shadow-sm"
                : "text-slate-400 hover:text-white"
            }`}
          >
            <FiRadio size={14} /> Channel Preferences
          </button>
        </div>
      </div>

      {activeSubTab === "inbox" ? (
        /* Section 1: Notification Inbox & History */
        <NotificationHistoryList
          notifications={notifications}
          unreadCount={unreadCount}
          onMarkRead={(id) => dispatch(markNotificationRead(id))}
          onMarkAllRead={() => dispatch(markAllNotificationsRead())}
          onDelete={(id) => dispatch(deleteNotificationAsync(id))}
          onClearAll={() => dispatch(clearAllNotificationsAsync())}
        />
      ) : (
        /* Section 2: Channel & Category Preferences Form */
        <div className="space-y-8">
          {/* Email Preferences */}
          <div className="bg-slate-900/60 border border-slate-800 rounded-2xl p-6 space-y-4 backdrop-blur-md">
            <h3 className="text-base font-bold font-display text-white flex items-center gap-2 border-b border-slate-800 pb-3">
              <FiMail className="text-violet-400" /> Email Notification Preferences
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              <NotificationToggle
                label="Order Confirmation Email"
                description="Instant receipts and invoices when order is placed"
                checked={prefs.email.orderConfirmation}
                onChange={(val) => handleToggle("email", "orderConfirmation", val)}
              />
              <NotificationToggle
                label="Shipping Updates"
                description="Tracking link & dispatch status alerts"
                checked={prefs.email.shippingUpdates}
                onChange={(val) => handleToggle("email", "shippingUpdates", val)}
              />
              <NotificationToggle
                label="Delivery Confirmation"
                description="Notification when package arrives"
                checked={prefs.email.deliveryUpdates}
                onChange={(val) => handleToggle("email", "deliveryUpdates", val)}
              />
              <NotificationToggle
                label="Refund & Returns Status"
                description="Status changes for approved refunds"
                checked={prefs.email.refundUpdates}
                onChange={(val) => handleToggle("email", "refundUpdates", val)}
              />
              <NotificationToggle
                label="Exclusive Offers & Promo Codes"
                description="Personalized discount coupons & sales"
                checked={prefs.email.offers}
                onChange={(val) => handleToggle("email", "offers", val)}
              />
              <NotificationToggle
                label="Account Security Alerts"
                description="Critical password changes & new device logins"
                checked={prefs.email.securityAlerts}
                onChange={(val) => handleToggle("email", "securityAlerts", val)}
              />
            </div>
          </div>

          {/* Push & In-App Preferences */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-slate-900/60 border border-slate-800 rounded-2xl p-6 space-y-4 backdrop-blur-md">
              <h3 className="text-base font-bold font-display text-white flex items-center gap-2 border-b border-slate-800 pb-3">
                <FiSmartphone className="text-emerald-400" /> Push Notifications
              </h3>
              <div className="space-y-3">
                <NotificationToggle
                  label="Wishlist Price Drops"
                  description="Alert when item in wishlist is discounted"
                  checked={prefs.push.priceDropAlerts}
                  onChange={(val) => handleToggle("push", "priceDropAlerts", val)}
                />
                <NotificationToggle
                  label="Flash Sale Alerts"
                  description="Limited time deal announcements"
                  checked={prefs.push.flashSale}
                  onChange={(val) => handleToggle("push", "flashSale", val)}
                />
                <NotificationToggle
                  label="Delivery Status Push"
                  description="Real-time delivery partner location alerts"
                  checked={prefs.push.deliveryUpdates}
                  onChange={(val) => handleToggle("push", "deliveryUpdates", val)}
                />
              </div>
            </div>

            <div className="bg-slate-900/60 border border-slate-800 rounded-2xl p-6 space-y-4 backdrop-blur-md">
              <h3 className="text-base font-bold font-display text-white flex items-center gap-2 border-b border-slate-800 pb-3">
                <FiBell className="text-purple-400" /> In-App Activity Bell
              </h3>
              <div className="space-y-3">
                <NotificationToggle
                  label="Order & Payment Updates"
                  description="Show badge for order status changes"
                  checked={prefs.inApp.orders}
                  onChange={(val) => handleToggle("inApp", "orders", val)}
                />
                <NotificationToggle
                  label="Wishlist & Back In Stock"
                  description="Restock alerts for saved products"
                  checked={prefs.inApp.wishlist}
                  onChange={(val) => handleToggle("inApp", "wishlist", val)}
                />
                <NotificationToggle
                  label="Coupons & Rewards"
                  description="New promo codes added to your wallet"
                  checked={prefs.inApp.coupons}
                  onChange={(val) => handleToggle("inApp", "coupons", val)}
                />
              </div>
            </div>
          </div>

          {/* Delivery Frequency & Quiet Hours */}
          <div className="bg-slate-900/60 border border-slate-800 rounded-2xl p-6 space-y-5 backdrop-blur-md">
            <h3 className="text-base font-bold font-display text-white flex items-center gap-2 border-b border-slate-800 pb-3">
              <FiClock className="text-amber-400" /> Delivery Frequency & Quiet Hours
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="label-caps block text-xs font-semibold text-slate-300 mb-2">
                  Email Summary Frequency
                </label>
                <div className="grid grid-cols-3 gap-2">
                  {[
                    { id: "instant", label: "Instant" },
                    { id: "daily", label: "Daily Digest" },
                    { id: "weekly", label: "Weekly Digest" },
                  ].map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setPrefs((prev) => ({ ...prev, frequency: item.id }))}
                      className={`py-2 rounded-xl text-xs font-bold border transition-all ${
                        prefs.frequency === item.id
                          ? "bg-violet-600 border-violet-500 text-white shadow-sm"
                          : "bg-slate-950 border-slate-800 text-slate-400 hover:text-white"
                      }`}
                    >
                      {item.label}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <NotificationToggle
                  label="Enable Quiet Hours (Do Not Disturb)"
                  description="Suppress push notifications during night hours"
                  checked={prefs.quietHours.enabled}
                  onChange={(val) =>
                    setPrefs((prev) => ({
                      ...prev,
                      quietHours: { ...prev.quietHours, enabled: val },
                    }))
                  }
                />
              </div>
            </div>
          </div>

          {/* Save Settings Action Bar */}
          <div className="flex justify-end pt-2">
            <button
              type="button"
              onClick={handleSaveSettings}
              disabled={updatingSettings}
              className="flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-violet-600 to-purple-600 hover:from-violet-500 hover:to-purple-500 text-white text-xs font-bold shadow-lg shadow-purple-950/30 transition-all disabled:opacity-50"
            >
              {updatingSettings ? <Loader size="sm" /> : <FiSave size={16} />}
              <span>{updatingSettings ? "Saving Settings..." : "Save Notification Preferences"}</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default NotificationsPage;
