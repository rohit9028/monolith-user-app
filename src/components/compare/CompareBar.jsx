import { useSelector, useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { FiX, FiBarChart2, FiTrash2 } from "react-icons/fi";
import {
  selectCompareItems,
  removeFromCompare,
  clearCompare,
} from "../../redux/slices/compareSlice";
import { getImageUrl } from "../../utils/formatters";

/**
 * CompareBar — floating bottom bar shown when ≥1 product is selected for comparison.
 * Sticks to bottom of screen.
 */
const CompareBar = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const items = useSelector(selectCompareItems);

  return (
    <AnimatePresence>
      {items.length > 0 && (
        <motion.div
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 100, opacity: 0 }}
          transition={{ type: "spring", stiffness: 260, damping: 22 }}
          className="fixed bottom-0 left-0 right-0 z-50"
          style={{
            background: "rgba(13,13,26,0.97)",
            backdropFilter: "blur(24px)",
            borderTop: "1px solid rgba(139,92,246,0.35)",
            boxShadow: "0 -8px 40px rgba(139,92,246,0.2)",
          }}
        >
          <div className="max-w-6xl mx-auto px-4 py-3 flex items-center gap-4">
            {/* Selected product thumbnails */}
            <div className="flex items-center gap-2 flex-1 overflow-x-auto">
              {items.map((product) => (
                <motion.div
                  key={product._id}
                  initial={{ scale: 0.8, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={{ scale: 0.8, opacity: 0 }}
                  className="relative shrink-0 group"
                >
                  <img
                    src={getImageUrl(product.thumbnail || product.images?.[0])}
                    alt={product.name}
                    className="w-11 h-11 object-cover rounded-xl"
                    style={{ border: "1px solid rgba(139,92,246,0.35)" }}
                  />
                  <button
                    onClick={() => dispatch(removeFromCompare(product._id))}
                    className="absolute -top-1.5 -right-1.5 w-4 h-4 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                    style={{ background: "#ef4444", color: "#fff" }}
                    aria-label={`Remove ${product.name} from comparison`}
                  >
                    <FiX size={9} />
                  </button>
                </motion.div>
              ))}

              {/* Empty slots */}
              {Array.from({ length: Math.max(0, 4 - items.length) }).map((_, i) => (
                <div
                  key={`empty-${i}`}
                  className="w-11 h-11 rounded-xl shrink-0 flex items-center justify-center"
                  style={{
                    border: "1px dashed rgba(255,255,255,0.12)",
                    background: "rgba(255,255,255,0.03)",
                  }}
                >
                  <span style={{ color: "rgba(255,255,255,0.2)", fontSize: "18px" }}>+</span>
                </div>
              ))}

              <span className="text-sm font-semibold ml-2 shrink-0" style={{ color: "#e2e8f0" }}>
                {items.length} Product{items.length > 1 ? "s" : ""} Selected
              </span>
            </div>

            {/* Actions */}
            <div className="flex items-center gap-2 shrink-0">
              <button
                onClick={() => dispatch(clearCompare())}
                className="flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold transition-all"
                style={{
                  background: "rgba(239,68,68,0.12)",
                  border: "1px solid rgba(239,68,68,0.25)",
                  color: "#f87171",
                }}
                onMouseEnter={(e) => { e.currentTarget.style.background = "rgba(239,68,68,0.22)"; }}
                onMouseLeave={(e) => { e.currentTarget.style.background = "rgba(239,68,68,0.12)"; }}
              >
                <FiTrash2 size={13} />
                <span className="hidden sm:inline">Clear</span>
              </button>

              <button
                onClick={() => navigate("/compare")}
                disabled={items.length < 2}
                className="flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold transition-all disabled:opacity-40 disabled:cursor-not-allowed"
                style={{
                  background: items.length >= 2
                    ? "linear-gradient(135deg, #8b5cf6, #6d28d9)"
                    : "rgba(100,116,139,0.2)",
                  color: "#fff",
                  border: "none",
                }}
              >
                <FiBarChart2 size={13} />
                Compare Now
              </button>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default CompareBar;
