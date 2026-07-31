import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import {
  Zap,
  Clock,
  ChevronRight,
  Plus,
  Star,
  Tag,
  Truck,
  ShieldCheck,
  Headphones,
  Percent,
  Layers,
  ArrowRight,
  SlidersHorizontal,
} from "lucide-react";
import SEO from "../components/common/SEO";
import {
  fetchFeaturedProducts,
  fetchBestSelling,
  fetchFlashSaleProducts,
  fetchCategories,
  fetchProducts,
} from "../redux/slices/productSlice";
import { addItemToCart, addToLocalCart } from "../redux/slices/cartSlice";
import toast from "react-hot-toast";

const HomePage = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { featured, bestSelling, flashSale, categories, items } = useSelector(
    (state) => state.products
  );
  const isAuthenticated = useSelector((state) => state.auth?.isAuthenticated);

  // Countdown timer state for Flash Sale
  const [timeLeft, setTimeLeft] = useState({ hours: 2, minutes: 45, seconds: 32 });

  useEffect(() => {
    dispatch(fetchFeaturedProducts());
    dispatch(fetchBestSelling());
    dispatch(fetchFlashSaleProducts());
    dispatch(fetchCategories());
    dispatch(fetchProducts({ limit: 12 }));
  }, [dispatch]);

  // Flash Sale Timer Effect
  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev.seconds > 0) return { ...prev, seconds: prev.seconds - 1 };
        if (prev.minutes > 0) return { ...prev, minutes: 59, seconds: 59 };
        if (prev.hours > 0) return { hours: prev.hours - 1, minutes: 59, seconds: 59 };
        return prev;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const handleQuickAdd = (e, product) => {
    e.preventDefault();
    e.stopPropagation();
    if (isAuthenticated) {
      dispatch(addItemToCart({ productId: product._id || product.id, quantity: 1 }));
    } else {
      dispatch(addToLocalCart({ product, quantity: 1 }));
    }
    toast.success(`Added ${product.name || product.title} to cart!`, {
      style: {
        background: "#121326",
        color: "#f8fafc",
        border: "1px solid rgba(236,72,153,0.3)",
      },
      iconTheme: { primary: "#ec4899", secondary: "#fff" },
    });
  };

  // Sample data fallbacks for high-fidelity demonstration matching screenshot
  const defaultFlashSaleItems = [
    {
      _id: "fs1",
      name: "Noise ColorFit Pro 5 Smart Watch",
      price: 2999,
      originalPrice: 4999,
      discount: 40,
      image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500&auto=format&fit=crop&q=80",
    },
    {
      _id: "fs2",
      name: "boAt Airdopes 141 Bluetooth Earbuds",
      price: 1099,
      originalPrice: 1999,
      discount: 45,
      image: "https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=500&auto=format&fit=crop&q=80",
    },
    {
      _id: "fs3",
      name: "Skybags Laptop Backpack",
      price: 999,
      originalPrice: 1999,
      discount: 50,
      image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=500&auto=format&fit=crop&q=80",
    },
    {
      _id: "fs4",
      name: "Campus Oxyfit Running Shoes",
      price: 1299,
      originalPrice: 1999,
      discount: 35,
      image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500&auto=format&fit=crop&q=80",
    },
  ];

  const defaultBestSelling = [
    {
      _id: "bs1",
      name: "Dennis Lingo Men Cotton Shirt",
      price: 699,
      originalPrice: 1499,
      rating: 4.3,
      reviewsCount: "2.1k",
      badge: "Bestseller",
      image: "https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?w=500&auto=format&fit=crop&q=80",
    },
    {
      _id: "bs2",
      name: "Fastrack Analog Men Watch",
      price: 1195,
      originalPrice: 2495,
      rating: 4.4,
      reviewsCount: "1.8k",
      badge: "Bestseller",
      image: "https://images.unsplash.com/photo-1524805444758-089113d48a6d?w=500&auto=format&fit=crop&q=80",
    },
  ];

  const categoryItems = [
    { name: "Fashion", image: "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=200&auto=format&fit=crop&q=80" },
    { name: "Electronics", image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=200&auto=format&fit=crop&q=80" },
    { name: "Home & Kitchen", image: "https://images.unsplash.com/photo-1583847268964-b28dc8f51f92?w=200&auto=format&fit=crop&q=80" },
    { name: "Beauty", image: "https://images.unsplash.com/photo-1627384113743-6bd5a479fffd?w=200&auto=format&fit=crop&q=80" },
    { name: "Sports", image: "https://images.unsplash.com/photo-1517838277536-f5f99be501cd?w=200&auto=format&fit=crop&q=80" },
    { name: "More", isIcon: true },
  ];

  const displayFlashSale = flashSale.length > 0 ? flashSale : defaultFlashSaleItems;
  const displayBestSelling = bestSelling.length > 0 ? bestSelling : defaultBestSelling;

  return (
    <div className="space-y-6 pb-8 text-white">
      <SEO
        title="FlashDeal - Big Deals. Bigger Savings."
        description="Exclusive mobile & web flash deals, high discounts, fast delivery on electronics, fashion, and lifestyle items."
      />

      {/* ── 1. Hero Midnight Sale Banner ── */}
      <div className="relative rounded-3xl overflow-hidden bg-gradient-to-br from-[#121326] via-[#1a1233] to-[#250d36] p-6 sm:p-10 border border-white/10 shadow-[0_0_30px_rgba(236,72,153,0.15)]">
        {/* Glow Accents */}
        <div className="absolute top-0 right-0 w-72 h-72 bg-gradient-to-br from-pink-500/20 to-purple-600/30 rounded-full blur-3xl -z-0 pointer-events-none" />
        <div className="absolute bottom-0 left-10 w-48 h-48 bg-pink-600/10 rounded-full blur-2xl -z-0 pointer-events-none" />

        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          <div className="lg:col-span-7 space-y-3">
            {/* Tag Badge */}
            <span className="inline-block bg-amber-400 text-black font-extrabold text-[11px] uppercase tracking-wider px-3 py-1 rounded-full shadow-md">
              MIDNIGHT SALE
            </span>

            {/* Headline */}
            <h1 className="text-3xl sm:text-5xl font-black font-display tracking-tight leading-tight text-white">
              Big Deals. <br />
              <span className="bg-gradient-to-r from-pink-400 via-purple-300 to-indigo-200 bg-clip-text text-transparent">
                Bigger Savings.
              </span>
            </h1>

            {/* Subtitle */}
            <p className="text-slate-300 text-sm sm:text-base font-medium">
              Up to <span className="text-amber-400 font-extrabold">50% OFF</span> | On orders over ₹249
            </p>

            {/* Shop Now Button */}
            <div className="pt-2">
              <Link
                to="/products?sale=true"
                className="inline-flex items-center gap-2 bg-white text-slate-900 font-bold px-6 py-3 rounded-full text-sm hover:bg-slate-100 transition-all shadow-[0_0_20px_rgba(255,255,255,0.4)] hover:scale-105"
              >
                Shop Now <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          {/* Banner Hero Image Showcase */}
          <div className="lg:col-span-5 relative flex items-center justify-center">
            <div className="relative w-full max-w-[280px] sm:max-w-[320px] aspect-square flex items-center justify-center">
              <div className="absolute inset-0 bg-gradient-to-tr from-pink-500/30 to-purple-500/30 rounded-full blur-xl" />
              <img
                src="https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600&auto=format&fit=crop&q=80"
                alt="Midnight Sale Highlights"
                className="relative z-10 w-full h-full object-contain drop-shadow-[0_10px_25px_rgba(236,72,153,0.5)] rounded-2xl"
              />
              <div className="absolute -top-2 -right-2 bg-gradient-to-r from-pink-500 to-rose-500 p-3 rounded-2xl shadow-lg rotate-12">
                <Zap className="w-6 h-6 text-white fill-white" />
              </div>
            </div>
          </div>
        </div>

        {/* Carousel Indicators */}
        <div className="flex items-center justify-center gap-2 mt-6">
          <span className="w-6 h-2 bg-white rounded-full" />
          <span className="w-2 h-2 bg-white/30 rounded-full" />
          <span className="w-2 h-2 bg-white/30 rounded-full" />
          <span className="w-2 h-2 bg-white/30 rounded-full" />
        </div>
      </div>

      {/* ── 2. Quick Actions Circle Grid ── */}
      <div className="bg-[#121326] border border-white/10 rounded-2xl p-4 shadow-xl">
        <div className="grid grid-cols-5 gap-2 sm:gap-4 text-center">
          {[
            { label: "Flash Sale", icon: Tag, color: "bg-pink-600 text-white", path: "/flash-sale" },
            { label: "Coupons", icon: Percent, color: "bg-purple-600 text-white", path: "/products?coupons=true" },
            { label: "Free Delivery", icon: Truck, color: "bg-amber-600 text-white", path: "/products?freeDelivery=true" },
            { label: "Top Brands", icon: ShieldCheck, color: "bg-emerald-600 text-white", path: "/products?brands=top" },
            { label: "Support", icon: Headphones, color: "bg-blue-600 text-white", path: "/contact" },
          ].map((action) => {
            const Icon = action.icon;
            return (
              <Link
                key={action.label}
                to={action.path}
                className="flex flex-col items-center group transition-transform hover:scale-105"
              >
                <div
                  className={`w-12 h-12 sm:w-14 sm:h-14 rounded-full ${action.color} flex items-center justify-center shadow-lg group-hover:shadow-[0_0_15px_rgba(236,72,153,0.5)] transition-shadow mb-2`}
                >
                  <Icon className="w-5 h-5 sm:w-6 sm:h-6" />
                </div>
                <span className="text-[11px] sm:text-xs font-semibold text-slate-300 tracking-tight group-hover:text-white">
                  {action.label}
                </span>
              </Link>
            );
          })}
        </div>
      </div>

      {/* ── 3. Shop by Category Section ── */}
      <div className="space-y-4 pt-2">
        <div className="flex items-center justify-between">
          <h2 className="text-lg sm:text-xl font-bold font-display tracking-tight text-white">
            Shop by Category
          </h2>
          <Link
            to="/products"
            className="text-xs sm:text-sm font-semibold text-[#ec4899] hover:text-pink-400 flex items-center gap-1"
          >
            View All <ChevronRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-3 sm:grid-cols-6 gap-3 sm:gap-4">
          {categoryItems.map((cat) => (
            <Link
              key={cat.name}
              to={cat.name === "More" ? "/products" : `/products?category=${encodeURIComponent(cat.name)}`}
              className="flex flex-col items-center group"
            >
              <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full overflow-hidden bg-[#161733] border border-white/10 p-1 flex items-center justify-center group-hover:border-[#ec4899] transition-all shadow-md group-hover:scale-105">
                {cat.isIcon ? (
                  <div className="w-full h-full rounded-full bg-[#1c1d3d] flex items-center justify-center">
                    <SlidersHorizontal className="w-6 h-6 text-slate-300" />
                  </div>
                ) : (
                  <img
                    src={cat.image}
                    alt={cat.name}
                    className="w-full h-full object-cover rounded-full"
                  />
                )}
              </div>
              <span className="text-xs font-semibold text-slate-300 mt-2 tracking-tight group-hover:text-white">
                {cat.name}
              </span>
            </Link>
          ))}
        </div>
      </div>

      {/* ── 4. Flash Sale Section with Live Timer ── */}
      <div className="space-y-4 pt-4">
        <div className="flex items-center justify-between flex-wrap gap-2">
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-1.5 text-lg sm:text-xl font-bold font-display text-white">
              <Zap className="w-5 h-5 text-[#ec4899] fill-[#ec4899]" />
              Flash Sale
            </div>

            {/* Countdown Badge */}
            <div className="flex items-center gap-1.5 bg-pink-950/80 border border-pink-500/40 text-pink-300 px-3 py-1 rounded-full text-xs font-mono font-bold shadow-[0_0_10px_rgba(236,72,153,0.3)]">
              <Clock className="w-3.5 h-3.5" />
              <span>
                {String(timeLeft.hours).padStart(2, "0")} : {String(timeLeft.minutes).padStart(2, "0")} :{" "}
                {String(timeLeft.seconds).padStart(2, "0")}
              </span>
            </div>
          </div>

          <Link
            to="/flash-sale"
            className="text-xs sm:text-sm font-semibold text-[#ec4899] hover:text-pink-400 flex items-center gap-1"
          >
            View All <ChevronRight className="w-4 h-4" />
          </Link>
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4">
          {displayFlashSale.slice(0, 4).map((product) => {
            const discountPct =
              product.discount ||
              (product.originalPrice && product.price
                ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
                : 40);

            return (
              <div
                key={product._id}
                onClick={() => navigate(`/products/${product._id}`)}
                className="bg-[#121326] border border-white/10 rounded-2xl p-3 flex flex-col justify-between hover:border-pink-500/50 transition-all duration-300 group cursor-pointer shadow-lg relative overflow-hidden"
              >
                {/* Discount Tag */}
                <div className="absolute top-3 left-3 z-10 bg-[#f43f5e] text-white text-[10px] font-extrabold px-2 py-0.5 rounded-md shadow-md">
                  -{discountPct}%
                </div>

                {/* Product Image */}
                <div className="w-full aspect-square bg-[#161733] rounded-xl overflow-hidden mb-3 relative flex items-center justify-center p-2">
                  <img
                    src={product.image || product.images?.[0]?.url || "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500&auto=format&fit=crop&q=80"}
                    alt={product.name || product.title}
                    className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-300"
                  />
                </div>

                {/* Title & Pricing */}
                <div className="space-y-2">
                  <h3 className="text-xs sm:text-sm font-semibold text-slate-200 line-clamp-2 leading-snug group-hover:text-white">
                    {product.name || product.title}
                  </h3>

                  <div className="flex items-center justify-between pt-1">
                    <div>
                      <div className="text-sm sm:text-base font-extrabold text-white">
                        ₹{(product.price || 999).toLocaleString("en-IN")}
                      </div>
                      {(product.originalPrice || product.compareAtPrice) && (
                        <div className="text-[11px] text-slate-400 line-through">
                          ₹{(product.originalPrice || product.compareAtPrice).toLocaleString("en-IN")}
                        </div>
                      )}
                    </div>

                    {/* Pink Quick Add Button */}
                    <button
                      onClick={(e) => handleQuickAdd(e, product)}
                      aria-label="Add to cart"
                      className="w-8 h-8 rounded-full bg-gradient-to-r from-pink-500 to-rose-500 text-white flex items-center justify-center shadow-[0_0_12px_rgba(236,72,153,0.5)] hover:scale-110 active:scale-95 transition-transform"
                    >
                      <Plus className="w-4 h-4 stroke-[3]" />
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* ── 5. Best Selling Section ── */}
      <div className="space-y-4 pt-4">
        <div className="flex items-center justify-between">
          <h2 className="text-lg sm:text-xl font-bold font-display tracking-tight text-white">
            Best Selling
          </h2>
          <Link
            to="/products?sort=best_selling"
            className="text-xs sm:text-sm font-semibold text-[#ec4899] hover:text-pink-400 flex items-center gap-1"
          >
            View All <ChevronRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
          {displayBestSelling.slice(0, 2).map((product) => (
            <div
              key={product._id}
              onClick={() => navigate(`/products/${product._id}`)}
              className="bg-[#121326] border border-white/10 rounded-2xl p-4 flex gap-4 items-center hover:border-pink-500/50 transition-all duration-300 group cursor-pointer shadow-xl relative"
            >
              {/* Product Image */}
              <div className="w-24 h-24 sm:w-28 sm:h-28 bg-[#161733] rounded-xl overflow-hidden shrink-0 relative flex items-center justify-center p-2">
                <span className="absolute top-1 left-1 bg-emerald-500/90 text-white text-[9px] font-bold px-2 py-0.5 rounded-md">
                  Bestseller
                </span>
                <img
                  src={product.image || product.images?.[0]?.url || "https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?w=500&auto=format&fit=crop&q=80"}
                  alt={product.name || product.title}
                  className="w-full h-full object-contain group-hover:scale-105 transition-transform"
                />
              </div>

              {/* Info */}
              <div className="flex-1 space-y-1.5">
                <h3 className="text-xs sm:text-sm font-semibold text-slate-200 line-clamp-2 leading-snug group-hover:text-white">
                  {product.name || product.title}
                </h3>

                {/* Rating */}
                <div className="flex items-center gap-1 text-xs text-amber-400 font-bold">
                  <span>{product.rating || 4.3}</span>
                  <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                  <span className="text-[11px] text-slate-400 font-normal">
                    ({product.reviewsCount || "2.1k"})
                  </span>
                </div>

                <div className="flex items-center justify-between pt-1">
                  <div>
                    <span className="text-sm sm:text-base font-extrabold text-white">
                      ₹{(product.price || 699).toLocaleString("en-IN")}
                    </span>
                    {(product.originalPrice || product.compareAtPrice) && (
                      <span className="text-[11px] text-slate-400 line-through ml-2">
                        ₹{(product.originalPrice || product.compareAtPrice).toLocaleString("en-IN")}
                      </span>
                    )}
                  </div>

                  <button
                    onClick={(e) => handleQuickAdd(e, product)}
                    aria-label="Add to cart"
                    className="w-8 h-8 rounded-full bg-gradient-to-r from-pink-500 to-rose-500 text-white flex items-center justify-center shadow-[0_0_12px_rgba(236,72,153,0.5)] hover:scale-110 active:scale-95 transition-transform"
                  >
                    <Plus className="w-4 h-4 stroke-[3]" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default HomePage;
