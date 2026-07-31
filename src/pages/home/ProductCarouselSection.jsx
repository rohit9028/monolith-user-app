import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import ProductCard from "../../components/product/ProductCard";
import { ProductCardSkeleton } from "../../components/ui/Skeletons";
import "swiper/css";
import "swiper/css/navigation";

const ProductCarouselSection = ({ title, subtitle, products, isLoading, viewAllTo = "/products" }) => {
  return (
    <section className="container-app py-12 sm:py-16">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="flex items-end justify-between mb-8"
      >
        <div>
          <h2 className="text-2xl sm:text-3xl font-bold font-display" style={{ color: "#f1f5f9" }}>
            {title}
          </h2>
          {subtitle && (
            <p className="text-sm mt-1" style={{ color: "rgba(255,255,255,0.45)" }}>
              {subtitle}
            </p>
          )}
        </div>
        <Link
          to={viewAllTo}
          className="text-sm font-medium shrink-0 transition-colors"
          style={{ color: "rgba(139,92,246,0.8)" }}
          onMouseEnter={(e) => { e.currentTarget.style.color = "#a78bfa"; }}
          onMouseLeave={(e) => { e.currentTarget.style.color = "rgba(139,92,246,0.8)"; }}
        >
          View all →
        </Link>
      </motion.div>

      {isLoading ? (
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-5">
          {Array.from({ length: 4 }).map((_, i) => (
            <ProductCardSkeleton key={i} />
          ))}
        </div>
      ) : products.length === 0 ? (
        <p className="text-sm" style={{ color: "rgba(255,255,255,0.4)" }}>No products to show yet.</p>
      ) : (
        <Swiper
          modules={[Navigation]}
          navigation
          spaceBetween={20}
          slidesPerView={2}
          breakpoints={{
            640: { slidesPerView: 3 },
            1024: { slidesPerView: 4 },
          }}
          className="!pb-2"
        >
          {products.map((product) => (
            <SwiperSlide key={product._id}>
              <ProductCard product={product} />
            </SwiperSlide>
          ))}
        </Swiper>
      )}
    </section>
  );
};

export default ProductCarouselSection;
