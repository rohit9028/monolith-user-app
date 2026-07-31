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
    <div className="p-6 bg-white border border-line space-y-5 shadow-sm font-sans">
      <div className="flex items-center gap-3 border-b border-line pb-4">
        <FiUsers className="text-ink text-xl shrink-0" />
        <div>
          <h3 className="text-lg font-bold font-display tracking-tight text-ink">Referral & Invite Program</h3>
          <p className="text-xs text-muted mt-0.5">
            Invite your friends to E-Shop. Earn ₹300 wallet credit for every successful signup and order!
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* Referral Code Box */}
        <div className="p-4 bg-paper border border-line space-y-1 md:col-span-2">
          <label className="label-caps block">Your Unique Referral Link</label>
          <div className="flex items-center gap-2 pt-1">
            <input
              type="text"
              readOnly
              value={link}
              className="flex-1 bg-transparent text-xs font-mono text-ink focus:outline-none"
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
        <div className="p-4 bg-paper border border-line flex items-center justify-between">
          <div>
            <span className="label-caps block">Total Earnings</span>
            <span className="text-lg font-bold font-display text-ink">{formatCurrency(referralData?.referralEarnings || 300)}</span>
          </div>
          <div className="text-right">
            <span className="label-caps block">Invites</span>
            <span className="text-sm font-bold text-ink">{referralData?.successfulReferrals || 3} Friends</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ReferralCard;
