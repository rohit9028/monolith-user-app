import { AnimatePresence, motion } from "framer-motion";
import { FiX } from "react-icons/fi";

const Drawer = ({ isOpen, onClose, title, children, side = "right", width = "max-w-md" }) => {
  const x = side === "right" ? { closed: "100%", open: 0 } : { closed: "-100%", open: 0 };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[9999] overflow-hidden">
          <motion.div
            className="absolute inset-0 backdrop-blur-md"
            style={{ background: "rgba(0,0,0,0.8)" }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
          />
          <motion.div
            className={`absolute top-0 ${side}-0 h-full w-full ${width} flex flex-col`}
            style={{
              background: "#0f0f1a",
              backdropFilter: "blur(25px)",
              WebkitBackdropFilter: "blur(25px)",
              borderLeft: side === "right" ? "1px solid rgba(139, 92, 246, 0.25)" : "none",
              borderRight: side === "left" ? "1px solid rgba(139, 92, 246, 0.25)" : "none",
              boxShadow: side === "right"
                ? "-20px 0 60px rgba(0,0,0,0.9)"
                : "20px 0 60px rgba(0,0,0,0.9)",
            }}
            initial={{ x: x.closed }}
            animate={{ x: x.open }}
            exit={{ x: x.closed }}
            transition={{ type: "tween", duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
          >
            <div
              className="flex items-center justify-between px-5 py-4 shrink-0"
              style={{ borderBottom: "1px solid rgba(255,255,255,0.08)" }}
            >
              <h3 className="text-lg font-semibold" style={{ color: "#f1f5f9" }}>{title}</h3>
              <button
                onClick={onClose}
                aria-label="Close"
                className="p-1.5 rounded-lg transition-colors"
                style={{ color: "rgba(255,255,255,0.5)" }}
                onMouseEnter={(e) => { e.currentTarget.style.background = "rgba(139,92,246,0.15)"; e.currentTarget.style.color = "#a78bfa"; }}
                onMouseLeave={(e) => { e.currentTarget.style.background = "transparent"; e.currentTarget.style.color = "rgba(255,255,255,0.5)"; }}
              >
                <FiX size={20} />
              </button>
            </div>
            <div className="flex-1 min-h-0 flex flex-col overflow-hidden">{children}</div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default Drawer;
