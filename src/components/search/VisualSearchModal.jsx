import { useState, useRef } from "react";
import { useDispatch, useSelector } from "react-redux";
import { motion, AnimatePresence } from "framer-motion";
import { FiCamera, FiX, FiUploadCloud, FiShoppingBag, FiStar } from "react-icons/fi";
import { Link } from "react-router-dom";
import {
  closeVisualSearchModal,
  executeVisualSearch,
  selectIsVisualModalOpen,
  selectSearchingVisual,
  selectVisualSearchResults,
} from "../../redux/slices/searchSlice";
import { addItemToCart } from "../../redux/slices/cartSlice";

const VisualSearchModal = () => {
  const dispatch = useDispatch();
  const isOpen = useSelector(selectIsVisualModalOpen);
  const loading = useSelector(selectSearchingVisual);
  const results = useSelector(selectVisualSearchResults);

  const [previewUrl, setPreviewUrl] = useState("");
  const fileInputRef = useRef(null);

  if (!isOpen) return null;

  const handleFileSelect = (file) => {
    if (!file) return;
    if (!["image/jpeg", "image/png", "image/webp"].includes(file.type)) {
      alert("Please select a valid image file (JPG, PNG, WEBP)");
      return;
    }
    if (file.size > 5 * 1024 * 1024) {
      alert("Image size should be under 5MB");
      return;
    }

    setPreviewUrl(URL.createObjectURL(file));

    const formData = new FormData();
    formData.append("image", file);
    dispatch(executeVisualSearch(formData));
  };

  const handleDragOver = (e) => {
    e.preventDefault();
  };

  const handleDrop = (e) => {
    e.preventDefault();
    const file = e.dataTransfer.files?.[0];
    if (file) handleFileSelect(file);
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-md overflow-y-auto">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          className="bg-card border border-line p-6 md:p-8 rounded-3xl max-w-4xl w-full shadow-2xl relative font-sans space-y-6 max-h-[90vh] flex flex-col"
        >
          {/* Close button */}
          <div className="flex items-center justify-between border-b border-line pb-4">
            <div className="flex items-center gap-3">
              <div className="p-2.5 bg-purple-500/10 text-purple-400 border border-purple-500/20 rounded-xl">
                <FiCamera size={22} />
              </div>
              <div>
                <h3 className="text-xl font-bold font-display text-ink">Visual Product Search</h3>
                <p className="text-xs text-muted">Upload or drag & drop a photo to find matching products</p>
              </div>
            </div>
            <button
              onClick={() => {
                setPreviewUrl("");
                dispatch(closeVisualSearchModal());
              }}
              className="p-2 text-muted hover:text-ink transition-colors rounded-xl border border-line"
            >
              <FiX size={20} />
            </button>
          </div>

          {/* Upload Area / Preview */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div
              onDragOver={handleDragOver}
              onDrop={handleDrop}
              onClick={() => fileInputRef.current?.click()}
              className="border-2 border-dashed border-line hover:border-purple-500/50 bg-paper rounded-2xl p-6 flex flex-col items-center justify-center cursor-pointer transition-colors text-center relative overflow-hidden group min-h-[220px]"
            >
              {previewUrl ? (
                <div className="relative w-full h-full min-h-[180px] flex items-center justify-center">
                  <img src={previewUrl} alt="Visual Search Query" className="max-h-44 object-contain rounded-xl" />
                  <div className="absolute inset-0 bg-ink/60 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity rounded-xl">
                    <span className="text-xs font-bold text-white flex items-center gap-1.5">
                      <FiUploadCloud /> Change Image
                    </span>
                  </div>
                </div>
              ) : (
                <div className="space-y-3">
                  <div className="w-14 h-14 mx-auto rounded-full bg-purple-500/10 text-purple-400 border border-purple-500/20 flex items-center justify-center">
                    <FiUploadCloud size={24} />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-ink">Click or Drag & Drop Photo</p>
                    <p className="text-[11px] text-muted mt-0.5">Supports JPG, PNG, WEBP up to 5MB</p>
                  </div>
                </div>
              )}
              <input
                ref={fileInputRef}
                type="file"
                accept="image/jpeg,image/png,image/webp"
                className="hidden"
                onChange={(e) => handleFileSelect(e.target.files?.[0])}
              />
            </div>

            {/* Visual Matching Results */}
            <div className="md:col-span-2 space-y-4 overflow-y-auto max-h-[440px] pr-2">
              <div className="flex items-center justify-between border-b border-line pb-2">
                <span className="text-xs font-bold uppercase tracking-wider text-muted">
                  {loading ? "Analyzing Image..." : `Matching Products (${results.length})`}
                </span>
              </div>

              {loading ? (
                <div className="py-16 text-center space-y-3">
                  <div className="w-10 h-10 border-4 border-purple-500/30 border-t-purple-500 rounded-full animate-spin mx-auto" />
                  <p className="text-xs font-bold text-muted">Extracting visual features & matching catalog...</p>
                </div>
              ) : results.length > 0 ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {results.map((product) => (
                    <div
                      key={product._id}
                      className="bg-paper border border-line rounded-xl p-3 flex gap-3 items-center group hover:border-purple-500/40 transition-colors shadow-sm"
                    >
                      <img
                        src={product.images?.[0]?.url || product.images?.[0] || "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=200&q=80"}
                        alt={product.name}
                        className="w-16 h-16 object-cover rounded-lg shrink-0"
                      />
                      <div className="flex-1 min-w-0">
                        <span className="text-[10px] font-bold text-purple-400 uppercase tracking-wider">
                          {product.similarityPercentage ? `${product.similarityPercentage}% Match` : "Match"}
                        </span>
                        <Link
                          to={`/products/${product.slug || product._id}`}
                          onClick={() => dispatch(closeVisualSearchModal())}
                          className="text-xs font-bold text-ink hover:text-purple-400 truncate block mt-0.5"
                        >
                          {product.name || product.title}
                        </Link>
                        <div className="flex items-center justify-between mt-1">
                          <span className="text-sm font-black text-ink">₹{product.price?.toLocaleString("en-IN")}</span>
                          <button
                            onClick={() => dispatch(addItemToCart({ productId: product._id, quantity: 1 }))}
                            className="p-1.5 bg-purple-500/10 text-purple-400 hover:bg-purple-500 hover:text-white rounded-lg transition-colors"
                            title="Add to Cart"
                          >
                            <FiShoppingBag size={14} />
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="py-12 text-center text-muted text-xs">
                  Upload an image to see visually similar products ranked by similarity score.
                </div>
              )}
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};

export default VisualSearchModal;
