import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link } from "react-router-dom";
import Modal from "../ui/Modal";
import Rating from "../ui/Rating";
import Loader from "../ui/Loader";
import { closeQuickView } from "../../redux/slices/uiSlice";
import { useCart } from "../../hooks/useCart";
import { useWishlist } from "../../hooks/useWishlist";
import { productService } from "../../services/product.service";
import { formatCurrency, getImageUrl } from "../../utils/formatters";

const QuickViewModal = () => {
  const dispatch = useDispatch();
  const { isQuickViewOpen, quickViewProductId } = useSelector((state) => state.ui);
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(false);
  const [qty, setQty] = useState(1);
  const { add } = useCart();
  const { isWishlisted, toggle } = useWishlist();

  useEffect(() => {
    if (isQuickViewOpen && quickViewProductId) {
      setLoading(true);
      setQty(1);
      productService
        .getOne(quickViewProductId)
        .then((res) => setProduct(res.data.product))
        .finally(() => setLoading(false));
    } else {
      setProduct(null);
    }
  }, [isQuickViewOpen, quickViewProductId]);

  const onClose = () => dispatch(closeQuickView());

  return (
    <Modal isOpen={isQuickViewOpen} onClose={onClose} title="Quick View" maxWidth="max-w-2xl">
      {loading && <Loader className="py-16" />}
      {!loading && product && (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          <img
            src={getImageUrl(product.thumbnail || product.images?.[0])}
            alt={product.name}
            className="w-full aspect-square object-cover"
            style={{ borderRadius: "12px" }}
          />
          <div className="flex flex-col">
            <p className="label-caps" style={{ color: "rgba(139,92,246,0.7)" }}>{product.brand?.name}</p>
            <h2 className="text-xl font-bold mt-1" style={{ color: "#f1f5f9" }}>{product.name}</h2>
            <Rating value={product.averageRating} count={product.numberOfReviews} className="mt-2" />
            <div className="flex items-center gap-3 mt-3">
              <span className="text-xl font-bold" style={{ color: "#f1f5f9" }}>
                {formatCurrency(product.discountPrice > 0 ? product.discountPrice : product.price)}
              </span>
              {product.discountPrice > 0 && (
                <span className="text-sm line-through" style={{ color: "rgba(255,255,255,0.35)" }}>
                  {formatCurrency(product.price)}
                </span>
              )}
            </div>
            <p className="text-sm mt-3 line-clamp-3" style={{ color: "rgba(255,255,255,0.5)" }}>
              {product.shortDescription || product.description}
            </p>

            <div className="flex items-center gap-3 mt-5">
              {/* Qty selector */}
              <div
                className="flex items-center overflow-hidden"
                style={{ border: "1px solid rgba(255,255,255,0.15)", borderRadius: "10px" }}
              >
                <button
                  className="px-3 py-2 transition-colors"
                  style={{ color: "rgba(255,255,255,0.7)" }}
                  onClick={() => setQty((q) => Math.max(1, q - 1))}
                  onMouseEnter={(e) => { e.currentTarget.style.background = "rgba(139,92,246,0.15)"; }}
                  onMouseLeave={(e) => { e.currentTarget.style.background = "transparent"; }}
                >
                  −
                </button>
                <span className="px-3 text-sm" style={{ color: "#f1f5f9" }}>{qty}</span>
                <button
                  className="px-3 py-2 transition-colors"
                  style={{ color: "rgba(255,255,255,0.7)" }}
                  onClick={() => setQty((q) => Math.min(product.stock, q + 1))}
                  onMouseEnter={(e) => { e.currentTarget.style.background = "rgba(139,92,246,0.15)"; }}
                  onMouseLeave={(e) => { e.currentTarget.style.background = "transparent"; }}
                >
                  +
                </button>
              </div>

              <button
                className="btn-primary flex-1"
                disabled={product.stock === 0}
                onClick={() =>
                  add({
                    productId: product._id,
                    name: product.name,
                    image: getImageUrl(product.thumbnail || product.images?.[0]),
                    price: product.price,
                    discountPrice: product.discountPrice,
                    stock: product.stock,
                    variant: null,
                    quantity: qty,
                  })
                }
              >
                Add to Cart
              </button>
              <button
                onClick={() => toggle(product)}
                className="btn-outline px-4"
                aria-label="Toggle wishlist"
              >
                {isWishlisted(product._id) ? "♥" : "♡"}
              </button>
            </div>

            <Link
              to={`/products/${product.slug || product._id}`}
              onClick={onClose}
              className="text-xs mt-4 transition-colors"
              style={{ color: "rgba(139,92,246,0.8)" }}
              onMouseEnter={(e) => { e.currentTarget.style.color = "#a78bfa"; }}
              onMouseLeave={(e) => { e.currentTarget.style.color = "rgba(139,92,246,0.8)"; }}
            >
              View full details →
            </Link>
          </div>
        </div>
      )}
    </Modal>
  );
};

export default QuickViewModal;
