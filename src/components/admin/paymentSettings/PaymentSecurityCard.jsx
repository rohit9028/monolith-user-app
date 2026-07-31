import { FiShield } from "react-icons/fi";
import NotificationToggle from "../../notification/NotificationToggle";
import Input from "../../ui/Input";

const PaymentSecurityCard = ({ register, errors, watch, setValue }) => {
  const verifyRazorpaySignature = watch("verifyRazorpaySignature", true);

  return (
    <div className="bg-white border border-line p-6 shadow-sm space-y-5 font-sans">
      <div className="border-b border-line pb-4">
        <h3 className="text-lg font-bold font-display text-ink tracking-tight flex items-center gap-2">
          <FiShield className="text-ink" /> Payment Security & Retries
        </h3>
        <p className="text-xs text-muted mt-0.5">
          Verify cryptographic payment signatures and set session timeout limits.
        </p>
      </div>

      <div className="space-y-4">
        <NotificationToggle
          label="Cryptographic Signature Verification (HMAC SHA-256)"
          description="Validate Razorpay payment payload signatures to block tampering"
          checked={verifyRazorpaySignature}
          onChange={(val) => setValue("verifyRazorpaySignature", val, { shouldDirty: true })}
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Input
            label="Failed Payment Retry Limit"
            type="number"
            placeholder="e.g. 3"
            {...register("failedPaymentRetryLimit")}
            error={errors.failedPaymentRetryLimit?.message}
          />

          <Input
            label="Payment Session Timeout (Minutes)"
            type="number"
            placeholder="e.g. 15"
            {...register("paymentTimeoutMinutes")}
            error={errors.paymentTimeoutMinutes?.message}
          />
        </div>
      </div>
    </div>
  );
};

export default PaymentSecurityCard;
