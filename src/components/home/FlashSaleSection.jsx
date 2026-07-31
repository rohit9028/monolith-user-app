import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { FiClock, FiZap, FiShoppingBag } from "react-icons/fi";
import { fetchActiveFlashSale, selectActiveFlashSale } from "../../redux/slices/flashSaleSlice";
import { addItemToCart } from "../../redux/slices/cartSlice";

const FlashSaleSection = () => {
  const dispatch = useDispatch();
  const activeSale = useSelector(selectActiveFlashSale);

  const [timeLeft, setTimeLeft] = useState({ hours: "00", minutes: "00", seconds: "00", isExpired: false });

  useEffect(() => {
    dispatch(fetchActiveFlashSale());
  }, [dispatch]);

  // Live countdown timer calculation relative to server-provided endDate
  useEffect(() => {
    if (!activeSale?.endDate) return;

    const targetTime = new Date(activeSale.endDate).getTime();

    const updateTimer = () => {
      const now = new Date().getTime();
      const difference = targetTime - now;

      if (difference <= 0) {
        setTimeLeft({ hours: "00", minutes: "00", seconds: "00", isExpired: true });
      } else {
        const hours = Math.floor(difference / (1000 * 60 * 60));
        const minutes = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((difference % (1000 * 60)) / 1000);

        setTimeLeft({
          hours: String(hours).padStart(2, "0"),
          minutes: String(minutes).padStart(2, "0"),
          seconds: String(seconds).padStart(2, "0"),
          isExpired: false,
        });
      }
    };

    updateTimer();
    const interval = setInterval(updateTimer, 1000);
    return () => clearInterval(interval);
  }, [activeSale?.endDate]);

  if (!activeSale || !activeSale.products || activeSale.products.length === 0) {
    return null;
  }

  const handleAddToCart = (product) => {
    if (!product || timeLeft.isExpired) return;
    dispatch(addItemToCart({ productId: product._id, quantity: 1 }));
  };

  return (
    <section className="py-16 bg-paper border-y border-line relative overflow-hidden">
      {/* Background Glow */}
      <div
        className="absolute top-0 right-10 w-80 h-80 rounded-full pointer-events-none opacity-20"
        style={{ background: "radial-gradient(circle, #8b5cf6 0%, transparent 70%)", filter: "blur(60px)" }}
      />

      <div className="container-app relative z-10 space-y-8">
        {/* Header with Title and Live Server Countdown */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-6 border-b border-line">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-rose-500/10 text-rose-400 border border-rose-500/30 mb-2">
              <FiZap className="animate-bounce" /> {activeSale.name || "FLASH SALE"}
            </div>
            <h2 className="text-3xl sm:text-4xl font-black font-display text-ink tracking-tight">
              Limited Time Deals
            </h2>
          </div>

          {/* Live Countdown Box */}
          <div className="flex items-center gap-3 bg-card border border-line p-4 rounded-2xl shadow-lg self-start md:self-auto">
            <FiClock className="text-purple-400 text-xl animate-pulse" />
            <span className="text-xs font-bold text-muted uppercase tracking-wider mr-1">
              {timeLeft.isExpired ? "Sale Status:" : "Ends In:"}
            </span>

            {timeLeft.isExpired ? (
              <span className="text-sm font-bold text-rose-400 uppercase">Sale Ended</span>
            ) : (
              <div className="flex items-center gap-2 text-ink font-mono font-black text-xl">
                <div className="bg-paper px-2.5 py-1 rounded-lg border border-line min-w-[42px] text-center">
                  {timeLeft.hours}
                  <span className="block text-[9px] font-sans font-normal text-muted uppercase">Hours</span>
                </div>
                <span>:</span>
                <div className="bg-paper px-2.5 py-1 rounded-lg border border-line min-w-[42px] text-center">
                  {timeLeft.minutes}
                  <span className="block text-[9px] font-sans font-normal text-muted uppercase">Mins</span>
                </div>
                <span>:</span>
                <div className="bg-paper px-2.5 py-1 rounded-lg border border-line min-w-[42px] text-center text-purple-400">
                  {timeLeft.seconds}
                  <span className="block text-[9px] font-sans font-normal text-muted uppercase">Secs</span>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Product Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {activeSale.products.map((item) => {
            const product = item.product;
            if (!product) return null;

            const originalPrice = item.originalPrice || product.price || 0;
            const salePrice = item.salePrice || originalPrice;
            const discountPct = item.discountPercentage || 0;
            const claimedPct = item.claimedPercentage || 0;

            return (
              <motion.div
                key={item._id || product._id}
                whileHover={{ y: -4 }}
                transition={{ duration: 0.2 }}
                className="bg-card border border-line rounded-2xl p-4 flex flex-col justify-between space-y-4 hover:border-purple-500/50 transition-colors shadow-sm relative group"
              >
                {/* Discount Badge */}
                {discountPct > 0 && (
                  <span className="absolute top-6 left-6 z-10 bg-rose-600 text-white text-[11px] font-black uppercase px-2.5 py-1 rounded-md shadow-md">
                    {discountPct}% OFF
                  </span>
                )}

                {/* Product Image */}
                <Link to={`/products/${product.slug || product._id}`} className="block overflow-hidden rounded-xl bg-paper aspect-square relative">
                  <img
                    src={product.images?.[0]?.url || product.images?.[0] || "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=400&q=80"}
                    alt={product.name || product.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </Link>

                {/* Product Info */}
                <div className="space-y-2 flex-1 flex flex-col justify-between">
                  <div>
                    <span className="text-[10px] uppercase font-bold text-purple-400 tracking-wider">
                      {product.brand?.name || product.category?.name || "Deal"}
                    </span>
                    <Link
                      to={`/products/${product.slug || product._id}`}
                      className="text-sm font-bold text-ink hover:text-purple-400 line-clamp-1 transition-colors block mt-0.5"
                    >
                      {product.name || product.title}
                    </Link>
                  </div>

                  {/* Pricing */}
                  <div className="flex items-baseline gap-2 mt-2">
                    <span className="text-xl font-black text-ink">₹{salePrice.toLocaleString("en-IN")}</span>
                    {originalPrice > salePrice && (
                      <span className="text-xs text-muted line-through">₹{originalPrice.toLocaleString("en-IN")}</span>
                    )}
                  </div>

                  {/* Stock Progress Bar */}
                  <div className="space-y-1.5 pt-2">
                    <div className="flex justify-between text-[11px] font-medium text-muted">
                      <span>Stock Claimed</span>
                      <span className="font-bold text-purple-400">{claimedPct}% Claimed</span>
                    </div>
                    <div className="w-full h-2 bg-paper rounded-full overflow-hidden border border-line">
                      <div
                        className="h-full bg-gradient-to-r from-purple-500 to-indigo-500 rounded-full transition-all duration-500"
                        style={{ width: `${claimedPct}%` }}
                      />
                    </div>
                  </div>

                  {/* Action Button */}
                  <button
                    onClick={() => handleAddToCart(product)}
                    disabled={timeLeft.isExpired || claimedPct >= 100}
                    className={`w-full py-2.5 text-xs font-bold rounded-xl flex items-center justify-center gap-2 transition-all mt-3 ${
                      timeLeft.isExpired || claimedPct >= 100
                        ? "bg-paper text-muted cursor-not-allowed border border-line"
                        : "btn-primary"
                    }`}
                  >
                    <FiShoppingBag /> {timeLeft.isExpired ? "Sale Ended" : claimedPct >= 100 ? "Sold Out" : "Claim Deal"}
                  </button>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default FlashSaleSection;
