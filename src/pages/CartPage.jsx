import { useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { FiShoppingBag, FiArrowLeft, FiRefreshCw, FiShoppingCart } from "react-icons/fi";
import { motion, AnimatePresence } from "framer-motion";
import { useCart } from "../hooks/useCart";
import { useWishlist } from "../hooks/useWishlist";
import { useSelector } from "react-redux";
import SEO from "../components/common/SEO";
import Breadcrumb from "../components/ui/Breadcrumb";
import EmptyState from "../components/common/EmptyState";
import CartItem from "../components/cart/CartItem";
import CartSummary from "../components/cart/CartSummary";
import CouponBox from "../components/cart/CouponBox";
import ShippingSelector from "../components/cart/ShippingSelector";
import SavedForLater from "../components/cart/SavedForLater";
import { CartPageSkeleton } from "../components/common/SkeletonLoader";
import { formatCurrency } from "../utils/formatters";

const listVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.07 } },
};

const itemVariants = {
  hidden: { opacity: 0, x: -24, scale: 0.97 },
  visible: {
    opacity: 1,
    x: 0,
    scale: 1,
    transition: { duration: 0.38, ease: [0.22, 1, 0.36, 1] },
  },
  exit: {
    opacity: 0,
    x: 40,
    scale: 0.94,
    transition: { duration: 0.25, ease: "easeIn" },
  },
};

const CartPage = () => {
  const navigate = useNavigate();
  const isLoggedIn = useSelector((s) => s.auth.isAuthenticated);

  const {
    cart,
    items,
    savedForLater,
    count,
    loading,
    actionLoading,
    subtotal,
    discount,
    couponDiscount,
    shippingCharge,
    shippingMethod,
    tax,
    total,
    coupon,
    estimatedDelivery,
    shippingOptions,
    loadCart,
    remove,
    setQuantity,
    saveLater,
    moveToBag,
    setShipping,
    empty,
  } = useCart();

  const { toggle: toggleWishlist } = useWishlist();

  useEffect(() => {
    if (isLoggedIn) loadCart();
  }, [isLoggedIn, loadCart]);

  const handleMoveToWishlist = (item) => {
    toggleWishlist({
      _id: item.product || item.productId,
      name: item.name,
      price: item.price,
      discountPrice: item.discountPrice,
      thumbnail: { url: item.image },
      stock: item.stock,
    });
    remove(item._id);
  };

  const handleCheckout = () => {
    if (!isLoggedIn) {
      navigate("/login?redirect=/checkout");
      return;
    }
    navigate("/checkout");
  };

  if (loading) {
    return (
      <div
        className="min-h-screen"
        style={{ background: "linear-gradient(135deg, #0f0f1a 0%, #12122a 40%, #1a0f2e 70%, #0a0a14 100%)" }}
      >
        <div className="container-app py-8">
          <CartPageSkeleton />
        </div>
      </div>
    );
  }

  return (
    <div
      className="min-h-screen"
      style={{ background: "linear-gradient(135deg, #0f0f1a 0%, #12122a 40%, #1a0f2e 70%, #0a0a14 100%)" }}
    >
      <SEO title="Your Cart — MONOLITH" description="Review your cart, apply coupons, and proceed to checkout." />

      {/* Page header */}
      <div style={{ background: "rgba(255,255,255,0.03)", borderBottom: "1px solid rgba(255,255,255,0.08)" }}>
        <div className="container-app py-6">
          <Breadcrumb items={[{ label: "Cart", to: "/cart" }]} />
          <motion.div
            initial={{ opacity: 0, y: -14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.42, ease: "easeOut" }}
            className="flex items-center justify-between mt-4"
          >
            <div>
              <h1 className="text-3xl sm:text-4xl font-black font-display text-white leading-none flex items-center gap-3">
                <span
                  className="w-10 h-10 rounded-xl flex items-center justify-center"
                  style={{ background: "rgba(139,92,246,0.2)", border: "1px solid rgba(139,92,246,0.4)" }}
                >
                  <FiShoppingCart className="text-violet-400" size={20} />
                </span>
                Your Cart
                {count > 0 && (
                  <motion.span
                    key={count}
                    initial={{ scale: 0.7, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ type: "spring", stiffness: 400, damping: 18 }}
                    className="ml-1 text-sm font-normal align-middle px-2.5 py-0.5 rounded-full"
                    style={{ background: "rgba(139,92,246,0.2)", color: "rgba(167,139,250,1)", border: "1px solid rgba(139,92,246,0.35)" }}
                  >
                    {count} {count === 1 ? "item" : "items"}
                  </motion.span>
                )}
              </h1>
              {subtotal > 0 && (
                <p className="text-white/50 text-sm mt-1">
                  Subtotal: <span className="text-white/80 font-semibold">{formatCurrency(subtotal)}</span>
                </p>
              )}
            </div>
            {items.length > 0 && (
              <button
                onClick={empty}
                className="flex items-center gap-1.5 text-xs transition-colors px-3 py-2 rounded-lg font-medium"
                style={{ color: "rgba(255,255,255,0.4)", border: "1px solid rgba(255,255,255,0.12)" }}
                onMouseEnter={(e) => { e.currentTarget.style.color = "rgba(248,113,113,1)"; e.currentTarget.style.borderColor = "rgba(239,68,68,0.4)"; }}
                onMouseLeave={(e) => { e.currentTarget.style.color = "rgba(255,255,255,0.4)"; e.currentTarget.style.borderColor = "rgba(255,255,255,0.12)"; }}
              >
                <FiRefreshCw size={12} />
                Clear all
              </button>
            )}
          </motion.div>
        </div>
      </div>

      <div className="container-app py-8">
        {items.length === 0 ? (
          <EmptyState
            icon={FiShoppingBag}
            title="Your cart is empty"
            description="Looks like you haven't added anything yet. Explore our collection!"
            actionLabel="Start Shopping"
            actionTo="/products"
          />
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-[1fr_380px] gap-8 items-start">
            {/* ── Left: Cart Items ── */}
            <div className="space-y-4">
              {/* Items list */}
              <motion.div
                className="space-y-3"
                variants={listVariants}
                initial="hidden"
                animate="visible"
              >
                <AnimatePresence mode="popLayout">
                  {items.map((item) => (
                    <motion.div
                      key={item._id || `${item.productId}-${item.selectedVariant}`}
                      variants={itemVariants}
                      exit="exit"
                      layout
                    >
                      <CartItem
                        item={item}
                        onRemove={remove}
                        onSetQuantity={(id, qty) => setQuantity(id, qty)}
                        onSaveLater={isLoggedIn ? saveLater : undefined}
                        onMoveToWishlist={isLoggedIn ? handleMoveToWishlist : undefined}
                        actionLoading={actionLoading}
                      />
                    </motion.div>
                  ))}
                </AnimatePresence>
              </motion.div>

              {/* Shipping selector */}
              {isLoggedIn && cart && shippingOptions.length > 0 && (
                <div
                  className="rounded-2xl p-5"
                  style={{ background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.10)" }}
                >
                  <h3 className="text-sm font-bold text-white mb-4 flex items-center gap-2">
                    <span className="text-base">🚚</span>
                    Delivery Options
                  </h3>
                  <ShippingSelector
                    options={shippingOptions}
                    selected={shippingMethod}
                    onChange={setShipping}
                    subtotal={subtotal - couponDiscount}
                  />
                </div>
              )}

              {/* Coupon */}
              {isLoggedIn && (
                <div
                  className="rounded-2xl p-5"
                  style={{ background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.10)" }}
                >
                  <h3 className="text-sm font-bold text-white mb-4 flex items-center gap-2">
                    <span className="text-base">🏷️</span>
                    Apply Coupon
                  </h3>
                  <CouponBox subtotal={subtotal} />
                </div>
              )}

              {/* Trust badges */}
              <div className="grid grid-cols-3 gap-3">
                {[
                  { icon: "🔒", label: "Secure Payment", sub: "256-bit SSL" },
                  { icon: "🔄", label: "Easy Returns", sub: "30-day policy" },
                  { icon: "🚀", label: "Fast Delivery", sub: "2-5 business days" },
                ].map((badge) => (
                  <div
                    key={badge.label}
                    className="flex flex-col items-center gap-1.5 p-4 rounded-xl text-center"
                    style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)" }}
                  >
                    <span className="text-xl">{badge.icon}</span>
                    <span className="text-xs text-white/80 font-semibold">{badge.label}</span>
                    <span className="text-[10px] text-white/40">{badge.sub}</span>
                  </div>
                ))}
              </div>

              {/* Continue Shopping */}
              <div>
                <Link
                  to="/products"
                  className="inline-flex items-center gap-2 text-sm text-white/50 hover:text-violet-400 transition-colors group font-medium"
                >
                  <FiArrowLeft size={14} className="group-hover:-translate-x-1 transition-transform" />
                  Continue Shopping
                </Link>
              </div>
            </div>

            {/* ── Right: Order Summary ── */}
            <div>
              {isLoggedIn && cart ? (
                <CartSummary
                  subtotal={subtotal}
                  discount={discount}
                  couponDiscount={couponDiscount}
                  couponCode={coupon?.code}
                  shippingCharge={shippingCharge}
                  tax={tax}
                  total={total}
                  estimatedDelivery={estimatedDelivery}
                  itemCount={count}
                  onCheckout={handleCheckout}
                  checkoutDisabled={actionLoading}
                />
              ) : (
                <GuestCartSummary items={items} onCheckout={handleCheckout} />
              )}
            </div>
          </div>
        )}

        {/* Save for Later */}
        {isLoggedIn && savedForLater.length > 0 && (
          <div className="mt-12">
            <SavedForLater
              items={savedForLater}
              onMoveToCart={moveToBag}
              onRemove={(id) => {}}
              actionLoading={actionLoading}
            />
          </div>
        )}
      </div>
    </div>
  );
};

// ─── Guest Cart Summary ───────────────────────
const GuestCartSummary = ({ items, onCheckout }) => {
  const subtotal = items.reduce((sum, item) => {
    const p = item.discountPrice > 0 ? item.discountPrice : item.price;
    return sum + p * item.quantity;
  }, 0);
  const shipping = subtotal >= 999 ? 0 : 49;
  const total = subtotal + shipping;

  return (
    <div className="rounded-2xl overflow-hidden sticky top-24 border border-gray-200 shadow-xl shadow-gray-200/60">
      <div className="bg-gradient-to-br from-violet-600 to-purple-700 px-6 py-5">
        <h2 className="text-lg font-bold text-white">Order Summary</h2>
        <p className="text-xs text-white/70 mt-0.5">Guest checkout</p>
      </div>

      <div className="bg-white px-6 py-5 space-y-5">
        <div className="space-y-3 text-sm">
          <div className="flex justify-between">
            <span className="text-gray-500">Subtotal</span>
            <span className="text-gray-900 font-semibold">{formatCurrency(subtotal)}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-500">Shipping</span>
            <span className={`font-semibold ${shipping === 0 ? "text-emerald-600" : "text-gray-900"}`}>
              {shipping === 0 ? "FREE" : `₹${shipping}`}
            </span>
          </div>
        </div>

        <div className="border-t border-gray-100 pt-4 flex justify-between items-center">
          <span className="font-bold text-gray-900 text-base">Total</span>
          <span className="font-black text-gray-900 text-2xl">{formatCurrency(total)}</span>
        </div>

        <button
          onClick={onCheckout}
          className="w-full py-4 rounded-xl bg-gradient-to-r from-violet-600 to-purple-600 hover:from-violet-500 hover:to-purple-500 active:scale-[0.98] text-white font-bold flex items-center justify-center gap-2 transition-all text-base shadow-lg shadow-violet-300"
        >
          Proceed to Checkout
        </button>

        <p className="text-center text-xs text-gray-400">Login for coupons, free shipping alerts & more</p>
      </div>
    </div>
  );
};

export default CartPage;
