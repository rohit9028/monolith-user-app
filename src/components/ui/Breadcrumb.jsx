import { Link } from "react-router-dom";
import { FiChevronRight, FiHome } from "react-icons/fi";

const Breadcrumb = ({ items = [] }) => {
  const trail = [{ label: "Home", to: "/" }, ...items];
  return (
    <nav aria-label="Breadcrumb" className="text-xs">
      <ol className="flex flex-wrap items-center gap-1.5" style={{ color: "rgba(255,255,255,0.35)" }}>
        {trail.map((item, idx) => (
          <li key={idx} className="flex items-center gap-1.5">
            {idx === trail.length - 1 ? (
              <span style={{ color: "rgba(255,255,255,0.75)", fontWeight: 500 }}>{item.label}</span>
            ) : (
              <Link
                to={item.to}
                className="transition-colors flex items-center gap-1"
                style={{ color: "rgba(255,255,255,0.35)" }}
                onMouseEnter={(e) => { e.currentTarget.style.color = "#a78bfa"; }}
                onMouseLeave={(e) => { e.currentTarget.style.color = "rgba(255,255,255,0.35)"; }}
              >
                {idx === 0 && <FiHome size={11} />}
                {item.label}
              </Link>
            )}
            {idx < trail.length - 1 && (
              <FiChevronRight size={12} style={{ color: "rgba(255,255,255,0.2)" }} />
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
};

export default Breadcrumb;
