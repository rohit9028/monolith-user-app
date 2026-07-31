import { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { Link, useNavigate, useLocation } from "react-router-dom";
import toast from "react-hot-toast";
import SEO from "../../components/common/SEO";
import Input from "../../components/ui/Input";
import Button from "../../components/ui/Button";
import { useAuth } from "../../hooks/useAuth";
import { emailPattern, required } from "../../utils/validators";
import GoogleLoginButton from "../../components/auth/GoogleLoginButton";

const LoginPage = () => {
  const {
    login,
    verifyOTP,
    resendOTP,
    reset2FA,
    requires2FA,
    pending2FAEmail,
    isLoading,
  } = useAuth();

  const navigate = useNavigate();
  const location = useLocation();

  const [step, setStep] = useState(1); // 1 = Login Form, 2 = OTP Form
  const [loginEmail, setLoginEmail] = useState("");
  const [resendCooldown, setResendCooldown] = useState(0);

  // Form 1: Email + Password
  const {
    register: registerLogin,
    handleSubmit: handleSubmitLogin,
    formState: { errors: loginErrors },
  } = useForm({ mode: "onBlur" });

  // Form 2: 6-Digit OTP
  const {
    register: registerOTP,
    handleSubmit: handleSubmitOTP,
    formState: { errors: otpErrors },
    reset: resetOTPForm,
  } = useForm({ mode: "onBlur" });

  useEffect(() => {
    reset2FA();
  }, []);

  useEffect(() => {
    let timer;
    if (resendCooldown > 0) {
      timer = setTimeout(() => setResendCooldown(resendCooldown - 1), 1000);
    }
    return () => clearTimeout(timer);
  }, [resendCooldown]);

  const onLoginSubmit = async (data) => {
    const result = await login(data);
    if (result.meta.requestStatus === "fulfilled") {
      const payload = result.payload?.data || result.payload;
      if (payload?.requires2FA || !payload?.token) {
        const targetEmail = payload?.email || data.email;
        setLoginEmail(targetEmail);
        setStep(2);
        toast.success("Security code sent to your email!");
        setResendCooldown(60);
      } else {
        toast.success("Welcome back!");
        navigate(location.state?.from?.pathname || "/");
      }
    } else {
      toast.error(result.payload || "Login failed");
    }
  };

  const onOTPSubmit = async (data) => {
    const targetEmail = loginEmail || pending2FAEmail;
    const result = await verifyOTP({ email: targetEmail, otp: data.otp });
    if (result.meta.requestStatus === "fulfilled") {
      toast.success("Identity verified! Welcome back.");
      navigate(location.state?.from?.pathname || "/");
    } else {
      toast.error(result.payload || "Invalid security code");
    }
  };

  const handleResend = async () => {
    if (resendCooldown > 0) return;
    const targetEmail = loginEmail || pending2FAEmail;
    const result = await resendOTP({ email: targetEmail });
    if (result.meta.requestStatus === "fulfilled") {
      toast.success("New security code sent to your email!");
      setResendCooldown(60);
    } else {
      toast.error(result.payload || "Failed to resend code");
    }
  };

  const handleBackToLogin = () => {
    setStep(1);
    reset2FA();
    resetOTPForm();
  };

  const showOTP = step === 2 || requires2FA;
  const displayEmail = loginEmail || pending2FAEmail;

  return (
    <div className="min-h-[80vh] grid grid-cols-1 lg:grid-cols-2" style={{ background: "#0f0f1a" }}>
      <SEO title={showOTP ? "2FA Verification" : "Login"} />
      {/* Left decorative panel */}
      <div
        className="hidden lg:flex flex-col justify-center p-16 relative overflow-hidden"
        style={{ background: "linear-gradient(135deg, #1a0f2e 0%, #12122a 50%, #0f0f1a 100%)" }}
      >
        {/* Ambient glows */}
        <div className="absolute top-1/4 left-1/4 w-64 h-64 rounded-full pointer-events-none" style={{ background: "radial-gradient(circle, rgba(139,92,246,0.15) 0%, transparent 70%)", filter: "blur(40px)" }} />
        <div className="absolute bottom-1/4 right-1/4 w-48 h-48 rounded-full pointer-events-none" style={{ background: "radial-gradient(circle, rgba(99,102,241,0.12) 0%, transparent 70%)", filter: "blur(30px)" }} />
        <span className="label-caps relative z-10" style={{ color: "rgba(139,92,246,0.8)" }}>
          {showOTP ? "Extra Security Layer" : "Access"}
        </span>
        <h1 className="text-6xl font-black font-display mt-6 leading-[0.95] relative z-10" style={{ color: "#f1f5f9" }}>
          {showOTP ? (
            <>
              Verify
              <br />
              Identity.
            </>
          ) : (
            <>
              Welcome
              <br />
              back.
            </>
          )}
        </h1>
        <p className="mt-6 max-w-sm relative z-10" style={{ color: "rgba(255,255,255,0.5)" }}>
          {showOTP
            ? "We sent a 6-digit one-time password (OTP) to your email for added account protection."
            : "Sign in to see your orders, wishlist, and continue shopping."}
        </p>
      </div>

      {/* Right: Form */}
      <div className="flex items-center justify-center p-6 sm:p-16">
        <div className="w-full max-w-sm">
          {!showOTP ? (
            /* STEP 1: LOGIN FORM */
            <>
              <h2 className="text-3xl font-bold font-display" style={{ color: "#f1f5f9" }}>Login</h2>
              <p className="text-sm mt-2" style={{ color: "rgba(255,255,255,0.45)" }}>
                New here?{" "}
                <Link to="/register" className="font-semibold transition-colors" style={{ color: "#a78bfa" }}
                  onMouseEnter={(e) => { e.currentTarget.style.color = "#c4b5fd"; }}
                  onMouseLeave={(e) => { e.currentTarget.style.color = "#a78bfa"; }}
                >
                  Create an account
                </Link>
              </p>

              <form onSubmit={handleSubmitLogin(onLoginSubmit)} className="mt-8 space-y-5" noValidate>
                <Input
                  label="Email"
                  type="email"
                  autoComplete="email"
                  {...registerLogin("email", { required: required("Email"), pattern: emailPattern })}
                  error={loginErrors.email?.message}
                />
                <div>
                  <Input
                    label="Password"
                    type="password"
                    autoComplete="current-password"
                    {...registerLogin("password", { required: required("Password") })}
                    error={loginErrors.password?.message}
                  />
                  <div className="flex justify-end mt-1.5">
                    <Link
                      to="/forgot-password"
                      className="text-xs font-medium transition-colors"
                      style={{ color: "rgba(139,92,246,0.8)" }}
                      onMouseEnter={(e) => { e.currentTarget.style.color = "#a78bfa"; }}
                      onMouseLeave={(e) => { e.currentTarget.style.color = "rgba(139,92,246,0.8)"; }}
                    >
                      Forgot password?
                    </Link>
                  </div>
                </div>
                <Button type="submit" className="w-full" isLoading={isLoading}>
                  Sign In
                </Button>
              </form>

              <GoogleLoginButton buttonText="Sign in with Google" />

              <p className="text-xs mt-4" style={{ color: "rgba(255,255,255,0.3)" }}>Demo admin: admin@shop.com / admin123</p>
            </>
          ) : (
            /* STEP 2: 2FA OTP VERIFICATION FORM */
            <div>
              <div className="w-12 h-12 rounded-xl flex items-center justify-center mb-4 text-xl" style={{ background: "rgba(139,92,246,0.15)", border: "1px solid rgba(139,92,246,0.35)" }}>
                🔐
              </div>
              <h2 className="text-2xl font-bold font-display" style={{ color: "#f1f5f9" }}>Enter Security Code</h2>
              <p className="text-sm mt-2" style={{ color: "rgba(255,255,255,0.45)" }}>
                We sent a 6-digit verification code to{" "}
                <strong style={{ color: "#a78bfa" }}>{displayEmail}</strong>
              </p>

              <form onSubmit={handleSubmitOTP(onOTPSubmit)} className="mt-6 space-y-5" noValidate>
                <Input
                  label="6-Digit OTP Code"
                  type="text"
                  placeholder="123456"
                  maxLength={6}
                  autoComplete="one-time-code"
                  {...registerOTP("otp", {
                    required: required("OTP Code"),
                    pattern: {
                      value: /^\d{6}$/,
                      message: "OTP must be 6 digits",
                    },
                  })}
                  error={otpErrors.otp?.message}
                />

                <Button type="submit" className="w-full" isLoading={isLoading}>
                  Verify & Continue
                </Button>
              </form>

              <div className="mt-6 pt-4 flex items-center justify-between text-xs" style={{ borderTop: "1px solid rgba(255,255,255,0.08)" }}>
                <button
                  type="button"
                  onClick={handleResend}
                  disabled={resendCooldown > 0 || isLoading}
                  className="font-semibold transition-colors"
                  style={{ color: resendCooldown > 0 ? "rgba(255,255,255,0.25)" : "rgba(139,92,246,0.8)", cursor: resendCooldown > 0 ? "not-allowed" : "pointer" }}
                >
                  {resendCooldown > 0 ? `Resend code in ${resendCooldown}s` : "Resend Security Code"}
                </button>

                <button
                  type="button"
                  onClick={handleBackToLogin}
                  className="font-medium underline transition-colors"
                  style={{ color: "rgba(255,255,255,0.4)" }}
                  onMouseEnter={(e) => { e.currentTarget.style.color = "rgba(255,255,255,0.8)"; }}
                  onMouseLeave={(e) => { e.currentTarget.style.color = "rgba(255,255,255,0.4)"; }}
                >
                  Back to login
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
