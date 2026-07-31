import { useState, useMemo } from "react";
import { useForm } from "react-hook-form";
import { useParams, useNavigate, Link } from "react-router-dom";
import toast from "react-hot-toast";
import { FiLock, FiEye, FiEyeOff, FiCheck, FiX, FiShield } from "react-icons/fi";
import SEO from "../../components/common/SEO";
import Input from "../../components/ui/Input";
import Button from "../../components/ui/Button";
import { authService } from "../../services/auth.service";
import { required } from "../../utils/validators";

const ResetPasswordPage = () => {
  const { token } = useParams();
  const navigate = useNavigate();

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm({ mode: "onChange" });

  const watchedPassword = watch("password", "");

  // Password strength logic
  const strengthMetrics = useMemo(() => {
    const checks = {
      length: watchedPassword.length >= 8,
      uppercase: /[A-Z]/.test(watchedPassword),
      lowercase: /[a-z]/.test(watchedPassword),
      number: /[0-9]/.test(watchedPassword),
      special: /[^A-Za-z0-9]/.test(watchedPassword),
    };

    const count = Object.values(checks).filter(Boolean).length;
    let score = 0;
    let label = "Weak";
    let colorClass = "bg-rose-500";
    let textClass = "text-rose-600";

    if (count <= 2) {
      score = 25;
      label = "Weak";
      colorClass = "bg-rose-500";
      textClass = "text-rose-600";
    } else if (count === 3 || count === 4) {
      score = 65;
      label = "Fair";
      colorClass = "bg-amber-500";
      textClass = "text-amber-600";
    } else if (count === 5) {
      score = 100;
      label = "Strong";
      colorClass = "bg-emerald-500";
      textClass = "text-emerald-600";
    }

    return { checks, count, score, label, colorClass, textClass };
  }, [watchedPassword]);

  const onSubmit = async (data) => {
    if (data.password !== data.confirmPassword) {
      toast.error("Passwords do not match");
      return;
    }

    setIsSubmitting(true);
    try {
      const response = await authService.resetPassword(token, {
        password: data.password,
        confirmPassword: data.confirmPassword,
      });
      toast.success(response.message || "Password Reset Success! You can now login.");
      setTimeout(() => {
        navigate("/login");
      }, 1500);
    } catch (error) {
      const errorMsg =
        error.response?.data?.message ||
        error.message ||
        "Password Reset Failed. Invalid or expired token.";
      
      if (errorMsg.toLowerCase().includes("expire")) {
        toast.error("Expired Link. Please request a new password reset link.");
      } else if (errorMsg.toLowerCase().includes("invalid")) {
        toast.error("Invalid Token. Please check your reset link.");
      } else {
        toast.error(errorMsg);
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-[80vh] grid grid-cols-1 lg:grid-cols-2">
      <SEO title="Reset Password" />
      <div className="hidden lg:flex flex-col justify-center bg-ink text-white p-16">
        <span className="label-caps text-accent">Security</span>
        <h1 className="text-6xl font-black font-display mt-6 leading-[0.95]">
          Create new
          <br />
          password.
        </h1>
        <p className="text-white/60 mt-6 max-w-sm">
          Set a strong, unique password to secure your account.
        </p>
      </div>

      <div className="flex items-center justify-center p-6 sm:p-16">
        <div className="w-full max-w-sm">
          <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-ink text-white mb-4">
            <FiShield className="w-6 h-6" />
          </div>
          <h2 className="text-3xl font-bold font-display">Reset Password</h2>
          <p className="text-sm text-muted mt-2">
            Please enter your new password below.
          </p>

          <form onSubmit={handleSubmit(onSubmit)} className="mt-8 space-y-5" noValidate>
            {/* New Password Field */}
            <div className="relative">
              <Input
                label="New Password"
                type={showPassword ? "text" : "password"}
                placeholder="••••••••"
                autoComplete="new-password"
                {...register("password", {
                  required: required("New Password"),
                  minLength: {
                    value: 8,
                    message: "Password must be at least 8 characters",
                  },
                  pattern: {
                    value: /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).+$/,
                    message: "Password too weak: requires uppercase, lowercase, and number",
                  },
                })}
                error={errors.password?.message}
              />
              <button
                type="button"
                className="absolute right-3 top-9 text-muted hover:text-ink focus:outline-none"
                onClick={() => setShowPassword(!showPassword)}
                aria-label={showPassword ? "Hide password" : "Show password"}
              >
                {showPassword ? <FiEyeOff className="w-5 h-5" /> : <FiEye className="w-5 h-5" />}
              </button>
            </div>

            {/* Password Strength Indicator */}
            {watchedPassword.length > 0 && (
              <div className="p-3 bg-gray-50 border border-gray-100 rounded-lg space-y-2 text-xs">
                <div className="flex items-center justify-between">
                  <span className="font-semibold text-gray-700">Password Strength:</span>
                  <span className={`font-bold ${strengthMetrics.textClass}`}>
                    {strengthMetrics.label}
                  </span>
                </div>
                {/* Progress Bar */}
                <div className="w-full bg-gray-200 rounded-full h-1.5 overflow-hidden">
                  <div
                    className={`h-full transition-all duration-300 ${strengthMetrics.colorClass}`}
                    style={{ width: `${strengthMetrics.score}%` }}
                  ></div>
                </div>
                {/* Strength Checklist */}
                <div className="grid grid-cols-2 gap-1 pt-1 text-[11px] text-gray-600">
                  <span className="flex items-center gap-1">
                    {strengthMetrics.checks.length ? (
                      <FiCheck className="text-emerald-500 w-3.5 h-3.5" />
                    ) : (
                      <FiX className="text-rose-400 w-3.5 h-3.5" />
                    )}
                    8+ characters
                  </span>
                  <span className="flex items-center gap-1">
                    {strengthMetrics.checks.uppercase ? (
                      <FiCheck className="text-emerald-500 w-3.5 h-3.5" />
                    ) : (
                      <FiX className="text-rose-400 w-3.5 h-3.5" />
                    )}
                    Uppercase letter
                  </span>
                  <span className="flex items-center gap-1">
                    {strengthMetrics.checks.lowercase ? (
                      <FiCheck className="text-emerald-500 w-3.5 h-3.5" />
                    ) : (
                      <FiX className="text-rose-400 w-3.5 h-3.5" />
                    )}
                    Lowercase letter
                  </span>
                  <span className="flex items-center gap-1">
                    {strengthMetrics.checks.number ? (
                      <FiCheck className="text-emerald-500 w-3.5 h-3.5" />
                    ) : (
                      <FiX className="text-rose-400 w-3.5 h-3.5" />
                    )}
                    Number (0-9)
                  </span>
                </div>
              </div>
            )}

            {/* Confirm Password Field */}
            <div className="relative">
              <Input
                label="Confirm Password"
                type={showConfirmPassword ? "text" : "password"}
                placeholder="••••••••"
                autoComplete="new-password"
                {...register("confirmPassword", {
                  required: required("Confirm Password"),
                  validate: (value) =>
                    value === watchedPassword || "Passwords do not match",
                })}
                error={errors.confirmPassword?.message}
              />
              <button
                type="button"
                className="absolute right-3 top-9 text-muted hover:text-ink focus:outline-none"
                onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                aria-label={showConfirmPassword ? "Hide confirm password" : "Show confirm password"}
              >
                {showConfirmPassword ? (
                  <FiEyeOff className="w-5 h-5" />
                ) : (
                  <FiEye className="w-5 h-5" />
                )}
              </button>
            </div>

            <Button type="submit" className="w-full" isLoading={isSubmitting}>
              <FiLock className="w-4 h-4 mr-2" /> Reset Password
            </Button>
          </form>

          <div className="mt-6 text-center">
            <Link to="/login" className="text-xs text-accent hover:underline font-medium">
              Remember your password? Log in
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ResetPasswordPage;
