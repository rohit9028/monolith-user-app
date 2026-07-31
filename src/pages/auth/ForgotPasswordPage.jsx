import { useState } from "react";
import { useForm } from "react-hook-form";
import { Link } from "react-router-dom";
import toast from "react-hot-toast";
import { FiMail, FiArrowLeft, FiCheckCircle } from "react-icons/fi";
import SEO from "../../components/common/SEO";
import Input from "../../components/ui/Input";
import Button from "../../components/ui/Button";
import { authService } from "../../services/auth.service";
import { emailPattern, required } from "../../utils/validators";

const ForgotPasswordPage = () => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [emailSent, setEmailSent] = useState(false);
  const [submittedEmail, setSubmittedEmail] = useState("");

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({ mode: "onBlur" });

  const onSubmit = async (data) => {
    setIsSubmitting(true);
    try {
      const response = await authService.forgotPassword({ email: data.email });
      setEmailSent(true);
      setSubmittedEmail(data.email);
      toast.success(response.message || "Password reset email sent successfully!");
    } catch (error) {
      const errorMsg =
        error.response?.data?.message ||
        error.message ||
        "Failed to send reset email. Please try again.";
      toast.error(errorMsg);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-[80vh] grid grid-cols-1 lg:grid-cols-2">
      <SEO title="Forgot Password" />
      <div className="hidden lg:flex flex-col justify-center bg-ink text-white p-16">
        <span className="label-caps text-accent">Security</span>
        <h1 className="text-6xl font-black font-display mt-6 leading-[0.95]">
          Reset your
          <br />
          password.
        </h1>
        <p className="text-white/60 mt-6 max-w-sm">
          Don't worry, it happens. Enter your email and we'll send you instructions to reset your password.
        </p>
      </div>

      <div className="flex items-center justify-center p-6 sm:p-16">
        <div className="w-full max-w-sm">
          {emailSent ? (
            <div className="text-center space-y-6 animate-fadeIn">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 mb-2">
                <FiCheckCircle className="w-8 h-8" />
              </div>
              <h2 className="text-3xl font-bold font-display">Check your email</h2>
              <p className="text-sm text-muted">
                We've sent a password reset link to{" "}
                <span className="font-semibold text-ink">{submittedEmail}</span>. The link will expire in 15 minutes.
              </p>
              <div className="p-4 bg-gray-50 rounded-lg text-xs text-muted border border-gray-100">
                Didn't receive the email? Check your spam folder or try submitting again.
              </div>
              <div className="pt-4 space-y-3">
                <Button
                  variant="outline"
                  className="w-full"
                  onClick={() => setEmailSent(false)}
                >
                  Resend Email
                </Button>
                <Link
                  to="/login"
                  className="inline-flex items-center justify-center gap-2 text-sm text-muted hover:text-ink transition-colors w-full py-2"
                >
                  <FiArrowLeft className="w-4 h-4" /> Back To Login
                </Link>
              </div>
            </div>
          ) : (
            <>
              <h2 className="text-3xl font-bold font-display">Forgot Password?</h2>
              <p className="text-sm text-muted mt-2">
                Enter your registered email address to receive a password reset link.
              </p>

              <form onSubmit={handleSubmit(onSubmit)} className="mt-8 space-y-5" noValidate>
                <Input
                  label="Email Address"
                  type="email"
                  placeholder="name@example.com"
                  autoComplete="email"
                  {...register("email", {
                    required: required("Email"),
                    pattern: emailPattern,
                  })}
                  error={errors.email?.message}
                />

                <Button type="submit" className="w-full" isLoading={isSubmitting}>
                  <FiMail className="w-4 h-4 mr-2" /> Send Reset Link
                </Button>
              </form>



              <div className="mt-8 text-center">
                <Link
                  to="/login"
                  className="inline-flex items-center gap-2 text-sm text-muted hover:text-ink transition-colors font-medium"
                >
                  <FiArrowLeft className="w-4 h-4" /> Back To Login
                </Link>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default ForgotPasswordPage;
