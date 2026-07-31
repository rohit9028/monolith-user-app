import { memo } from "react";
import { Link } from "react-router-dom";
import { FiTrash2, FiBookmark, FiHeart, FiAlertCircle } from "react-icons/fi";
import { formatCurrency, calcDiscountPercent } from "../../utils/formatters";
import QuantitySelector from "./QuantitySelector";

const CartItem = memo(({ item, onRemove, onSetQuantity, onSaveLater, onMoveToWishlist, actionLoading }) => {
  const effectivePrice = item.discountPrice > 0 ? item.discountPrice : item.price;
  const discountPct = calcDiscountPercent(item.price, item.discountPrice);
  const itemTotal = effectivePrice * item.quantity;
  const isLowStock = item.stock > 0 && item.stock <= 5;
  const isOutOfStock = item.stock === 0;

  return (
    <div
      className="group flex gap-4 sm:gap-5 p-5 rounded-2xl transition-all duration-300"
      style={{
        background: "linear-gradient(145deg, rgba(255,255,255,0.06), rgba(255,255,255,0.02))",
        border: "1px solid rgba(255,255,255,0.10)",
        backdropFilter: "blur(12px)",
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.borderColor = "rgba(139,92,246,0.45)";
        e.currentTarget.style.boxShadow = "0 6px 28px rgba(139,92,246,0.15)";
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.borderColor = "rgba(255,255,255,0.10)";
        e.currentTarget.style.boxShadow = "none";
      }}
    >
      {/* Product Image */}
      <Link to={`/products/${item.product || item.productId}`} className="shrink-0">
        <div className="relative w-24 h-24 sm:w-28 sm:h-28 rounded-xl overflow-hidden bg-gray-50 shadow-sm">
          <img
            src={item.image || "/placeholder-product.svg"}
            alt={item.name}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
          />
          {isOutOfStock && (
            <div className="absolute inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center">
              <span className="text-[10px] font-bold text-white tracking-widest uppercase">Out of Stock</span>
            </div>
          )}
          {discountPct > 0 && !isOutOfStock && (
            <div className="absolute top-1.5 left-1.5 bg-gradient-to-r from-emerald-500 to-green-500 text-white text-[10px] font-bold px-1.5 py-0.5 rounded-md shadow">
              -{discountPct}%
            </div>
          )}
        </div>
      </Link>

      {/* Product Info */}
      <div className="flex-1 min-w-0 flex flex-col justify-between gap-2">
        <div className="space-y-1">
          {item.brand && (
            <p className="text-xs text-violet-400 font-bold uppercase tracking-widest">{item.brand}</p>
          )}
          <Link to={`/products/${item.product || item.productId}`}>
            <h3 className="font-semibold text-white text-sm sm:text-base leading-snug hover:text-violet-300 transition-colors line-clamp-2">
              {item.name}
            </h3>
          </Link>

          {/* Variant chips */}
          <div className="flex flex-wrap gap-1.5 pt-0.5">
            {item.selectedVariant && (
              <span
                className="text-xs px-2 py-0.5 rounded-full"
                style={{ background: "rgba(255,255,255,0.08)", color: "rgba(255,255,255,0.6)", border: "1px solid rgba(255,255,255,0.12)" }}
              >{item.selectedVariant}</span>
            )}
            {item.selectedSize && (
              <span
                className="text-xs px-2 py-0.5 rounded-full"
                style={{ background: "rgba(255,255,255,0.08)", color: "rgba(255,255,255,0.6)", border: "1px solid rgba(255,255,255,0.12)" }}
              >Size: {item.selectedSize}</span>
            )}
            {item.selectedColor && (
              <span
                className="text-xs px-2 py-0.5 rounded-full flex items-center gap-1"
                style={{ background: "rgba(255,255,255,0.08)", color: "rgba(255,255,255,0.6)", border: "1px solid rgba(255,255,255,0.12)" }}
              >
                <span className="inline-block w-2.5 h-2.5 rounded-full border border-white/20" style={{ backgroundColor: item.selectedColor }} />
                {item.selectedColor}
              </span>
            )}
          </div>

          {/* Price row */}
          <div className="flex items-baseline gap-2 pt-1">
            <span className="text-lg font-black text-white">{formatCurrency(effectivePrice)}</span>
            {item.discountPrice > 0 && (
              <span className="text-sm text-white/40 line-through">{formatCurrency(item.price)}</span>
            )}
          </div>

          {/* Stock warning */}
          {isLowStock && !isOutOfStock && (
            <p className="flex items-center gap-1.5 text-xs text-amber-400 font-semibold">
              <FiAlertCircle size={11} />
              Only {item.stock} left!
            </p>
          )}
          {isOutOfStock && (
            <p className="flex items-center gap-1.5 text-xs text-red-400 font-semibold">
              <FiAlertCircle size={11} />
              Out of stock — remove or save for later
            </p>
          )}
        </div>

        {/* Actions */}
        <div className="flex flex-wrap items-center gap-2">
          {!isOutOfStock && (
            <QuantitySelector
              quantity={item.quantity}
              max={Math.min(item.stock, 10)}
              onChange={(qty) => onSetQuantity(item._id || `${item.productId}-${item.selectedVariant}`, qty)}
              disabled={actionLoading}
            />
          )}

            <div className="flex items-center gap-1 ml-auto sm:ml-0">
              {onSaveLater && (
                <button
                  onClick={() => onSaveLater(item._id)}
                  disabled={actionLoading}
                  className="flex items-center gap-1.5 text-xs text-white/40 hover:text-violet-400 hover:bg-violet-500/10 transition-all px-2.5 py-1.5 rounded-lg font-medium disabled:opacity-50"
                >
                  <FiBookmark size={12} />
                  <span className="hidden sm:inline">Save</span>
                </button>
              )}
              {onMoveToWishlist && (
                <button
                  onClick={() => onMoveToWishlist(item)}
                  disabled={actionLoading}
                  className="flex items-center gap-1.5 text-xs text-white/40 hover:text-pink-400 hover:bg-pink-500/10 transition-all px-2.5 py-1.5 rounded-lg font-medium disabled:opacity-50"
                >
                  <FiHeart size={12} />
                  <span className="hidden sm:inline">Wishlist</span>
                </button>
              )}
              <button
                onClick={() => onRemove(item._id)}
                disabled={actionLoading}
                className="flex items-center gap-1.5 text-xs text-white/40 hover:text-red-400 hover:bg-red-500/10 transition-all px-2.5 py-1.5 rounded-lg font-medium disabled:opacity-50"
              >
                <FiTrash2 size={12} />
                <span className="hidden sm:inline">Remove</span>
              </button>
            </div>
        </div>
      </div>

      {/* Item total */}
      <div className="shrink-0 text-right hidden sm:flex flex-col items-end justify-between">
        <p className="font-black text-white text-base">{formatCurrency(itemTotal)}</p>
        {item.quantity > 1 && (
          <p className="text-xs text-white/40">{formatCurrency(effectivePrice)} each</p>
        )}
      </div>
    </div>
  );
});

CartItem.displayName = "CartItem";
export default CartItem;
