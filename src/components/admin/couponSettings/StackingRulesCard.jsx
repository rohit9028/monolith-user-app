import { FiLayers } from "react-icons/fi";
import NotificationToggle from "../../notification/NotificationToggle";

const StackingRulesCard = ({ watch, setValue }) => {
  const allowMultipleCoupons = watch("allowMultipleCoupons", false);
  const preventCouponStacking = watch("preventCouponStacking", true);
  const autoApplyBestCoupon = watch("autoApplyBestCoupon", true);

  return (
    <div className="bg-white border border-line p-6 shadow-sm space-y-5 font-sans">
      <div className="border-b border-line pb-4">
        <h3 className="text-lg font-bold font-display text-ink tracking-tight flex items-center gap-2">
          <FiLayers className="text-ink" /> Coupon Stacking & Auto-Apply Rules
        </h3>
        <p className="text-xs text-muted mt-0.5">
          Define multi-coupon stacking policies and automatic best-discount calculations at checkout.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <NotificationToggle
          label="Allow Multiple Coupons Per Order"
          description="Permit buyers to stack discount codes together"
          checked={allowMultipleCoupons}
          onChange={(val) => setValue("allowMultipleCoupons", val, { shouldDirty: true })}
        />

        <NotificationToggle
          label="Prevent Coupon Stacking (Strict)"
          description="Enforce maximum 1 coupon code per checkout session"
          checked={preventCouponStacking}
          onChange={(val) => setValue("preventCouponStacking", val, { shouldDirty: true })}
        />

        <NotificationToggle
          label="Auto-Apply Best Coupon at Checkout"
          description="Calculate maximum savings and select optimal promo code automatically"
          checked={autoApplyBestCoupon}
          onChange={(val) => setValue("autoApplyBestCoupon", val, { shouldDirty: true })}
        />
      </div>
    </div>
  );
};

export default StackingRulesCard;
