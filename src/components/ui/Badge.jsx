const VARIANT_STYLES = {
  accent: { background: "linear-gradient(135deg, #8b5cf6, #6d28d9)", color: "#fff" },
  dark: { background: "rgba(255,255,255,0.08)", color: "#e2e8f0", border: "1px solid rgba(255,255,255,0.12)" },
  outline: { border: "1px solid rgba(139,92,246,0.4)", color: "#a78bfa", background: "rgba(139,92,246,0.08)" },
  success: { background: "rgba(16,185,129,0.2)", color: "#34d399", border: "1px solid rgba(16,185,129,0.3)" },
  warning: { background: "rgba(245,158,11,0.2)", color: "#fbbf24", border: "1px solid rgba(245,158,11,0.3)" },
  muted: { background: "rgba(255,255,255,0.05)", color: "rgba(255,255,255,0.4)", border: "1px solid rgba(255,255,255,0.08)" },
};

const Badge = ({ children, variant = "dark", className = "" }) => (
  <span
    className={`inline-flex items-center px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wide rounded-lg ${className}`}
    style={VARIANT_STYLES[variant] || VARIANT_STYLES.dark}
  >
    {children}
  </span>
);

export default Badge;
