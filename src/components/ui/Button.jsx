import { classNames } from "../../utils/formatters";

const VARIANTS = {
  primary: "btn-primary",
  outline: "btn-outline",
  ghost: "btn-ghost",
};

const SIZES = {
  sm: "px-4 py-2 text-xs",
  md: "px-6 py-3 text-sm",
  lg: "px-8 py-4 text-base",
};

const Button = ({
  children,
  variant = "primary",
  size = "md",
  className = "",
  isLoading = false,
  icon: Icon,
  iconPosition = "left",
  ...props
}) => {
  return (
    <button
      className={classNames(VARIANTS[variant], SIZES[size], className)}
      disabled={isLoading || props.disabled}
      {...props}
    >
      {isLoading ? (
        <span className="h-4 w-4 border-2 border-current border-t-transparent rounded-full animate-spin" />
      ) : (
        <>
          {Icon && iconPosition === "left" && <Icon className="shrink-0" />}
          {children}
          {Icon && iconPosition === "right" && <Icon className="shrink-0" />}
        </>
      )}
    </button>
  );
};

export default Button;
