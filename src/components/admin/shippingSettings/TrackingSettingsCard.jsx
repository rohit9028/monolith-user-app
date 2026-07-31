import { FiCrosshair } from "react-icons/fi";
import NotificationToggle from "../../notification/NotificationToggle";
import Input from "../../ui/Input";

const TrackingSettingsCard = ({ register, errors, watch, setValue }) => {
  const enableTracking = watch("enableTracking", true);
  const enableTrackingNotifications = watch("enableTrackingNotifications", true);
  const autoSyncOrderStatus = watch("autoSyncOrderStatus", true);

  return (
    <div className="bg-white border border-line p-6 shadow-sm space-y-5 font-sans">
      <div className="border-b border-line pb-4">
        <h3 className="text-lg font-bold font-display text-ink tracking-tight flex items-center gap-2">
          <FiCrosshair className="text-ink" /> Real-Time AWB Tracking & Status Sync
        </h3>
        <p className="text-xs text-muted mt-0.5">
          Configure AWB tracking URLs, customer SMS/Email alerts, and webhook status sync.
        </p>
      </div>

      <div className="space-y-4">
        <NotificationToggle
          label="Enable Live Shipment Tracking Page for Customers"
          description="Display interactive timeline on order details with AWB tracking links"
          checked={enableTracking}
          onChange={(val) => setValue("enableTracking", val, { shouldDirty: true })}
        />

        {enableTracking && (
          <div className="space-y-4 pt-1">
            <Input
              label="Courier Tracking URL Template"
              placeholder="e.g. https://track.shiprocket.in/:id"
              {...register("trackingUrlTemplate")}
              error={errors.trackingUrlTemplate?.message}
            />

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <NotificationToggle
                label="Send Order Tracking Notifications (Email / SMS)"
                description="Automatically alert buyers when package is Out For Delivery"
                checked={enableTrackingNotifications}
                onChange={(val) => setValue("enableTrackingNotifications", val, { shouldDirty: true })}
              />

              <NotificationToggle
                label="Auto Sync Order Status via Carrier API"
                description="Automatically mark orders Delivered upon carrier webhook receipt"
                checked={autoSyncOrderStatus}
                onChange={(val) => setValue("autoSyncOrderStatus", val, { shouldDirty: true })}
              />
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default TrackingSettingsCard;
