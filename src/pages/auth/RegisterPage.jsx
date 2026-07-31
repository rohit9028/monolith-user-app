import { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { Link, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import SEO from "../../components/common/SEO";
import Input from "../../components/ui/Input";
import Button from "../../components/ui/Button";
import { useAuth } from "../../hooks/useAuth";
import { emailPattern, passwordRules, phonePattern, required } from "../../utils/validators";
import GoogleLoginButton from "../../components/auth/GoogleLoginButton";

const RegisterPage = () => {
  const {
    register: registerUser,
    verifyOTP,
    resendOTP,
    reset2FA,
    requires2FA,
    pending2FAEmail,
    isLoading,
  } = useAuth();

  const navigate = useNavigate();
  const [step, setStep] = useState(1); // 1 = Registration Form, 2 = OTP Form
  const [userEmail, setUserEmail] = useState("");
  const [resendCooldown, setResendCooldown] = useState(0);

  // Form 1: Registration Form
  const {
    register: registerField,
    handleSubmit: handleSubmitRegister,
    watch,
    formState: { errors: registerErrors },
  } = useForm({ mode: "onBlur" });

  // Form 2: OTP Verification Form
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

  const onRegisterSubmit = async (data) => {
    const result = await registerUser(data);
    if (result.meta.requestStatus === "fulfilled") {
      const payload = result.payload?.data || result.payload;
      const targetEmail = payload?.email || data.email;
      setUserEmail(targetEmail);
      setStep(2);
      toast.success("Verification code sent to your email!");
      setResendCooldown(60);
    } else {
      toast.error(result.payload || "Registration failed");
    }
  };

  const onOTPSubmit = async (data) => {
    const targetEmail = userEmail || pending2FAEmail;
    const result = await verifyOTP({ email: targetEmail, otp: data.otp });
    if (result.meta.requestStatus === "fulfilled") {
      toast.success("Email verified! Welcome to ShopKart.");
      navigate("/");
    } else {
      toast.error(result.payload || "Invalid verification code");
    }
  };

  const handleResend = async () => {
    if (resendCooldown > 0) return;
    const targetEmail = userEmail || pending2FAEmail;
    const result = await resendOTP({ email: targetEmail });
    if (result.meta.requestStatus === "fulfilled") {
      toast.success("New verification code sent to your email!");
      setResendCooldown(60);
    } else {
      toast.error(result.payload || "Failed to resend code");
    }
  };

  const handleBackToRegister = () => {
    setStep(1);
    reset2FA();
    resetOTPForm();
  };

  const showOTP = step === 2 || requires2FA;
  const displayEmail = userEmail || pending2FAEmail;

  return (
    <div className="min-h-[80vh] grid grid-cols-1 lg:grid-cols-2">
      <SEO title={showOTP ? "Verify Email" : "Create Account"} />
      <div className="hidden lg:flex flex-col justify-center bg-ink text-white p-16">
        <span className="label-caps text-accent">
          {showOTP ? "Security Verification" : "Join Us"}
        </span>
        <h1 className="text-6xl font-black font-display mt-6 leading-[0.95]">
          {showOTP ? (
            <>
              Verify
              <br />
              Email.
            </>
          ) : (
            <>
              Start
              <br />
              building.
            </>
          )}
        </h1>
        <p className="text-white/60 mt-6 max-w-sm">
          {showOTP
            ? "We sent a 6-digit verification code to your email to verify your identity and activate your account."
            : "Create an account to track orders, save favorites, and check out faster."}
        </p>
      </div>

      <div className="flex items-center justify-center p-6 sm:p-16">
        <div className="w-full max-w-sm">
          {!showOTP ? (
            /* STEP 1: REGISTRATION FORM */
            <>
              <h2 className="text-3xl font-bold font-display">Create Account</h2>
              <p className="text-sm text-muted mt-2">
                Already have an account?{" "}
                <Link to="/login" className="text-accent hover:underline">
                  Sign in
                </Link>
              </p>

              <form onSubmit={handleSubmitRegister(onRegisterSubmit)} className="mt-8 space-y-5" noValidate>
                <Input
                  label="Full Name"
                  {...registerField("name", { required: required("Name") })}
                  error={registerErrors.name?.message}
                />
                <Input
                  label="Email"
                  type="email"
                  {...registerField("email", { required: required("Email"), pattern: emailPattern })}
                  error={registerErrors.email?.message}
                />
                <Input
                  label="Phone"
                  type="tel"
                  {...registerField("phone", { pattern: phonePattern })}
                  error={registerErrors.phone?.message}
                />
                <Input
                  label="Password"
                  type="password"
                  {...registerField("password", { required: required("Password"), minLength: passwordRules.minLength })}
                  error={registerErrors.password?.message}
                />
                <Input
                  label="Confirm Password"
                  type="password"
                  {...registerField("confirmPassword", {
                    required: required("Confirm password"),
                    validate: (val) => val === watch("password") || "Passwords do not match",
                  })}
                  error={registerErrors.confirmPassword?.message}
                />
                <Button type="submit" className="w-full" isLoading={isLoading}>
                  Create Account & Send OTP
                </Button>
              </form>

              <GoogleLoginButton buttonText="Sign up with Google" />
            </>
          ) : (
            /* STEP 2: OTP VERIFICATION FORM */
            <div>
              <div className="w-12 h-12 rounded-full bg-rose-50 border border-rose-200 flex items-center justify-center mb-4 text-accent text-xl">
                ✉️
              </div>
              <h2 className="text-2xl font-bold font-display">Verify Your Email</h2>
              <p className="text-sm text-muted mt-2">
                We sent a 6-digit verification code to{" "}
                <strong className="text-foreground">{displayEmail}</strong>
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
                  Verify & Complete Registration
                </Button>
              </form>

              <div className="mt-6 pt-4 border-t border-border flex items-center justify-between text-xs">
                <button
                  type="button"
                  onClick={handleResend}
                  disabled={resendCooldown > 0 || isLoading}
                  className={`font-semibold ${
                    resendCooldown > 0 ? "text-muted cursor-not-allowed" : "text-accent hover:underline"
                  }`}
                >
                  {resendCooldown > 0 ? `Resend code in ${resendCooldown}s` : "Resend Security Code"}
                </button>

                <button
                  type="button"
                  onClick={handleBackToRegister}
                  className="text-muted hover:text-foreground font-medium underline"
                >
                  Back to Sign Up
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default RegisterPage;
