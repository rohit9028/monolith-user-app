const Loader = ({ size = 32, className = "" }) => (
  <div className={`flex items-center justify-center ${className}`} role="status" aria-label="Loading">
    <span
      className="rounded-full animate-spin"
      style={{
        width: size,
        height: size,
        border: "3px solid rgba(139,92,246,0.15)",
        borderTopColor: "#8b5cf6",
        boxShadow: "0 0 12px rgba(139,92,246,0.3)",
      }}
    />
  </div>
);

export default Loader;
