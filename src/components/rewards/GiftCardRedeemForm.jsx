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
    <div className="p-6 bg-white border border-line space-y-5 shadow-sm font-sans">
      <div className="flex items-center gap-3 border-b border-line pb-4">
        <FiGift className="text-ink text-xl shrink-0" />
        <div>
          <h3 className="text-lg font-bold font-display tracking-tight text-ink">Redeem E-Gift Card / Voucher</h3>
          <p className="text-xs text-muted mt-0.5">
            Enter your gift card voucher code to add funds to your wallet instantly. (Try demo code: <span className="font-mono font-bold text-ink">GIFT1000</span>)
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
