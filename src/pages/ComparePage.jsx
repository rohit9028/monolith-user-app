import { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { FiX, FiShoppingBag, FiHeart, FiBarChart2, FiArrowLeft, FiEye, FiEyeOff } from "react-icons/fi";
import SEO from "../components/common/SEO";
import Rating from "../components/ui/Rating";
import {
  selectCompareItems,
  removeFromCompare,
  clearCompare,
} from "../redux/slices/compareSlice";
import { useCart } from "../hooks/useCart";
import { useWishlist } from "../hooks/useWishlist";
import { formatCurrency, getImageUrl } from "../utils/formatters";

// ─── Category-specific specification groups ────────────────────────────────
const SPEC_GROUPS = {
  default: ["General", "Build", "Performance", "Connectivity"],
  electronics: ["Processor", "Display", "Memory", "Battery", "Camera", "Connectivity"],
  smartphones: ["Display", "Processor", "Camera", "Battery", "Memory", "Connectivity", "OS"],
  laptops: ["Processor", "RAM", "Storage", "GPU", "Display", "Battery", "OS"],
  footwear: ["Material", "Sole", "Closure", "Fit", "Care"],
  fashion: ["Material", "Fit", "Care", "Occasion"],
  beauty: ["Ingredients", "Skin Type", "Usage", "Volume"],
  home: ["Material", "Dimensions", "Care", "Assembly"],
};

const getSpecGroups = (products) => {
  if (!products.length) return SPEC_GROUPS.default;
  const cat = products[0]?.category?.name?.toLowerCase() || "";
  for (const [key, groups] of Object.entries(SPEC_GROUPS)) {
    if (key !== "default" && cat.includes(key)) return groups;
  }
  return SPEC_GROUPS.default;
};

// ─── Check if all products have same value for a spec key ─────────────────
const allSame = (products, key) => {
  const vals = products.map((p) => {
    if (key === "price") return p.discountPrice > 0 ? p.discountPrice : p.price;
    if (key === "brand") return p.brand?.name || p.brand || "—";
    if (key === "category") return p.category?.name || p.category || "—";
    if (key === "rating") return p.averageRating;
    if (key === "stock") return p.stock > 0 ? "In Stock" : "Out of Stock";
    if (key === "warranty") return p.warranty || "No Warranty";
    // specs
    const spec = p.specifications?.find((s) => s.key?.toLowerCase() === key?.toLowerCase());
    return spec?.value || "—";
  });
  return vals.every((v) => v === vals[0]);
};

const ComparePage = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const products = useSelector(selectCompareItems);
  const { add } = useCart();
  const { isWishlisted, toggle } = useWishlist();
  const [diffsOnly, setDiffsOnly] = useState(false);

  if (products.length === 0) {
    return (
      <>
        <SEO title="Compare Products | E-Shop" description="Compare products side by side" />
        <div
          className="min-h-screen flex flex-col items-center justify-center gap-6"
          style={{ background: "var(--color-bg, #0f0f1a)" }}
        >
          <div
            className="w-20 h-20 rounded-full flex items-center justify-center"
            style={{ background: "rgba(139,92,246,0.12)", border: "1px solid rgba(139,92,246,0.25)" }}
          >
            <FiBarChart2 size={36} style={{ color: "#8b5cf6" }} />
          </div>
          <h1 className="text-xl font-bold" style={{ color: "#f1f5f9" }}>No Products to Compare</h1>
          <p className="text-sm text-center max-w-xs" style={{ color: "rgba(255,255,255,0.45)" }}>
            Add products to your comparison list by clicking the "Compare" button on any product card or product page.
          </p>
          <button
            onClick={() => navigate("/products")}
            className="flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold"
            style={{ background: "linear-gradient(135deg, #8b5cf6, #6d28d9)", color: "#fff" }}
          >
            <FiArrowLeft size={14} />
            Browse Products
          </button>
        </div>
      </>
    );
  }

  // Collect all spec keys across all products
  const allSpecKeys = Array.from(
    new Set(products.flatMap((p) => (p.specifications || []).map((s) => s.key)))
  );

  // Core rows always shown
  const coreRows = [
    {
      key: "image",
      label: "",
      render: (p) => (
        <Link to={`/products/${p.slug || p._id}`}>
          <img
            src={getImageUrl(p.thumbnail || p.images?.[0])}
            alt={p.name}
            className="w-full h-36 sm:h-44 object-cover rounded-xl"
          />
        </Link>
      ),
    },
    {
      key: "name",
      label: "Product",
      render: (p) => (
        <Link
          to={`/products/${p.slug || p._id}`}
          className="text-sm font-semibold line-clamp-3 transition-colors"
          style={{ color: "#e2e8f0" }}
          onMouseEnter={(e) => { e.currentTarget.style.color = "#a78bfa"; }}
          onMouseLeave={(e) => { e.currentTarget.style.color = "#e2e8f0"; }}
        >
          {p.name}
        </Link>
      ),
    },
    {
      key: "brand",
      label: "Brand",
      render: (p) => (
        <span className="text-sm" style={{ color: "rgba(255,255,255,0.7)" }}>
          {p.brand?.name || p.brand || "—"}
        </span>
      ),
    },
    {
      key: "price",
      label: "Price",
      render: (p) => {
        const final = p.discountPrice > 0 ? p.discountPrice : p.price;
        return (
          <div>
            <span className="text-base font-black" style={{ color: "#a78bfa" }}>
              {formatCurrency(final)}
            </span>
            {p.discountPrice > 0 && (
              <span className="text-xs ml-2 line-through" style={{ color: "rgba(255,255,255,0.35)" }}>
                {formatCurrency(p.price)}
              </span>
            )}
          </div>
        );
      },
    },
    {
      key: "rating",
      label: "Rating",
      render: (p) => <Rating value={p.averageRating} count={p.numberOfReviews} />,
    },
    {
      key: "stock",
      label: "Stock",
      render: (p) => (
        <span
          className="text-sm font-semibold"
          style={{ color: p.stock > 0 ? "#34d399" : "#f87171" }}
        >
          {p.stock > 0 ? `In Stock (${p.stock})` : "Out of Stock"}
        </span>
      ),
    },
    {
      key: "warranty",
      label: "Warranty",
      render: (p) => (
        <span className="text-sm" style={{ color: "rgba(255,255,255,0.7)" }}>
          {p.warranty || "No Warranty"}
        </span>
      ),
    },
  ];

  // Spec rows from product data
  const specRows = allSpecKeys.map((key) => ({
    key,
    label: key,
    isSpec: true,
    render: (p) => {
      const spec = p.specifications?.find((s) => s.key?.toLowerCase() === key?.toLowerCase());
      return (
        <span className="text-sm" style={{ color: spec ? "rgba(255,255,255,0.8)" : "rgba(255,255,255,0.25)" }}>
          {spec?.value || "—"}
        </span>
      );
    },
  }));

  const allRows = [...coreRows, ...specRows];

  // In differences-only mode, filter out rows where all products have same value
  const visibleRows = diffsOnly
    ? allRows.filter((row) => {
        if (row.key === "image" || row.key === "name") return true;
        return !allSame(products, row.key);
      })
    : allRows;

  const isDiff = (row) => !allSame(products, row.key);

  return (
    <>
      <SEO
        title="Compare Products | E-Shop"
        description="Compare products side by side to find the best choice"
      />

      <div className="min-h-screen" style={{ background: "var(--color-bg, #0f0f1a)" }}>
        {/* Header */}
        <div
          className="sticky top-0 z-30"
          style={{
            background: "rgba(15,15,26,0.95)",
            backdropFilter: "blur(20px)",
            borderBottom: "1px solid rgba(255,255,255,0.07)",
          }}
        >
          <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <button
                onClick={() => navigate(-1)}
                className="p-2 rounded-lg transition-all"
                style={{
                  background: "rgba(255,255,255,0.06)",
                  border: "1px solid rgba(255,255,255,0.09)",
                  color: "rgba(255,255,255,0.6)",
                }}
              >
                <FiArrowLeft size={16} />
              </button>
              <div>
                <h1 className="text-base font-bold" style={{ color: "#f1f5f9" }}>
                  Product Comparison
                </h1>
                <p className="text-xs" style={{ color: "rgba(255,255,255,0.4)" }}>
                  {products.length} product{products.length > 1 ? "s" : ""} selected
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              {/* Differences only toggle */}
              <button
                onClick={() => setDiffsOnly(!diffsOnly)}
                className="flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold transition-all"
                style={{
                  background: diffsOnly ? "rgba(139,92,246,0.2)" : "rgba(255,255,255,0.06)",
                  border: `1px solid ${diffsOnly ? "rgba(139,92,246,0.4)" : "rgba(255,255,255,0.09)"}`,
                  color: diffsOnly ? "#a78bfa" : "rgba(255,255,255,0.6)",
                }}
              >
                {diffsOnly ? <FiEyeOff size={13} /> : <FiEye size={13} />}
                <span className="hidden sm:inline">
                  {diffsOnly ? "Show All" : "Differences Only"}
                </span>
              </button>

              <button
                onClick={() => dispatch(clearCompare())}
                className="flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold transition-all"
                style={{
                  background: "rgba(239,68,68,0.1)",
                  border: "1px solid rgba(239,68,68,0.2)",
                  color: "#f87171",
                }}
              >
                <FiX size={13} />
                <span className="hidden sm:inline">Clear All</span>
              </button>
            </div>
          </div>
        </div>

        {/* Comparison Table — horizontally scrollable on mobile */}
        <div className="max-w-6xl mx-auto px-4 py-8 overflow-x-auto">
          <div
            className="rounded-2xl overflow-hidden"
            style={{ border: "1px solid rgba(255,255,255,0.08)", minWidth: "600px" }}
          >
            {/* Action row (fixed header with product remove) */}
            <div
              className="grid"
              style={{
                gridTemplateColumns: `200px repeat(${products.length}, 1fr)`,
                background: "rgba(139,92,246,0.08)",
                borderBottom: "1px solid rgba(255,255,255,0.07)",
              }}
            >
              <div className="p-4 flex items-center">
                <span
                  className="text-xs font-bold uppercase tracking-wider"
                  style={{ color: "rgba(255,255,255,0.4)" }}
                >
                  Feature
                </span>
              </div>
              {products.map((p) => (
                <div key={p._id} className="p-3 flex flex-col items-center gap-2">
                  <button
                    onClick={() => dispatch(removeFromCompare(p._id))}
                    className="self-end p-1 rounded-lg transition-all"
                    style={{
                      background: "rgba(239,68,68,0.1)",
                      border: "1px solid rgba(239,68,68,0.2)",
                      color: "#f87171",
                    }}
                    aria-label={`Remove ${p.name}`}
                  >
                    <FiX size={12} />
                  </button>

                  {/* Cart + Wishlist */}
                  <div className="flex gap-1.5 w-full">
                    <button
                      onClick={() => add({ productId: p._id, name: p.name, price: p.price, discountPrice: p.discountPrice, stock: p.stock, quantity: 1 })}
                      disabled={p.stock === 0}
                      className="flex-1 flex items-center justify-center gap-1 py-2 rounded-lg text-[10px] font-bold transition-all disabled:opacity-40"
                      style={{
                        background: "linear-gradient(135deg, #8b5cf6, #6d28d9)",
                        color: "#fff",
                        border: "none",
                      }}
                    >
                      <FiShoppingBag size={11} />
                      Add
                    </button>
                    <button
                      onClick={() => toggle(p)}
                      className="p-2 rounded-lg transition-all"
                      style={{
                        background: isWishlisted(p._id) ? "rgba(236,72,153,0.2)" : "rgba(255,255,255,0.06)",
                        border: `1px solid ${isWishlisted(p._id) ? "rgba(236,72,153,0.3)" : "rgba(255,255,255,0.09)"}`,
                        color: isWishlisted(p._id) ? "#f472b6" : "rgba(255,255,255,0.5)",
                      }}
                      aria-label="Toggle wishlist"
                    >
                      <FiHeart size={12} className={isWishlisted(p._id) ? "fill-current" : ""} />
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {/* Data rows */}
            <AnimatePresence>
              {visibleRows.map((row, rowIdx) => {
                const isHighlighted = diffsOnly ? false : isDiff(row) && row.key !== "image" && row.key !== "name";
                return (
                  <motion.div
                    key={row.key}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ delay: rowIdx * 0.02 }}
                    className="grid"
                    style={{
                      gridTemplateColumns: `200px repeat(${products.length}, 1fr)`,
                      background:
                        isHighlighted
                          ? "rgba(139,92,246,0.06)"
                          : rowIdx % 2 === 0
                          ? "rgba(255,255,255,0.02)"
                          : "transparent",
                      borderBottom: "1px solid rgba(255,255,255,0.04)",
                    }}
                  >
                    {/* Label cell */}
                    <div className="p-4 flex items-center gap-2">
                      <span
                        className="text-xs font-semibold"
                        style={{ color: isHighlighted ? "#a78bfa" : "rgba(255,255,255,0.5)" }}
                      >
                        {row.label}
                      </span>
                      {isHighlighted && (
                        <span
                          className="text-[9px] font-black uppercase px-1.5 py-0.5 rounded"
                          style={{ background: "rgba(139,92,246,0.25)", color: "#a78bfa" }}
                        >
                          DIFF
                        </span>
                      )}
                    </div>

                    {/* Value cells */}
                    {products.map((p) => (
                      <div key={p._id} className="p-4 flex items-center justify-center text-center">
                        {row.render(p)}
                      </div>
                    ))}
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </>
  );
};

export default ComparePage;
