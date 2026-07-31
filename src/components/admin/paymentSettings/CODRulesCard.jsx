import { FiDollarSign } from "react-icons/fi";
import Input from "../../ui/Input";
import NotificationToggle from "../../notification/NotificationToggle";

const CODRulesCard = ({ register, errors, watch, setValue }) => {
  const allowPartialPayments = watch("allowPartialPayments", false);
  const autoCapturePayments = watch("autoCapturePayments", true);
  const autoCancelFailedPayments = watch("autoCancelFailedPayments", true);

  return (
    <div className="bg-white border border-line p-6 shadow-sm space-y-5 font-sans">
      <div className="border-b border-line pb-4">
        <h3 className="text-lg font-bold font-display text-ink tracking-tight flex items-center gap-2">
          <FiDollarSign className="text-ink" /> COD Rules & Gateway Order Limits
        </h3>
        <p className="text-xs text-muted mt-0.5">
          Configure Cash on Delivery service fees, minimum/maximum cart boundaries, and auto-capture settings.
        </p>
      </div>

      <div className="space-y-4">
        {/* Row 1: COD Charges & Boundaries */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <Input
            label="COD Fee / Handling Charge (₹)"
            type="number"
            placeholder="e.g. 50"
            {...register("codCharges")}
            error={errors.codCharges?.message}
          />

          <Input
            label="Minimum Order for COD (₹)"
            type="number"
            placeholder="e.g. 100"
            {...register("minOrderAmountCOD")}
            error={errors.minOrderAmountCOD?.message}
          />

          <Input
            label="Maximum Order for COD (₹)"
            type="number"
            placeholder="e.g. 10000"
            {...register("maxOrderAmountCOD")}
            error={errors.maxOrderAmountCOD?.message}
          />
        </div>

        {/* Payment Capture Options */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
          <NotificationToggle
            label="Allow Partial COD Payments"
            description="Require partial advance payment for high-value orders"
            checked={allowPartialPayments}
            onChange={(val) => setValue("allowPartialPayments", val, { shouldDirty: true })}
          />

          <NotificationToggle
            label="Auto Capture Payments"
            description="Automatically capture authorized Razorpay charges"
            checked={autoCapturePayments}
            onChange={(val) => setValue("autoCapturePayments", val, { shouldDirty: true })}
          />

          <NotificationToggle
            label="Auto Cancel Failed Orders"
            description="Cancel orders if payment fails after max retries"
            checked={autoCancelFailedPayments}
            onChange={(val) => setValue("autoCancelFailedPayments", val, { shouldDirty: true })}
          />
        </div>
      </div>
    </div>
  );
};

export default CODRulesCard;
