import { FiAward } from "react-icons/fi";
import NotificationToggle from "../../notification/NotificationToggle";
import Input from "../../ui/Input";

const ReferralLoyaltyCard = ({ register, errors, watch, setValue }) => {
  const enableReferralProgram = watch("enableReferralProgram", true);
  const doubleRewardCampaign = watch("doubleRewardCampaign", false);

  return (
    <div className="bg-white border border-line p-6 shadow-sm space-y-5 font-sans">
      <div className="border-b border-line pb-4">
        <h3 className="text-lg font-bold font-display text-ink tracking-tight flex items-center gap-2">
          <FiAward className="text-ink" /> Referral Bonus & Loyalty Rewards Configuration
        </h3>
        <p className="text-xs text-muted mt-0.5">
          Configure customer referral incentives, reward point multipliers, and birthday discount triggers.
        </p>
      </div>

      <div className="space-y-4">
        {/* Referral Program Section */}
        <div className="p-4 bg-paper border border-line space-y-3">
          <NotificationToggle
            label="Enable Customer Referral Program"
            description="Allow active buyers to generate personal invite codes and earn store credits"
            checked={enableReferralProgram}
            onChange={(val) => setValue("enableReferralProgram", val, { shouldDirty: true })}
          />

          {enableReferralProgram && (
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
              <Input
                label="Referrer Bonus (₹)"
                type="number"
                placeholder="e.g. 100"
                {...register("referrerRewardAmount")}
                error={errors.referrerRewardAmount?.message}
              />

              <Input
                label="Referred Buyer Discount (₹)"
                type="number"
                placeholder="e.g. 100"
                {...register("referredUserDiscount")}
                error={errors.referredUserDiscount?.message}
              />

              <Input
                label="Referral Credit Validity (Days)"
                type="number"
                placeholder="e.g. 30"
                {...register("referralValidityDays")}
                error={errors.referralValidityDays?.message}
              />
            </div>
          )}
        </div>

        {/* Loyalty Program Section */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Input
            label="Loyalty Reward Points Multiplier"
            type="number"
            step="0.1"
            placeholder="e.g. 1.5x"
            {...register("rewardPointsMultiplier")}
            error={errors.rewardPointsMultiplier?.message}
          />

          <div className="flex items-end">
            <div className="w-full">
              <NotificationToggle
                label="Double Reward Points Campaign"
                description="Award 2x points on all orders during promo"
                checked={doubleRewardCampaign}
                onChange={(val) => setValue("doubleRewardCampaign", val, { shouldDirty: true })}
              />
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Input
            label="Birthday Discount Trigger (%)"
            type="number"
            placeholder="e.g. 15%"
            {...register("birthdayDiscountPercentage")}
            error={errors.birthdayDiscountPercentage?.message}
          />

          <Input
            label="Anniversary Discount Trigger (%)"
            type="number"
            placeholder="e.g. 20%"
            {...register("anniversaryDiscountPercentage")}
            error={errors.anniversaryDiscountPercentage?.message}
          />
        </div>
      </div>
    </div>
  );
};

export default ReferralLoyaltyCard;
