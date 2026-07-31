import { useEffect, useState, useMemo } from "react";
import { useDispatch, useSelector } from "react-redux";
import { motion, AnimatePresence } from "framer-motion";
import { FiZap, FiGrid, FiAlertCircle, FiClock, FiSliders } from "react-icons/fi";
import SEO from "../components/common/SEO";
import FlashSaleCountdown from "../components/flashsale/FlashSaleCountdown";
import FlashSaleProductCard from "../components/flashsale/FlashSaleProductCard";
import {
  fetchActiveFlashSale,
  selectActiveFlashSale,
  selectFlashSaleServerTime,
} from "../redux/slices/flashSaleSlice";

// ─── Skeleton Card ──────────────────────────────────────────────────────────
const SkeletonCard = () => (
  <div
    className="rounded-2xl overflow-hidden animate-pulse"
    style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.07)" }}
  >
    <div className="aspect-[4/3]" style={{ background: "rgba(255,255,255,0.06)" }} />
    <div className="p-4 space-y-3">
      <div className="h-3 rounded" style={{ background: "rgba(255,255,255,0.07)", width: "80%" }} />
      <div className="h-3 rounded" style={{ background: "rgba(255,255,255,0.07)", width: "60%" }} />
      <div className="h-2 rounded" style={{ background: "rgba(255,255,255,0.07)", width: "100%" }} />
      <div className="h-8 rounded-xl" style={{ background: "rgba(255,255,255,0.07)" }} />
    </div>
  </div>
);

// ─── Empty / Ended / Upcoming State ────────────────────────────────────────
const SaleStateBox = ({ icon: Icon, color, title, subtitle }) => (
  <div className="flex flex-col items-center justify-center py-24 px-8 text-center">
    <div
      className="w-20 h-20 rounded-full flex items-center justify-center mb-5"
      style={{ background: `${color}18`, border: `1px solid ${color}30` }}
    >
      <Icon size={36} style={{ color }} />
    </div>
    <h2 className="text-xl font-bold mb-2" style={{ color: "#f1f5f9" }}>{title}</h2>
    <p className="text-sm max-w-xs" style={{ color: "rgba(255,255,255,0.45)" }}>{subtitle}</p>
  </div>
);

// ─── Sort options ──────────────────────────────────────────────────────────
const SORT_OPTIONS = [
  { value: "discount_desc", label: "Biggest Discount" },
  { value: "price_asc", label: "Price: Low → High" },
  { value: "price_desc", label: "Price: High → Low" },
  { value: "popular", label: "Most Popular" },
];

const FlashSalePage = () => {
  const dispatch = useDispatch();
  const sale = useSelector(selectActiveFlashSale);
  const serverTime = useSelector(selectFlashSaleServerTime);
  const loading = useSelector((s) => s.flashSale.loadingActive);
  const error = useSelector((s) => s.flashSale.error);

  const [activeCategory, setActiveCategory] = useState("all");
  const [sort, setSort] = useState("discount_desc");

  useEffect(() => {
    dispatch(fetchActiveFlashSale());

    const handleUpdate = () => {
      dispatch(fetchActiveFlashSale());
    };

    window.addEventListener("flash_sale_updated", handleUpdate);
    window.addEventListener("storage", handleUpdate);

    return () => {
      window.removeEventListener("flash_sale_updated", handleUpdate);
      window.removeEventListener("storage", handleUpdate);
    };
  }, [dispatch]);

  // Derive categories from sale products
  const categories = useMemo(() => {
    if (!sale?.products) return [];
    const cats = new Set();
    sale.products.forEach((item) => {
      const cat = item.product?.category?.name || item.product?.category;
      if (cat && typeof cat === "string") cats.add(cat);
    });
    return ["all", ...Array.from(cats)];
  }, [sale]);

  // Filter + Sort products
  const filteredProducts = useMemo(() => {
    if (!sale?.products) return [];
    let list = sale.products.filter((item) => {
      if (!item.product) return false;
      if (activeCategory === "all") return true;
      const cat = item.product?.category?.name || item.product?.category;
      return cat === activeCategory;
    });

    switch (sort) {
      case "discount_desc":
        list = [...list].sort((a, b) => b.discountPercentage - a.discountPercentage);
        break;
      case "price_asc":
        list = [...list].sort((a, b) => a.salePrice - b.salePrice);
        break;
      case "price_desc":
        list = [...list].sort((a, b) => b.salePrice - a.salePrice);
        break;
      case "popular":
        list = [...list].sort((a, b) => b.soldQuantity - a.soldQuantity);
        break;
      default:
        break;
    }
    return list;
  }, [sale, activeCategory, sort]);

  // Determine sale phase
  const salePhase = useMemo(() => {
    if (!sale) return "no_sale";
    const now = new Date();
    const srvRef = serverTime ? new Date(serverTime) : now;
    const drift = now - srvRef;
    const adjusted = new Date(now - drift);
    if (adjusted < new Date(sale.startDate)) return "upcoming";
    if (adjusted > new Date(sale.endDate)) return "ended";
    return "active";
  }, [sale, serverTime]);

  return (
    <>
      <SEO
        title="Flash Sale — Limited Time Deals | E-Shop"
        description="Grab massive discounts during our Flash Sale. Limited stock available. Shop before the timer runs out!"
      />

      <div className="min-h-screen" style={{ background: "var(--color-bg, #0f0f1a)" }}>
        {/* ── Hero Banner ─────────────────────────────────────────────────── */}
        <div
          className="relative overflow-hidden"
          style={{
            background:
              "linear-gradient(135deg, rgba(139,92,246,0.25) 0%, rgba(236,72,153,0.15) 50%, rgba(15,15,26,0) 100%)",
            borderBottom: "1px solid rgba(139,92,246,0.2)",
          }}
        >
          {/* Decorative glow */}
          <div
            className="absolute -top-32 -right-32 w-96 h-96 rounded-full pointer-events-none"
            style={{ background: "radial-gradient(circle, rgba(139,92,246,0.2), transparent 70%)" }}
          />
          <div
            className="absolute -bottom-20 -left-20 w-64 h-64 rounded-full pointer-events-none"
            style={{ background: "radial-gradient(circle, rgba(236,72,153,0.15), transparent 70%)" }}
          />

          {/* Banner background image if exists */}
          {sale?.banner?.url && (
            <div className="absolute inset-0 pointer-events-none">
              <img
                src={sale.banner.url}
                alt={sale.name}
                className="w-full h-full object-cover opacity-30 filter blur-[1px] scale-105"
              />
              <div
                className="absolute inset-0"
                style={{
                  background:
                    "linear-gradient(180deg, rgba(15,15,26,0.6) 0%, rgba(15,15,26,0.85) 70%, rgba(15,15,26,1) 100%)",
                }}
              />
            </div>
          )}

          <div className="relative max-w-6xl mx-auto px-4 py-12 md:py-16 flex flex-col items-center text-center gap-6 z-10">
            {/* Prominent Campaign Featured Banner Card if exists */}
            {sale?.banner?.url && (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="w-full max-w-4xl mx-auto rounded-3xl overflow-hidden shadow-2xl border border-purple-500/40 h-48 sm:h-72 relative group"
              >
                <img
                  src={sale.banner.url}
                  alt={sale.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent flex items-end p-6">
                  <span className="text-sm font-bold text-purple-300 bg-black/60 px-3 py-1 rounded-full border border-purple-500/40 backdrop-blur-sm">
                    ⚡ Live Campaign Banner
                  </span>
                </div>
              </motion.div>
            )}

            {/* Label */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest"
              style={{
                background: "rgba(139,92,246,0.15)",
                border: "1px solid rgba(139,92,246,0.35)",
                color: "#a78bfa",
              }}
            >
              <FiZap size={12} />
              Flash Sale
            </motion.div>

            {/* Title */}
            <motion.h1
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-3xl md:text-5xl font-black leading-tight"
              style={{ color: "#f1f5f9" }}
            >
              {sale?.name || "Flash Sale"}
              <br />
              <span
                className="text-2xl md:text-4xl font-bold"
                style={{
                  background: "linear-gradient(135deg, #a78bfa, #ec4899)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                }}
              >
                Limited Time Deals
              </span>
            </motion.h1>

            {/* Description */}
            {sale?.description && (
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.2 }}
                className="text-sm max-w-xl"
                style={{ color: "rgba(255,255,255,0.55)" }}
              >
                {sale.description}
              </motion.p>
            )}

            {/* Countdown */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.3 }}
            >
              {loading ? (
                <div
                  className="h-24 w-64 rounded-2xl animate-pulse"
                  style={{ background: "rgba(255,255,255,0.06)" }}
                />
              ) : sale ? (
                <FlashSaleCountdown
                  startDate={sale.startDate}
                  endDate={sale.endDate}
                  serverTime={serverTime}
                />
              ) : null}
            </motion.div>

            {/* Stats row */}
            {sale && salePhase === "active" && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.4 }}
                className="flex items-center gap-6 flex-wrap justify-center"
              >
                {[
                  { label: "Products", value: sale.products?.length || 0 },
                  { label: "Total Sold", value: sale.totalOrders || 0 },
                  { label: "Total Views", value: sale.totalViews || 0 },
                ].map(({ label, value }) => (
                  <div key={label} className="text-center">
                    <div className="text-xl font-black" style={{ color: "#f1f5f9" }}>
                      {value.toLocaleString("en-IN")}
                    </div>
                    <div className="text-[11px] uppercase tracking-wider" style={{ color: "rgba(255,255,255,0.4)" }}>
                      {label}
                    </div>
                  </div>
                ))}
              </motion.div>
            )}
          </div>
        </div>

        {/* ── Content Area ────────────────────────────────────────────────── */}
        <div className="max-w-6xl mx-auto px-4 py-10">
          {/* Loading state */}
          {loading && (
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-5">
              {Array.from({ length: 8 }).map((_, i) => (
                <SkeletonCard key={i} />
              ))}
            </div>
          )}

          {/* Error state */}
          {!loading && error && (
            <SaleStateBox
              icon={FiAlertCircle}
              color="#ef4444"
              title="Something went wrong"
              subtitle={error}
            />
          )}

          {/* No active sale */}
          {!loading && !error && !sale && (
            <SaleStateBox
              icon={FiZap}
              color="#8b5cf6"
              title="No Active Flash Sale"
              subtitle="Check back soon! Flash sales are announced regularly with massive discounts."
            />
          )}

          {/* Sale ended */}
          {!loading && !error && sale && salePhase === "ended" && (
            <SaleStateBox
              icon={FiClock}
              color="#f59e0b"
              title="This Sale Has Ended"
              subtitle="You just missed it! Subscribe to notifications and be first to know about the next flash sale."
            />
          )}

          {/* Upcoming sale */}
          {!loading && !error && sale && salePhase === "upcoming" && (
            <div className="flex flex-col items-center py-16 gap-6">
              <SaleStateBox
                icon={FiZap}
                color="#f59e0b"
                title="Sale Starting Soon!"
                subtitle={`Get ready! ${sale.products?.length || 0} products will be available at massive discounts.`}
              />
              <FlashSaleCountdown
                startDate={sale.startDate}
                endDate={sale.endDate}
                serverTime={serverTime}
              />
            </div>
          )}

          {/* Active sale with products */}
          {!loading && !error && sale && salePhase === "active" && (
            <>
              {/* Sticky filter/sort bar */}
              <div
                className="sticky top-16 z-30 -mx-4 px-4 py-3 mb-6 flex flex-col sm:flex-row gap-3 sm:items-center sm:justify-between"
                style={{
                  background: "rgba(15,15,26,0.92)",
                  backdropFilter: "blur(20px)",
                  borderBottom: "1px solid rgba(255,255,255,0.07)",
                }}
              >
                {/* Category filters */}
                <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-hide">
                  {categories.map((cat) => (
                    <button
                      key={cat}
                      onClick={() => setActiveCategory(cat)}
                      className="shrink-0 px-3 py-1.5 rounded-full text-xs font-semibold capitalize transition-all"
                      style={{
                        background:
                          activeCategory === cat
                            ? "linear-gradient(135deg, #8b5cf6, #6d28d9)"
                            : "rgba(255,255,255,0.06)",
                        border: `1px solid ${activeCategory === cat ? "transparent" : "rgba(255,255,255,0.1)"}`,
                        color: activeCategory === cat ? "#fff" : "rgba(255,255,255,0.6)",
                      }}
                    >
                      {cat === "all" ? "All" : cat}
                    </button>
                  ))}
                </div>

                {/* Sort */}
                <div className="flex items-center gap-2 shrink-0">
                  <FiSliders size={14} style={{ color: "rgba(255,255,255,0.4)" }} />
                  <select
                    value={sort}
                    onChange={(e) => setSort(e.target.value)}
                    className="text-xs rounded-lg px-3 py-2 outline-none"
                    style={{
                      background: "rgba(255,255,255,0.06)",
                      border: "1px solid rgba(255,255,255,0.1)",
                      color: "#e2e8f0",
                    }}
                  >
                    {SORT_OPTIONS.map((opt) => (
                      <option key={opt.value} value={opt.value} style={{ background: "#1e1e30" }}>
                        {opt.label}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Result count */}
              <p className="text-xs mb-5" style={{ color: "rgba(255,255,255,0.4)" }}>
                Showing {filteredProducts.length} deal{filteredProducts.length !== 1 ? "s" : ""}
                {activeCategory !== "all" ? ` in ${activeCategory}` : ""}
              </p>

              {/* Products grid */}
              {filteredProducts.length === 0 ? (
                <SaleStateBox
                  icon={FiGrid}
                  color="#64748b"
                  title="No products in this category"
                  subtitle='Try selecting "All" or a different category.'
                />
              ) : (
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeCategory + sort}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.25 }}
                    className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-5"
                  >
                    {filteredProducts.map((item, idx) => (
                      <motion.div
                        key={item._id || item.product?._id || idx}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: idx * 0.04, duration: 0.3 }}
                      >
                        <FlashSaleProductCard
                          item={item}
                          flashSaleId={sale._id}
                        />
                      </motion.div>
                    ))}
                  </motion.div>
                </AnimatePresence>
              )}
            </>
          )}
        </div>
      </div>
    </>
  );
};

export default FlashSalePage;
