import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  FiShoppingBag,
  FiTruck,
  FiBox,
  FiFileText,
  FiRefreshCw,
  FiHeart,
  FiSave,
} from "react-icons/fi";
import SEO from "../components/common/SEO";
import Breadcrumb from "../components/ui/Breadcrumb";
import SettingsTabs from "../components/settings/SettingsTabs";
import PreferenceCard from "../components/orderPreferences/PreferenceCard";
import TimeSlotSelector from "../components/orderPreferences/TimeSlotSelector";
import InvoicePreferencesForm from "../components/orderPreferences/InvoicePreferencesForm";
import NotificationToggle from "../components/notification/NotificationToggle";
import Loader from "../components/ui/Loader";
import {
  fetchOrderPreferences,
  updateOrderPreferencesAsync,
  fetchWishlistPreferences,
  updateWishlistPreferencesAsync,
  selectOrderPreferences,
  selectWishlistPreferences,
  selectOrderPreferencesLoading,
  selectOrderPreferencesUpdating,
} from "../redux/slices/orderPreferenceSlice";

const OrderPreferencesPage = () => {
  const dispatch = useDispatch();
  const orderPrefs = useSelector(selectOrderPreferences);
  const wishlistPrefs = useSelector(selectWishlistPreferences);
  const loading = useSelector(selectOrderPreferencesLoading);
  const updating = useSelector(selectOrderPreferencesUpdating);

  const [orderForm, setOrderForm] = useState({
    preferredDeliverySpeed: "standard",
    preferredTimeSlot: "anytime",
    contactlessDelivery: true,
    ecoFriendlyPackaging: true,
    giftPackaging: false,
    autoApplyCoupon: true,
    savedDeliveryInstructions: "",
    invoice: {
      emailInvoice: true,
      autoDownload: false,
      gstInvoice: false,
      companyName: "",
      gstNumber: "",
    },
    returnPref: {
      preferredRefundMethod: "original_payment",
      returnNotifications: true,
    },
  });

  const [wishlistForm, setWishlistForm] = useState({
    privacy: "private",
    notifyBackInStock: true,
    notifyPriceDrop: true,
    notifyFlashSale: true,
    autoRemoveOutOfStock: false,
  });

  useEffect(() => {
    dispatch(fetchOrderPreferences());
    dispatch(fetchWishlistPreferences());
  }, [dispatch]);

  useEffect(() => {
    if (orderPrefs) {
      setOrderForm({
        preferredDeliverySpeed: orderPrefs.preferredDeliverySpeed || "standard",
        preferredTimeSlot: orderPrefs.preferredTimeSlot || "anytime",
        contactlessDelivery: orderPrefs.contactlessDelivery ?? true,
        ecoFriendlyPackaging: orderPrefs.ecoFriendlyPackaging ?? true,
        giftPackaging: orderPrefs.giftPackaging ?? false,
        autoApplyCoupon: orderPrefs.autoApplyCoupon ?? true,
        savedDeliveryInstructions: orderPrefs.savedDeliveryInstructions || "",
        invoice: { ...orderForm.invoice, ...orderPrefs.invoice },
        returnPref: { ...orderForm.returnPref, ...orderPrefs.returnPref },
      });
    }
  }, [orderPrefs]);

  useEffect(() => {
    if (wishlistPrefs) {
      setWishlistForm({
        privacy: wishlistPrefs.privacy || "private",
        notifyBackInStock: wishlistPrefs.notifyBackInStock ?? true,
        notifyPriceDrop: wishlistPrefs.notifyPriceDrop ?? true,
        notifyFlashSale: wishlistPrefs.notifyFlashSale ?? true,
        autoRemoveOutOfStock: wishlistPrefs.autoRemoveOutOfStock ?? false,
      });
    }
  }, [wishlistPrefs]);

  const handleSaveAll = async () => {
    await dispatch(updateOrderPreferencesAsync(orderForm));
    await dispatch(updateWishlistPreferencesAsync(wishlistForm));
  };

  return (
    <div className="container-app py-8 space-y-8 max-w-5xl mx-auto font-sans">
      <SEO
        title="Order & Wishlist Preferences — Monolith"
        description="Customize your delivery speeds, time slots, GST invoices, and wishlist behavior."
      />

      <Breadcrumb
        items={[
          { label: "Account Settings", to: "/profile" },
          { label: "Order & Wishlist Preferences", to: "/order-preferences" },
        ]}
      />

      <SettingsTabs />

      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/10 pb-5">
        <div>
          <h1 className="text-3xl sm:text-4xl font-bold font-display tracking-tight text-white flex items-center gap-3">
            <FiShoppingBag className="text-pink-500" /> Order & Wishlist Preferences
          </h1>
          <p className="text-slate-400 text-sm mt-1">
            Customize default delivery time slots, eco-packaging, GST invoice details, and wishlist behavior.
          </p>
        </div>

        <button
          type="button"
          onClick={handleSaveAll}
          disabled={updating}
          className="btn-primary text-xs py-3 px-6"
        >
          {updating ? <Loader size="sm" /> : <FiSave size={16} />}
          <span>{updating ? "Saving..." : "Save Preferences"}</span>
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
          {/* Section 1: Preferred Delivery Speed & Time Slot */}
          <PreferenceCard
            title="1. Preferred Delivery Speed & Time Slot"
            icon={FiTruck}
            description="Set your default delivery urgency and preferred delivery window."
          >
            <div className="space-y-5">
              <div>
                <label className="label-caps block text-slate-400 mb-2">
                  Delivery Urgency
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {[
                    { id: "standard", label: "Standard Shipping", desc: "3-5 Business Days" },
                    { id: "express", label: "Express Delivery", desc: "1-2 Business Days" },
                    { id: "same_day", label: "Same Day Dispatch", desc: "Order before 12 PM" },
                  ].map((speed) => (
                    <button
                      key={speed.id}
                      type="button"
                      onClick={() =>
                        setOrderForm((prev) => ({ ...prev, preferredDeliverySpeed: speed.id }))
                      }
                      className={`p-3.5 border rounded-xl text-left transition-all ${
                        orderForm.preferredDeliverySpeed === speed.id
                          ? "bg-pink-600 text-white border-pink-500 shadow-md"
                          : "bg-[#171833] border-white/10 text-slate-300 hover:border-pink-500/40"
                      }`}
                    >
                      <span className="text-xs font-bold block">{speed.label}</span>
                      <span className={`text-[10px] block mt-0.5 ${orderForm.preferredDeliverySpeed === speed.id ? "text-slate-200" : "text-slate-400"}`}>{speed.desc}</span>
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="label-caps block text-slate-400 mb-2">
                  Preferred Delivery Window Slot
                </label>
                <TimeSlotSelector
                  selectedSlot={orderForm.preferredTimeSlot}
                  onChange={(slot) => setOrderForm((prev) => ({ ...prev, preferredTimeSlot: slot }))}
                />
              </div>
            </div>
          </PreferenceCard>

          {/* Section 2: Packaging Options & Saved Delivery Instructions */}
          <PreferenceCard
            title="2. Packaging Options & Delivery Instructions"
            icon={FiBox}
            description="Configure contactless drop-offs and custom driver instructions."
          >
            <div className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <NotificationToggle
                  label="Contactless Doorstep Drop"
                  description="Driver leaves package at front door"
                  checked={orderForm.contactlessDelivery}
                  onChange={(val) =>
                    setOrderForm((prev) => ({ ...prev, contactlessDelivery: val }))
                  }
                />

                <NotificationToggle
                  label="Eco-Friendly Packaging"
                  description="Use 100% recyclable cardboard boxes"
                  checked={orderForm.ecoFriendlyPackaging}
                  onChange={(val) =>
                    setOrderForm((prev) => ({ ...prev, ecoFriendlyPackaging: val }))
                  }
                />

                <NotificationToggle
                  label="Gift Packaging Box"
                  description="Include ribbon & hide item prices on invoice"
                  checked={orderForm.giftPackaging}
                  onChange={(val) => setOrderForm((prev) => ({ ...prev, giftPackaging: val }))}
                />
              </div>

              <div>
                <label className="label-caps block text-slate-400 mb-1.5">
                  Saved Driver Instructions
                </label>
                <textarea
                  rows={2}
                  placeholder="e.g. Leave with security gatekeeper or ring bell twice..."
                  value={orderForm.savedDeliveryInstructions}
                  onChange={(e) =>
                    setOrderForm((prev) => ({ ...prev, savedDeliveryInstructions: e.target.value }))
                  }
                  className="input-field"
                />
              </div>
            </div>
          </PreferenceCard>

          {/* Section 3: GST & Tax Invoice Preferences */}
          <PreferenceCard
            title="3. GST & Tax Invoice Preferences"
            icon={FiFileText}
            description="Configure automated tax invoices and B2B GSTIN input tax credits."
          >
            <InvoicePreferencesForm
              invoice={orderForm.invoice}
              onChange={(invoice) => setOrderForm((prev) => ({ ...prev, invoice }))}
            />
          </PreferenceCard>

          {/* Section 4: Refund & Return Preferences */}
          <PreferenceCard
            title="4. Refund & Return Preferences"
            icon={FiRefreshCw}
            description="Set your preferred payout method for approved product returns."
          >
            <div className="space-y-4">
              <div>
                <label className="label-caps block text-slate-400 mb-2">
                  Preferred Refund Payout Destination
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {[
                    { id: "original_payment", label: "Original Payment Method", desc: "Refunded to original card/UPI (3-5 days)" },
                    { id: "wallet", label: "Instant E-Shop Wallet", desc: "Instant credit to your store wallet" },
                    { id: "store_credit", label: "Store Gift Voucher", desc: "Voucher code valid for 1 year" },
                  ].map((method) => (
                    <button
                      key={method.id}
                      type="button"
                      onClick={() =>
                        setOrderForm((prev) => ({
                          ...prev,
                          returnPref: { ...prev.returnPref, preferredRefundMethod: method.id },
                        }))
                      }
                      className={`p-3.5 border rounded-xl text-left transition-all ${
                        orderForm.returnPref.preferredRefundMethod === method.id
                          ? "bg-pink-600 text-white border-pink-500 shadow-md"
                          : "bg-[#171833] border-white/10 text-slate-300 hover:border-pink-500/40"
                      }`}
                    >
                      <span className="text-xs font-bold block">{method.label}</span>
                      <span className={`text-[10px] block mt-0.5 ${orderForm.returnPref.preferredRefundMethod === method.id ? "text-slate-200" : "text-slate-400"}`}>{method.desc}</span>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </PreferenceCard>

          {/* Section 5: Wishlist Behavior Preferences */}
          <PreferenceCard
            title="5. Wishlist Behavior & Restock Alerts"
            icon={FiHeart}
            description="Manage wishlist privacy and automated price drop notifications."
          >
            <div className="space-y-4">
              <div>
                <label className="label-caps block text-slate-400 mb-2">
                  Wishlist Privacy
                </label>
                <div className="grid grid-cols-2 gap-3 max-w-md">
                  {[
                    { id: "private", label: "Private Wishlist", desc: "Only visible to you" },
                    { id: "public", label: "Public Wishlist", desc: "Shareable link with friends" },
                  ].map((p) => (
                    <button
                      key={p.id}
                      type="button"
                      onClick={() => setWishlistForm((prev) => ({ ...prev, privacy: p.id }))}
                      className={`p-3.5 border rounded-xl text-left transition-all ${
                        wishlistForm.privacy === p.id
                          ? "bg-pink-600 text-white border-pink-500 shadow-md"
                          : "bg-[#171833] border-white/10 text-slate-300 hover:border-pink-500/40"
                      }`}
                    >
                      <span className="text-xs font-bold block">{p.label}</span>
                      <span className={`text-[10px] block mt-0.5 ${wishlistForm.privacy === p.id ? "text-slate-200" : "text-slate-400"}`}>{p.desc}</span>
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                <NotificationToggle
                  label="Notify When Item Back In Stock"
                  description="Receive instant push alert when out of stock item returns"
                  checked={wishlistForm.notifyBackInStock}
                  onChange={(val) =>
                    setWishlistForm((prev) => ({ ...prev, notifyBackInStock: val }))
                  }
                />

                <NotificationToggle
                  label="Price Drop Notifications"
                  description="Alert when saved product price decreases"
                  checked={wishlistForm.notifyPriceDrop}
                  onChange={(val) =>
                    setWishlistForm((prev) => ({ ...prev, notifyPriceDrop: val }))
                  }
                />

                <NotificationToggle
                  label="Flash Sale Alerts"
                  description="Notify when wishlist items enter flash sales"
                  checked={wishlistForm.notifyFlashSale}
                  onChange={(val) =>
                    setWishlistForm((prev) => ({ ...prev, notifyFlashSale: val }))
                  }
                />

                <NotificationToggle
                  label="Auto Remove Out-of-Stock Products"
                  description="Automatically clean up permanently discontinued items"
                  checked={wishlistForm.autoRemoveOutOfStock}
                  onChange={(val) =>
                    setWishlistForm((prev) => ({ ...prev, autoRemoveOutOfStock: val }))
                  }
                />
              </div>
            </div>
          </PreferenceCard>

          {/* Save Action */}
          <div className="flex justify-end pt-4">
            <button
              type="button"
              onClick={handleSaveAll}
              disabled={updating}
              className="btn-primary text-xs py-3 px-8"
            >
              {updating ? <Loader size="sm" /> : <FiSave size={16} />}
              <span>{updating ? "Saving All Preferences..." : "Save Order Preferences"}</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default OrderPreferencesPage;
