import { useEffect, useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Link } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { FiArrowRight, FiChevronLeft, FiChevronRight, FiPause, FiPlay } from "react-icons/fi";
import { fetchActiveBanners, selectActiveBanners } from "../../redux/slices/bannerSlice";
import { fetchStoreSettings, selectStoreSettings } from "../../redux/slices/storeSettingsSlice";
import bannerService from "../../services/banner.service";

const DEFAULT_BANNER = "https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=1200&q=80";

const Hero = () => {
  const dispatch = useDispatch();
  const activeBanners = useSelector(selectActiveBanners);
  const settings = useSelector(selectStoreSettings);

  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const touchStartX = useRef(0);
  const touchEndX = useRef(0);

  useEffect(() => {
    dispatch(fetchActiveBanners());
    if (!settings) {
      dispatch(fetchStoreSettings());
    }
  }, [dispatch, settings]);

  // Construct active banner list or single fallback banner
  const banners =
    activeBanners && activeBanners.length > 0
      ? activeBanners
      : [
          {
            _id: "default-fallback",
            title: "Objects that outlast the trend cycle.",
            subtitle: "SS/26 Collection Live",
            description:
              "A curated storefront of footwear, timepieces and outerwear — engineered by artisans, delivered globally.",
            desktopImage: {
              url:
                (typeof settings?.banner === "string" ? settings.banner : settings?.banner?.url) ||
                settings?.bannerUrl ||
                DEFAULT_BANNER,
            },
            mobileImage: {
              url:
                (typeof settings?.banner === "string" ? settings.banner : settings?.banner?.url) ||
                settings?.bannerUrl ||
                DEFAULT_BANNER,
            },
            bannerType: "image",
            ctaText: "Shop the Drop",
            ctaUrl: "/products",
            secondaryCtaText: "Explore watches →",
            secondaryCtaUrl: "/products?category=watches",
          },
        ];

  // Auto-slide effect
  useEffect(() => {
    if (banners.length <= 1 || isPaused) return;

    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % banners.length);
    }, 6000);

    return () => clearInterval(timer);
  }, [banners.length, isPaused]);

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % banners.length);
  };

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev - 1 + banners.length) % banners.length);
  };

  const handleTouchStart = (e) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e) => {
    touchEndX.current = e.changedTouches[0].clientX;
    const diff = touchStartX.current - touchEndX.current;
    if (Math.abs(diff) > 40) {
      if (diff > 0) handleNext();
      else handlePrev();
    }
  };

  const currentBanner = banners[currentIndex] || banners[0];

  const handleBannerClick = (id) => {
    if (id && id !== "default-fallback") {
      bannerService.trackClick(id).catch(() => null);
    }
  };

  return (
    <section
      className="relative overflow-hidden group"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      style={{
        background: "linear-gradient(135deg, #0f0f1a 0%, #12122a 40%, #1a0f2e 70%, #0a0a14 100%)",
        borderBottom: "1px solid rgba(139, 92, 246, 0.15)",
      }}
    >
      {/* Ambient glows */}
      <div
        className="absolute top-0 left-1/4 w-96 h-96 rounded-full pointer-events-none"
        style={{
          background: "radial-gradient(circle, rgba(139,92,246,0.12) 0%, transparent 70%)",
          filter: "blur(40px)",
        }}
      />
      <div
        className="absolute bottom-0 right-1/4 w-80 h-80 rounded-full pointer-events-none"
        style={{
          background: "radial-gradient(circle, rgba(99,102,241,0.10) 0%, transparent 70%)",
          filter: "blur(40px)",
        }}
      />

      <div className="container-app min-h-[75vh] flex flex-col justify-center py-12 relative">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentBanner._id || currentIndex}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="grid grid-cols-1 lg:grid-cols-2 items-center gap-12 min-h-[60vh]"
          >
            {/* Left: Content */}
            <div className="flex flex-col justify-center relative z-10 space-y-6">
              {currentBanner.subtitle && (
                <motion.span
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: 0.1 }}
                  className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest px-3.5 py-1.5 rounded-full self-start"
                  style={{
                    background: "rgba(139,92,246,0.15)",
                    border: "1px solid rgba(139,92,246,0.35)",
                    color: "#a78bfa",
                  }}
                >
                  <span className="w-1.5 h-1.5 rounded-full animate-pulse" style={{ background: "#8b5cf6" }} />
                  {currentBanner.subtitle}
                </motion.span>
              )}

              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="text-4xl sm:text-6xl lg:text-7xl font-black font-display leading-[1.02] tracking-tight"
                style={{ color: currentBanner.textColor || "#f1f5f9" }}
              >
                {currentBanner.title}
              </motion.h1>

              {currentBanner.description && (
                <motion.p
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.3 }}
                  className="max-w-md text-sm sm:text-base leading-relaxed"
                  style={{ color: "rgba(255,255,255,0.6)" }}
                >
                  {currentBanner.description}
                </motion.p>
              )}

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.4 }}
                className="flex flex-wrap items-center gap-4 pt-2"
              >
                {currentBanner.ctaText && (
                  <Link
                    to={currentBanner.ctaUrl || "/products"}
                    onClick={() => handleBannerClick(currentBanner._id)}
                    className="btn-primary flex items-center gap-2 px-6 py-3 text-sm"
                  >
                    {currentBanner.ctaText} <FiArrowRight />
                  </Link>
                )}
                {currentBanner.secondaryCtaText && (
                  <Link
                    to={currentBanner.secondaryCtaUrl || "/products"}
                    onClick={() => handleBannerClick(currentBanner._id)}
                    className="text-sm font-medium transition-colors hover:text-purple-400"
                    style={{ color: "rgba(255,255,255,0.65)" }}
                  >
                    {currentBanner.secondaryCtaText}
                  </Link>
                )}
              </motion.div>
            </div>

            {/* Right: Media (Image or Video) */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="relative min-h-[320px] lg:min-h-[440px] rounded-3xl overflow-hidden shadow-2xl border border-line flex items-center justify-center bg-paper"
            >
              {currentBanner.bannerType === "video" && currentBanner.video?.url ? (
                <video
                  src={currentBanner.video.url}
                  autoPlay
                  muted
                  loop
                  playsInline
                  poster={currentBanner.desktopImage?.url || DEFAULT_BANNER}
                  className="absolute inset-0 w-full h-full object-cover"
                />
              ) : (
                <picture className="w-full h-full">
                  <source
                    media="(max-width: 640px)"
                    srcSet={currentBanner.mobileImage?.url || currentBanner.desktopImage?.url || DEFAULT_BANNER}
                  />
                  <img
                    src={currentBanner.desktopImage?.url || DEFAULT_BANNER}
                    alt={currentBanner.title}
                    className="absolute inset-0 w-full h-full object-cover"
                    loading="eager"
                    onError={(e) => {
                      e.currentTarget.src = DEFAULT_BANNER;
                    }}
                  />
                </picture>
              )}

              <div
                className="absolute inset-0 pointer-events-none"
                style={{
                  background: `linear-gradient(to right, rgba(15,15,26,${currentBanner.overlayOpacity ?? 0.4}) 0%, transparent 50%, rgba(15,15,26,0.3) 100%)`,
                }}
              />
            </motion.div>
          </motion.div>
        </AnimatePresence>

        {/* Carousel Controls & Pagination Dots */}
        {banners.length > 1 && (
          <div className="flex items-center justify-between mt-8 pt-4 border-t border-line/40">
            <div className="flex items-center gap-2">
              {banners.map((b, idx) => (
                <button
                  key={b._id || idx}
                  onClick={() => setCurrentIndex(idx)}
                  aria-label={`Go to slide ${idx + 1}`}
                  className={`h-2 rounded-full transition-all duration-300 ${
                    idx === currentIndex
                      ? "w-8 bg-purple-500 shadow-glow"
                      : "w-2 bg-white/20 hover:bg-white/40"
                  }`}
                />
              ))}
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={() => setIsPaused((prev) => !prev)}
                className="p-2 text-white/60 hover:text-white transition-colors"
                title={isPaused ? "Play Carousel" : "Pause Carousel"}
              >
                {isPaused ? <FiPlay size={16} /> : <FiPause size={16} />}
              </button>
              <button
                onClick={handlePrev}
                className="p-2.5 rounded-xl border border-line bg-paper text-white/80 hover:text-white hover:border-purple-500 transition-colors"
                aria-label="Previous slide"
              >
                <FiChevronLeft size={18} />
              </button>
              <button
                onClick={handleNext}
                className="p-2.5 rounded-xl border border-line bg-paper text-white/80 hover:text-white hover:border-purple-500 transition-colors"
                aria-label="Next slide"
              >
                <FiChevronRight size={18} />
              </button>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default Hero;
