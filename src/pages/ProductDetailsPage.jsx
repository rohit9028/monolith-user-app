import { useEffect, useState } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import toast from "react-hot-toast";
import { FiShare2, FiTruck, FiShield, FiRotateCcw, FiBarChart2 } from "react-icons/fi";
import SEO from "../components/common/SEO";
import Breadcrumb from "../components/ui/Breadcrumb";
import Rating from "../components/ui/Rating";
import Badge from "../components/ui/Badge";
import ApiError from "../components/common/ApiError";
import { ProductDetailsSkeleton } from "../components/ui/Skeletons";
import ImageGallery from "../components/product/ImageGallery";
import ReviewsSection from "../components/product/ReviewsSection";
import FrequentlyBoughtTogether from "../components/product/FrequentlyBoughtTogether";
import RecommendationCarousel from "../components/recommendations/RecommendationCarousel";
import {
  fetchProductRecommendations,
  selectCustomersAlsoBought,
  selectViewedAlsoViewed,
} from "../redux/slices/recommendationSlice";
import {
  fetchProductDetails,
  clearCurrentProduct,
  fetchProducts,
} from "../redux/slices/productSlice";
import { addToCompare, selectIsInCompare } from "../redux/slices/compareSlice";
import { useCart } from "../hooks/useCart";
import { useWishlist } from "../hooks/useWishlist";
import { useRecentlyViewed } from "../hooks/useRecentlyViewed";
import EmiCalculatorModal from "../components/product/EmiCalculatorModal";
import { formatCurrency, calcDiscountPercent } from "../utils/formatters";

const ProductDetailsPage = () => {
  const { id } = useParams();
  const dispatch = useDispatch();
  const { currentProduct: product, items = [], detailStatus, error } = useSelector((state) => state.products);
  const customersAlsoBought = useSelector(selectCustomersAlsoBought);
  const viewedAlsoViewed = useSelector(selectViewedAlsoViewed);
  const { add } = useCart();
  const { isWishlisted, toggle } = useWishlist();
  const { items: recentlyViewed, addItem: addRecentlyViewed } = useRecentlyViewed();

  const [qty, setQty] = useState(1);
  const [selectedVariants, setSelectedVariants] = useState({});
  const [showEmiModal, setShowEmiModal] = useState(false);

  useEffect(() => {
    dispatch(fetchProductDetails(id));
    dispatch(fetchProductRecommendations(id));
    return () => dispatch(clearCurrentProduct());
  }, [dispatch, id]);

  useEffect(() => {
    if (product) {
      addRecentlyViewed(product);
      dispatch(fetchProducts({ category: product.category?._id, limit: 8 }));
      setQty(1);
      setSelectedVariants({});
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [product?._id]);

  if (detailStatus === "loading") {
    return (
      <div className="container-app py-10">
        <ProductDetailsSkeleton />
      </div>
    );
  }

  if (detailStatus === "failed" || !product) {
    return <ApiError message={error || "Product not found"} onRetry={() => dispatch(fetchProductDetails(id))} />;
  }

  const discountPercent = calcDiscountPercent(product.price, product.discountPrice);
  const finalPrice = product.discountPrice > 0 ? product.discountPrice : product.price;
  const outOfStock = product.stock === 0;
  const wishlisted = isWishlisted(product._id);

  const variantGroups = (product.variants || []).reduce((acc, v) => {
    acc[v.name] = acc[v.name] || [];
    acc[v.name].push(v);
    return acc;
  }, {});

  const handleAddToCart = async () => {
    if (!product) return;
    const pid = product._id || product.id || product.slug;
    if (!pid) return toast.error("Invalid product");
    try {
      await add({
        productId: pid,
        name: product.name,
        image: product.thumbnail?.url || product.images?.[0]?.url,
        price: product.price,
        discountPrice: product.discountPrice,
        stock: product.stock,
        selectedVariant: Object.values(selectedVariants).join(" / ") || null,
        quantity: qty,
      });
      toast.success("Added to cart! 🛒");
    } catch (err) {
      toast.error(typeof err === "string" ? err : "Failed to add item to cart");
    }
  };

  const handleBuyNow = async () => {
    if (!product) return;
    const pid = product._id || product.id || product.slug;
    if (!pid) return toast.error("Invalid product");

    try {
      await add({
        productId: pid,
        name: product.name,
        image: product.thumbnail?.url || product.images?.[0]?.url,
        price: product.price,
        discountPrice: product.discountPrice,
        stock: product.stock,
        selectedVariant: Object.values(selectedVariants).join(" / ") || null,
        quantity: qty,
      });
      window.location.href = "/checkout";
    } catch (err) {
      console.error("Buy now add error:", err);
      toast.error(typeof err === "string" ? err : err?.message || "Failed to proceed to checkout");
    }
  };

  const handleShare = async () => {
    const url = window.location.href;
    if (navigator.share) {
      await navigator.share({ title: product.name, url });
    } else {
      await navigator.clipboard.writeText(url);
      toast.success("Link copied to clipboard");
    }
  };

  const related = (items || []).filter((p) => p && p._id !== product?._id);

  return (
    <div className="container-app py-8">
      <SEO title={product.name} description={product.shortDescription} image={product.thumbnail?.url} />
      <Breadcrumb
        items={[
          { label: "Shop", to: "/products" },
          ...(product.category ? [{ label: product.category.name, to: `/products?category=${product.category._id}` }] : []),
          { label: product.name, to: `/products/${product.slug || product._id}` },
        ]}
      />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 mt-6">
        <ImageGallery images={product.images} />

        <div>
          <p className="label-caps">{product.brand?.name}</p>
          <h1 className="text-2xl sm:text-3xl font-bold font-display mt-2">{product.name}</h1>

          <div className="flex items-center gap-3 mt-3">
            <Rating value={product.averageRating} count={product.numberOfReviews} />
            <span className="text-xs text-muted">SKU: {product.sku}</span>
          </div>

          <div className="flex items-center gap-3 mt-5">
            <span className="text-3xl font-bold">{formatCurrency(finalPrice)}</span>
            {discountPercent > 0 && (
              <>
                <span className="text-lg text-muted line-through">{formatCurrency(product.price)}</span>
                <Badge variant="accent">-{discountPercent}%</Badge>
              </>
            )}
          </div>

          <button
            type="button"
            onClick={() => setShowEmiModal(true)}
            className="mt-2 text-xs font-semibold text-indigo-400 hover:text-indigo-300 flex items-center gap-1.5"
          >
            <span>💳 EMI options starting from {formatCurrency(Math.round(finalPrice / 6))}/mo</span>
            <span className="underline">[View Options]</span>
          </button>

          <EmiCalculatorModal
            productPrice={finalPrice}
            isOpen={showEmiModal}
            onClose={() => setShowEmiModal(false)}
          />

          <p className="text-sm text-muted mt-4 leading-relaxed">{product.shortDescription}</p>

          <div className="mt-4">
            {outOfStock ? (
              <Badge variant="muted">Out of Stock</Badge>
            ) : product.stock <= 10 ? (
              <Badge variant="warning">Only {product.stock} left in stock</Badge>
            ) : (
              <Badge variant="success">In Stock</Badge>
            )}
          </div>

          {Object.entries(variantGroups).map(([name, options]) => (
            <div key={name} className="mt-5">
              <span className="label-caps">{name}</span>
              <div className="flex flex-wrap gap-2 mt-2">
                {options.map((opt) => (
                  <button
                    key={opt.value}
                    onClick={() => setSelectedVariants((s) => ({ ...s, [name]: opt.value }))}
                    className={`px-4 py-2 text-sm border transition-colors ${
                      selectedVariants[name] === opt.value
                        ? "bg-ink text-white border-ink"
                        : "border-ink/20 hover:border-ink"
                    }`}
                  >
                    {opt.value}
                  </button>
                ))}
              </div>
            </div>
          ))}

          <div className="flex flex-wrap items-center gap-4 mt-8">
            <div className="flex items-center border border-ink/20">
              <button className="px-4 py-3" onClick={() => setQty((q) => Math.max(1, q - 1))} aria-label="Decrease quantity">
                −
              </button>
              <span className="px-4 text-sm font-medium">{qty}</span>
              <button
                className="px-4 py-3"
                onClick={() => setQty((q) => Math.min(product.stock, q + 1))}
                aria-label="Increase quantity"
              >
                +
              </button>
            </div>
            <button onClick={handleAddToCart} disabled={outOfStock} className="btn-primary flex-1 min-w-[160px]">
              Add to Cart
            </button>
            <button
              onClick={() => toggle(product)}
              aria-label="Toggle wishlist"
              className={`btn-outline px-4 ${wishlisted ? "bg-ink text-white" : ""}`}
            >
              {wishlisted ? "♥" : "♡"}
            </button>
            <button
              onClick={() => dispatch(addToCompare(product))}
              aria-label="Compare product"
              className="btn-outline px-4 flex items-center gap-1.5 text-xs font-semibold"
            >
              <FiBarChart2 size={15} />
              <span className="hidden sm:inline">Compare</span>
            </button>
            <button onClick={handleShare} aria-label="Share product" className="btn-outline px-4">
              <FiShare2 />
            </button>
          </div>

          <button onClick={handleBuyNow} disabled={outOfStock} className="btn-outline w-full mt-3">
            Buy Now
          </button>

          <div className="grid grid-cols-3 gap-3 mt-8 pt-8 border-t border-line text-center">
            <div className="flex flex-col items-center gap-1.5">
              <FiTruck size={18} />
              <span className="text-[11px] text-muted">Free Shipping</span>
            </div>
            <div className="flex flex-col items-center gap-1.5">
              <FiRotateCcw size={18} />
              <span className="text-[11px] text-muted">30-Day Returns</span>
            </div>
            <div className="flex flex-col items-center gap-1.5">
              <FiShield size={18} />
              <span className="text-[11px] text-muted">{product.warranty}</span>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 mt-16 border-t border-line pt-12">
        <div>
          <h2 className="text-xl font-bold font-display mb-4">Description</h2>
          <p className="text-sm text-muted leading-relaxed whitespace-pre-line">{product.description}</p>
        </div>
        {product.specifications?.length > 0 && (
          <div>
            <h2 className="text-xl font-bold font-display mb-4">Specifications</h2>
            <table className="w-full text-sm">
              <tbody>
                {product.specifications.map((spec, idx) => (
                  <tr key={idx} className="border-b border-line">
                    <td className="py-2.5 text-muted">{spec.key}</td>
                    <td className="py-2.5 font-medium text-right">{spec.value}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      <FrequentlyBoughtTogether productId={product._id} />
      
      <ReviewsSection product={product} />

      <RecommendationCarousel
        title="Customers Also Bought"
        subtitle="Products frequently ordered together by other shoppers"
        products={customersAlsoBought}
      />

      <RecommendationCarousel
        title="Customers Who Viewed This Also Viewed"
        subtitle="Related items explored by customers browsing this product"
        products={viewedAlsoViewed}
      />
    </div>
  );
};

export default ProductDetailsPage;
