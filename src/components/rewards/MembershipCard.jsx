import { FiStar, FiRefreshCcw, FiArrowUpRight } from "react-icons/fi";
import { formatDate } from "../../utils/formatters";

const MembershipCard = ({ membership, onUpgrade, onRenew, onCancel }) => {
  return (
    <div className="p-6 bg-[#121326] border border-white/10 rounded-2xl space-y-5 shadow-xl font-sans">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/10 pb-4">
        <div className="flex items-center gap-3">
          <div className="p-3 bg-pink-500/20 text-pink-400 border border-pink-500/30 rounded-xl">
            <FiStar size={24} />
          </div>
          <div>
            <h3 className="text-xl font-bold font-display text-white flex items-center gap-2">
              {membership?.plan || "Prime"} Membership
              <span className="text-[10px] uppercase tracking-widest font-bold bg-pink-600 text-white px-2.5 py-0.5 rounded-md">
                {membership?.status || "Active"}
              </span>
            </h3>
            <p className="text-xs text-slate-400">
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
        <div className="p-3.5 bg-[#171833] border border-white/10 rounded-xl">
          <span className="text-slate-400 block font-medium">Free Shipping</span>
          <span className="font-bold text-white text-sm">Unlimited ₹0 Delivery</span>
        </div>
        <div className="p-3.5 bg-[#171833] border border-white/10 rounded-xl">
          <span className="text-slate-400 block font-medium">Early Sale Entry</span>
          <span className="font-bold text-white text-sm">24-Hour VIP Early Access</span>
        </div>
        <div className="p-3.5 bg-[#171833] border border-white/10 rounded-xl">
          <span className="text-slate-400 block font-medium">Auto-Renewal</span>
          <span className="font-bold text-emerald-400 text-sm flex items-center justify-between">
            {membership?.autoRenew ? "Enabled" : "Disabled"}
            {membership?.autoRenew && onCancel && (
              <button
                type="button"
                onClick={onCancel}
                className="text-[10px] text-rose-400 hover:underline font-semibold"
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
