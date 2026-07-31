import { memo } from "react";
import { Link } from "react-router-dom";
import { FiHeart, FiShoppingCart, FiTrash2, FiAlertCircle, FiTrendingDown } from "react-icons/fi";
import { formatCurrency, calcDiscountPercent } from "../../utils/formatters";

const WishlistCard = memo(({ product, onMoveToCart, onRemove, actionLoading }) => {
  if (!product) return null;

  const effectivePrice = product.discountPrice > 0 ? product.discountPrice : product.price;
  const discountPct = calcDiscountPercent(product.price, product.discountPrice);
  const isOutOfStock = !product.stock || product.stock === 0;
  const isLowStock = product.stock > 0 && product.stock <= 5;
  const hasPriceDrop = discountPct >= 20; // "price drop" badge

  return (
    <div
      className="rounded-2xl overflow-hidden group transition-all duration-300 hover:-translate-y-1"
      style={{
        background: "linear-gradient(145deg, rgba(255,255,255,0.06), rgba(255,255,255,0.02))",
        border: "1px solid rgba(255,255,255,0.10)",
        backdropFilter: "blur(12px)",
        boxShadow: "0 4px 24px rgba(0,0,0,0.3)",
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.borderColor = "rgba(168,85,247,0.45)";
        e.currentTarget.style.boxShadow = "0 8px 32px rgba(168,85,247,0.18)";
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.borderColor = "rgba(255,255,255,0.10)";
        e.currentTarget.style.boxShadow = "0 4px 24px rgba(0,0,0,0.3)";
      }}
    >
      {/* Image */}
      <div className="relative aspect-square overflow-hidden bg-white/5">
        <Link to={`/products/${product._id}`}>
          <img
            src={product.thumbnail?.url || product.images?.[0]?.url || "/placeholder-product.svg"}
            alt={product.name}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
        </Link>

        {/* Badges */}
        <div className="absolute top-2 left-2 flex flex-col gap-1">
          {hasPriceDrop && (
            <span className="flex items-center gap-1 text-[10px] font-bold bg-pink-500 text-white px-2 py-0.5 rounded-full">
              <FiTrendingDown size={9} />
              PRICE DROP
            </span>
          )}
          {discountPct > 0 && (
            <span className="text-[10px] font-bold bg-emerald-500 text-white px-2 py-0.5 rounded-full">
              -{discountPct}%
            </span>
          )}
        </div>

        {/* Remove from wishlist */}
        <button
          onClick={() => onRemove(product._id)}
          disabled={actionLoading}
          className="absolute top-2 right-2 w-8 h-8 flex items-center justify-center rounded-full bg-white/10 backdrop-blur-sm border border-white/20 text-pink-400 hover:bg-pink-500/20 transition-all disabled:opacity-50"
          aria-label="Remove from wishlist"
        >
          <FiHeart size={14} fill="currentColor" />
        </button>
      </div>

      {/* Content */}
      <div className="p-4 space-y-3">
        {product.brand?.name && (
          <p className="text-xs font-semibold text-purple-400 uppercase tracking-wider">{product.brand.name}</p>
        )}

        <Link to={`/products/${product._id}`}>
          <h3 className="text-sm font-semibold text-white leading-snug line-clamp-2 hover:text-purple-300 transition-colors">
            {product.name}
          </h3>
        </Link>

        {/* Rating */}
        {product.averageRating > 0 && (
          <div className="flex items-center gap-1">
            <span className="text-amber-400 text-xs">★</span>
            <span className="text-xs text-white/60">{product.averageRating.toFixed(1)}</span>
          </div>
        )}

        {/* Price */}
        <div className="flex items-baseline gap-2">
          <span className="text-lg font-bold text-white">{formatCurrency(effectivePrice)}</span>
          {product.discountPrice > 0 && (
            <span className="text-sm text-white/40 line-through">{formatCurrency(product.price)}</span>
          )}
        </div>

        {/* Stock status */}
        {isOutOfStock ? (
          <p className="flex items-center gap-1 text-xs text-red-400">
            <FiAlertCircle size={11} />
            Out of stock
          </p>
        ) : isLowStock ? (
          <p className="flex items-center gap-1 text-xs text-amber-400">
            <FiAlertCircle size={11} />
            Only {product.stock} left!
          </p>
        ) : (
          <p className="text-xs text-emerald-400">● In stock</p>
        )}

        {/* Actions */}
        <button
          id={`wishlist-add-cart-${product._id}`}
          onClick={() => onMoveToCart(product)}
          disabled={actionLoading || isOutOfStock}
          className="w-full py-2.5 rounded-xl bg-gradient-to-r from-purple-600 to-violet-600 hover:from-purple-500 hover:to-violet-500 text-white text-sm font-semibold flex items-center justify-center gap-2 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <FiShoppingCart size={14} />
          {isOutOfStock ? "Out of Stock" : "Move to Cart"}
        </button>
      </div>
    </div>
  );
});

WishlistCard.displayName = "WishlistCard";
export default WishlistCard;
