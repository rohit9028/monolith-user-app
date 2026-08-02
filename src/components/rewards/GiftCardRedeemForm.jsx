import { useState } from "react";
import { FiGift, FiPlusCircle } from "react-icons/fi";
import Loader from "../ui/Loader";

const GiftCardRedeemForm = ({ onRedeem, loading = false }) => {
  const [code, setCode] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!code.trim()) return;
    onRedeem(code.trim());
    setCode("");
  };

  return (
    <div className="p-6 bg-[#121326] border border-white/10 rounded-2xl space-y-5 shadow-xl font-sans">
      <div className="flex items-center gap-3 border-b border-white/10 pb-4">
        <FiGift className="text-pink-500 text-xl shrink-0" />
        <div>
          <h3 className="text-lg font-bold font-display tracking-tight text-white">Redeem E-Gift Card / Voucher</h3>
          <p className="text-xs text-slate-400 mt-0.5">
            Enter your gift card voucher code to add funds to your wallet instantly. (Try demo code: <span className="font-mono font-bold text-pink-400">GIFT1000</span>)
          </p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3">
        <input
          type="text"
          placeholder="ENTER GIFT CARD CODE (e.g. GIFT1000)"
          value={code}
          onChange={(e) => setCode(e.target.value.toUpperCase())}
          className="input-field flex-1 font-mono uppercase"
        />
        <button
          type="submit"
          disabled={loading || !code.trim()}
          className="btn-primary text-xs py-3 px-6 shrink-0"
        >
          {loading ? <Loader size="sm" /> : <FiPlusCircle size={16} />}
          <span>{loading ? "Redeeming..." : "Redeem Gift Card"}</span>
        </button>
      </form>
    </div>
  );
};

export default GiftCardRedeemForm;
