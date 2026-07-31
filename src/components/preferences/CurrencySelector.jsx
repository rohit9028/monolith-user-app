import { FiCheck } from "react-icons/fi";

const currencies = [
  { code: "INR", symbol: "₹", name: "Indian Rupee" },
  { code: "USD", symbol: "$", name: "US Dollar" },
  { code: "EUR", symbol: "€", name: "Euro" },
  { code: "GBP", symbol: "£", name: "British Pound" },
];

const CurrencySelector = ({ selectedCurrency = "INR", onChange }) => {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
      {currencies.map((c) => {
        const isSelected = selectedCurrency === c.code;
        return (
          <button
            key={c.code}
            type="button"
            onClick={() => onChange(c.code)}
            className={`p-3.5 border text-left transition-all flex items-center justify-between ${
              isSelected
                ? "bg-ink text-white border-ink shadow-md"
                : "bg-paper border-line text-ink hover:border-ink/40"
            }`}
          >
            <div>
              <span className="font-mono text-base font-bold block">{c.symbol} {c.code}</span>
              <span className={`text-[11px] font-medium ${isSelected ? "text-slate-300" : "text-muted"}`}>{c.name}</span>
            </div>
            {isSelected && (
              <span className="w-5 h-5 rounded-full bg-white flex items-center justify-center text-ink shrink-0">
                <FiCheck size={12} />
              </span>
            )}
          </button>
        );
      })}
    </div>
  );
};

export default CurrencySelector;
