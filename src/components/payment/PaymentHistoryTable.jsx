import { FiClock, FiDownload, FiCheckCircle } from "react-icons/fi";
import { formatCurrency, formatDate } from "../../utils/formatters";

const PaymentHistoryTable = ({ history = [] }) => {
  return (
    <div className="bg-white border border-line p-6 shadow-sm space-y-4 font-sans">
      <div className="flex items-center justify-between border-b border-line pb-4">
        <div>
          <h3 className="text-base font-bold font-display text-ink flex items-center gap-2">
            <FiClock className="text-ink" /> Transaction & Payment History
          </h3>
          <p className="text-xs text-muted mt-0.5">
            View all past transactions, payment references, and download official invoices.
          </p>
        </div>
        <span className="text-xs text-muted font-medium">{history.length} transactions</span>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left text-xs border-collapse">
          <thead>
            <tr className="border-b border-line text-muted uppercase tracking-wider font-semibold">
              <th className="py-3 px-3">Transaction / Payment ID</th>
              <th className="py-3 px-3">Order Ref</th>
              <th className="py-3 px-3">Amount</th>
              <th className="py-3 px-3">Method</th>
              <th className="py-3 px-3">Date</th>
              <th className="py-3 px-3">Status</th>
              <th className="py-3 px-3 text-right">Invoice</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-line text-ink">
            {history.length === 0 ? (
              <tr>
                <td colSpan={7} className="py-8 text-center text-muted italic">
                  No payment transaction history found.
                </td>
              </tr>
            ) : (
              history.map((item, idx) => (
                <tr key={item.paymentId || idx} className="hover:bg-paper transition-colors">
                  <td className="py-3.5 px-3 font-mono font-bold text-ink">
                    {item.paymentId}
                  </td>
                  <td className="py-3.5 px-3 font-mono text-muted">
                    {item.orderId}
                  </td>
                  <td className="py-3.5 px-3 font-bold text-ink">
                    {formatCurrency(item.amount)}
                  </td>
                  <td className="py-3.5 px-3 font-medium text-ink">
                    {item.paymentMethod}
                  </td>
                  <td className="py-3.5 px-3 text-muted">
                    {item.paymentDate ? formatDate(item.paymentDate) : "Recent"}
                  </td>
                  <td className="py-3.5 px-3">
                    <span
                      className={`inline-flex items-center gap-1 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider ${
                        item.paymentStatus === "Completed" || item.paymentStatus === "PAID"
                          ? "bg-emerald-100 text-emerald-800 border border-emerald-300"
                          : "bg-amber-100 text-amber-800 border border-amber-300"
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
                      className="inline-flex items-center gap-1 text-xs text-ink hover:underline font-semibold"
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
