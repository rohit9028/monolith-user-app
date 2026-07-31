import { FiEye } from "react-icons/fi";
import NotificationToggle from "../../notification/NotificationToggle";
import Input from "../../ui/Input";

const ProductVisibilityReservationCard = ({ register, errors, watch, setValue }) => {
  const hideOutOfStockProducts = watch("hideOutOfStockProducts", false);
  const notifyCustomerBackInStock = watch("notifyCustomerBackInStock", true);
  const reserveStockCheckout = watch("reserveStockCheckout", true);

  return (
    <div className="bg-white border border-line p-6 shadow-sm space-y-5 font-sans">
      <div className="border-b border-line pb-4">
        <h3 className="text-lg font-bold font-display text-ink tracking-tight flex items-center gap-2">
          <FiEye className="text-ink" /> Catalog Visibility & Stock Reservation
        </h3>
        <p className="text-xs text-muted mt-0.5">
          Control out-of-stock product visibility and lock cart quantities during active checkout.
        </p>
      </div>

      <div className="space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <NotificationToggle
            label="Hide Out-of-Stock Products From Catalog"
            description="Automatically unlist zero-inventory items from search and category pages"
            checked={hideOutOfStockProducts}
            onChange={(val) => setValue("hideOutOfStockProducts", val, { shouldDirty: true })}
          />

          <NotificationToggle
            label="Enable Customer 'Notify When Back In Stock' Form"
            description="Allow customers to submit email for restocking alerts"
            checked={notifyCustomerBackInStock}
            onChange={(val) => setValue("notifyCustomerBackInStock", val, { shouldDirty: true })}
          />
        </div>

        <div className="p-4 bg-paper border border-line space-y-3">
          <NotificationToggle
            label="Reserve Stock Inventory During Active Checkout"
            description="Lock product quantity temporarily while customer completes payment"
            checked={reserveStockCheckout}
            onChange={(val) => setValue("reserveStockCheckout", val, { shouldDirty: true })}
          />

          {reserveStockCheckout && (
            <Input
              label="Stock Reservation Expiry Time (Minutes)"
              type="number"
              placeholder="e.g. 15"
              {...register("reservationExpiryMinutes")}
              error={errors.reservationExpiryMinutes?.message}
            />
          )}
        </div>
      </div>
    </div>
  );
};

export default ProductVisibilityReservationCard;
