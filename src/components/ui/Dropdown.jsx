import { useRef, useState } from "react";
import { FiChevronDown } from "react-icons/fi";
import { useClickOutside } from "../../hooks/useClickOutside";
import { classNames } from "../../utils/formatters";

const Dropdown = ({ label, options, value, onChange, className = "" }) => {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);
  useClickOutside(ref, () => setOpen(false), open);

  const selected = options.find((o) => o.value === value);

  return (
    <div ref={ref} className={classNames("relative", className)}>
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        className="flex items-center justify-between gap-2 px-4 py-2.5 text-sm w-full transition-all"
        style={{
          background: open ? "rgba(139,92,246,0.12)" : "rgba(255,255,255,0.05)",
          border: `1px solid ${open ? "rgba(139,92,246,0.4)" : "rgba(255,255,255,0.1)"}`,
          borderRadius: "10px",
          color: "#e2e8f0",
        }}
        aria-haspopup="listbox"
        aria-expanded={open}
      >
        <span style={{ color: "rgba(255,255,255,0.4)" }}>{label}:</span>
        <span className="font-medium" style={{ color: "#f1f5f9" }}>{selected?.label || "Select"}</span>
        <FiChevronDown
          className={classNames("transition-transform", open && "rotate-180")}
          style={{ color: "rgba(139,92,246,0.7)" }}
        />
      </button>

      {open && (
        <ul
          role="listbox"
          className="absolute z-30 mt-2 w-full min-w-[200px] max-h-72 overflow-y-auto"
          style={{
            background: "rgba(18, 18, 42, 0.97)",
            backdropFilter: "blur(20px)",
            border: "1px solid rgba(139, 92, 246, 0.25)",
            borderRadius: "12px",
            boxShadow: "0 16px 48px rgba(0,0,0,0.5)",
          }}
        >
          {options.map((opt) => (
            <li key={opt.value}>
              <button
                type="button"
                role="option"
                aria-selected={opt.value === value}
                onClick={() => {
                  onChange(opt.value);
                  setOpen(false);
                }}
                className="w-full text-left px-4 py-2.5 text-sm transition-colors"
                style={{
                  background: opt.value === value ? "rgba(139,92,246,0.2)" : "transparent",
                  color: opt.value === value ? "#a78bfa" : "rgba(255,255,255,0.7)",
                  fontWeight: opt.value === value ? 600 : 400,
                }}
                onMouseEnter={(e) => { if (opt.value !== value) { e.currentTarget.style.background = "rgba(139,92,246,0.10)"; e.currentTarget.style.color = "#c4b5fd"; } }}
                onMouseLeave={(e) => { if (opt.value !== value) { e.currentTarget.style.background = "transparent"; e.currentTarget.style.color = "rgba(255,255,255,0.7)"; } }}
              >
                {opt.label}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default Dropdown;
