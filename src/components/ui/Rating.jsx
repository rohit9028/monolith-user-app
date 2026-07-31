import { FiStar } from "react-icons/fi";
import { classNames } from "../../utils/formatters";

const Rating = ({ value = 0, count, size = 14, showCount = true, className = "" }) => {
  return (
    <div className={classNames("flex items-center gap-1.5", className)}>
      <div className="flex items-center gap-0.5" aria-label={`Rated ${value} out of 5`}>
        {[1, 2, 3, 4, 5].map((star) => (
          <FiStar
            key={star}
            size={size}
            style={{
              color: star <= Math.round(value) ? "#f59e0b" : "rgba(255,255,255,0.15)",
              fill: star <= Math.round(value) ? "#f59e0b" : "transparent",
            }}
          />
        ))}
      </div>
      {showCount && (
        <span className="text-xs" style={{ color: "rgba(255,255,255,0.35)" }}>
          {value ? value.toFixed(1) : "0.0"} {count !== undefined && `(${count})`}
        </span>
      )}
    </div>
  );
};

export default Rating;
