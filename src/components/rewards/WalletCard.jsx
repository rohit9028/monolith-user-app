import { FiCreditCard, FiAward, FiArrowUpRight, FiArrowDownLeft } from "react-icons/fi";
import { formatCurrency, formatDate } from "../../utils/formatters";

const WalletCard = ({ walletBalance = 0, rewardPoints = 0, transactions = [] }) => {
  return (
    <div className="space-y-5 font-sans">
      {/* Balance Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {/* Wallet Balance */}
        <div className="p-6 bg-ink text-white shadow-lg space-y-3 relative overflow-hidden">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-widest text-slate-300">Wallet Balance</span>
            <div className="p-2 bg-white/10 text-white">
              <FiCreditCard size={18} />
            </div>
          </div>
          <div className="text-3xl font-bold font-display text-white">{formatCurrency(walletBalance)}</div>
          <p className="text-[11px] text-slate-400">Available for instant 1-click checkout</p>
        </div>

        {/* Reward Points */}
        <div className="p-6 bg-paper border border-line space-y-3 relative overflow-hidden">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-widest text-muted">Reward Points</span>
            <div className="p-2 bg-ink text-white">
              <FiAward size={18} />
            </div>
          </div>
          <div className="text-3xl font-bold font-display text-ink">{rewardPoints.toLocaleString()} <span className="text-xs font-medium text-muted">PTS</span></div>
          <p className="text-[11px] text-muted">100 Points = {formatCurrency(10)} discount credit</p>
        </div>
      </div>

      {/* Wallet Transactions Table */}
      <div className="p-6 bg-white border border-line space-y-4 shadow-sm">
        <h4 className="label-caps">Recent Wallet Transactions</h4>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-line text-muted font-semibold uppercase tracking-wider">
                <th className="py-2.5 px-2">Type</th>
                <th className="py-2.5 px-2">Description</th>
                <th className="py-2.5 px-2">Ref ID</th>
                <th className="py-2.5 px-2">Date</th>
                <th className="py-2.5 px-2 text-right">Amount</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line">
              {transactions.length === 0 ? (
                <tr>
                  <td colSpan={5} className="py-6 text-center text-muted italic">No wallet transactions found.</td>
                </tr>
              ) : (
                transactions.map((txn) => (
                  <tr key={txn._id || txn.referenceId} className="hover:bg-paper transition-colors">
                    <td className="py-3 px-2">
                      <span className={`inline-flex items-center gap-1 px-2 py-0.5 text-[10px] font-bold uppercase ${
                        txn.type === "credit" ? "bg-emerald-100 text-emerald-800 border border-emerald-300" : "bg-rose-100 text-rose-800 border border-rose-300"
                      }`}>
                        {txn.type === "credit" ? <FiArrowDownLeft size={10} /> : <FiArrowUpRight size={10} />}
                        {txn.type}
                      </span>
                    </td>
                    <td className="py-3 px-2 text-ink font-medium">{txn.description}</td>
                    <td className="py-3 px-2 font-mono text-muted text-[11px]">{txn.referenceId || "N/A"}</td>
                    <td className="py-3 px-2 text-muted">{txn.createdAt ? formatDate(txn.createdAt) : "Recent"}</td>
                    <td className={`py-3 px-2 text-right font-bold ${txn.type === "credit" ? "text-emerald-700" : "text-rose-700"}`}>
                      {txn.type === "credit" ? "+" : "-"}{formatCurrency(txn.amount)}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default WalletCard;
