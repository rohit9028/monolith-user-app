import { FiDollarSign } from "react-icons/fi";
import NotificationToggle from "../../notification/NotificationToggle";
import Input from "../../ui/Input";

const ShippingChargesCard = ({ register, errors, watch, setValue }) => {
  const enableFreeShipping = watch("enableFreeShipping", true);
  const enableWeightBasedShipping = watch("enableWeightBasedShipping", false);

  return (
    <div className="bg-white border border-line p-6 shadow-sm space-y-5 font-sans">
      <div className="border-b border-line pb-4">
        <h3 className="text-lg font-bold font-display text-ink tracking-tight flex items-center gap-2">
          <FiDollarSign className="text-ink" /> Shipping Fees & Free Shipping Rules
        </h3>
        <p className="text-xs text-muted mt-0.5">
          Configure default flat shipping charges, express surcharges, and free shipping thresholds.
        </p>
      </div>

      <div className="space-y-4">
        {/* Flat Rate & Express Rates */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Input
            label="Standard Flat Shipping Fee (₹)"
            type="number"
            placeholder="e.g. 99"
            {...register("flatRate")}
            error={errors.flatRate?.message}
          />

          <Input
            label="Express Shipping Fee (₹)"
            type="number"
            placeholder="e.g. 199"
            {...register("expressRate")}
            error={errors.expressRate?.message}
          />
        </div>

        {/* Free Shipping Rules */}
        <div className="p-4 bg-paper border border-line space-y-3">
          <NotificationToggle
            label="Enable Free Shipping Threshold"
            description="Waive shipping charges automatically when cart total crosses threshold"
            checked={enableFreeShipping}
            onChange={(val) => setValue("enableFreeShipping", val, { shouldDirty: true })}
          />

          {enableFreeShipping && (
            <Input
              label="Minimum Order Amount for Free Shipping (₹)"
              type="number"
              placeholder="e.g. 999"
              {...register("freeShippingMinAmount")}
              error={errors.freeShippingMinAmount?.message}
            />
          )}
        </div>

        {/* Weight Based Shipping Rules */}
        <div className="p-4 bg-paper border border-line space-y-3">
          <NotificationToggle
            label="Enable Weight-Based Heavy Order Surcharges"
            description="Add extra shipping fee for parcels exceeding weight limit"
            checked={enableWeightBasedShipping}
            onChange={(val) => setValue("enableWeightBasedShipping", val, { shouldDirty: true })}
          />

          {enableWeightBasedShipping && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Input
                label="Weight Limit Threshold (Kg)"
                type="number"
                placeholder="e.g. 2"
                {...register("weightBasedThresholdKg")}
                error={errors.weightBasedThresholdKg?.message}
              />

              <Input
                label="Additional Charge Per Extra Kg (₹)"
                type="number"
                placeholder="e.g. 40"
                {...register("weightBasedRatePerKg")}
                error={errors.weightBasedRatePerKg?.message}
              />
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ShippingChargesCard;
