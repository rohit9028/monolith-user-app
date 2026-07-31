import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchWalletSummary, fetchWalletTransactions } from "../redux/slices/walletSlice";
import { claimGiftCardToWallet } from "../redux/slices/giftCardSlice";
import toast from "react-hot-toast";
import { Wallet, ArrowDownRight, ArrowUpRight, RefreshCw, ShieldCheck, Gift, Sparkles } from "lucide-react";

const WalletPage = () => {
  const dispatch = useDispatch();
  const { summary, transactions, loading } = useSelector((state) => state.wallet);
  const [voucherCode, setVoucherCode] = useState("");
  const [claiming, setClaiming] = useState(false);

  useEffect(() => {
    dispatch(fetchWalletSummary());
    dispatch(fetchWalletTransactions({ page: 1, limit: 20 }));
  }, [dispatch]);

  const handleClaimVoucher = async (e) => {
    e.preventDefault();
    if (!voucherCode.trim()) return;

    setClaiming(true);
    const res = await dispatch(claimGiftCardToWallet(voucherCode.trim()));
    setClaiming(false);

    if (claimGiftCardToWallet.fulfilled.match(res)) {
      toast.success(res.payload.message || "Gift Card claimed successfully!");
      setVoucherCode("");
      // Real-time balance and transaction ledger refresh
      dispatch(fetchWalletSummary());
      dispatch(fetchWalletTransactions({ page: 1, limit: 20 }));
    } else {
      toast.error(res.payload || "Failed to claim voucher");
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 p-6 md:p-10 space-y-8">
      <div className="max-w-6xl mx-auto space-y-8">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold tracking-tight text-white flex items-center gap-3">
              <Wallet className="w-8 h-8 text-emerald-400" /> My Wallet
            </h1>
            <p className="text-slate-400 text-sm mt-1">
              Manage your store credits, cashbacks, refunds, and ledger transactions.
            </p>
          </div>
          <button
            onClick={() => {
              dispatch(fetchWalletSummary());
              dispatch(fetchWalletTransactions({ page: 1, limit: 20 }));
            }}
            className="flex items-center gap-2 px-4 py-2 bg-slate-900 border border-slate-800 hover:bg-slate-800 text-slate-300 rounded-lg text-sm transition"
          >
            <RefreshCw className="w-4 h-4" /> Refresh Balance
          </button>
        </div>

        {/* Balance Metric Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-gradient-to-br from-emerald-950/80 to-slate-900 border border-emerald-500/30 rounded-2xl p-6 shadow-xl relative overflow-hidden">
            <div className="text-emerald-400 text-sm font-semibold tracking-wider uppercase">Available Balance</div>
            <div className="text-4xl font-extrabold text-white mt-2">₹{summary?.availableBalance?.toLocaleString("en-IN") || 0}</div>
            <div className="flex items-center gap-1.5 text-emerald-400 text-xs mt-4">
              <ShieldCheck className="w-4 h-4" /> Instant 1-Click Checkout Ready
            </div>
          </div>

          <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-6 shadow-lg">
            <div className="text-slate-400 text-sm font-medium">Total Refunds Credit</div>
            <div className="text-3xl font-bold text-slate-100 mt-2">₹{summary?.totalRefunds?.toLocaleString("en-IN") || 0}</div>
            <p className="text-slate-500 text-xs mt-2">Credited from returned & cancelled orders</p>
          </div>

          <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-6 shadow-lg">
            <div className="text-slate-400 text-sm font-medium">Total Cashback Earned</div>
            <div className="text-3xl font-bold text-amber-400 mt-2">₹{summary?.totalCashback?.toLocaleString("en-IN") || 0}</div>
            <p className="text-slate-500 text-xs mt-2">Earned from promotional campaigns</p>
          </div>
        </div>

        {/* Redeem E-Gift Card / Voucher Section */}
        <div className="bg-gradient-to-r from-indigo-950/80 via-slate-900 to-purple-950/80 border border-indigo-500/30 rounded-2xl p-6 shadow-xl space-y-4">
          <div className="flex items-center gap-3">
            <div className="p-3 bg-amber-500/10 text-amber-400 rounded-xl border border-amber-500/20">
              <Gift className="w-6 h-6" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-white flex items-center gap-2">
                Redeem E-Gift Card / Voucher <Sparkles className="w-4 h-4 text-amber-400" />
              </h2>
              <p className="text-xs text-slate-400">Have a Gift Card code? Enter it below to instantly add money into your wallet balance.</p>
            </div>
          </div>

          <form onSubmit={handleClaimVoucher} className="flex flex-col sm:flex-row gap-3 pt-2">
            <input
              type="text"
              required
              value={voucherCode}
              onChange={(e) => setVoucherCode(e.target.value)}
              placeholder="Enter Gift Card Code (e.g. GC-ABCD-1234-EFGH)"
              className="flex-1 bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-sm text-white font-mono placeholder:font-sans focus:outline-none focus:border-indigo-400"
            />
            <button
              type="submit"
              disabled={claiming}
              className="px-6 py-3 bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold rounded-xl text-sm transition shrink-0 shadow-lg shadow-amber-500/20"
            >
              {claiming ? "Claiming..." : "Claim & Add to Wallet"}
            </button>
          </form>
        </div>

        {/* Transaction History Ledger */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-6">
          <h2 className="text-xl font-bold text-white">Wallet Transaction History</h2>

          {loading ? (
            <div className="py-12 text-center text-slate-400">Loading ledger history...</div>
          ) : transactions.length === 0 ? (
            <div className="py-12 text-center text-slate-500">No transactions recorded yet.</div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm text-slate-300">
                <thead className="bg-slate-950/60 text-slate-400 text-xs uppercase border-b border-slate-800">
                  <tr>
                    <th className="py-3 px-4">Transaction</th>
                    <th className="py-3 px-4">Type</th>
                    <th className="py-3 px-4">Date</th>
                    <th className="py-3 px-4">Balance Before</th>
                    <th className="py-3 px-4 text-right">Amount</th>
                    <th className="py-3 px-4 text-right">Balance After</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/60">
                  {transactions.map((tx) => {
                    const isCredit = tx.direction === "CREDIT" || ["REFUND", "CASHBACK", "REWARD", "credit"].includes(tx.type);
                    return (
                      <tr key={tx._id} className="hover:bg-slate-800/40 transition">
                        <td className="py-4 px-4 font-medium text-white flex items-center gap-3">
                          <div className={`p-2 rounded-full ${isCredit ? "bg-emerald-500/10 text-emerald-400" : "bg-rose-500/10 text-rose-400"}`}>
                            {isCredit ? <ArrowDownRight className="w-4 h-4" /> : <ArrowUpRight className="w-4 h-4" />}
                          </div>
                          <div>
                            <div>{tx.description}</div>
                            {tx.order && <div className="text-xs text-slate-500">Order #{tx.order?.orderNumber || tx.order}</div>}
                          </div>
                        </td>
                        <td className="py-4 px-4">
                          <span className={`px-2.5 py-1 text-xs font-semibold rounded-full ${isCredit ? "bg-emerald-500/10 text-emerald-400 border border-emerald-500/20" : "bg-rose-500/10 text-rose-400 border border-rose-500/20"}`}>
                            {tx.type}
                          </span>
                        </td>
                        <td className="py-4 px-4 text-slate-400">{new Date(tx.createdAt).toLocaleDateString("en-IN", { month: "short", day: "numeric", year: "numeric" })}</td>
                        <td className="py-4 px-4 text-slate-400">₹{tx.balanceBefore || 0}</td>
                        <td className={`py-4 px-4 text-right font-bold text-base ${isCredit ? "text-emerald-400" : "text-rose-400"}`}>
                          {isCredit ? "+" : "-"}₹{tx.amount}
                        </td>
                        <td className="py-4 px-4 text-right text-slate-200 font-medium">₹{tx.balanceAfter || 0}</td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default WalletPage;
