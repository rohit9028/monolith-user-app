import { FiRotateCcw } from "react-icons/fi";
import NotificationToggle from "../../notification/NotificationToggle";
import Input from "../../ui/Input";

const ReturnShippingCard = ({ register, errors, watch, setValue }) => {
  const enableReturnPickup = watch("enableReturnPickup", true);
  const allowExchange = watch("allowExchange", true);

  return (
    <div className="bg-white border border-line p-6 shadow-sm space-y-5 font-sans">
      <div className="border-b border-line pb-4">
        <h3 className="text-lg font-bold font-display text-ink tracking-tight flex items-center gap-2">
          <FiRotateCcw className="text-ink" /> Reverse Logistics & Return Policy
        </h3>
        <p className="text-xs text-muted mt-0.5">
          Manage doorstep return pickups, return shipping fees, and return eligibility windows.
        </p>
      </div>

      <div className="space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <NotificationToggle
            label="Enable Doorstep Return Reverse Pickup"
            description="Schedule courier pick up from buyer address for approved returns"
            checked={enableReturnPickup}
            onChange={(val) => setValue("enableReturnPickup", val, { shouldDirty: true })}
          />

          <NotificationToggle
            label="Allow Product Size / Color Exchanges"
            description="Provide free replacement shipments for size exchanges"
            checked={allowExchange}
            onChange={(val) => setValue("allowExchange", val, { shouldDirty: true })}
          />
        </div>

        {enableReturnPickup && (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 p-4 bg-paper border border-line">
            <Input
              label="Return Shipping Charge (₹)"
              type="number"
              placeholder="e.g. 0 for Free Returns"
              {...register("returnShippingCharge")}
              error={errors.returnShippingCharge?.message}
            />

            <Input
              label="Return Window Period (Days)"
              type="number"
              placeholder="e.g. 7"
              {...register("returnWindowDays")}
              error={errors.returnWindowDays?.message}
            />
          </div>
        )}
      </div>
    </div>
  );
};

export default ReturnShippingCard;
