import { memo } from "react";
import { Link } from "react-router-dom";
import { FiShoppingCart, FiTruck, FiCalendar, FiTag, FiChevronRight, FiShield, FiGift } from "react-icons/fi";
import { formatCurrency, formatDate } from "../../utils/formatters";

const CartSummary = memo(({
  subtotal = 0,
  discount = 0,
  couponDiscount = 0,
  couponCode = null,
  shippingCharge = 0,
  tax = 0,
  total = 0,
  estimatedDelivery = null,
  itemCount = 0,
  onCheckout,
  checkoutDisabled = false,
}) => {
  const totalSavings = discount + couponDiscount;

  return (
    <div className="rounded-2xl overflow-hidden sticky top-24 border border-gray-200 shadow-xl shadow-gray-200/60">
      {/* Header */}
      <div className="bg-gradient-to-br from-violet-600 to-purple-700 px-6 py-5">
        <h2 className="text-lg font-bold text-white tracking-tight">Order Summary</h2>
        <p className="text-xs text-white/70 mt-0.5">{itemCount} {itemCount === 1 ? "item" : "items"} in your cart</p>
      </div>

      <div className="bg-white px-6 pb-6 space-y-5">
        {/* Line items */}
        <div className="pt-5 space-y-3 text-sm">
          <div className="flex justify-between">
            <span className="text-gray-500">Subtotal</span>
            <span className="text-gray-900 font-semibold">{formatCurrency(subtotal)}</span>
          </div>

          {discount > 0 && (
            <div className="flex justify-between text-emerald-600">
              <span className="flex items-center gap-1.5">
                <FiGift size={12} />
                Product Discount
              </span>
              <span className="font-semibold">-{formatCurrency(discount)}</span>
            </div>
          )}

          {couponDiscount > 0 && (
            <div className="flex justify-between text-violet-600">
              <span className="flex items-center gap-1.5">
                <FiTag size={12} />
                Coupon {couponCode && (
                  <code className="text-[10px] bg-violet-100 border border-violet-200 text-violet-700 px-1.5 py-0.5 rounded font-mono">
                    {couponCode}
                  </code>
                )}
              </span>
              <span className="font-semibold">-{formatCurrency(couponDiscount)}</span>
            </div>
          )}

          <div className="flex justify-between">
            <span className="flex items-center gap-1.5 text-gray-500">
              <FiTruck size={12} />
              Shipping
            </span>
            <span className={`font-semibold ${shippingCharge === 0 ? "text-emerald-600" : "text-gray-900"}`}>
              {shippingCharge === 0 ? "FREE" : formatCurrency(shippingCharge)}
            </span>
          </div>

          <div className="flex justify-between text-gray-400 text-xs">
            <span>GST (18%)</span>
            <span className="text-gray-600">{formatCurrency(tax)}</span>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-gray-100" />

        {/* Total */}
        <div className="flex justify-between items-center">
          <span className="font-bold text-gray-900 text-base">Grand Total</span>
          <span className="font-black text-gray-900 text-2xl">{formatCurrency(total)}</span>
        </div>

        {/* Savings Badge */}
        {totalSavings > 0 && (
          <div className="bg-gradient-to-r from-emerald-50 to-green-50 border border-emerald-200 rounded-xl px-4 py-3 flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-emerald-100 flex items-center justify-center shrink-0">
              <FiGift className="text-emerald-600" size={15} />
            </div>
            <div>
              <p className="text-xs font-bold text-emerald-700">You're saving {formatCurrency(totalSavings)}!</p>
              <p className="text-[10px] text-emerald-500 mt-0.5">Great deal on this order</p>
            </div>
          </div>
        )}

        {/* Estimated delivery */}
        {estimatedDelivery && (
          <div className="flex items-center gap-3 bg-blue-50 border border-blue-100 rounded-xl px-4 py-3">
            <FiCalendar className="text-blue-500 shrink-0" size={15} />
            <div>
              <p className="text-xs text-gray-500">Estimated delivery</p>
              <p className="text-xs font-bold text-blue-700">
                {formatDate(estimatedDelivery, { weekday: "short", month: "short", day: "numeric" })}
              </p>
            </div>
          </div>
        )}

        {/* CTA Button */}
        {onCheckout ? (
          <button
            id="cart-checkout-btn"
            onClick={onCheckout}
            disabled={checkoutDisabled}
            className="w-full py-4 rounded-xl bg-gradient-to-r from-violet-600 to-purple-600 hover:from-violet-500 hover:to-purple-500 active:scale-[0.98] text-white font-bold flex items-center justify-center gap-2.5 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed shadow-lg shadow-violet-300 group/btn text-base"
          >
            <FiShoppingCart size={18} />
            Proceed to Checkout
            <FiChevronRight size={16} className="group-hover/btn:translate-x-0.5 transition-transform" />
          </button>
        ) : (
          <Link
            to="/checkout"
            id="cart-checkout-link"
            className="w-full py-4 rounded-xl bg-gradient-to-r from-violet-600 to-purple-600 hover:from-violet-500 hover:to-purple-500 text-white font-bold flex items-center justify-center gap-2.5 transition-all duration-200 shadow-lg shadow-violet-300 text-base"
          >
            <FiShoppingCart size={18} />
            Proceed to Checkout
          </Link>
        )}

        {/* Trust signals */}
        <div className="flex items-center justify-center gap-1.5 text-gray-400 text-[10px]">
          <FiShield size={10} />
          <span>256-bit SSL encryption · Secure checkout</span>
        </div>
      </div>
    </div>
  );
});

CartSummary.displayName = "CartSummary";
export default CartSummary;
