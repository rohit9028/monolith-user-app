import { useEffect } from "react";
import { FiHeart } from "react-icons/fi";
import { useSelector } from "react-redux";
import { motion, AnimatePresence } from "framer-motion";
import SEO from "../components/common/SEO";
import Breadcrumb from "../components/ui/Breadcrumb";
import EmptyState from "../components/common/EmptyState";
import WishlistCard from "../components/wishlist/WishlistCard";
import { WishlistCardSkeleton } from "../components/common/SkeletonLoader";
import { useWishlist } from "../hooks/useWishlist";
import { useCart } from "../hooks/useCart";
import toast from "react-hot-toast";

const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.07 },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 28, scale: 0.96 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.38, ease: [0.22, 1, 0.36, 1] },
  },
  exit: {
    opacity: 0,
    scale: 0.9,
    transition: { duration: 0.22, ease: "easeIn" },
  },
};

const WishlistPage = () => {
  const isLoggedIn = useSelector((s) => s.auth.isAuthenticated);
  const { items, loading, loadWishlist, remove } = useWishlist();
  const { add: addToCart, actionLoading } = useCart();

  useEffect(() => {
    if (isLoggedIn) loadWishlist();
  }, [isLoggedIn, loadWishlist]);

  const handleMoveToCart = (product) => {
    if (!product.stock || product.stock === 0) {
      toast.error("This product is out of stock");
      return;
    }
    addToCart({
      productId: product._id,
      quantity: 1,
      name: product.name,
      image: product.thumbnail?.url || product.images?.[0]?.url,
      price: product.price,
      discountPrice: product.discountPrice || 0,
      stock: product.stock,
    });
    remove(product._id);
    toast.success(`${product.name} moved to cart! 🛒`);
  };

  return (
    <div
      className="min-h-screen"
      style={{
        background:
          "linear-gradient(135deg, #0f0f1a 0%, #12122a 40%, #1a0f2e 70%, #0a0a14 100%)",
      }}
    >
      <div className="container-app py-8">
        <SEO
          title="Your Wishlist — MONOLITH"
          description="Your saved items. Move them to cart when you're ready."
        />
        <Breadcrumb items={[{ label: "Wishlist", to: "/wishlist" }]} />

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: "easeOut" }}
          className="flex items-center justify-between mt-4 mb-8"
        >
          <h1 className="text-3xl sm:text-4xl font-bold font-display text-white flex items-center gap-3">
            <span
              className="w-10 h-10 rounded-xl flex items-center justify-center"
              style={{ background: "rgba(236, 72, 153, 0.2)", border: "1px solid rgba(236, 72, 153, 0.4)" }}
            >
              <FiHeart className="text-pink-400" size={20} />
            </span>
            Your Wishlist
            {items.length > 0 && (
              <motion.span
                key={items.length}
                initial={{ scale: 0.7, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ type: "spring", stiffness: 400, damping: 18 }}
                className="ml-1 text-sm font-normal align-middle px-2.5 py-0.5 rounded-full"
                style={{ background: "rgba(168,85,247,0.2)", color: "rgba(192, 132, 252, 1)", border: "1px solid rgba(168,85,247,0.35)" }}
              >
                {items.length} {items.length === 1 ? "item" : "items"}
              </motion.span>
            )}
          </h1>
        </motion.div>

        {loading ? (
          <div className="grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-4 gap-5 sm:gap-6">
            {[...Array(4)].map((_, i) => (
              <WishlistCardSkeleton key={i} />
            ))}
          </div>
        ) : items.length === 0 ? (
          <EmptyState
            icon={FiHeart}
            title="Your wishlist is empty"
            description="Save items you love so you can find them when you're ready to buy."
            actionLabel="Discover Products"
            actionTo="/products"
          />
        ) : (
          <motion.div
            className="grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-4 gap-5 sm:gap-6"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            <AnimatePresence mode="popLayout">
              {items.map((product) => (
                <motion.div
                  key={product._id}
                  variants={cardVariants}
                  exit="exit"
                  layout
                >
                  <WishlistCard
                    product={product}
                    onMoveToCart={handleMoveToCart}
                    onRemove={remove}
                    actionLoading={actionLoading}
                  />
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        )}
      </div>
    </div>
  );
};

export default WishlistPage;

