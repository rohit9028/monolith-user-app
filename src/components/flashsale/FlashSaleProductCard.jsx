import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { FiHeart, FiShoppingBag, FiZap } from "react-icons/fi";
import toast from "react-hot-toast";
import { useCart } from "../../hooks/useCart";
import { useWishlist } from "../../hooks/useWishlist";
import { formatCurrency, getImageUrl } from "../../utils/formatters";
import Rating from "../ui/Rating";

const FlashSaleProductCard = ({ item, flashSaleId }) => {
  const navigate = useNavigate();
  const { add, isAdding } = useCart();
  const { isWishlisted, toggle } = useWishlist();
  const [adding, setAdding] = useState(false);

  if (!item?.product) return null;

  const { product, salePrice, originalPrice, discountPercentage, saleStock, soldQuantity, claimedPercentage } = item;
  const remaining = saleStock - soldQuantity;
  const claimed = claimedPercentage ?? Math.min(100, Math.round((soldQuantity / saleStock) * 100));
  const outOfStock = remaining <= 0;
  const wishlisted = isWishlisted(product._id);

  const handleAddToCart = async (e) => {
    e.preventDefault();
    if (outOfStock || adding) return;
    setAdding(true);
    try {
      await add({
        productId: product._id,
        name: product.name,
        image: getImageUrl(product.thumbnail || product.images?.[0]),
        price: originalPrice,
        discountPrice: salePrice,
        stock: remaining,
        variant: null,
        quantity: 1,
        // flash sale metadata for server validation
        flashSaleId,
        isSaleItem: true,
      });
      toast.success("Added to cart! ⚡");
    } catch (err) {
      toast.error(err?.message || "Failed to add to cart");
    } finally {
      setAdding(false);
    }
  };

  const handleBuyNow = async (e) => {
    e.preventDefault();
    if (outOfStock || adding) return;
    setAdding(true);
    try {
      await add({
        productId: product._id,
        name: product.name,
        image: getImageUrl(product.thumbnail || product.images?.[0]),
        price: originalPrice,
        discountPrice: salePrice,
        stock: remaining,
        variant: null,
        quantity: 1,
        flashSaleId,
        isSaleItem: true,
      });
      navigate("/checkout");
    } catch (err) {
      toast.error(err?.message || "Failed to process");
    } finally {
      setAdding(false);
    }
  };

  const handleWishlist = (e) => {
    e.preventDefault();
    toggle(product);
  };

  // Progress bar color based on claimed %
  const getProgressColor = (pct) => {
    if (pct >= 90) return "#ef4444";
    if (pct >= 70) return "#f59e0b";
    return "#8b5cf6";
  };

  const progressColor = getProgressColor(claimed);

  return (
    <motion.div
      whileHover={{ y: -4 }}
      transition={{ duration: 0.2 }}
      className="relative flex flex-col rounded-2xl overflow-hidden group"
      style={{
        background: "rgba(255,255,255,0.04)",
        border: "1px solid rgba(255,255,255,0.08)",
      }}
    >
      {/* Flash Sale Badge */}
      <div className="absolute top-3 left-3 z-10 flex flex-col gap-1.5">
        <div
          className="flex items-center gap-1 px-2 py-1 rounded-lg text-[10px] font-black uppercase"
          style={{
            background: "linear-gradient(135deg, #8b5cf6, #ec4899)",
            color: "#fff",
          }}
        >
          <FiZap size={9} />
          {discountPercentage}% OFF
        </div>
        {remaining <= 10 && remaining > 0 && (
          <div
            className="px-2 py-0.5 rounded-md text-[10px] font-bold"
            style={{ background: "rgba(239,68,68,0.2)", color: "#f87171", border: "1px solid rgba(239,68,68,0.3)" }}
          >
            Only {remaining} left!
          </div>
        )}
        {outOfStock && (
          <div
            className="px-2 py-0.5 rounded-md text-[10px] font-bold"
            style={{ background: "rgba(100,116,139,0.3)", color: "#94a3b8", border: "1px solid rgba(100,116,139,0.3)" }}
          >
            Sold Out
          </div>
        )}
      </div>

      {/* Wishlist button */}
      <button
        onClick={handleWishlist}
        aria-label="Toggle wishlist"
        className="absolute top-3 right-3 z-10 h-8 w-8 flex items-center justify-center rounded-lg opacity-0 group-hover:opacity-100 transition-all duration-200"
        style={{
          background: wishlisted ? "rgba(236,72,153,0.3)" : "rgba(15,15,26,0.8)",
          backdropFilter: "blur(10px)",
          border: "1px solid rgba(255,255,255,0.12)",
          color: wishlisted ? "#f472b6" : "rgba(255,255,255,0.7)",
        }}
      >
        <FiHeart size={13} className={wishlisted ? "fill-current" : ""} />
      </button>

      {/* Product Image */}
      <Link to={`/products/${product.slug || product._id}`} className="relative block">
        <div
          className="aspect-[4/3] overflow-hidden"
          style={{ opacity: outOfStock ? 0.5 : 1 }}
        >
          <img
            src={getImageUrl(product.thumbnail || product.images?.[0])}
            alt={product.name}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
        </div>
        {outOfStock && (
          <div
            className="absolute inset-0 flex items-center justify-center"
            style={{ background: "rgba(0,0,0,0.5)" }}
          >
            <span className="text-sm font-bold text-white uppercase tracking-widest">Sold Out</span>
          </div>
        )}
      </Link>

      {/* Product Info */}
      <div className="flex flex-col flex-1 p-4 gap-3">
        {/* Name + Rating */}
        <div>
          <Link to={`/products/${product.slug || product._id}`}>
            <h3
              className="text-sm font-semibold line-clamp-2 transition-colors"
              style={{ color: "#e2e8f0" }}
              onMouseEnter={(e) => { e.currentTarget.style.color = "#a78bfa"; }}
              onMouseLeave={(e) => { e.currentTarget.style.color = "#e2e8f0"; }}
            >
              {product.name}
            </h3>
          </Link>
          <Rating
            value={product.averageRating}
            count={product.numberOfReviews}
            className="mt-1"
          />
        </div>

        {/* Pricing */}
        <div className="flex items-baseline gap-2">
          <span className="text-lg font-black" style={{ color: "#a78bfa" }}>
            {formatCurrency(salePrice)}
          </span>
          <span
            className="text-sm line-through"
            style={{ color: "rgba(255,255,255,0.35)" }}
          >
            {formatCurrency(originalPrice)}
          </span>
        </div>

        {/* Claimed Progress */}
        <div className="space-y-1.5">
          <div className="flex justify-between items-center">
            <span className="text-[11px]" style={{ color: "rgba(255,255,255,0.45)" }}>
              {claimed}% Claimed
            </span>
            <span
              className="text-[11px] font-semibold"
              style={{ color: remaining > 10 ? "rgba(255,255,255,0.45)" : "#f87171" }}
            >
              {remaining > 0 ? `${remaining} left` : "Sold out"}
            </span>
          </div>
          <div
            className="w-full h-2 rounded-full overflow-hidden"
            style={{ background: "rgba(255,255,255,0.08)" }}
          >
            <motion.div
              className="h-full rounded-full"
              initial={{ width: 0 }}
              animate={{ width: `${claimed}%` }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              style={{ background: progressColor }}
            />
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex gap-2 mt-auto">
          <button
            onClick={handleAddToCart}
            disabled={outOfStock || adding}
            className="flex-1 flex items-center justify-center gap-1.5 py-2.5 rounded-xl text-xs font-bold transition-all disabled:opacity-40 disabled:cursor-not-allowed"
            style={{
              background: outOfStock ? "rgba(100,116,139,0.2)" : "rgba(139,92,246,0.15)",
              border: `1px solid ${outOfStock ? "rgba(100,116,139,0.2)" : "rgba(139,92,246,0.35)"}`,
              color: outOfStock ? "#64748b" : "#a78bfa",
            }}
            onMouseEnter={(e) => {
              if (!outOfStock) {
                e.currentTarget.style.background = "rgba(139,92,246,0.25)";
              }
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = outOfStock
                ? "rgba(100,116,139,0.2)"
                : "rgba(139,92,246,0.15)";
            }}
          >
            <FiShoppingBag size={13} />
            {adding ? "Adding..." : "Add to Cart"}
          </button>

          <button
            onClick={handleBuyNow}
            disabled={outOfStock || adding}
            className="flex-1 flex items-center justify-center gap-1.5 py-2.5 rounded-xl text-xs font-bold transition-all disabled:opacity-40 disabled:cursor-not-allowed"
            style={{
              background: outOfStock
                ? "rgba(100,116,139,0.2)"
                : "linear-gradient(135deg, #8b5cf6, #6d28d9)",
              color: "#fff",
              border: "none",
            }}
          >
            <FiZap size={13} />
            Buy Now
          </button>
        </div>
      </div>
    </motion.div>
  );
};

export default FlashSaleProductCard;
