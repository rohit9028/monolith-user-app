import { useState } from "react";
import { FiMail, FiCheckCircle, FiAlertCircle, FiSend, FiKey } from "react-icons/fi";
import Loader from "../ui/Loader";

const VerificationStatusCard = ({ status, onSendCode, onVerifyCode }) => {
  const [showOtpInput, setShowOtpInput] = useState(false);
  const [otp, setOtp] = useState("");
  const [sending, setSending] = useState(false);
  const [verifying, setVerifying] = useState(false);

  const isVerified = status?.isEmailVerified;
  const email = status?.email || "User Email";

  const handleSendCode = async () => {
    setSending(true);
    try {
      await onSendCode();
      setShowOtpInput(true);
    } finally {
      setSending(false);
    }
  };

  const handleVerifySubmit = async (e) => {
    e.preventDefault();
    if (!otp || otp.length !== 6) return;
    setVerifying(true);
    try {
      await onVerifyCode({ otp });
      setShowOtpInput(false);
      setOtp("");
    } finally {
      setVerifying(false);
    }
  };

  return (
    <div className="bg-white border border-line p-6 shadow-sm space-y-5 font-sans">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-line pb-4">
        <div className="flex items-center gap-3">
          <div className="p-3 bg-ink text-white">
            <FiMail size={20} />
          </div>
          <div>
            <h3 className="text-base font-bold font-display text-ink">Email Verification Status</h3>
            <p className="text-xs text-muted mt-0.5">{email}</p>
          </div>
        </div>

        <div>
          {isVerified ? (
            <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-emerald-100 text-emerald-800 border border-emerald-300 text-xs font-semibold">
              <FiCheckCircle size={14} /> Verified Account
            </span>
          ) : (
            <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-amber-100 text-amber-800 border border-amber-300 text-xs font-semibold">
              <FiAlertCircle size={14} /> Unverified Email
            </span>
          )}
        </div>
      </div>

      {!isVerified && (
        <div className="space-y-4 pt-1">
          <p className="text-xs text-ink leading-relaxed">
            Your email address is currently unverified. Verify your email to secure your account and receive order confirmation updates.
          </p>

          {!showOtpInput ? (
            <button
              type="button"
              onClick={handleSendCode}
              disabled={sending}
              className="btn-primary text-xs py-2 px-4"
            >
              {sending ? <Loader size="sm" /> : <FiSend size={14} />}
              <span>{sending ? "Sending Code..." : "Send Verification OTP Code"}</span>
            </button>
          ) : (
            <form onSubmit={handleVerifySubmit} className="space-y-3 p-4 bg-paper border border-line">
              <label className="label-caps block">
                Enter 6-Digit OTP Verification Code
              </label>
              <div className="flex items-center gap-3 max-w-xs">
                <div className="relative flex-1">
                  <input
                    type="text"
                    maxLength={6}
                    placeholder="123456"
                    value={otp}
                    onChange={(e) => setOtp(e.target.value.replace(/\D/g, ""))}
                    className="input-field font-mono tracking-widest text-center"
                  />
                  <FiKey className="absolute left-3 top-3 text-muted" size={16} />
                </div>
                <button
                  type="submit"
                  disabled={verifying || otp.length !== 6}
                  className="btn-primary text-xs py-2.5 px-4 disabled:opacity-40"
                >
                  {verifying ? "Verifying..." : "Verify"}
                </button>
              </div>
            </form>
          )}
        </div>
      )}
    </div>
  );
};

export default VerificationStatusCard;
