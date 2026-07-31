import { useEffect, useState, useCallback } from "react";
import { useDispatch, useSelector } from "react-redux";
import { FiPlus, FiShoppingBag, FiCheck, FiExternalLink, FiTag } from "react-icons/fi";
import { Link } from "react-router-dom";
import toast from "react-hot-toast";
import {
  fetchBundleByProduct,
  calculateBundlePriceAsync,
  selectCurrentBundle,
  selectCalculatedPrice,
  selectBundleLoading,
  clearCurrentBundle,
} from "../../redux/slices/bundleSlice";
import { addItemToCart } from "../../redux/slices/cartSlice";
import { formatCurrency, getImageUrl } from "../../utils/formatters";

const DISCOUNT_LABELS = {
  percentage: (v) => `${v}% Bundle Discount`,
  fixed_amount: (v) => `₹${v} OFF Bundle`,
  fixed_bundle: () => "Special Bundle Price",
  buy_x_get_y: (_v, b) => `Buy & Get ${b.getDiscountPercentage}% OFF`,
};

const FrequentlyBoughtTogether = ({ productId }) => {
  const dispatch = useDispatch();
  const bundle = useSelector(selectCurrentBundle);
  const calculated = useSelector(selectCalculatedPrice);
  const loading = useSelector(selectBundleLoading);

  const [selectedIds, setSelectedIds] = useState([]);
  const [addingToCart, setAddingToCart] = useState(false);

  useEffect(() => {
    if (productId) {
      dispatch(fetchBundleByProduct(productId));
    }
    return () => dispatch(clearCurrentBundle());
  }, [dispatch, productId]);

  // Initialize all products selected
  useEffect(() => {
    if (bundle?.products) {
      setSelectedIds(bundle.products.map((bp) => bp.product?._id || bp.product));
    }
  }, [bundle]);

  // Recalculate bundle price when selection changes
  const recalculate = useCallback(
    (ids) => {
      if (bundle?._id && ids.length >= 2) {
        dispatch(calculateBundlePriceAsync({ bundleId: bundle._id, selectedProductIds: ids }));
      }
    },
    [bundle, dispatch]
  );

  useEffect(() => {
    if (selectedIds.length >= 2) {
      recalculate(selectedIds);
    }
  }, [selectedIds, recalculate]);

  const toggleProduct = (id, isRequired) => {
    if (isRequired) return; // required products can't be unselected
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((i) => i !== id) : [...prev, id]
    );
  };

  const handleAddBundleToCart = async () => {
    if (addingToCart || !bundle || selectedIds.length < 1) return;
    setAddingToCart(true);
    try {
      for (const bp of bundle.products) {
        const pid = bp.product?._id || bp.product;
        if (!selectedIds.includes(pid)) continue;
        await dispatch(addItemToCart({ productId: pid, quantity: bp.quantity || 1 }));
      }
      toast.success("Bundle added to cart! 🛍️");
    } catch {
      toast.error("Failed to add bundle to cart");
    } finally {
      setAddingToCart(false);
    }
  };

  if (loading) {
    return (
      <div
        className="my-8 p-6 rounded-3xl animate-pulse"
        style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.07)" }}
      >
        <div className="h-5 w-48 rounded mb-4" style={{ background: "rgba(255,255,255,0.08)" }} />
        <div className="h-24 rounded-xl" style={{ background: "rgba(255,255,255,0.05)" }} />
      </div>
    );
  }

  if (!bundle?.products || bundle.products.length < 2) return null;

  const discountLabel = DISCOUNT_LABELS[bundle.discountType]?.(bundle.discountValue, bundle) || "";
  const rawTotal = calculated?.rawTotal;
  const discountAmount = calculated?.discountAmount ?? 0;
  const finalTotal = calculated?.finalTotal ?? rawTotal;
  const savings = rawTotal && finalTotal ? rawTotal - finalTotal : 0;

  return (
    <div
      className="p-6 md:p-8 rounded-3xl space-y-6 font-sans my-8"
      style={{
        background: "rgba(255,255,255,0.03)",
        border: "1px solid rgba(255,255,255,0.08)",
      }}
    >
      {/* Header */}
      <div
        className="flex items-center justify-between pb-4"
        style={{ borderBottom: "1px solid rgba(255,255,255,0.07)" }}
      >
        <div>
          <h3 className="text-xl font-bold" style={{ color: "#f1f5f9" }}>
            Frequently Bought Together
          </h3>
          {discountLabel && (
            <p className="text-xs mt-0.5 flex items-center gap-1" style={{ color: "#a78bfa" }}>
              <FiTag size={11} />
              {discountLabel}
            </p>
          )}
        </div>
        {savings > 0 && (
          <span
            className="text-xs font-bold px-3 py-1 rounded-full"
            style={{
              background: "rgba(52,211,153,0.12)",
              border: "1px solid rgba(52,211,153,0.25)",
              color: "#34d399",
            }}
          >
            Save {formatCurrency(savings)}
          </span>
        )}
      </div>

      {/* Product Bundle Row */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
        <div className="md:col-span-7 flex flex-col gap-3">
          {bundle.products.map((bp, idx) => {
            const prod = bp.product;
            if (!prod) return null;
            const pid = prod._id;
            const isChecked = selectedIds.includes(pid);
            const isRequired = bp.required;

            return (
              <div key={pid} className="flex items-center gap-3">
                <div
                  onClick={() => toggleProduct(pid, isRequired)}
                  className={`flex items-center gap-3 p-3 rounded-2xl border flex-1 transition-all ${
                    isRequired ? "cursor-not-allowed" : "cursor-pointer"
                  }`}
                  style={{
                    background: isChecked ? "rgba(139,92,246,0.08)" : "rgba(255,255,255,0.02)",
                    border: `1px solid ${isChecked ? "rgba(139,92,246,0.35)" : "rgba(255,255,255,0.07)"}`,
                    opacity: isChecked ? 1 : 0.55,
                  }}
                >
                  <div
                    className="w-5 h-5 rounded-md border flex items-center justify-center text-xs text-white shrink-0 transition-colors"
                    style={{
                      background: isChecked ? "#8b5cf6" : "transparent",
                      borderColor: isChecked ? "#8b5cf6" : "rgba(255,255,255,0.2)",
                    }}
                  >
                    {isChecked && <FiCheck size={11} />}
                  </div>
                  <img
                    src={getImageUrl(prod.thumbnail || prod.images?.[0])}
                    alt={prod.name}
                    className="w-12 h-12 object-cover rounded-xl shrink-0"
                  />
                  <div className="flex-1 min-w-0">
                    <span
                      className="text-[10px] uppercase font-bold block"
                      style={{ color: isRequired ? "#f59e0b" : "#a78bfa" }}
                    >
                      {isRequired ? "Required" : "Optional"}
                    </span>
                    <Link
                      to={`/products/${prod.slug || prod._id}`}
                      onClick={(e) => e.stopPropagation()}
                      className="text-xs font-bold truncate block transition-colors"
                      style={{ color: "#e2e8f0" }}
                      onMouseEnter={(e) => { e.currentTarget.style.color = "#a78bfa"; }}
                      onMouseLeave={(e) => { e.currentTarget.style.color = "#e2e8f0"; }}
                    >
                      {prod.name}
                    </Link>
                    <span className="text-xs font-black block mt-0.5" style={{ color: "#f1f5f9" }}>
                      {formatCurrency(prod.discountPrice > 0 ? prod.discountPrice : prod.price)}
                      {prod.discountPrice > 0 && (
                        <span
                          className="line-through ml-1 font-normal text-[11px]"
                          style={{ color: "rgba(255,255,255,0.3)" }}
                        >
                          {formatCurrency(prod.price)}
                        </span>
                      )}
                    </span>
                  </div>
                  <Link
                    to={`/products/${prod.slug || prod._id}`}
                    onClick={(e) => e.stopPropagation()}
                    className="p-1.5 rounded-lg transition-all shrink-0"
                    style={{ color: "rgba(255,255,255,0.25)" }}
                    onMouseEnter={(e) => { e.currentTarget.style.color = "#a78bfa"; }}
                    onMouseLeave={(e) => { e.currentTarget.style.color = "rgba(255,255,255,0.25)"; }}
                    aria-label="View product"
                  >
                    <FiExternalLink size={12} />
                  </Link>
                </div>
                {idx < bundle.products.length - 1 && (
                  <FiPlus
                    size={16}
                    className="shrink-0 hidden sm:block"
                    style={{ color: "rgba(255,255,255,0.25)" }}
                  />
                )}
              </div>
            );
          })}
        </div>

        {/* Bundle Summary */}
        <div
          className="md:col-span-5 p-5 rounded-2xl space-y-4"
          style={{
            background: "rgba(139,92,246,0.06)",
            border: "1px solid rgba(139,92,246,0.2)",
          }}
        >
          <div className="space-y-2">
            <div className="flex justify-between text-sm">
              <span style={{ color: "rgba(255,255,255,0.5)" }}>Regular Total</span>
              <span style={{ color: "#e2e8f0" }}>
                {rawTotal ? formatCurrency(rawTotal) : "—"}
              </span>
            </div>
            {discountAmount > 0 && (
              <div className="flex justify-between text-sm">
                <span style={{ color: "#34d399" }}>Bundle Discount</span>
                <span style={{ color: "#34d399" }}>-{formatCurrency(discountAmount)}</span>
              </div>
            )}
            <div
              className="flex justify-between font-bold text-base pt-2"
              style={{ borderTop: "1px solid rgba(255,255,255,0.07)" }}
            >
              <span style={{ color: "#f1f5f9" }}>Bundle Price</span>
              <span style={{ color: "#a78bfa" }}>
                {finalTotal ? formatCurrency(finalTotal) : "—"}
              </span>
            </div>
            {savings > 0 && (
              <p className="text-xs font-semibold" style={{ color: "#34d399" }}>
                🎉 You save {formatCurrency(savings)}!
              </p>
            )}
          </div>

          <button
            onClick={handleAddBundleToCart}
            disabled={selectedIds.length < 1 || addingToCart}
            className="w-full flex items-center justify-center gap-2 py-3 rounded-xl text-sm font-bold transition-all disabled:opacity-40 disabled:cursor-not-allowed"
            style={{
              background: "linear-gradient(135deg, #8b5cf6, #6d28d9)",
              color: "#fff",
              border: "none",
            }}
          >
            <FiShoppingBag size={15} />
            {addingToCart
              ? "Adding..."
              : `Add ${selectedIds.length} Item${selectedIds.length !== 1 ? "s" : ""} to Cart`}
          </button>
          <p className="text-[10px] text-center" style={{ color: "rgba(255,255,255,0.3)" }}>
            Final price verified at checkout
          </p>
        </div>
      </div>
    </div>
  );
};

export default FrequentlyBoughtTogether;
