import { FiClock, FiDownload, FiCheckCircle } from "react-icons/fi";
import { formatCurrency, formatDate } from "../../utils/formatters";

const PaymentHistoryTable = ({ history = [] }) => {
  return (
    <div className="bg-[#121326] border border-white/10 p-6 rounded-2xl shadow-xl space-y-4 font-sans">
      <div className="flex items-center justify-between border-b border-white/10 pb-4">
        <div>
          <h3 className="text-base font-bold font-display text-white flex items-center gap-2">
            <FiClock className="text-pink-500" /> Transaction & Payment History
          </h3>
          <p className="text-xs text-slate-400 mt-0.5">
            View all past transactions, payment references, and download official invoices.
          </p>
        </div>
        <span className="text-xs text-slate-400 font-medium">{history.length} transactions</span>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left text-xs border-collapse">
          <thead>
            <tr className="border-b border-white/10 text-slate-400 uppercase tracking-wider font-semibold">
              <th className="py-3 px-3">Transaction / Payment ID</th>
              <th className="py-3 px-3">Order Ref</th>
              <th className="py-3 px-3">Amount</th>
              <th className="py-3 px-3">Method</th>
              <th className="py-3 px-3">Date</th>
              <th className="py-3 px-3">Status</th>
              <th className="py-3 px-3 text-right">Invoice</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/10 text-slate-200">
            {history.length === 0 ? (
              <tr>
                <td colSpan={7} className="py-8 text-center text-slate-400 italic">
                  No payment transaction history found.
                </td>
              </tr>
            ) : (
              history.map((item, idx) => (
                <tr key={item.paymentId || idx} className="hover:bg-white/5 transition-colors">
                  <td className="py-3.5 px-3 font-mono font-bold text-white">
                    {item.paymentId}
                  </td>
                  <td className="py-3.5 px-3 font-mono text-slate-400">
                    {item.orderId}
                  </td>
                  <td className="py-3.5 px-3 font-bold text-white">
                    {formatCurrency(item.amount)}
                  </td>
                  <td className="py-3.5 px-3 font-medium text-slate-300">
                    {item.paymentMethod}
                  </td>
                  <td className="py-3.5 px-3 text-slate-400">
                    {item.paymentDate ? formatDate(item.paymentDate) : "Recent"}
                  </td>
                  <td className="py-3.5 px-3">
                    <span
                      className={`inline-flex items-center gap-1 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider rounded-md ${
                        item.paymentStatus === "Completed" || item.paymentStatus === "PAID"
                          ? "bg-emerald-500/20 text-emerald-400 border border-emerald-500/30"
                          : "bg-amber-500/20 text-amber-400 border border-amber-500/30"
                      }`}
                    >
                      <FiCheckCircle size={10} />
                      {item.paymentStatus || "Completed"}
                    </span>
                  </td>
                  <td className="py-3.5 px-3 text-right">
                    <a
                      href={item.invoiceUrl || "#"}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs text-pink-400 hover:underline font-semibold"
                    >
                      <FiDownload size={12} /> Invoice
                    </a>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default PaymentHistoryTable;
