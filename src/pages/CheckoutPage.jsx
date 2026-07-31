import { useEffect, useState, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import toast from "react-hot-toast";
import { useForm } from "react-hook-form";
import {
  FiMapPin, FiTruck, FiTag, FiCreditCard, FiShoppingBag,
  FiCheck, FiChevronRight, FiChevronDown, FiChevronUp, FiPlus, FiTrash2, FiEdit2, FiX, FiSmartphone, FiShield,
} from "react-icons/fi";

import SEO from "../components/common/SEO";
import Breadcrumb from "../components/ui/Breadcrumb";
import Button from "../components/ui/Button";
import Input from "../components/ui/Input";
import EmptyState from "../components/common/EmptyState";
import Loader from "../components/ui/Loader";

import { useAuth } from "../hooks/useAuth";
import { useCart } from "../hooks/useCart";
import { useCheckout } from "../hooks/useCheckout";
import { useRazorpay } from "../hooks/useRazorpay";
import { formatCurrency } from "../utils/formatters";
import { required, phonePattern } from "../utils/validators";

import {
  fetchAddresses,
  addAddressAsync,
  deleteAddressAsync,
  selectAddress,
  selectAddresses,
  selectSelectedAddress,
  selectAddressLoading,
  selectAddressActionLoading,
} from "../redux/slices/addressSlice";
import {
  createPaymentOrder,
  verifyPayment,
  placeCODOrder,
  placeWalletOrder,
  setPaymentFailure,
  clearPaymentState,
  selectPaymentLoading,
  selectPaymentVerifying,
  selectPaymentError,
} from "../redux/slices/paymentSlice";
import { resetCheckout } from "../redux/slices/checkoutSlice";
import {
  fetchAvailableCouponsAsync,
  selectAvailableCoupons,
} from "../redux/slices/couponSlice";
import {
  fetchRewardsOverview,
  selectUserRewards,
} from "../redux/slices/rewardsSlice";
import {
  fetchPaymentMethods,
  selectSavedPaymentMethods,
  selectDefaultPaymentMethod,
} from "../redux/slices/paymentMethodSlice";
import paymentSettingsService from "../services/paymentSettings.service";

// ── Step labels ─────────────────────────────────────────────────────────
const STEPS = [
  { id: 1, label: "Address",  icon: FiMapPin },
  { id: 2, label: "Shipping", icon: FiTruck },
  { id: 3, label: "Coupon",   icon: FiTag },
  { id: 4, label: "Payment",  icon: FiCreditCard },
  { id: 5, label: "Review",   icon: FiShoppingBag },
];

// ═════════════════════════════════════════════════════════════════════════
//  CHECKOUT PAGE
// ═════════════════════════════════════════════════════════════════════════
const CheckoutPage = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { user } = useAuth();
  const { items, cart, loadCart } = useCart();
  const checkout = useCheckout();
  const { summary } = checkout;
  const { openCheckout } = useRazorpay();

  const addresses = useSelector(selectAddresses);
  const selectedAddr = useSelector(selectSelectedAddress);
  const addrLoading = useSelector(selectAddressLoading);
  const addrActionLoading = useSelector(selectAddressActionLoading);

  const paymentLoading = useSelector(selectPaymentLoading);
  const paymentVerifying = useSelector(selectPaymentVerifying);
  const paymentError = useSelector(selectPaymentError);

  const [showAddForm, setShowAddForm] = useState(false);
  const [couponInput, setCouponInput] = useState("");
  const [couponApplied, setCouponApplied] = useState(null);
  const [isPlacingOrder, setIsPlacingOrder] = useState(false);
  const availableCoupons = useSelector(selectAvailableCoupons);
  const userRewards = useSelector(selectUserRewards);
  const savedPaymentMethods = useSelector(selectSavedPaymentMethods);
  const defaultSavedPayment = useSelector(selectDefaultPaymentMethod);
  const [paymentSettings, setPaymentSettings] = useState(null);

  // Flipkart style E-Wallet redemption state
  const [useWallet, setUseWallet] = useState(false);

  const walletBalance = userRewards?.walletBalance || 0;
  const rawTotal = summary?.totalAmount || cart?.total || 0;
  const walletApplied = useWallet && walletBalance > 0 ? Math.min(walletBalance, rawTotal) : 0;
  const finalPayable = Math.max(0, rawTotal - walletApplied);

  // Load data on mount
  useEffect(() => {
    loadCart();
    dispatch(fetchAddresses());
    dispatch(fetchAvailableCouponsAsync());
    dispatch(fetchRewardsOverview());
    dispatch(fetchPaymentMethods());
    checkout.loadShippingRates();

    paymentSettingsService.getPublicPaymentSettings()
      .then((res) => setPaymentSettings(res.data?.settings || res.settings || null))
      .catch(() => null);

    return () => {
      dispatch(resetCheckout());
      dispatch(clearPaymentState());
    };
  }, []);

  // Auto-select default payment method if available
  useEffect(() => {
    if (defaultSavedPayment) {
      const targetMethod = defaultSavedPayment.type === "cod" ? "cod" : "card";
      checkout.changePayment(targetMethod);
    }
  }, [defaultSavedPayment?._id]);

  // Load checkout summary whenever address, shipping or payment method changes
  useEffect(() => {
    if (cart && items.length > 0 && selectedAddr?._id) {
      checkout.loadSummary({
        addressId: selectedAddr._id,
        shippingMethod: checkout.selectedShipping,
        paymentMethod: checkout.paymentMethod,
        couponCode: couponApplied?.code || "",
        useWallet,
      });
    }
  }, [cart, items?.length, selectedAddr?._id, checkout.selectedShipping, checkout.paymentMethod, couponApplied?.code, useWallet]);

  // Empty cart guard
  if (!cart || items.length === 0) {
    return (
      <div className="container-app py-8">
        <EmptyState
          icon={FiShoppingBag}
          title="Nothing to check out"
          description="Add items to your cart before checking out."
          actionLabel="Browse Products"
          actionTo="/products"
        />
      </div>
    );
  }

  // ── Helpers ──────────────────────────────────────────────────────────
  const canProceed = (step) => {
    if (step === 1) return !!selectedAddr;
    if (step === 2) return !!checkout.selectedShipping;
    if (step === 4) return !!checkout.paymentMethod;
    return true;
  };

  const getErrMsg = (err, fallback) =>
    typeof err === "string" ? err : err?.message || err?.error || fallback;

  const handleApplyCoupon = async (codeOverride) => {
    const targetCode = typeof codeOverride === "string" ? codeOverride : couponInput;
    if (!targetCode || !targetCode.trim()) return toast.error("Enter a coupon code");
    try {
      const result = await checkout.applyCoupon({
        couponCode: targetCode.trim(),
        shippingMethod: checkout.selectedShipping,
      });
      setCouponApplied(result?.coupon || { code: targetCode.trim() });
      setCouponInput(targetCode.trim());
      toast.success("Coupon applied! 🎉");
    } catch (err) {
      toast.error(getErrMsg(err, "Invalid coupon code"));
    }
  };

  const handleRemoveCoupon = () => {
    setCouponApplied(null);
    setCouponInput("");
    checkout.removeCoupon();
    if (selectedAddr?._id) {
      checkout.loadSummary({
        addressId: selectedAddr._id,
        shippingMethod: checkout.selectedShipping,
      });
    }
  };

  const handlePlaceOrder = async () => {
    if (!selectedAddr) return toast.error("Please select a shipping address");
    if (isPlacingOrder) return;

    setIsPlacingOrder(true);
    const orderData = {
      addressId: selectedAddr._id,
      couponCode: couponApplied?.code || "",
      shippingMethod: checkout.selectedShipping,
      useWallet,
    };

    try {
      if (useWallet && finalPayable === 0) {
        // ── 100% E-Wallet Payment Flow ──
        const result = await dispatch(placeWalletOrder(orderData)).unwrap();
        toast.success("Order placed using Monolith E-Wallet! 💳🎉");
        dispatch(fetchRewardsOverview());
        navigate(`/order-confirmation/${result.order._id}`);
      } else if (checkout.paymentMethod === "cod") {
        // ── COD Flow ──
        const result = await dispatch(placeCODOrder(orderData)).unwrap();
        toast.success("Order placed successfully! 🎉");
        dispatch(fetchRewardsOverview());
        navigate(`/order-confirmation/${result.order._id}`);
      } else {
        // ── Standard Official Razorpay SDK Modal ──
        const rpOrder = await dispatch(createPaymentOrder(orderData)).unwrap();

        if (!rpOrder.key) {
          toast.error("Payment gateway not configured. Contact support.");
          setIsPlacingOrder(false);
          return;
        }

        openCheckout({
          key: rpOrder.key,
          amount: rpOrder.amount,
          currency: rpOrder.currency,
          orderId: rpOrder.razorpayOrderId,
          name: "MONOLITH",
          description: `Order Payment — ₹${(rpOrder.amount / 100).toFixed(2)}`,
          prefill: {
            name: user?.name || "",
            email: user?.email || "",
            contact: selectedAddr?.phone || "",
          },
          theme: { color: "#0f172a" },
          onSuccess: async (response) => {
            try {
              const verifyResult = await dispatch(
                verifyPayment({
                  razorpay_order_id: response.razorpay_order_id,
                  razorpay_payment_id: response.razorpay_payment_id,
                  razorpay_signature: response.razorpay_signature,
                  ...orderData,
                })
              ).unwrap();
              toast.success("Payment successful! Order placed 🎉");
              dispatch(fetchRewardsOverview());
              navigate(`/order-confirmation/${verifyResult.order._id}`);
            } catch (err) {
              const msg = getErrMsg(err, "Payment verification failed");
              toast.error(msg);
              dispatch(setPaymentFailure(msg));
              setIsPlacingOrder(false);
            }
          },
          onFailure: (error) => {
            const msg = error?.description || error?.message || "Payment failed. Please try again.";
            toast.error(msg);
            dispatch(setPaymentFailure(msg));
            setIsPlacingOrder(false);
          },
          onDismiss: () => {
            toast("Payment cancelled", { icon: "⚠️" });
            setIsPlacingOrder(false);
          },
        });
        return;
      }
    } catch (err) {
      toast.error(getErrMsg(err, "Failed to place order"));
    }
    setIsPlacingOrder(false);
  };



  const totalItems = items.reduce((sum, i) => sum + i.quantity, 0);

  // ── Render ──────────────────────────────────────────────────────────
  return (
    <div className="container-app py-8">
      <SEO title="Checkout" />
      <Breadcrumb items={[{ label: "Cart", to: "/cart" }, { label: "Checkout" }]} />

      <h1 className="text-3xl sm:text-4xl font-bold font-display mt-4 mb-8">Checkout</h1>

      {/* Step indicator */}
      <div className="flex items-center gap-1 mb-10 overflow-x-auto pb-2">
        {STEPS.map((s, idx) => {
          const StepIcon = s.icon;
          const isActive = checkout.step === s.id;
          const isDone = checkout.step > s.id;
          return (
            <div key={s.id} className="flex items-center">
              <button
                onClick={() => isDone && checkout.goToStep(s.id)}
                className={`flex items-center gap-2 px-4 py-2 text-sm font-medium transition-all duration-200 whitespace-nowrap ${
                  isActive
                    ? "bg-ink text-white"
                    : isDone
                      ? "bg-green-50 text-green-700 hover:bg-green-100 cursor-pointer"
                      : "bg-ink/5 text-muted cursor-default"
                }`}
              >
                {isDone ? <FiCheck className="text-green-600" /> : <StepIcon />}
                <span className="hidden sm:inline">{s.label}</span>
              </button>
              {idx < STEPS.length - 1 && (
                <FiChevronRight className="text-muted mx-1 shrink-0" />
              )}
            </div>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-[1fr_380px] gap-10">
        {/* Left — Step content */}
        <div className="min-w-0">
          {checkout.step === 1 && (
            <AddressStep
              addresses={addresses}
              selected={selectedAddr}
              loading={addrLoading}
              actionLoading={addrActionLoading}
              showAddForm={showAddForm}
              setShowAddForm={setShowAddForm}
              onSelect={(id) => dispatch(selectAddress(id))}
              onDelete={(id) => dispatch(deleteAddressAsync(id))}
              onAdd={(data) => dispatch(addAddressAsync(data)).then(() => setShowAddForm(false))}
            />
          )}
          {checkout.step === 2 && (
            <ShippingStep
              rates={checkout.shippingRates}
              selected={checkout.selectedShipping}
              onChange={(m) => checkout.changeShipping(m)}
            />
          )}
          {checkout.step === 3 && (
            <CouponStep
              couponInput={couponInput}
              setCouponInput={setCouponInput}
              couponApplied={couponApplied}
              onApply={(code) => handleApplyCoupon(code)}
              onRemove={handleRemoveCoupon}
              validating={checkout.validating}
              availableCoupons={availableCoupons}
            />
          )}
          {checkout.step === 4 && (
            <PaymentStep
              selected={checkout.paymentMethod}
              onChange={(m) => checkout.changePayment(m)}
              paymentSettings={paymentSettings}
              useWallet={useWallet}
              setUseWallet={setUseWallet}
              walletBalance={walletBalance}
              walletApplied={walletApplied}
              finalPayable={finalPayable}
              defaultSavedPayment={defaultSavedPayment}
              savedPaymentMethods={savedPaymentMethods}
            />
          )}
          {checkout.step === 5 && (
            <ReviewStep
              items={items}
              address={selectedAddr}
              shipping={checkout.selectedShipping}
              paymentMethod={checkout.paymentMethod}
              coupon={couponApplied}
              summary={summary}
            />
          )}

          {/* Navigation buttons */}
          <div className="flex items-center justify-between mt-8 pt-6 border-t border-line">
            {checkout.step > 1 ? (
              <Button variant="outline" onClick={() => checkout.goBack()}>
                Back
              </Button>
            ) : (
              <div />
            )}
            {checkout.step < 5 ? (
              <Button
                onClick={() => checkout.goNext()}
                disabled={!canProceed(checkout.step)}
              >
                Continue
              </Button>
            ) : (
              <Button
                onClick={handlePlaceOrder}
                isLoading={isPlacingOrder || paymentLoading || paymentVerifying}
                disabled={!canProceed(checkout.step)}
              >
                {useWallet && finalPayable === 0
                  ? "Place Order via E-Wallet (100% Paid)"
                  : checkout.paymentMethod === "cod"
                  ? "Place Order (COD)"
                  : "Pay & Place Order"}
              </Button>
            )}
          </div>

          {/* Payment retry on failure */}
          {paymentError && (
            <div className="mt-6 bg-red-50 border border-red-200 p-4 flex items-center justify-between">
              <div>
                <p className="font-semibold text-red-800">Payment Failed</p>
                <p className="text-sm text-red-600">{paymentError}</p>
              </div>
              <Button
                size="sm"
                onClick={() => {
                  dispatch(clearPaymentState());
                  handlePlaceOrder();
                }}
              >
                Retry Payment
              </Button>
            </div>
          )}
        </div>

        {/* Right — Order Summary sidebar */}
        <div className="border border-line p-6 h-fit sticky top-24">
          <h2 className="font-bold text-lg mb-4">Order Summary</h2>
          <p className="text-sm text-muted mb-4">{totalItems} item{totalItems !== 1 ? "s" : ""}</p>

          <div className="space-y-3 max-h-48 overflow-y-auto mb-4 pr-1">
            {items.map((item) => (
              <div key={item._id} className="flex items-center gap-3 text-sm">
                <img
                  src={item.image || "/placeholder-product.svg"}
                  alt={item.name}
                  className="h-12 w-12 object-cover shrink-0 bg-ink/5"
                />
                <div className="flex-1 min-w-0">
                  <p className="line-clamp-1 font-medium">{item.name}</p>
                  <p className="text-muted text-xs">Qty {item.quantity}</p>
                </div>
                <span className="font-medium shrink-0">
                  {formatCurrency((item.discountPrice > 0 ? item.discountPrice : item.price) * item.quantity)}
                </span>
              </div>
            ))}
          </div>

          <div className="border-t border-line pt-4 space-y-2 text-sm">
            <Row label="Subtotal" value={formatCurrency(summary?.subtotal || cart?.subtotal || 0)} />
            {(summary?.discount > 0 || cart?.discount > 0) && (
              <Row label="Discount" value={`-${formatCurrency(summary?.discount || cart?.discount)}`} accent />
            )}
            {(summary?.couponDiscount > 0) && (
              <Row label={`Coupon (${couponApplied?.code || ""})`} value={`-${formatCurrency(summary.couponDiscount)}`} accent />
            )}
            <Row
              label="Shipping"
              value={(summary?.shippingCharge || 0) === 0 ? "FREE" : formatCurrency(summary?.shippingCharge)}
            />
            {checkout.paymentMethod === "cod" && (Number(summary?.codFee || paymentSettings?.codCharges || 0) > 0) && (
              <Row
                label="COD Handling Fee"
                value={formatCurrency(summary?.codFee || paymentSettings?.codCharges || 0)}
              />
            )}
            <Row label="Tax (18% GST)" value={formatCurrency(summary?.tax || cart?.tax || 0)} />

            {useWallet && walletApplied > 0 && (
              <div className="flex items-center justify-between text-emerald-600 font-bold pt-1 border-t border-emerald-100">
                <span>E-Wallet Applied</span>
                <span>-{formatCurrency(walletApplied)}</span>
              </div>
            )}
          </div>

          <div className="flex items-center justify-between font-bold text-lg border-t border-line mt-3 pt-3">
            <span>{useWallet && finalPayable === 0 ? "Payable (Full Wallet Paid)" : "Final Amount Payable"}</span>
            <span className={useWallet && walletApplied > 0 ? "text-emerald-700 font-extrabold" : ""}>
              {formatCurrency(finalPayable)}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};



// ═════════════════════════════════════════════════════════════════════════
//  UNIFIED PAYMENT GATEWAY MODAL (QR CODE SCAN, GOOGLE PAY, PHONEPE, PAYTM)
// ═════════════════════════════════════════════════════════════════════════
const UnifiedPaymentGatewayModal = ({
  amount,
  rpOrder,
  orderData,
  onClose,
  onSubmit,
  isLoading,
  user,
  openCheckout,
  dispatch,
  verifyPayment,
  navigate,
  fetchRewardsOverview,
  setPaymentFailure,
}) => {
  const [tab, setTab] = useState("qr"); // "qr" | "upi" | "card"

  // Card form state
  const [cardNumber, setCardNumber] = useState("4111 1111 1111 1111");
  const [cardExpiry, setCardExpiry] = useState("12/28");
  const [cardCvv, setCardCvv] = useState("123");
  const [cardHolder, setCardHolder] = useState(user?.name || "Rohit Singh");

  // UPI state
  const [upiId, setUpiId] = useState("success@razorpay");
  const [selectedApp, setSelectedApp] = useState("Google Pay");

  // Dynamic QR Code URL for exact order amount
  const upiString = `upi://pay?pa=monolithstore@razorpay&pn=MONOLITH%20STORE&am=${amount}&cu=INR&tn=Order%20Payment%20${rpOrder?.razorpayOrderId || ""}`;
  const qrCodeUrl = `https://api.qrserver.com/v1/create-qr-code/?size=240x240&data=${encodeURIComponent(upiString)}`;

  const handlePay = (e) => {
    e.preventDefault();
    if (tab === "qr") {
      onSubmit({ method: "upi_qr", upiString, amount });
    } else if (tab === "upi") {
      if (!upiId || !upiId.includes("@")) {
        return toast.error("Enter a valid UPI ID (e.g. rohit@upi or success@razorpay)");
      }
      onSubmit({ method: "upi_vpa", upiId, selectedApp });
    } else {
      if (!cardNumber || cardNumber.replace(/\s/g, "").length < 15) {
        return toast.error("Enter a valid card number");
      }
      onSubmit({ method: "card", cardNumber, cardExpiry, cardHolder });
    }
  };

  const handleTriggerRazorpaySdk = () => {
    onClose();
    openCheckout({
      key: rpOrder.key,
      amount: rpOrder.amount,
      currency: rpOrder.currency,
      orderId: rpOrder.razorpayOrderId,
      name: "MONOLITH",
      description: `Order Payment — ₹${(rpOrder.amount / 100).toFixed(2)}`,
      prefill: {
        name: user?.name || "",
        email: user?.email || "",
        contact: user?.phone || "",
      },
      theme: { color: "#0f172a" },
      onSuccess: async (response) => {
        try {
          const verifyResult = await dispatch(
            verifyPayment({
              razorpay_order_id: response.razorpay_order_id,
              razorpay_payment_id: response.razorpay_payment_id,
              razorpay_signature: response.razorpay_signature,
              ...orderData,
            })
          ).unwrap();
          toast.success("Payment successful! Order placed 🎉");
          dispatch(fetchRewardsOverview());
          navigate(`/order-confirmation/${verifyResult.order._id}`);
        } catch (err) {
          toast.error(err?.message || "Payment verification failed");
          dispatch(setPaymentFailure(err?.message));
        }
      },
      onFailure: (error) => {
        toast.error(error?.description || "Payment failed. Try again.");
      },
    });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/65 backdrop-blur-xs p-4 animate-fade-in">
      <div className="bg-white w-full max-w-lg shadow-2xl border border-ink/10 overflow-hidden rounded-xl">
        {/* Header */}
        <div className="bg-[#0c2340] text-white px-5 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="h-8 w-8 bg-blue-500 rounded-lg flex items-center justify-center text-white font-extrabold text-sm shadow-sm">
              R
            </div>
            <div>
              <p className="font-bold text-base tracking-wide">Razorpay UPI Gateway</p>
              <p className="text-xs text-blue-200">Real-time QR & App Payment</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="text-white/80 hover:text-white p-1.5 rounded-lg hover:bg-white/10 transition-colors"
          >
            <FiX size={20} />
          </button>
        </div>

        {/* Amount Banner */}
        <div className="bg-blue-50/80 border-b border-blue-100 px-5 py-3 flex items-center justify-between">
          <span className="text-xs text-muted font-medium uppercase tracking-wider">Total Payable Amount</span>
          <span className="font-extrabold text-lg text-ink">{formatCurrency(amount)}</span>
        </div>

        {/* Tabs Navigation */}
        <div className="flex border-b border-line bg-ink/[0.02]">
          <button
            type="button"
            onClick={() => setTab("qr")}
            className={`flex-1 py-3 text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2 border-b-2 transition-all ${
              tab === "qr"
                ? "border-blue-600 text-blue-600 bg-white shadow-xs"
                : "border-transparent text-muted hover:text-ink"
            }`}
          >
            📷 Scan QR Code
          </button>
          <button
            type="button"
            onClick={() => setTab("upi")}
            className={`flex-1 py-3 text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2 border-b-2 transition-all ${
              tab === "upi"
                ? "border-blue-600 text-blue-600 bg-white shadow-xs"
                : "border-transparent text-muted hover:text-ink"
            }`}
          >
            📱 UPI Apps
          </button>
          <button
            type="button"
            onClick={() => setTab("card")}
            className={`flex-1 py-3 text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2 border-b-2 transition-all ${
              tab === "card"
                ? "border-blue-600 text-blue-600 bg-white shadow-xs"
                : "border-transparent text-muted hover:text-ink"
            }`}
          >
            💳 Cards
          </button>
        </div>

        {/* Form Body */}
        <form onSubmit={handlePay} className="p-5 space-y-4">
          {/* TAB 1: QR CODE SCAN & PAY */}
          {tab === "qr" && (
            <div className="text-center space-y-3">
              <p className="text-xs font-semibold text-ink uppercase tracking-wider">
                Scan QR Code with any UPI App
              </p>

              {/* Dynamic QR Code */}
              <div className="inline-block p-3 bg-white border-2 border-blue-500/30 rounded-xl shadow-md relative group">
                <img
                  src={qrCodeUrl}
                  alt="UPI Payment QR Code"
                  className="w-48 h-48 mx-auto object-contain"
                />
                <div className="mt-2 font-mono text-[11px] font-bold text-blue-700 bg-blue-50 py-1 px-2 rounded">
                  Amount: {formatCurrency(amount)}
                </div>
              </div>

              {/* Supported UPI Apps Badges */}
              <div>
                <p className="text-[11px] text-muted font-medium mb-2">Supported Apps:</p>
                <div className="flex items-center justify-center gap-2 flex-wrap text-xs font-bold">
                  <span className="px-2.5 py-1 bg-blue-50 text-blue-700 border border-blue-200 rounded-md">
                    🟢 Google Pay
                  </span>
                  <span className="px-2.5 py-1 bg-purple-50 text-purple-700 border border-purple-200 rounded-md">
                    🟣 PhonePe
                  </span>
                  <span className="px-2.5 py-1 bg-cyan-50 text-cyan-700 border border-cyan-200 rounded-md">
                    🔵 Paytm
                  </span>
                  <span className="px-2.5 py-1 bg-amber-50 text-amber-700 border border-amber-200 rounded-md">
                    📱 BHIM UPI
                  </span>
                </div>
              </div>

              <div className="pt-2">
                <Button
                  type="submit"
                  className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-3 text-sm shadow-md"
                  isLoading={isLoading}
                >
                  ✓ I Have Scanned & Paid {formatCurrency(amount)}
                </Button>
              </div>
            </div>
          )}

          {/* TAB 2: DIRECT UPI APPS & VPA */}
          {tab === "upi" && (
            <div className="space-y-4">
              <div>
                <label className="text-xs font-bold uppercase text-muted tracking-wider block mb-2">
                  Select Your UPI App
                </label>
                <div className="grid grid-cols-2 gap-2">
                  {[
                    { name: "Google Pay", handle: "user@okaxis", color: "border-blue-300 text-blue-700 bg-blue-50/50" },
                    { name: "PhonePe", handle: "user@ybl", color: "border-purple-300 text-purple-700 bg-purple-50/50" },
                    { name: "Paytm", handle: "user@paytm", color: "border-cyan-300 text-cyan-700 bg-cyan-50/50" },
                    { name: "BHIM UPI", handle: "user@upi", color: "border-amber-300 text-amber-700 bg-amber-50/50" },
                  ].map((app) => (
                    <button
                      type="button"
                      key={app.name}
                      onClick={() => {
                        setSelectedApp(app.name);
                        setUpiId(app.handle);
                      }}
                      className={`text-xs p-2.5 font-bold border rounded-lg flex items-center justify-between transition-all ${
                        selectedApp === app.name
                          ? "border-blue-600 bg-blue-600 text-white shadow-sm"
                          : `${app.color} hover:border-blue-400`
                      }`}
                    >
                      <span>{app.name}</span>
                      {selectedApp === app.name && <FiCheck size={14} />}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="text-xs font-semibold uppercase text-muted tracking-wider block mb-1">
                  Enter VPA / UPI ID
                </label>
                <input
                  type="text"
                  value={upiId}
                  onChange={(e) => setUpiId(e.target.value)}
                  placeholder="e.g. mobileNumber@upi or success@razorpay"
                  className="input-field text-sm font-mono tracking-wide"
                />
                <p className="text-[11px] text-muted mt-1">
                  Enter your UPI ID (e.g. 9876543210@paytm, name@okicici, or success@razorpay)
                </p>
              </div>

              <div className="pt-1">
                <Button
                  type="submit"
                  className="w-full bg-[#0c2340] hover:bg-[#08172b] py-3.5 text-sm font-bold shadow-md"
                  isLoading={isLoading}
                >
                  Pay {formatCurrency(amount)} via UPI
                </Button>
              </div>
            </div>
          )}

          {/* TAB 3: CARDS */}
          {tab === "card" && (
            <div className="space-y-3">
              <div>
                <label className="text-xs font-semibold uppercase text-muted tracking-wider block mb-1">
                  Card Number
                </label>
                <input
                  type="text"
                  value={cardNumber}
                  onChange={(e) => setCardNumber(e.target.value)}
                  placeholder="4111 1111 1111 1111"
                  className="input-field font-mono text-sm tracking-widest"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-xs font-semibold uppercase text-muted tracking-wider block mb-1">
                    Expiry (MM/YY)
                  </label>
                  <input
                    type="text"
                    value={cardExpiry}
                    onChange={(e) => setCardExpiry(e.target.value)}
                    placeholder="12/28"
                    className="input-field text-sm font-mono"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold uppercase text-muted tracking-wider block mb-1">
                    CVV
                  </label>
                  <input
                    type="password"
                    maxLength={4}
                    value={cardCvv}
                    onChange={(e) => setCardCvv(e.target.value)}
                    placeholder="123"
                    className="input-field text-sm font-mono"
                  />
                </div>
              </div>

              <div>
                <label className="text-xs font-semibold uppercase text-muted tracking-wider block mb-1">
                  Cardholder Name
                </label>
                <input
                  type="text"
                  value={cardHolder}
                  onChange={(e) => setCardHolder(e.target.value)}
                  placeholder="Name on card"
                  className="input-field text-sm"
                />
              </div>

              <div className="pt-2">
                <Button
                  type="submit"
                  className="w-full bg-[#0c2340] hover:bg-[#08172b] py-3 text-sm font-bold"
                  isLoading={isLoading}
                >
                  Pay {formatCurrency(amount)} with Card
                </Button>
              </div>
            </div>
          )}

          {/* Trigger Standard Razorpay Modal Option */}
          <div className="border-t border-line pt-3 flex items-center justify-between">
            <button
              type="button"
              onClick={handleTriggerRazorpaySdk}
              className="text-xs text-blue-600 font-semibold hover:underline flex items-center gap-1"
            >
              Open Standard Razorpay Popup →
            </button>
            <div className="flex items-center gap-1 text-[11px] text-muted font-medium">
              <FiShield className="text-green-600" size={13} />
              <span>256-bit Encrypted</span>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};

// ═════════════════════════════════════════════════════════════════════════
//  SUB-COMPONENTS
// ═════════════════════════════════════════════════════════════════════════

const Row = ({ label, value, accent }) => (
  <div className="flex items-center justify-between">
    <span className="text-muted">{label}</span>
    <span className={accent ? "text-green-600 font-medium" : ""}>{value}</span>
  </div>
);

// ── Step 1: Address ──────────────────────────────────────────────────────
const AddressStep = ({ addresses, selected, loading, actionLoading, showAddForm, setShowAddForm, onSelect, onDelete, onAdd }) => {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm();

  const submitNewAddress = (data) => {
    onAdd(data);
    reset();
  };

  if (loading) return <Loader />;

  return (
    <div>
      <h2 className="font-bold text-xl mb-4 flex items-center gap-2">
        <FiMapPin /> Select Shipping Address
      </h2>

      {addresses.length === 0 && !showAddForm && (
        <div className="text-center py-10 bg-ink/[0.02] border border-dashed border-line">
          <FiMapPin className="mx-auto text-3xl text-muted mb-3" />
          <p className="text-muted mb-4">No saved addresses. Add one to continue.</p>
          <Button size="sm" onClick={() => setShowAddForm(true)} icon={FiPlus}>
            Add Address
          </Button>
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {addresses.map((addr) => (
          <div
            key={addr._id}
            onClick={() => onSelect(addr._id)}
            className={`relative border p-4 cursor-pointer transition-all duration-200 group ${
              selected?._id === addr._id
                ? "border-ink bg-ink/[0.02] ring-1 ring-ink"
                : "border-line hover:border-ink/40"
            }`}
          >
            {selected?._id === addr._id && (
              <div className="absolute top-2 right-2 h-6 w-6 bg-ink text-white flex items-center justify-center">
                <FiCheck size={14} />
              </div>
            )}
            <div className="flex items-center gap-2 mb-2">
              <span className="text-xs font-semibold uppercase tracking-wider bg-ink/5 px-2 py-0.5">
                {addr.addressType || "home"}
              </span>
              {addr.isDefault && (
                <span className="text-xs font-medium text-green-700 bg-green-50 px-2 py-0.5">Default</span>
              )}
            </div>
            <p className="font-semibold">{addr.fullName}</p>
            <p className="text-sm text-muted mt-1">
              {addr.addressLine1}{addr.addressLine2 ? `, ${addr.addressLine2}` : ""}
            </p>
            <p className="text-sm text-muted">
              {addr.city}, {addr.state} — {addr.postalCode}
            </p>
            <p className="text-sm text-muted">{addr.phone}</p>
            <button
              onClick={(e) => { e.stopPropagation(); onDelete(addr._id); }}
              className="absolute bottom-3 right-3 text-muted hover:text-red-600 opacity-0 group-hover:opacity-100 transition-opacity"
              title="Delete"
            >
              <FiTrash2 size={14} />
            </button>
          </div>
        ))}
      </div>

      {addresses.length > 0 && !showAddForm && (
        <button
          onClick={() => setShowAddForm(true)}
          className="mt-4 flex items-center gap-2 text-sm font-medium text-ink hover:text-accent transition-colors"
        >
          <FiPlus /> Add New Address
        </button>
      )}

      {showAddForm && (
        <form onSubmit={handleSubmit(submitNewAddress)} className="mt-6 border border-line p-6 space-y-4">
          <h3 className="font-bold text-lg">New Address</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Input label="Full Name" {...register("fullName", { required: required("Full name") })} error={errors.fullName?.message} />
            <Input label="Phone" {...register("phone", { required: required("Phone"), pattern: phonePattern })} error={errors.phone?.message} />
            <Input label="Address Line 1" className="sm:col-span-2" {...register("addressLine1", { required: required("Address") })} error={errors.addressLine1?.message} />
            <Input label="Address Line 2 (Optional)" {...register("addressLine2")} />
            <Input label="Landmark (Optional)" {...register("landmark")} />
            <Input label="City" {...register("city", { required: required("City") })} error={errors.city?.message} />
            <Input label="State" {...register("state", { required: required("State") })} error={errors.state?.message} />
            <Input label="Postal Code" {...register("postalCode", { required: required("Postal code"), pattern: { value: /^[0-9]{6}$/, message: "Must be 6 digits" } })} error={errors.postalCode?.message} />
          </div>
          <div className="flex gap-3 mt-4">
            <Button type="submit" size="sm" isLoading={actionLoading}>Save Address</Button>
            <Button type="button" variant="outline" size="sm" onClick={() => setShowAddForm(false)}>Cancel</Button>
          </div>
        </form>
      )}
    </div>
  );
};

// ── Step 2: Shipping ─────────────────────────────────────────────────────
const ShippingStep = ({ rates, selected, onChange }) => (
  <div>
    <h2 className="font-bold text-xl mb-4 flex items-center gap-2">
      <FiTruck /> Shipping Method
    </h2>
    <div className="space-y-3">
      {(rates.length > 0 ? rates : [
        { method: "standard", label: "Standard Delivery", duration: "5-7 business days", price: 0, freeAbove: 999 },
        { method: "express",  label: "Express Delivery",  duration: "2-3 business days", price: 149 },
        { method: "overnight",label: "Overnight Delivery", duration: "Next business day", price: 299 },
      ]).map((rate) => (
        <label
          key={rate.method}
          className={`flex items-center justify-between border p-4 cursor-pointer transition-all duration-200 ${
            selected === rate.method ? "border-ink ring-1 ring-ink bg-ink/[0.02]" : "border-line hover:border-ink/40"
          }`}
        >
          <div className="flex items-center gap-3">
            <input
              type="radio"
              name="shipping"
              value={rate.method}
              checked={selected === rate.method}
              onChange={() => onChange(rate.method)}
              className="accent-ink"
            />
            <div>
              <p className="font-semibold">{rate.label}</p>
              <p className="text-sm text-muted">{rate.duration}</p>
            </div>
          </div>
          <span className="font-bold">
            {rate.price === 0 ? (
              <span className="text-green-600">FREE</span>
            ) : (
              formatCurrency(rate.price)
            )}
          </span>
        </label>
      ))}
    </div>
  </div>
);

// ── Step 3: Coupon ───────────────────────────────────────────────────────
const CouponStep = ({ couponInput, setCouponInput, couponApplied, onApply, onRemove, validating, availableCoupons = [] }) => {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="font-bold text-xl mb-1 flex items-center gap-2 text-white">
          <FiTag className="text-purple-400" /> Apply Promo Coupon
        </h2>
        <p className="text-sm text-slate-400">
          Select from available saved store coupons or enter a promo code manually.
        </p>
      </div>

      {couponApplied ? (
        <div className="bg-emerald-950/80 border border-emerald-500/40 p-5 rounded-xl flex items-center justify-between shadow-lg animate-fade-in">
          <div>
            <p className="font-bold text-emerald-400 flex items-center gap-2 text-base">
              <FiCheck size={18} /> Coupon "{couponApplied.code}" Applied Successfully! 🎉
            </p>
            <p className="text-sm text-emerald-300 mt-1">
              {couponApplied.discountType === "percentage"
                ? `${couponApplied.discountValue}% OFF discount applied`
                : couponApplied.discountType === "flat"
                ? `Flat ${formatCurrency(couponApplied.discountValue)} OFF discount applied`
                : couponApplied.discountType === "free_shipping"
                ? `Free Delivery applied to your order`
                : `Special offer applied to your order`}
            </p>
          </div>
          <Button variant="ghost" size="sm" onClick={onRemove} className="text-rose-400 hover:text-rose-300 font-bold hover:bg-rose-950/40">
            Remove
          </Button>
        </div>
      ) : (
        <div className="space-y-6">
          {/* Manual Coupon Input Box */}
          <div className="space-y-2">
            <label className="text-xs font-bold uppercase tracking-wider text-slate-300 block">
              Enter Promo Code
            </label>

            <div className="flex gap-3">
              <input
                type="text"
                value={couponInput}
                onChange={(e) => setCouponInput(e.target.value.toUpperCase())}
                placeholder="ENTER PROMO CODE (E.G. SAVE90%)"
                className="input-field flex-1 font-mono tracking-wider font-bold uppercase text-sm bg-slate-900/90 border-slate-700 text-white placeholder-slate-500 focus:border-purple-500"
                onKeyDown={(e) => e.key === "Enter" && onApply()}
              />
              <Button onClick={() => onApply()} isLoading={validating} size="md" className="bg-purple-600 hover:bg-purple-500 text-white font-bold px-6 shadow-md shadow-purple-600/20">
                Apply Code
              </Button>
            </div>
          </div>

          {/* Real-time Fetched Available Coupons Cards Grid */}
          {availableCoupons && availableCoupons.length > 0 && (
            <div className="space-y-3 pt-2 border-t border-slate-800">
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-300 flex items-center gap-1.5">
                <FiTag className="text-amber-400" /> Available Store Coupons ({availableCoupons.length})
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {availableCoupons.map((c) => (
                  <div
                    key={c._id || c.code}
                    className="bg-slate-900/90 border border-slate-800 hover:border-purple-500/50 p-4 rounded-xl flex flex-col justify-between transition-all shadow-md space-y-3 relative group"
                  >
                    <div className="space-y-2">
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-mono font-bold text-xs bg-slate-950 border border-dashed border-purple-500/50 px-2.5 py-1 text-purple-300 tracking-wider rounded">
                          {c.code}
                        </span>
                        <span className="text-[10px] font-extrabold uppercase tracking-wider bg-emerald-950/80 text-emerald-400 border border-emerald-500/40 px-2.5 py-1 rounded">
                          {c.discountType === "percentage"
                            ? `${c.discountValue}% OFF`
                            : c.discountType === "flat"
                            ? `₹${c.discountValue} FLAT`
                            : c.discountType === "free_shipping"
                            ? "FREE SHIPPING"
                            : "PROMO DEAL"}
                        </span>
                      </div>

                      <p className="text-xs font-semibold text-slate-200 leading-snug">{c.description || `${c.code} Promo Code`}</p>

                      {c.minimumPurchase > 0 && (
                        <p className="text-[11px] text-slate-400 font-mono">
                          Valid on orders above {formatCurrency(c.minimumPurchase)}
                        </p>
                      )}
                    </div>

                    <button
                      type="button"
                      onClick={() => {
                        setCouponInput(c.code);
                        onApply(c.code);
                      }}
                      className="w-full py-2.5 px-3 bg-purple-600/90 hover:bg-purple-500 text-white text-xs font-bold uppercase tracking-wider rounded-lg transition-all shadow-sm flex items-center justify-center gap-1.5"
                    >
                      Apply Coupon
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

// ── Step 4: Payment Method ───────────────────────────────────────────────
const PaymentStep = ({
  selected,
  onChange,
  paymentSettings,
  useWallet,
  setUseWallet,
  walletBalance,
  walletApplied,
  finalPayable,
  defaultSavedPayment,
  savedPaymentMethods,
}) => {
  const isRazorpayActive = paymentSettings ? paymentSettings.razorpayEnabled !== false : true;
  const isCodActive = paymentSettings ? paymentSettings.enableCOD !== false : true;
  const codCharges = paymentSettings?.codCharges || 0;

  const methods = [];
  if (isRazorpayActive) {
    methods.push({
      id: "card",
      label: "Razorpay (Card, UPI, Net Banking, Wallets)",
      description: "Pay securely using Razorpay online gateway",
      icon: "💳",
    });
  }
  if (isCodActive) {
    methods.push({
      id: "cod",
      label: "Cash on Delivery (COD)",
      description: codCharges > 0
        ? `Pay with cash on delivery (+ ${formatCurrency(codCharges)} handling fee)`
        : "Pay with cash when your order is delivered to your doorstep",
      icon: "🏠",
    });
  }

  if (methods.length === 0) {
    methods.push({
      id: "card",
      label: "Razorpay Online Payment",
      description: "Pay securely online",
      icon: "💳",
    });
  }

  return (
    <div className="space-y-6">
      {/* ── User Saved Default Payment Method Banner ── */}
      {defaultSavedPayment && (
        <div className="bg-gradient-to-r from-blue-50/90 to-indigo-50/90 border border-blue-200 p-4.5 rounded-xl shadow-xs space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-blue-900 flex items-center gap-1.5">
              ⭐ Saved Default Payment Method
            </span>
            <span className="px-2.5 py-0.5 bg-blue-600 text-white text-[10px] font-extrabold uppercase rounded-full tracking-wider shadow-2xs">
              Default Saved Method
            </span>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-1 border-t border-blue-100/80">
            <div className="flex items-center gap-3">
              <div className="h-11 w-11 bg-white border border-blue-200 rounded-xl flex items-center justify-center text-2xl shadow-2xs shrink-0">
                {defaultSavedPayment.type === "upi" ? "📱" : defaultSavedPayment.type === "cod" ? "🏠" : "💳"}
              </div>
              <div>
                <p className="font-bold text-sm text-ink flex items-center gap-2">
                  {defaultSavedPayment.type === "card"
                    ? `${defaultSavedPayment.cardBrand || "Card"} ending in •••• ${defaultSavedPayment.last4 || "4242"}`
                    : defaultSavedPayment.type === "upi"
                    ? `UPI ID: ${defaultSavedPayment.upiId}`
                    : "Cash on Delivery (Default)"}
                </p>
                <p className="text-xs text-muted">
                  {defaultSavedPayment.type === "card"
                    ? `Exp: ${defaultSavedPayment.expiryMonth || "12"}/${defaultSavedPayment.expiryYear ? defaultSavedPayment.expiryYear.slice(-2) : "28"}${defaultSavedPayment.cardHolderName ? ` • ${defaultSavedPayment.cardHolderName}` : ""}`
                    : defaultSavedPayment.type === "upi"
                    ? "Verified UPI VPA Handle"
                    : "Standard Cash Payment"}
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => {
                const targetMethod = defaultSavedPayment.type === "cod" ? "cod" : "card";
                onChange(targetMethod);
                toast.success("Default saved payment method applied! 💳");
              }}
              className="px-4 py-2 bg-blue-600 hover:bg-blue-700 active:bg-blue-800 text-white text-xs font-bold rounded-lg transition-colors shadow-xs flex items-center justify-center gap-1.5 shrink-0"
            >
              Apply Saved Default
            </button>
          </div>
        </div>
      )}
      {/* ── Flipkart Style E-Wallet Redemption Section ── */}
      <div>
        <h2 className="font-bold text-xl mb-3 flex items-center gap-2">
          💳 E-Wallet & Store Balance
        </h2>

        <div
          className={`p-4 border rounded-xl transition-all ${
            useWallet
              ? "bg-emerald-50/70 border-emerald-500 ring-1 ring-emerald-500 shadow-sm"
              : "bg-paper border-line hover:border-ink/40"
          }`}
        >
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <label className="flex items-start sm:items-center gap-3 cursor-pointer select-none">
              <input
                type="checkbox"
                checked={useWallet}
                onChange={(e) => setUseWallet(e.target.checked)}
                disabled={walletBalance <= 0}
                className="w-4 h-4 mt-0.5 sm:mt-0 rounded text-emerald-600 focus:ring-emerald-500 border-line accent-emerald-600 cursor-pointer disabled:cursor-not-allowed"
              />
              <div>
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="font-bold text-sm text-ink">Use Monolith E-Wallet Balance</span>
                  <span className="px-2 py-0.5 bg-emerald-100 text-emerald-800 text-[11px] font-bold rounded-full">
                    Available: {formatCurrency(walletBalance)}
                  </span>
                </div>
                <p className="text-xs text-muted mt-0.5">
                  {walletBalance > 0
                    ? useWallet
                      ? `${formatCurrency(walletApplied)} will be deducted from your e-wallet balance.`
                      : "Check this box to apply available e-wallet balance to your order."
                    : "Your e-wallet balance is ₹0. Earn cashback or redeem gift cards to add funds."}
                </p>
              </div>
            </label>

            {useWallet && walletApplied > 0 && (
              <span className="text-xs font-bold text-emerald-700 bg-emerald-100 border border-emerald-300 px-3 py-1.5 rounded-lg shrink-0 text-center">
                - {formatCurrency(walletApplied)} Applied
              </span>
            )}
          </div>
        </div>
      </div>

      {/* ── Payment Gateway / COD Section ── */}
      <div>
        <h2 className="font-bold text-xl mb-3 flex items-center gap-2">
          <FiCreditCard /> {useWallet && finalPayable === 0 ? "100% Paid via E-Wallet" : "Payment Method for Remaining Amount"}
        </h2>

        {useWallet && finalPayable === 0 ? (
          <div className="bg-emerald-50 border border-emerald-200 p-5 rounded-xl text-emerald-800 space-y-1">
            <p className="font-bold text-sm flex items-center gap-2">
              🎉 Full Order Covered by Monolith E-Wallet!
            </p>
            <p className="text-xs text-emerald-700">
              No additional credit card or COD payment required. Click "Place Order via E-Wallet" to complete checkout instantly.
            </p>
          </div>
        ) : (
          <div className="space-y-3">
            {methods.map((m) => (
              <label
                key={m.id}
                className={`flex items-center gap-4 border p-4 cursor-pointer transition-all duration-200 ${
                  selected === m.id ? "border-ink ring-1 ring-ink bg-ink/[0.02]" : "border-line hover:border-ink/40"
                }`}
              >
                <input
                  type="radio"
                  name="paymentMethod"
                  value={m.id}
                  checked={selected === m.id}
                  onChange={() => onChange(m.id)}
                  className="accent-ink"
                />
                <span className="text-2xl">{m.icon}</span>
                <div>
                  <p className="font-semibold">{m.label}</p>
                  <p className="text-sm text-muted">{m.description}</p>
                </div>
              </label>
            ))}
          </div>
        )}
      </div>
      <p className="text-xs text-muted mt-4 flex items-center gap-1">
        🔒 All transactions are secured with 256-bit SSL encryption
      </p>
    </div>
  );
};

// ── Step 5: Review ───────────────────────────────────────────────────────
const ReviewStep = ({ items, address, shipping, paymentMethod, coupon, summary }) => (
  <div className="space-y-6">
    <h2 className="font-bold text-xl mb-2 flex items-center gap-2">
      <FiShoppingBag /> Review Your Order
    </h2>

    {/* Address */}
    <div className="border border-line p-4">
      <p className="label-caps mb-2">Shipping Address</p>
      <p className="font-semibold">{address?.fullName}</p>
      <p className="text-sm text-muted">
        {address?.addressLine1}{address?.addressLine2 ? `, ${address.addressLine2}` : ""}
      </p>
      <p className="text-sm text-muted">
        {address?.city}, {address?.state} — {address?.postalCode}
      </p>
      <p className="text-sm text-muted">{address?.phone}</p>
    </div>

    {/* Shipping & Payment */}
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
      <div className="border border-line p-4">
        <p className="label-caps mb-1">Shipping Method</p>
        <p className="font-semibold capitalize">{shipping} Delivery</p>
      </div>
      <div className="border border-line p-4">
        <p className="label-caps mb-1">Payment Method</p>
        <p className="font-semibold">{paymentMethod === "cod" ? "Cash on Delivery" : "Razorpay (Online)"}</p>
      </div>
    </div>

    {/* Coupon */}
    {coupon && (
      <div className="bg-green-50 border border-green-200 p-3 text-sm text-green-800">
        Coupon <strong>{coupon.code}</strong> applied — you save {formatCurrency(summary?.couponDiscount || 0)}
      </div>
    )}

    {/* Items */}
    <div>
      <p className="label-caps mb-3">Items ({items.length})</p>
      <div className="space-y-3">
        {items.map((item) => (
          <div key={item._id} className="flex items-center gap-4 border border-line p-3">
            <img
              src={item.image || "/placeholder-product.svg"}
              alt={item.name}
              className="h-16 w-16 object-cover bg-ink/5"
            />
            <div className="flex-1 min-w-0">
              <p className="font-medium line-clamp-1">{item.name}</p>
              {item.selectedVariant && (
                <p className="text-xs text-muted">{item.selectedVariant}</p>
              )}
              <p className="text-sm text-muted">Qty: {item.quantity}</p>
            </div>
            <p className="font-bold shrink-0">
              {formatCurrency((item.discountPrice > 0 ? item.discountPrice : item.price) * item.quantity)}
            </p>
          </div>
        ))}
      </div>
    </div>
  </div>
);

export default CheckoutPage;
