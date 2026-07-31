import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { useDispatch } from "react-redux";
import { FiShoppingBag, FiStar } from "react-icons/fi";
import { addItemToCart } from "../../redux/slices/cartSlice";
import recommendationService from "../../services/recommendation.service";

const RecommendationCarousel = ({ title, subtitle, products = [] }) => {
  const dispatch = useDispatch();

  if (!products || products.length === 0) return null;

  const handleProductClick = (productId) => {
    recommendationService.recordEvent({
      eventType: "product_view",
      productId,
      metadata: { source: "recommendation_carousel" },
    });
  };

  const handleAddToCart = (product) => {
    dispatch(addItemToCart({ productId: product._id, quantity: 1 }));
    recommendationService.recordEvent({
      eventType: "add_to_cart",
      productId: product._id,
      metadata: { source: "recommendation_carousel" },
    });
  };

  return (
    <section className="py-12">
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 border-b border-line pb-4">
          <div>
            <h3 className="text-2xl font-black font-display text-ink tracking-tight">{title}</h3>
            {subtitle && <p className="text-xs text-muted mt-0.5">{subtitle}</p>}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {products.map((product) => (
            <motion.div
              key={product._id}
              whileHover={{ y: -4 }}
              transition={{ duration: 0.2 }}
              className="bg-card border border-line rounded-2xl p-4 flex flex-col justify-between space-y-4 hover:border-purple-500/40 transition-colors shadow-sm relative group"
            >
              <Link
                to={`/products/${product.slug || product._id}`}
                onClick={() => handleProductClick(product._id)}
                className="block overflow-hidden rounded-xl bg-paper aspect-square relative"
              >
                <img
                  src={product.images?.[0]?.url || product.images?.[0] || "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=400&q=80"}
                  alt={product.name || product.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </Link>

              <div className="space-y-2 flex-1 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] uppercase font-bold text-purple-400 tracking-wider">
                      {product.brand?.name || product.category?.name || "Recommended"}
                    </span>
                    {product.ratings > 0 && (
                      <span className="flex items-center gap-1 text-[11px] font-bold text-amber-400">
                        <FiStar size={12} className="fill-amber-400" /> {product.ratings}
                      </span>
                    )}
                  </div>
                  <Link
                    to={`/products/${product.slug || product._id}`}
                    onClick={() => handleProductClick(product._id)}
                    className="text-sm font-bold text-ink hover:text-purple-400 line-clamp-1 transition-colors block mt-0.5"
                  >
                    {product.name || product.title}
                  </Link>
                </div>

                <div className="flex items-center justify-between pt-2 border-t border-line/60">
                  <span className="text-lg font-black text-ink">₹{product.price?.toLocaleString("en-IN")}</span>
                  <button
                    onClick={() => handleAddToCart(product)}
                    className="p-2.5 bg-purple-500/10 text-purple-400 hover:bg-purple-600 hover:text-white rounded-xl transition-colors"
                    title="Add to Cart"
                  >
                    <FiShoppingBag size={16} />
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default RecommendationCarousel;
