import { FiAward, FiCheckCircle } from "react-icons/fi";

const LoyaltyTierCard = ({ tier = "Bronze", points = 0, benefits = [] }) => {
  const targetPoints = 5000;
  const progressPercent = Math.min(100, Math.round((points / targetPoints) * 100));

  return (
    <div className="p-6 bg-white border border-line space-y-5 shadow-sm font-sans">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-line pb-4">
        <div className="flex items-center gap-3">
          <div className="p-3 bg-ink text-white">
            <FiAward size={24} />
          </div>
          <div>
            <h3 className="text-xl font-bold font-display text-ink flex items-center gap-2">
              {tier} VIP Tier Member
            </h3>
            <p className="text-xs text-muted">Earn 5% cashback on all orders</p>
          </div>
        </div>

        <div className="text-right">
          <span className="text-xs text-muted block font-medium">Tier Points Balance</span>
          <span className="text-xl font-bold font-mono text-ink">{points.toLocaleString()} PTS</span>
        </div>
      </div>

      {/* Progress Bar */}
      <div className="space-y-2">
        <div className="flex justify-between text-xs text-ink font-semibold">
          <span>{tier} Tier</span>
          <span>Platinum Tier ({targetPoints.toLocaleString()} PTS)</span>
        </div>
        <div className="w-full h-3 bg-paper overflow-hidden border border-line">
          <div
            className="h-full bg-ink transition-all duration-500"
            style={{ width: `${progressPercent}%` }}
          />
        </div>
        <p className="text-[11px] text-muted text-right">
          Earn {(targetPoints - points).toLocaleString()} more points to unlock Platinum Tier status!
        </p>
      </div>

      {/* Benefits checklist */}
      <div className="space-y-3 pt-2">
        <h4 className="label-caps">Unlocked VIP Perks & Benefits</h4>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          {benefits.map((b, idx) => (
            <div key={idx} className="p-3.5 bg-paper border border-line flex items-center gap-3 text-xs text-ink">
              <FiCheckCircle size={16} className="text-ink shrink-0" />
              <div>
                <span className="font-bold block">{b.title}</span>
                <span className="text-[10px] text-muted">{b.description}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default LoyaltyTierCard;
