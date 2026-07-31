import { FiAlertCircle } from "react-icons/fi";
import NotificationToggle from "../../notification/NotificationToggle";
import Input from "../../ui/Input";

const ShippingRulesCard = ({ register, errors, watch, setValue }) => {
  const codPincodeRestricted = watch("codPincodeRestricted", false);

  return (
    <div className="bg-white border border-line p-6 shadow-sm space-y-5 font-sans">
      <div className="border-b border-line pb-4">
        <h3 className="text-lg font-bold font-display text-ink tracking-tight flex items-center gap-2">
          <FiAlertCircle className="text-ink" /> Package Dimensions & Shipping Restrictions
        </h3>
        <p className="text-xs text-muted mt-0.5">
          Configure maximum parcel weight thresholds, dimension boundaries, and order limits.
        </p>
      </div>

      <div className="space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <Input
            label="Minimum Cart Order Amount (₹)"
            type="number"
            placeholder="e.g. 0"
            {...register("minOrderAmount")}
            error={errors.minOrderAmount?.message}
          />

          <Input
            label="Max Package Weight Limit (Kg)"
            type="number"
            placeholder="e.g. 25"
            {...register("maxPackageWeightKg")}
            error={errors.maxPackageWeightKg?.message}
          />

          <Input
            label="Max Package Dimensions"
            placeholder="e.g. 60cm x 40cm x 40cm"
            {...register("maxPackageDimensions")}
            error={errors.maxPackageDimensions?.message}
          />
        </div>

        <NotificationToggle
          label="Restrict COD to Verified Serviceable Pincodes Only"
          description="Block Cash on Delivery for high-risk or unserviceable pincode areas"
          checked={codPincodeRestricted}
          onChange={(val) => setValue("codPincodeRestricted", val, { shouldDirty: true })}
        />
      </div>
    </div>
  );
};

export default ShippingRulesCard;
