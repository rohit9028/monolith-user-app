import { FiCreditCard, FiSmartphone, FiCheck, FiTrash2, FiStar } from "react-icons/fi";

const PaymentCard = ({ method, onSetDefault, onDelete }) => {
  const isCard = method.type === "card";
  const isDefault = method.isDefault;

  return (
    <div
      className={`relative border p-5 transition-all duration-200 shadow-sm font-sans ${
        isDefault
          ? "border-2 border-ink bg-white"
          : "border border-line bg-white hover:border-ink/40"
      }`}
    >
      {/* Header Badge */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          {isCard ? (
            <span className="flex items-center gap-1.5 px-2.5 py-1 text-xs font-bold bg-paper border border-line text-ink">
              <FiCreditCard size={14} /> {method.cardBrand || "Credit/Debit Card"}
            </span>
          ) : (
            <span className="flex items-center gap-1.5 px-2.5 py-1 text-xs font-bold bg-emerald-100 text-emerald-800 border border-emerald-300">
              <FiSmartphone size={14} /> UPI Payment
            </span>
          )}
        </div>

        {isDefault && (
          <span className="flex items-center gap-1 text-[10px] uppercase font-bold bg-ink text-white px-2.5 py-0.5 tracking-wider">
            <FiStar size={11} /> Default Method
          </span>
        )}
      </div>

      {/* Card Body */}
      {isCard ? (
        <div className="space-y-3">
          <div className="font-mono text-lg font-bold tracking-widest text-ink">
            •••• •••• •••• {method.last4 || "4242"}
          </div>
          <div className="flex justify-between items-end text-xs text-muted border-t border-line pt-3">
            <div>
              <span className="label-caps block">Cardholder Name</span>
              <span className="font-bold text-ink">{method.cardHolderName || "Valued Customer"}</span>
            </div>
            <div className="text-right">
              <span className="label-caps block">Expires</span>
              <span className="font-bold text-ink">
                {method.expiryMonth || "12"}/{method.expiryYear?.slice(-2) || "28"}
              </span>
            </div>
          </div>
        </div>
      ) : (
        <div className="space-y-3">
          <div className="font-mono text-base font-bold text-ink bg-paper px-3 py-2 border border-line inline-block">
            {method.upiId || "user@upi"}
          </div>
          <p className="text-xs text-muted">Verified Virtual Payment Address (VPA)</p>
        </div>
      )}

      {/* Actions */}
      <div className="flex items-center justify-end gap-2 mt-4 pt-3 border-t border-line">
        {!isDefault && onSetDefault && (
          <button
            type="button"
            onClick={() => onSetDefault(method._id)}
            className="flex items-center gap-1 btn-outline text-xs py-1 px-3"
          >
            <FiCheck size={12} /> Set Default
          </button>
        )}
        {onDelete && (
          <button
            type="button"
            onClick={() => onDelete(method._id)}
            className="flex items-center gap-1 px-3 py-1 text-rose-600 hover:bg-rose-50 border border-rose-200 text-xs font-semibold transition-colors"
          >
            <FiTrash2 size={12} /> Remove
          </button>
        )}
      </div>
    </div>
  );
};

export default PaymentCard;
