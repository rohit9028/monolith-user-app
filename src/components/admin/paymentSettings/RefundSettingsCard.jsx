import { FiRefreshCw } from "react-icons/fi";
import NotificationToggle from "../../notification/NotificationToggle";
import Input from "../../ui/Input";

const RefundSettingsCard = ({ register, errors, watch, setValue }) => {
  const enableRefunds = watch("enableRefunds", true);
  const autoRefund = watch("autoRefund", false);
  const manualRefundApproval = watch("manualRefundApproval", true);
  const refundToWallet = watch("refundToWallet", true);
  const refundToOriginalPaymentMethod = watch("refundToOriginalPaymentMethod", true);

  return (
    <div className="bg-white border border-line p-6 shadow-sm space-y-5 font-sans">
      <div className="border-b border-line pb-4">
        <h3 className="text-lg font-bold font-display text-ink tracking-tight flex items-center gap-2">
          <FiRefreshCw className="text-ink" /> Customer Order Refund & Payout Settings
        </h3>
        <p className="text-xs text-muted mt-0.5">
          Configure return payout rules, manual admin approvals, and wallet credit defaults.
        </p>
      </div>

      <div className="space-y-4">
        <NotificationToggle
          label="Enable Customer Returns & Refund Request Processing"
          description="Allow customers to initiate product return and refund workflows"
          checked={enableRefunds}
          onChange={(val) => setValue("enableRefunds", val, { shouldDirty: true })}
        />

        {enableRefunds && (
          <div className="space-y-4 pt-1">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <NotificationToggle
                label="Manual Admin Refund Approval Required"
                description="Require admin review before releasing refund payouts"
                checked={manualRefundApproval}
                onChange={(val) => setValue("manualRefundApproval", val, { shouldDirty: true })}
              />

              <NotificationToggle
                label="Instant Auto Refund on Return Receipt"
                description="Automatically issue refund once return package is scanned at warehouse"
                checked={autoRefund}
                onChange={(val) => setValue("autoRefund", val, { shouldDirty: true })}
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <NotificationToggle
                label="Allow Refund Credit to E-Shop Wallet"
                description="Allow instant store wallet credit payouts"
                checked={refundToWallet}
                onChange={(val) => setValue("refundToWallet", val, { shouldDirty: true })}
              />

              <NotificationToggle
                label="Allow Refund to Original Card / UPI Source"
                description="Allow banking partner reversal to buyer's original payment method"
                checked={refundToOriginalPaymentMethod}
                onChange={(val) => setValue("refundToOriginalPaymentMethod", val, { shouldDirty: true })}
              />
            </div>

            <Input
              label="Standard Refund Processing SLA"
              placeholder="e.g. 3-5 Business Days"
              {...register("refundProcessingTime")}
              error={errors.refundProcessingTime?.message}
            />
          </div>
        )}
      </div>
    </div>
  );
};

export default RefundSettingsCard;
