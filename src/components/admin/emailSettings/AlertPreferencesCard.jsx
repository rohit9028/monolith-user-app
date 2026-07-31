import { FiShield } from "react-icons/fi";
import NotificationToggle from "../../notification/NotificationToggle";

const AlertPreferencesCard = ({ watch, setValue }) => {
  const adminAlertNewUser = watch("adminAlertNewUser", true);
  const adminAlertNewOrder = watch("adminAlertNewOrder", true);
  const adminAlertPaymentFailed = watch("adminAlertPaymentFailed", true);
  const adminAlertRefundRequest = watch("adminAlertRefundRequest", true);
  const adminAlertLowStock = watch("adminAlertLowStock", true);
  const adminAlertReview = watch("adminAlertReview", true);

  return (
    <div className="bg-white border border-line p-6 shadow-sm space-y-5 font-sans">
      <div className="border-b border-line pb-4">
        <h3 className="text-lg font-bold font-display text-ink tracking-tight flex items-center gap-2">
          <FiShield className="text-ink" /> Admin System Alert Rules
        </h3>
        <p className="text-xs text-muted mt-0.5">
          Select automated real-time alerts pushed to the Super Admin dashboard bell & email.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
        <NotificationToggle
          label="New User Registration"
          description="Alert when a new buyer signs up"
          checked={adminAlertNewUser}
          onChange={(val) => setValue("adminAlertNewUser", val, { shouldDirty: true })}
        />

        <NotificationToggle
          label="New Order Placed"
          description="Real-time alert when checkout completes"
          checked={adminAlertNewOrder}
          onChange={(val) => setValue("adminAlertNewOrder", val, { shouldDirty: true })}
        />

        <NotificationToggle
          label="Payment Failure Notice"
          description="Alert on high-value payment errors"
          checked={adminAlertPaymentFailed}
          onChange={(val) => setValue("adminAlertPaymentFailed", val, { shouldDirty: true })}
        />

        <NotificationToggle
          label="Refund & Return Request"
          description="Alert when buyer requests return"
          checked={adminAlertRefundRequest}
          onChange={(val) => setValue("adminAlertRefundRequest", val, { shouldDirty: true })}
        />

        <NotificationToggle
          label="Low Stock Warning"
          description="Alert when inventory drops below threshold"
          checked={adminAlertLowStock}
          onChange={(val) => setValue("adminAlertLowStock", val, { shouldDirty: true })}
        />

        <NotificationToggle
          label="New Product Review"
          description="Alert when a customer posts a review"
          checked={adminAlertReview}
          onChange={(val) => setValue("adminAlertReview", val, { shouldDirty: true })}
        />
      </div>
    </div>
  );
};

export default AlertPreferencesCard;
