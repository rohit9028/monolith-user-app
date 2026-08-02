import { FiCreditCard, FiAward, FiArrowUpRight, FiArrowDownLeft } from "react-icons/fi";
import { formatCurrency, formatDate } from "../../utils/formatters";

const WalletCard = ({ walletBalance = 0, rewardPoints = 0, transactions = [] }) => {
  return (
    <div className="space-y-5 font-sans">
      {/* Balance Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {/* Wallet Balance */}
        <div className="p-6 bg-gradient-to-br from-pink-600 to-purple-800 text-white rounded-2xl shadow-xl space-y-3 relative overflow-hidden border border-white/10">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-widest text-pink-200">Wallet Balance</span>
            <div className="p-2 bg-white/20 text-white rounded-xl backdrop-blur-md">
              <FiCreditCard size={18} />
            </div>
          </div>
          <div className="text-3xl font-bold font-display text-white">{formatCurrency(walletBalance)}</div>
          <p className="text-[11px] text-pink-100/80">Available for instant 1-click checkout</p>
        </div>

        {/* Reward Points */}
        <div className="p-6 bg-[#121326] border border-white/10 rounded-2xl space-y-3 relative overflow-hidden shadow-xl">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-widest text-slate-400">Reward Points</span>
            <div className="p-2 bg-pink-500/20 text-pink-400 border border-pink-500/30 rounded-xl">
              <FiAward size={18} />
            </div>
          </div>
          <div className="text-3xl font-bold font-display text-white">{rewardPoints.toLocaleString()} <span className="text-xs font-medium text-slate-400">PTS</span></div>
          <p className="text-[11px] text-slate-400">100 Points = {formatCurrency(10)} discount credit</p>
        </div>
      </div>

      {/* Wallet Transactions Table */}
      <div className="p-6 bg-[#121326] border border-white/10 rounded-2xl space-y-4 shadow-xl">
        <h4 className="label-caps text-slate-400">Recent Wallet Transactions</h4>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-white/10 text-slate-400 font-semibold uppercase tracking-wider">
                <th className="py-2.5 px-2">Type</th>
                <th className="py-2.5 px-2">Description</th>
                <th className="py-2.5 px-2">Ref ID</th>
                <th className="py-2.5 px-2">Date</th>
                <th className="py-2.5 px-2 text-right">Amount</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/10">
              {transactions.length === 0 ? (
                <tr>
                  <td colSpan={5} className="py-6 text-center text-slate-400 italic">No wallet transactions found.</td>
                </tr>
              ) : (
                transactions.map((txn) => (
                  <tr key={txn._id || txn.referenceId} className="hover:bg-white/5 transition-colors">
                    <td className="py-3 px-2">
                      <span className={`inline-flex items-center gap-1 px-2 py-0.5 text-[10px] font-bold uppercase rounded-md ${
                        txn.type === "credit" ? "bg-emerald-500/20 text-emerald-400 border border-emerald-500/30" : "bg-rose-500/20 text-rose-400 border border-rose-500/30"
                      }`}>
                        {txn.type === "credit" ? <FiArrowDownLeft size={10} /> : <FiArrowUpRight size={10} />}
                        {txn.type}
                      </span>
                    </td>
                    <td className="py-3 px-2 text-white font-medium">{txn.description}</td>
                    <td className="py-3 px-2 font-mono text-slate-400 text-[11px]">{txn.referenceId || "N/A"}</td>
                    <td className="py-3 px-2 text-slate-400">{txn.createdAt ? formatDate(txn.createdAt) : "Recent"}</td>
                    <td className={`py-3 px-2 text-right font-bold ${txn.type === "credit" ? "text-emerald-400" : "text-rose-400"}`}>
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
