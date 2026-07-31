import { FiPackage } from "react-icons/fi";
import NotificationToggle from "../../notification/NotificationToggle";

const InventoryManagementCard = ({ watch, setValue }) => {
  const enableInventoryTracking = watch("enableInventoryTracking", true);
  const enableStockManagement = watch("enableStockManagement", true);
  const autoDeductStockOnOrder = watch("autoDeductStockOnOrder", true);
  const restoreStockOnCancel = watch("restoreStockOnCancel", true);
  const restoreStockOnReturn = watch("restoreStockOnReturn", true);
  const allowBackorders = watch("allowBackorders", false);
  const allowPreOrders = watch("allowPreOrders", false);

  return (
    <div className="bg-white border border-line p-6 shadow-sm space-y-5 font-sans">
      <div className="border-b border-line pb-4">
        <h3 className="text-lg font-bold font-display text-ink tracking-tight flex items-center gap-2">
          <FiPackage className="text-ink" /> Core Stock Management & Automation Rules
        </h3>
        <p className="text-xs text-muted mt-0.5">
          Configure real-time stock deduction, cancellation restocking, and backorder eligibility.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
        <NotificationToggle
          label="Enable Realtime Inventory Tracking"
          description="Track exact product stock quantities across catalog"
          checked={enableInventoryTracking}
          onChange={(val) => setValue("enableInventoryTracking", val, { shouldDirty: true })}
        />

        <NotificationToggle
          label="Strict Stock Management"
          description="Enforce stock availability rules before order placement"
          checked={enableStockManagement}
          onChange={(val) => setValue("enableStockManagement", val, { shouldDirty: true })}
        />

        <NotificationToggle
          label="Auto Deduct Stock Upon Order Confirmation"
          description="Subtract ordered item count immediately after checkout"
          checked={autoDeductStockOnOrder}
          onChange={(val) => setValue("autoDeductStockOnOrder", val, { shouldDirty: true })}
        />

        <NotificationToggle
          label="Restore Stock On Order Cancellation"
          description="Restock product quantity automatically when order is cancelled"
          checked={restoreStockOnCancel}
          onChange={(val) => setValue("restoreStockOnCancel", val, { shouldDirty: true })}
        />

        <NotificationToggle
          label="Restore Stock On Return Receipt"
          description="Restock returned items after warehouse inspection"
          checked={restoreStockOnReturn}
          onChange={(val) => setValue("restoreStockOnReturn", val, { shouldDirty: true })}
        />

        <NotificationToggle
          label="Allow Customer Backorders"
          description="Permit purchases when stock reaches 0 with delayed delivery SLA"
          checked={allowBackorders}
          onChange={(val) => setValue("allowBackorders", val, { shouldDirty: true })}
        />

        <NotificationToggle
          label="Allow Pre-Orders for Upcoming Items"
          description="Accept advance bookings for unreleased inventory"
          checked={allowPreOrders}
          onChange={(val) => setValue("allowPreOrders", val, { shouldDirty: true })}
        />
      </div>
    </div>
  );
};

export default InventoryManagementCard;
