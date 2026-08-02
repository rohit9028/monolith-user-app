import { FiAward, FiCheckCircle } from "react-icons/fi";

const LoyaltyTierCard = ({ tier = "Bronze", points = 0, benefits = [] }) => {
  const targetPoints = 5000;
  const progressPercent = Math.min(100, Math.round((points / targetPoints) * 100));

  return (
    <div className="p-6 bg-[#121326] border border-white/10 rounded-2xl space-y-5 shadow-xl font-sans">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/10 pb-4">
        <div className="flex items-center gap-3">
          <div className="p-3 bg-pink-500/20 text-pink-400 border border-pink-500/30 rounded-xl">
            <FiAward size={24} />
          </div>
          <div>
            <h3 className="text-xl font-bold font-display text-white flex items-center gap-2">
              {tier} VIP Tier Member
            </h3>
            <p className="text-xs text-slate-400">Earn 5% cashback on all orders</p>
          </div>
        </div>

        <div className="text-right">
          <span className="text-xs text-slate-400 block font-medium">Tier Points Balance</span>
          <span className="text-xl font-bold font-mono text-white">{points.toLocaleString()} PTS</span>
        </div>
      </div>

      {/* Progress Bar */}
      <div className="space-y-2">
        <div className="flex justify-between text-xs text-white font-semibold">
          <span>{tier} Tier</span>
          <span>Platinum Tier ({targetPoints.toLocaleString()} PTS)</span>
        </div>
        <div className="w-full h-3 bg-[#171833] rounded-full overflow-hidden border border-white/10">
          <div
            className="h-full bg-gradient-to-r from-pink-500 to-purple-600 rounded-full transition-all duration-500"
            style={{ width: `${progressPercent}%` }}
          />
        </div>
        <p className="text-[11px] text-slate-400 text-right">
          Earn {(targetPoints - points).toLocaleString()} more points to unlock Platinum Tier status!
        </p>
      </div>

      {/* Benefits checklist */}
      <div className="space-y-3 pt-2">
        <h4 className="label-caps text-slate-400">Unlocked VIP Perks & Benefits</h4>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          {benefits.map((b, idx) => (
            <div key={idx} className="p-3.5 bg-[#171833] border border-white/10 rounded-xl flex items-center gap-3 text-xs text-white">
              <FiCheckCircle size={16} className="text-pink-500 shrink-0" />
              <div>
                <span className="font-bold block text-white">{b.title}</span>
                <span className="text-[10px] text-slate-400">{b.description}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default LoyaltyTierCard;
