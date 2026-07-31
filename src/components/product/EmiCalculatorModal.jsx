import React, { useState } from "react";
import { Calculator, X, Info } from "lucide-react";

const EmiCalculatorModal = ({ productPrice = 30000, isOpen, onClose }) => {
  const [selectedTenure, setSelectedTenure] = useState(6);
  const [isNoCost, setIsNoCost] = useState(true);

  if (!isOpen) return null;

  const tenures = [
    { months: 3, rate: 0 },
    { months: 6, rate: isNoCost ? 0 : 12 },
    { months: 12, rate: isNoCost ? 0 : 14 },
  ];

  const calculateMonthlyEMI = (price, months, annualRate) => {
    if (annualRate === 0) return Math.round(price / months);
    const monthlyRate = annualRate / 12 / 100;
    const emi = (price * monthlyRate * Math.pow(1 + monthlyRate, months)) / (Math.pow(1 + monthlyRate, months) - 1);
    return Math.round(emi);
  };

  const selectedTenureObj = tenures.find((t) => t.months === selectedTenure) || tenures[1];
  const monthlyEmi = calculateMonthlyEMI(productPrice, selectedTenureObj.months, selectedTenureObj.rate);
  const totalPayable = monthlyEmi * selectedTenureObj.months;
  const interestAmount = Math.max(0, totalPayable - productPrice);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 backdrop-blur-sm p-4">
      <div className="bg-slate-900 border border-slate-800 w-full max-w-lg rounded-2xl p-6 space-y-6 shadow-2xl relative">
        <button onClick={onClose} className="absolute top-4 right-4 p-2 text-slate-400 hover:text-white rounded-lg">
          <X className="w-5 h-5" />
        </button>

        <div className="flex items-center gap-3">
          <div className="p-3 bg-indigo-500/10 text-indigo-400 rounded-xl">
            <Calculator className="w-6 h-6" />
          </div>
          <div>
            <h2 className="text-xl font-bold text-white">EMI Calculator Preview</h2>
            <p className="text-xs text-slate-400">Estimated monthly installments for ₹{productPrice.toLocaleString("en-IN")}</p>
          </div>
        </div>

        {/* EMI Type Selector */}
        <div className="grid grid-cols-2 gap-3 bg-slate-950 p-1.5 rounded-xl border border-slate-800">
          <button
            onClick={() => setIsNoCost(true)}
            className={`py-2 text-xs font-bold rounded-lg transition ${
              isNoCost ? "bg-emerald-500 text-slate-950 shadow" : "text-slate-400 hover:text-white"
            }`}
          >
            No-Cost EMI (0% Interest)
          </button>
          <button
            onClick={() => setIsNoCost(false)}
            className={`py-2 text-xs font-bold rounded-lg transition ${
              !isNoCost ? "bg-indigo-500 text-white shadow" : "text-slate-400 hover:text-white"
            }`}
          >
            Standard Bank EMI
          </button>
        </div>

        {/* Tenure Selection */}
        <div className="space-y-2">
          <label className="text-xs font-semibold text-slate-300 uppercase">Select Tenure</label>
          <div className="grid grid-cols-3 gap-3">
            {tenures.map((t) => (
              <button
                key={t.months}
                onClick={() => setSelectedTenure(t.months)}
                className={`p-3 border rounded-xl text-center transition ${
                  selectedTenure === t.months ? "bg-indigo-600/20 border-indigo-500 text-white" : "bg-slate-950 border-slate-800 text-slate-400 hover:bg-slate-800"
                }`}
              >
                <div className="text-base font-bold">{t.months} Months</div>
                <div className="text-xs text-slate-400">₹{calculateMonthlyEMI(productPrice, t.months, t.rate)}/mo</div>
              </button>
            ))}
          </div>
        </div>

        {/* Breakdown Card */}
        <div className="bg-slate-950 border border-slate-800 rounded-xl p-4 space-y-3 text-sm">
          <div className="flex justify-between text-slate-300">
            <span>Principal Amount:</span>
            <span className="font-bold text-white">₹{productPrice.toLocaleString("en-IN")}</span>
          </div>
          <div className="flex justify-between text-slate-300">
            <span>Interest Rate:</span>
            <span className="font-bold text-emerald-400">{selectedTenureObj.rate}% {isNoCost ? "(Subvention Discount)" : ""}</span>
          </div>
          <div className="flex justify-between text-slate-300">
            <span>Interest Amount:</span>
            <span className="font-bold text-amber-400">₹{interestAmount}</span>
          </div>
          <div className="pt-2 border-t border-slate-800 flex justify-between font-bold text-base text-white">
            <span>Total Payable Cost:</span>
            <span className="text-indigo-400">₹{totalPayable.toLocaleString("en-IN")}</span>
          </div>
        </div>

        <div className="flex items-center gap-2 text-xs text-slate-400 bg-slate-950/60 p-3 rounded-lg border border-slate-800">
          <Info className="w-4 h-4 text-indigo-400 flex-shrink-0" />
          <span>Note: EMI calculation is a preview. Final tenure & approval subject to payment provider approval at checkout.</span>
        </div>
      </div>
    </div>
  );
};

export default EmiCalculatorModal;
