import { Link } from "react-router-dom";
import { motion } from "framer-motion";

const FALLBACK_CATEGORIES = [
  { _id: "footwear", name: "Footwear", image: "https://images.unsplash.com/photo-1549298916-b41d501d3772?auto=format&fit=crop&w=600&q=80" },
  { _id: "watches", name: "Timepieces", image: "https://images.unsplash.com/photo-1524805444758-089113d48a6d?auto=format&fit=crop&w=600&q=80" },
  { _id: "outerwear", name: "Outerwear", image: "https://images.unsplash.com/photo-1551028719-00167b16eac5?auto=format&fit=crop&w=600&q=80" },
  { _id: "accessories", name: "Accessories", image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=600&q=80" },
];

const CategoriesSection = ({ categories = [] }) => {
  const list = categories.length > 0 ? categories.slice(0, 4) : FALLBACK_CATEGORIES;

  return (
    <section
      className="py-16 sm:py-20"
      style={{ background: "linear-gradient(180deg, #0f0f1a 0%, #12122a 100%)" }}
    >
      <div className="container-app">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="flex items-end justify-between mb-10"
        >
          <div>
            <span className="label-caps mb-2 block" style={{ color: "rgba(139,92,246,0.8)" }}>Explore</span>
            <h2
              className="text-2xl sm:text-3xl font-bold font-display"
              style={{ color: "#f1f5f9" }}
            >
              Shop by Category
            </h2>
          </div>
          <Link
            to="/products"
            className="text-sm font-medium transition-colors"
            style={{ color: "rgba(139,92,246,0.8)" }}
            onMouseEnter={(e) => { e.currentTarget.style.color = "#a78bfa"; }}
            onMouseLeave={(e) => { e.currentTarget.style.color = "rgba(139,92,246,0.8)"; }}
          >
            View all →
          </Link>
        </motion.div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
          {list.map((cat, idx) => (
            <motion.div
              key={cat._id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: idx * 0.08 }}
              whileHover={{ y: -4 }}
            >
              <Link
                to={`/products?category=${cat._id}`}
                className="group relative block aspect-[4/5] overflow-hidden"
                style={{ borderRadius: "16px" }}
              >
                <img
                  src={cat.image?.url || cat.image}
                  alt={cat.name}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                {/* Gradient overlay */}
                <div
                  className="absolute inset-0 transition-opacity duration-300"
                  style={{ background: "linear-gradient(to top, rgba(15,15,26,0.9) 0%, rgba(15,15,26,0.3) 50%, transparent 100%)" }}
                />
                {/* Hover glow */}
                <div
                  className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  style={{ background: "linear-gradient(to top, rgba(139,92,246,0.3) 0%, transparent 60%)" }}
                />
                <div className="absolute bottom-0 left-0 right-0 p-4">
                  <span
                    className="font-semibold text-lg"
                    style={{ color: "#f1f5f9" }}
                  >
                    {cat.name}
                  </span>
                  <div
                    className="mt-1 h-0.5 w-0 group-hover:w-8 transition-all duration-300 rounded-full"
                    style={{ background: "linear-gradient(90deg, #8b5cf6, #6366f1)" }}
                  />
                </div>
                {/* Purple border on hover */}
                <div
                  className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
                  style={{ border: "1.5px solid rgba(139,92,246,0.5)" }}
                />
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CategoriesSection;
