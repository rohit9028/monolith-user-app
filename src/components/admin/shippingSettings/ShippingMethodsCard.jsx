import { FiTruck } from "react-icons/fi";
import NotificationToggle from "../../notification/NotificationToggle";

const ShippingMethodsCard = ({ watch, setValue }) => {
  const enableStandard = watch("enableStandard", true);
  const enableExpress = watch("enableExpress", true);
  const enableSameDay = watch("enableSameDay", false);
  const enableNextDay = watch("enableNextDay", true);
  const enableStorePickup = watch("enableStorePickup", false);

  return (
    <div className="bg-white border border-line p-6 shadow-sm space-y-5 font-sans">
      <div className="border-b border-line pb-4">
        <h3 className="text-lg font-bold font-display text-ink tracking-tight flex items-center gap-2">
          <FiTruck className="text-ink" /> Shipping Methods & Fulfillment Channels
        </h3>
        <p className="text-xs text-muted mt-0.5">
          Enable or disable delivery modes available to buyers during checkout.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
        <NotificationToggle
          label="Standard Delivery"
          description="Default surface/air shipping (3-5 business days)"
          checked={enableStandard}
          onChange={(val) => setValue("enableStandard", val, { shouldDirty: true })}
        />

        <NotificationToggle
          label="Express Air Shipping"
          description="Priority delivery (1-2 business days)"
          checked={enableExpress}
          onChange={(val) => setValue("enableExpress", val, { shouldDirty: true })}
        />

        <NotificationToggle
          label="Same Day Local Delivery"
          description="Doorstep dispatch on order date (Select metros only)"
          checked={enableSameDay}
          onChange={(val) => setValue("enableSameDay", val, { shouldDirty: true })}
        />

        <NotificationToggle
          label="Next Day Guaranteed"
          description="Guaranteed delivery by next evening"
          checked={enableNextDay}
          onChange={(val) => setValue("enableNextDay", val, { shouldDirty: true })}
        />

        <NotificationToggle
          label="Self-Pickup From Store"
          description="Customer collects package directly from local warehouse"
          checked={enableStorePickup}
          onChange={(val) => setValue("enableStorePickup", val, { shouldDirty: true })}
        />
      </div>
    </div>
  );
};

export default ShippingMethodsCard;
