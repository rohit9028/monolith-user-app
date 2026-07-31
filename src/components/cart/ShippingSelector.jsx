import { FiTruck, FiZap } from "react-icons/fi";
import { formatCurrency, formatDate } from "../../utils/formatters";

const ShippingSelector = ({ options = [], selected = "standard", onChange, subtotal = 0 }) => {
  const FREE_THRESHOLD = 999;

  return (
    <div className="space-y-3">
      <h3 className="text-sm font-semibold text-white/70">Shipping Method</h3>

      {subtotal > 0 && subtotal < FREE_THRESHOLD && (
        <div className="text-xs text-purple-300 bg-purple-500/10 border border-purple-500/20 rounded-lg px-3 py-2">
          Add {formatCurrency(FREE_THRESHOLD - subtotal)} more for FREE standard shipping! 🎉
        </div>
      )}

      <div className="space-y-2">
        {options.map((opt) => (
          <label
            key={opt.method}
            htmlFor={`shipping-${opt.method}`}
            className={`
              flex items-center gap-3 p-3 rounded-xl border cursor-pointer transition-all duration-200
              ${selected === opt.method
                ? "border-purple-500/60 bg-purple-500/10"
                : "border-white/10 bg-white/5 hover:border-white/20"
              }
            `}
          >
            <input
              type="radio"
              id={`shipping-${opt.method}`}
              name="shipping"
              value={opt.method}
              checked={selected === opt.method}
              onChange={() => onChange(opt.method)}
              className="accent-purple-500"
            />
            <div className="flex-1">
              <div className="flex items-center gap-2">
                {opt.method === "express" ? (
                  <FiZap size={14} className="text-amber-400" />
                ) : (
                  <FiTruck size={14} className="text-emerald-400" />
                )}
                <span className="font-semibold text-white text-sm">{opt.label}</span>
              </div>
              <p className="text-xs text-white/50 mt-0.5">{opt.days}</p>
            </div>
            <div className="text-right">
              {opt.isFree ? (
                <span className="text-emerald-400 font-bold text-sm">FREE</span>
              ) : (
                <span className="text-white font-semibold text-sm">{formatCurrency(opt.charge)}</span>
              )}
            </div>
          </label>
        ))}
      </div>
    </div>
  );
};

export default ShippingSelector;
