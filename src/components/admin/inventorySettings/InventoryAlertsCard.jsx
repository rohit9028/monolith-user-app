import { FiAlertTriangle } from "react-icons/fi";
import NotificationToggle from "../../notification/NotificationToggle";
import Input from "../../ui/Input";

const InventoryAlertsCard = ({ register, errors, watch, setValue }) => {
  const alertLowStockEmail = watch("alertLowStockEmail", true);
  const alertLowStockDashboard = watch("alertLowStockDashboard", true);
  const alertOutOfStock = watch("alertOutOfStock", true);
  const alertOverstock = watch("alertOverstock", false);
  const dailyInventoryReport = watch("dailyInventoryReport", true);

  return (
    <div className="bg-white border border-line p-6 shadow-sm space-y-5 font-sans">
      <div className="border-b border-line pb-4">
        <h3 className="text-lg font-bold font-display text-ink tracking-tight flex items-center gap-2">
          <FiAlertTriangle className="text-ink" /> Inventory Stock Alerts & Daily Audit Reports
        </h3>
        <p className="text-xs text-muted mt-0.5">
          Configure real-time low stock warnings, out-of-stock notices, and overstock alerts.
        </p>
      </div>

      <div className="space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          <NotificationToggle
            label="Low Stock Email Alerts"
            description="Send email to store manager when item crosses low threshold"
            checked={alertLowStockEmail}
            onChange={(val) => setValue("alertLowStockEmail", val, { shouldDirty: true })}
          />

          <NotificationToggle
            label="Low Stock Admin Bell Alert"
            description="Push live Socket.IO notification to admin dashboard"
            checked={alertLowStockDashboard}
            onChange={(val) => setValue("alertLowStockDashboard", val, { shouldDirty: true })}
          />

          <NotificationToggle
            label="Out Of Stock Immediate Alert"
            description="Notify admin instantly when product inventory reaches 0"
            checked={alertOutOfStock}
            onChange={(val) => setValue("alertOutOfStock", val, { shouldDirty: true })}
          />

          <NotificationToggle
            label="Daily Inventory Summary Email"
            description="Receive daily automated stock audit digest at 08:00 AM"
            checked={dailyInventoryReport}
            onChange={(val) => setValue("dailyInventoryReport", val, { shouldDirty: true })}
          />

          <NotificationToggle
            label="Overstock Quantity Warning"
            description="Alert when warehouse stock exceeds maximum storage capacity"
            checked={alertOverstock}
            onChange={(val) => setValue("alertOverstock", val, { shouldDirty: true })}
          />
        </div>

        {alertOverstock && (
          <Input
            label="Overstock Warning Threshold (Units)"
            type="number"
            placeholder="e.g. 500"
            {...register("overstockThreshold")}
            error={errors.overstockThreshold?.message}
          />
        )}
      </div>
    </div>
  );
};

export default InventoryAlertsCard;
