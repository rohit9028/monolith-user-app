import { useState, forwardRef } from "react";
import { FiEye, FiEyeOff } from "react-icons/fi";
import { classNames } from "../../utils/formatters";

const PasswordInput = forwardRef(({ label, error, className = "", id, placeholder, ...props }, ref) => {
  const [showPassword, setShowPassword] = useState(false);
  const inputId = id || props.name;

  return (
    <div className="w-full font-sans">
      {label && (
        <label htmlFor={inputId} className="label-caps mb-2 block">
          {label}
        </label>
      )}
      <div className="relative">
        <input
          id={inputId}
          ref={ref}
          type={showPassword ? "text" : "password"}
          placeholder={placeholder}
          className={classNames(
            "input-field pr-11",
            error && "border-rose-600 focus:border-rose-600",
            className
          )}
          aria-invalid={error ? "true" : "false"}
          {...props}
        />
        <button
          type="button"
          onClick={() => setShowPassword((prev) => !prev)}
          className="absolute right-3.5 top-1/2 -translate-y-1/2 text-muted hover:text-ink transition-colors"
          title={showPassword ? "Hide Password" : "Show Password"}
        >
          {showPassword ? <FiEyeOff size={16} /> : <FiEye size={16} />}
        </button>
      </div>
      {error && <p className="mt-1.5 text-xs text-rose-600 font-semibold">{error}</p>}
    </div>
  );
});

PasswordInput.displayName = "PasswordInput";
export default PasswordInput;
