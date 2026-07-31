import { FiStar, FiRefreshCcw, FiArrowUpRight } from "react-icons/fi";
import { formatDate } from "../../utils/formatters";

const MembershipCard = ({ membership, onUpgrade, onRenew, onCancel }) => {
  return (
    <div className="p-6 bg-white border border-line space-y-5 shadow-sm font-sans">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-line pb-4">
        <div className="flex items-center gap-3">
          <div className="p-3 bg-ink text-white">
            <FiStar size={24} />
          </div>
          <div>
            <h3 className="text-xl font-bold font-display text-ink flex items-center gap-2">
              {membership?.plan || "Prime"} Membership
              <span className="text-[10px] uppercase tracking-widest font-bold bg-ink text-white px-2.5 py-0.5">
                {membership?.status || "Active"}
              </span>
            </h3>
            <p className="text-xs text-muted">
              Valid until: {membership?.expiryDate ? formatDate(membership.expiryDate) : "Next Year"}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          {onRenew && (
            <button
              type="button"
              onClick={onRenew}
              className="btn-primary text-xs py-2 px-4"
            >
              <FiRefreshCcw size={12} /> Renew 1 Year
            </button>
          )}
          {membership?.plan !== "VIP" && onUpgrade && (
            <button
              type="button"
              onClick={() => onUpgrade("VIP")}
              className="btn-outline text-xs py-2 px-4"
            >
              <FiArrowUpRight size={14} /> Upgrade VIP
            </button>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
        <div className="p-3.5 bg-paper border border-line">
          <span className="text-muted block font-medium">Free Shipping</span>
          <span className="font-bold text-ink text-sm">Unlimited ₹0 Delivery</span>
        </div>
        <div className="p-3.5 bg-paper border border-line">
          <span className="text-muted block font-medium">Early Sale Entry</span>
          <span className="font-bold text-ink text-sm">24-Hour VIP Early Access</span>
        </div>
        <div className="p-3.5 bg-paper border border-line">
          <span className="text-muted block font-medium">Auto-Renewal</span>
          <span className="font-bold text-emerald-600 text-sm flex items-center justify-between">
            {membership?.autoRenew ? "Enabled" : "Disabled"}
            {membership?.autoRenew && onCancel && (
              <button
                type="button"
                onClick={onCancel}
                className="text-[10px] text-rose-600 hover:underline font-semibold"
              >
                Cancel
              </button>
            )}
          </span>
        </div>
      </div>
    </div>
  );
};

export default MembershipCard;
