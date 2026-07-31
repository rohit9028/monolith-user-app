import { forwardRef } from "react";
import { classNames } from "../../utils/formatters";

const Input = forwardRef(({ label, error, className = "", id, ...props }, ref) => {
  const inputId = id || props.name;
  return (
    <div className="w-full">
      {label && (
        <label htmlFor={inputId} className="label-caps mb-2 block">
          {label}
        </label>
      )}
      <input
        id={inputId}
        ref={ref}
        className={classNames("input-field", className)}
        style={error ? { borderColor: "rgba(248,113,113,0.6)", boxShadow: "0 0 0 3px rgba(248,113,113,0.1)" } : {}}
        aria-invalid={error ? "true" : "false"}
        {...props}
      />
      {error && (
        <p className="mt-1.5 text-xs flex items-center gap-1" style={{ color: "#f87171" }}>
          {error}
        </p>
      )}
    </div>
  );
});

Input.displayName = "Input";
export default Input;
