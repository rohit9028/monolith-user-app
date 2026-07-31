import { memo } from "react";
import { FiMinus, FiPlus } from "react-icons/fi";

const QuantitySelector = memo(({ quantity, min = 1, max = 10, onChange, disabled = false, size = "md" }) => {
  const isAtMin = quantity <= min;
  const isAtMax = quantity >= max;

  const btnClass = `
    flex items-center justify-center transition-all duration-150
    ${size === "sm" ? "w-7 h-7 text-xs" : "w-9 h-9 text-sm"}
    rounded-lg border border-white/20 bg-white/5 hover:bg-white/10
    disabled:opacity-40 disabled:cursor-not-allowed
    text-white focus:outline-none focus:ring-1 focus:ring-purple-500
  `;

  return (
    <div className="flex items-center gap-1 select-none">
      <button
        id={`qty-dec-${quantity}`}
        type="button"
        aria-label="Decrease quantity"
        className={btnClass}
        onClick={() => !isAtMin && onChange(quantity - 1)}
        disabled={disabled || isAtMin}
      >
        <FiMinus />
      </button>

      <div
        className={`
          flex items-center justify-center font-semibold text-white bg-white/10 rounded-lg
          ${size === "sm" ? "w-8 h-7 text-xs" : "w-10 h-9 text-sm"}
        `}
      >
        {quantity}
      </div>

      <button
        id={`qty-inc-${quantity}`}
        type="button"
        aria-label="Increase quantity"
        className={btnClass}
        onClick={() => !isAtMax && onChange(quantity + 1)}
        disabled={disabled || isAtMax}
      >
        <FiPlus />
      </button>

      {max <= 5 && (
        <span className="text-xs text-amber-400 ml-1">(max {max})</span>
      )}
    </div>
  );
});

QuantitySelector.displayName = "QuantitySelector";
export default QuantitySelector;
