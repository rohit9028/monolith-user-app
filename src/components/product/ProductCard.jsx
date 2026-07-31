import { Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { motion } from "framer-motion";
import { FiHeart, FiEye, FiShoppingBag, FiBarChart2 } from "react-icons/fi";
import Badge from "../ui/Badge";
import Rating from "../ui/Rating";
import { useWishlist } from "../../hooks/useWishlist";
import { useCart } from "../../hooks/useCart";
import { openQuickView } from "../../redux/slices/uiSlice";
import { addToCompare, selectIsInCompare } from "../../redux/slices/compareSlice";
import { formatCurrency, getImageUrl, calcDiscountPercent, classNames } from "../../utils/formatters";

const ProductCard = ({ product, layout = "grid" }) => {
  const dispatch = useDispatch();
  const { isWishlisted, toggle } = useWishlist();
  const { add } = useCart();
  const inCompare = useSelector(selectIsInCompare(product?._id));

  if (!product) return null;

  const discountPercent = calcDiscountPercent(product.price, product.discountPrice);
  const finalPrice = product.discountPrice > 0 ? product.discountPrice : product.price;
  const wishlisted = isWishlisted(product._id);
  const outOfStock = product.stock === 0;

  const handleAddToCart = async (e) => {
    e.preventDefault();
    if (outOfStock) return;
    const pid = product._id || product.id || product.slug;
    if (!pid) return;
    try {
      await add({
        productId: pid,
        name: product.name,
        image: getImageUrl(product.thumbnail || product.images?.[0]),
        price: product.price,
        discountPrice: product.discountPrice,
        stock: product.stock,
        variant: null,
        quantity: 1,
      });
      toast.success("Added to cart! 🛒");
    } catch (err) {
      toast.error("Failed to add to cart");
    }
  };

  const handleWishlist = (e) => {
    e.preventDefault();
    toggle(product);
  };

  const handleQuickView = (e) => {
    e.preventDefault();
    dispatch(openQuickView(product._id));
  };

  if (layout === "list") {
    return (
      <motion.div
        whileHover={{ y: -2 }}
        className="flex gap-5 py-6 group"
        style={{ borderBottom: "1px solid rgba(255,255,255,0.08)" }}
      >
        <Link to={`/products/${product.slug || product._id}`} className="shrink-0">
          <img
            src={getImageUrl(product.thumbnail || product.images?.[0])}
            alt={product.name}
            className="h-32 w-32 sm:h-40 sm:w-40 object-cover rounded-xl"
            style={{ border: "1px solid rgba(255,255,255,0.08)" }}
            loading="lazy"
          />
        </Link>
        <div className="flex flex-1 flex-col justify-between">
          <div>
            <p className="label-caps" style={{ color: "rgba(139,92,246,0.7)" }}>{product.brand?.name}</p>
            <Link to={`/products/${product.slug || product._id}`}>
              <h3
                className="font-semibold mt-1 transition-colors"
                style={{ color: "#f1f5f9" }}
                onMouseEnter={(e) => { e.currentTarget.style.color = "#a78bfa"; }}
                onMouseLeave={(e) => { e.currentTarget.style.color = "#f1f5f9"; }}
              >
                {product.name}
              </h3>
            </Link>
            <Rating value={product.averageRating} count={product.numberOfReviews} className="mt-2" />
          </div>
          <div className="flex items-center gap-3 mt-3">
            <span className="font-bold" style={{ color: "#f1f5f9" }}>{formatCurrency(finalPrice)}</span>
            {discountPercent > 0 && (
              <span className="text-sm line-through" style={{ color: "rgba(255,255,255,0.35)" }}>
                {formatCurrency(product.price)}
              </span>
            )}
          </div>
        </div>
        <div className="flex flex-col gap-2 shrink-0">
          <button
            onClick={handleWishlist}
            aria-label="Toggle wishlist"
            className="p-2 rounded-lg transition-colors"
            style={{
              border: "1px solid rgba(255,255,255,0.1)",
              background: wishlisted ? "rgba(236,72,153,0.15)" : "transparent",
              color: wishlisted ? "#f472b6" : "rgba(255,255,255,0.5)",
            }}
          >
            <FiHeart className={wishlisted ? "fill-current" : ""} />
          </button>
          <button
            onClick={handleAddToCart}
            disabled={outOfStock}
            aria-label="Add to cart"
            className="p-2 rounded-lg transition-colors disabled:opacity-30"
            style={{ border: "1px solid rgba(255,255,255,0.1)", color: "rgba(255,255,255,0.5)" }}
            onMouseEnter={(e) => { if (!outOfStock) { e.currentTarget.style.background = "rgba(139,92,246,0.15)"; e.currentTarget.style.color = "#a78bfa"; } }}
            onMouseLeave={(e) => { e.currentTarget.style.background = "transparent"; e.currentTarget.style.color = "rgba(255,255,255,0.5)"; }}
          >
            <FiShoppingBag />
          </button>
        </div>
      </motion.div>
    );
  }

  return (
    <motion.div
      whileHover={{ y: -6 }}
      transition={{ duration: 0.22 }}
      className="group relative flex flex-col"
    >
      <Link
        to={`/products/${product.slug || product._id}`}
        className="relative block overflow-hidden"
        style={{
          borderRadius: "16px",
          background: "rgba(255,255,255,0.04)",
          border: "1px solid rgba(255,255,255,0.08)",
        }}
      >
        <div className="aspect-[3/4] overflow-hidden" style={{ borderRadius: "16px 16px 0 0" }}>
          <img
            src={getImageUrl(product.thumbnail || product.images?.[0])}
            alt={product.name}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-108"
            style={{ transform: "scale(1)" }}
          />
        </div>

        {/* Hover overlay */}
        <div
          className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
          style={{ background: "linear-gradient(to top, rgba(139,92,246,0.2) 0%, transparent 60%)", borderRadius: "16px" }}
        />

        {/* Badges */}
        <div className="absolute top-3 left-3 flex flex-col gap-1.5">
          {product.featured && <Badge variant="dark">Featured</Badge>}
          {discountPercent > 0 && <Badge variant="accent">-{discountPercent}%</Badge>}
          {outOfStock && <Badge variant="muted">Out of Stock</Badge>}
          {!outOfStock && product.stock <= 10 && <Badge variant="warning">Low Stock</Badge>}
        </div>

        {/* Quick action buttons */}
        <div className="absolute top-3 right-3 flex flex-col gap-2 opacity-0 translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-200">
          <button
            onClick={handleWishlist}
            aria-label="Toggle wishlist"
            className="h-9 w-9 flex items-center justify-center rounded-xl shadow-lg transition-all"
            style={{
              background: wishlisted ? "rgba(236,72,153,0.3)" : "rgba(15,15,26,0.85)",
              backdropFilter: "blur(10px)",
              border: "1px solid rgba(255,255,255,0.15)",
              color: wishlisted ? "#f472b6" : "rgba(255,255,255,0.8)",
            }}
          >
            <FiHeart className={wishlisted ? "fill-current" : ""} size={15} />
          </button>
          <button
            onClick={handleQuickView}
            aria-label="Quick view"
            className="h-9 w-9 flex items-center justify-center rounded-xl shadow-lg transition-all"
            style={{
              background: "rgba(15,15,26,0.85)",
              backdropFilter: "blur(10px)",
              border: "1px solid rgba(255,255,255,0.15)",
              color: "rgba(255,255,255,0.8)",
            }}
          >
            <FiEye size={15} />
          </button>
          <button
            onClick={(e) => { e.preventDefault(); dispatch(addToCompare(product)); }}
            aria-label="Compare product"
            className="h-9 w-9 flex items-center justify-center rounded-xl shadow-lg transition-all"
            style={{
              background: inCompare ? "rgba(139,92,246,0.35)" : "rgba(15,15,26,0.85)",
              backdropFilter: "blur(10px)",
              border: `1px solid ${inCompare ? "rgba(139,92,246,0.5)" : "rgba(255,255,255,0.15)"}`,
              color: inCompare ? "#a78bfa" : "rgba(255,255,255,0.8)",
            }}
          >
            <FiBarChart2 size={15} />
          </button>
        </div>

        {/* Add to cart bar */}
        <button
          onClick={handleAddToCart}
          disabled={outOfStock}
          className={classNames(
            "absolute bottom-0 left-0 right-0 text-white text-xs font-semibold uppercase tracking-wide py-3",
            "translate-y-full group-hover:translate-y-0 transition-transform duration-200 disabled:opacity-50"
          )}
          style={{
            background: outOfStock
              ? "rgba(139,92,246,0.3)"
              : "linear-gradient(135deg, #8b5cf6, #6d28d9)",
            borderRadius: "0 0 16px 16px",
          }}
        >
          {outOfStock ? "Out of Stock" : "Add to Cart"}
        </button>
      </Link>

      {/* Info below */}
      <div className="mt-3 space-y-1 px-1">
        <p className="text-[11px] uppercase tracking-wide" style={{ color: "rgba(139,92,246,0.7)" }}>
          {product.brand?.name || product.category?.name}
        </p>
        <Link to={`/products/${product.slug || product._id}`}>
          <h3
            className="text-sm font-medium line-clamp-2 transition-colors"
            style={{ color: "#e2e8f0" }}
            onMouseEnter={(e) => { e.currentTarget.style.color = "#a78bfa"; }}
            onMouseLeave={(e) => { e.currentTarget.style.color = "#e2e8f0"; }}
          >
            {product.name}
          </h3>
        </Link>
        <Rating value={product.averageRating} count={product.numberOfReviews} />
        <div className="flex items-center gap-2 pt-0.5">
          <span className="font-bold" style={{ color: "#f1f5f9" }}>{formatCurrency(finalPrice)}</span>
          {discountPercent > 0 && (
            <span className="text-xs line-through" style={{ color: "rgba(255,255,255,0.35)" }}>
              {formatCurrency(product.price)}
            </span>
          )}
        </div>
      </div>
    </motion.div>
  );
};

export default ProductCard;
