import { useState } from "react";
import { FiUsers, FiCopy, FiCheck } from "react-icons/fi";
import { formatCurrency } from "../../utils/formatters";

const ReferralCard = ({ referralData }) => {
  const [copied, setCopied] = useState(false);

  const code = referralData?.referralCode || "REF123456";
  const link = referralData?.referralLink || `https://eshop.com/register?ref=${code}`;

  const handleCopy = () => {
    navigator.clipboard.writeText(link);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="p-6 bg-[#121326] border border-white/10 rounded-2xl space-y-5 shadow-xl font-sans">
      <div className="flex items-center gap-3 border-b border-white/10 pb-4">
        <FiUsers className="text-pink-500 text-xl shrink-0" />
        <div>
          <h3 className="text-lg font-bold font-display tracking-tight text-white">Referral & Invite Program</h3>
          <p className="text-xs text-slate-400 mt-0.5">
            Invite your friends to E-Shop. Earn ₹300 wallet credit for every successful signup and order!
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* Referral Code Box */}
        <div className="p-4 bg-[#171833] border border-white/10 rounded-xl space-y-1 md:col-span-2">
          <label className="label-caps block text-slate-400">Your Unique Referral Link</label>
          <div className="flex items-center gap-2 pt-1">
            <input
              type="text"
              readOnly
              value={link}
              className="flex-1 bg-transparent text-xs font-mono text-white focus:outline-none"
            />
            <button
              type="button"
              onClick={handleCopy}
              className="btn-primary text-xs py-1.5 px-3 shrink-0"
            >
              {copied ? <FiCheck size={14} /> : <FiCopy size={14} />}
              <span>{copied ? "Copied!" : "Copy Link"}</span>
            </button>
          </div>
        </div>

        {/* Stats Box */}
        <div className="p-4 bg-[#171833] border border-white/10 rounded-xl flex items-center justify-between">
          <div>
            <span className="label-caps block text-slate-400">Total Earnings</span>
            <span className="text-lg font-bold font-display text-white">{formatCurrency(referralData?.referralEarnings || 300)}</span>
          </div>
          <div className="text-right">
            <span className="label-caps block text-slate-400">Invites</span>
            <span className="text-sm font-bold text-white">{referralData?.successfulReferrals || 3} Friends</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ReferralCard;
