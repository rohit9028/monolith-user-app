import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { motion, AnimatePresence } from "framer-motion";
import {
  FiCreditCard,
  FiSend,
  FiClock,
  FiCheckCircle,
  FiXCircle,
  FiAlertCircle,
  FiX,
  FiDollarSign,
} from "react-icons/fi";
import toast from "react-hot-toast";
import SEO from "../../components/common/SEO";
import {
  fetchSellerPayouts,
  fetchSellerMetrics,
  requestSellerPayout,
  selectSellerPayouts,
  selectSellerMetrics,
} from "../../redux/slices/sellerSlice";
import { formatCurrency } from "../../utils/formatters";

const PAYOUT_STATUS_CONFIG = {
  PENDING: { label: "PENDING REVIEW", color: "#f59e0b", bg: "rgba(245,158,11,0.15)" },
  APPROVED: { label: "APPROVED", color: "#60a5fa", bg: "rgba(96,165,250,0.15)" },
  PROCESSING: { label: "PROCESSING", color: "#a78bfa", bg: "rgba(167,139,250,0.15)" },
  PAID: { label: "PAID", color: "#34d399", bg: "rgba(52,211,153,0.15)" },
  FAILED: { label: "FAILED", color: "#ef4444", bg: "rgba(239,68,68,0.15)" },
  REJECTED: { label: "REJECTED", color: "#ef4444", bg: "rgba(239,68,68,0.15)" },
  REVERSED: { label: "REVERSED", color: "#f97316", bg: "rgba(249,115,22,0.15)" },
};

const SellerPayoutsPage = () => {
  const dispatch = useDispatch();
  const payoutsData = useSelector(selectSellerPayouts);
  const metrics = useSelector(selectSellerMetrics);
  const loading = useSelector((s) => s.seller.payoutsLoading);

  const [showModal, setShowModal] = useState(false);
  const [amount, setAmount] = useState("");
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    dispatch(fetchSellerPayouts());
    dispatch(fetchSellerMetrics());
  }, [dispatch]);

  const payouts = payoutsData?.list || [];
  const availableBalance = metrics?.availableBalance ?? 0;

  const handleRequestSubmit = async (e) => {
    e.preventDefault();
    const numAmount = Number(amount);
    if (!numAmount || numAmount <= 0) return toast.error("Enter a valid payout amount");
    if (numAmount > availableBalance) return toast.error("Amount exceeds available balance");

    setSubmitting(true);
    try {
      await dispatch(requestSellerPayout(numAmount)).unwrap();
      setShowModal(false);
      setAmount("");
    } catch {
      // toast handled in slice
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      <SEO title="Payouts — Seller Portal | E-Shop" description="Request and manage vendor payouts" />

      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold" style={{ color: "#f1f5f9" }}>
              Vendor Payout Management
            </h1>
            <p className="text-xs mt-1" style={{ color: "rgba(255,255,255,0.45)" }}>
              Request bank transfers for your available earnings and view transfer history.
            </p>
          </div>
          <button
            onClick={() => setShowModal(true)}
            disabled={availableBalance <= 0}
            className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold transition-all disabled:opacity-40 disabled:cursor-not-allowed shrink-0"
            style={{ background: "linear-gradient(135deg, #10b981, #059669)", color: "#fff" }}
          >
            <FiSend size={14} />
            Request Payout
          </button>
        </div>

        {/* Balance Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div
            className="p-5 rounded-2xl space-y-2"
            style={{ background: "rgba(16,185,129,0.08)", border: "1px solid rgba(16,185,129,0.25)" }}
          >
            <span className="text-[11px] font-bold uppercase tracking-wider" style={{ color: "#34d399" }}>
              Available Balance
            </span>
            <div className="text-3xl font-black" style={{ color: "#f1f5f9" }}>
              {formatCurrency(availableBalance)}
            </div>
            <p className="text-[11px]" style={{ color: "rgba(255,255,255,0.4)" }}>
              Ready to withdraw
            </p>
          </div>

          <div
            className="p-5 rounded-2xl space-y-2"
            style={{ background: "rgba(245,158,11,0.08)", border: "1px solid rgba(245,158,11,0.25)" }}
          >
            <span className="text-[11px] font-bold uppercase tracking-wider" style={{ color: "#f59e0b" }}>
              Pending Balance
            </span>
            <div className="text-3xl font-black" style={{ color: "#f1f5f9" }}>
              {formatCurrency(metrics?.pendingBalance ?? 0)}
            </div>
            <p className="text-[11px]" style={{ color: "rgba(255,255,255,0.4)" }}>
              Processing request
            </p>
          </div>

          <div
            className="p-5 rounded-2xl space-y-2"
            style={{ background: "rgba(139,92,246,0.08)", border: "1px solid rgba(139,92,246,0.25)" }}
          >
            <span className="text-[11px] font-bold uppercase tracking-wider" style={{ color: "#a78bfa" }}>
              Total Paid
            </span>
            <div className="text-3xl font-black" style={{ color: "#f1f5f9" }}>
              {formatCurrency(metrics?.paidBalance ?? 0)}
            </div>
            <p className="text-[11px]" style={{ color: "rgba(255,255,255,0.4)" }}>
              Lifetime payouts completed
            </p>
          </div>
        </div>

        {/* History Table */}
        {loading ? (
          <div className="py-20 text-center text-sm" style={{ color: "rgba(255,255,255,0.4)" }}>
            Loading payouts history...
          </div>
        ) : payouts.length === 0 ? (
          <div
            className="py-16 text-center rounded-2xl"
            style={{ background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.06)" }}
          >
            <FiCreditCard size={36} className="mx-auto mb-3" style={{ color: "rgba(255,255,255,0.2)" }} />
            <p className="text-sm font-semibold" style={{ color: "#f1f5f9" }}>
              No payout requests yet
            </p>
            <p className="text-xs mt-1" style={{ color: "rgba(255,255,255,0.4)" }}>
              Request your first payout when you have available balance.
            </p>
          </div>
        ) : (
          <div className="rounded-2xl overflow-hidden" style={{ border: "1px solid rgba(255,255,255,0.08)" }}>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead
                  style={{
                    background: "rgba(139,92,246,0.08)",
                    borderBottom: "1px solid rgba(255,255,255,0.08)",
                    color: "rgba(255,255,255,0.5)",
                  }}
                >
                  <tr>
                    <th className="p-3.5">Request Date</th>
                    <th className="p-3.5">Amount</th>
                    <th className="p-3.5">Status</th>
                    <th className="p-3.5">Reference ID</th>
                  </tr>
                </thead>
                <tbody className="divide-y" style={{ borderColor: "rgba(255,255,255,0.04)" }}>
                  {payouts.map((p) => {
                    const cfg = PAYOUT_STATUS_CONFIG[p.status] || PAYOUT_STATUS_CONFIG.PENDING;

                    return (
                      <tr key={p._id} className="hover:bg-white/[0.02] transition-colors">
                        <td className="p-3.5" style={{ color: "#e2e8f0" }}>
                          {new Date(p.createdAt).toLocaleDateString("en-IN", {
                            day: "numeric",
                            month: "short",
                            year: "numeric",
                            hour: "2-digit",
                            minute: "2-digit",
                          })}
                        </td>
                        <td className="p-3.5 font-bold" style={{ color: "#34d399" }}>
                          {formatCurrency(p.amount)}
                        </td>
                        <td className="p-3.5">
                          <span
                            className="px-2 py-0.5 rounded text-[10px] font-black uppercase"
                            style={{ background: cfg.bg, color: cfg.color }}
                          >
                            {cfg.label}
                          </span>
                        </td>
                        <td className="p-3.5 font-mono" style={{ color: "rgba(255,255,255,0.5)" }}>
                          {p.transactionRef || "—"}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Payout Modal */}
        <AnimatePresence>
          {showModal && (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setShowModal(false)}
                className="absolute inset-0"
                style={{ background: "rgba(0,0,0,0.75)", backdropFilter: "blur(8px)" }}
              />

              <motion.div
                initial={{ scale: 0.95, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.95, opacity: 0 }}
                className="relative w-full max-w-md rounded-3xl p-6 space-y-4"
                style={{
                  background: "rgba(15,15,30,0.98)",
                  border: "1px solid rgba(16,185,129,0.3)",
                  boxShadow: "0 20px 60px rgba(0,0,0,0.5)",
                }}
              >
                <div className="flex items-center justify-between">
                  <h2 className="text-lg font-bold" style={{ color: "#f1f5f9" }}>
                    Request Vendor Payout
                  </h2>
                  <button onClick={() => setShowModal(false)} className="p-1.5 rounded-lg" style={{ color: "rgba(255,255,255,0.4)" }}>
                    <FiX size={16} />
                  </button>
                </div>

                <div className="p-3 rounded-xl text-xs space-y-1" style={{ background: "rgba(255,255,255,0.03)" }}>
                  <span style={{ color: "rgba(255,255,255,0.5)" }}>Available for Withdrawal: </span>
                  <span className="font-bold" style={{ color: "#34d399" }}>
                    {formatCurrency(availableBalance)}
                  </span>
                </div>

                <form onSubmit={handleRequestSubmit} className="space-y-4">
                  <div>
                    <label className="text-xs font-semibold block mb-1" style={{ color: "rgba(255,255,255,0.6)" }}>
                      Payout Amount (₹) *
                    </label>
                    <input
                      type="number"
                      required
                      min={1}
                      max={availableBalance}
                      placeholder="e.g. 5000"
                      value={amount}
                      onChange={(e) => setAmount(e.target.value)}
                      className="w-full px-3 py-2.5 rounded-xl text-xs outline-none font-bold"
                      style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.1)", color: "#f1f5f9" }}
                    />
                  </div>

                  <div className="flex gap-3 pt-2">
                    <button
                      type="button"
                      onClick={() => setShowModal(false)}
                      className="flex-1 py-2.5 rounded-xl text-xs font-semibold"
                      style={{ background: "rgba(255,255,255,0.06)", color: "rgba(255,255,255,0.7)" }}
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      disabled={submitting}
                      className="flex-1 py-2.5 rounded-xl text-xs font-bold transition-all disabled:opacity-50"
                      style={{ background: "linear-gradient(135deg, #10b981, #059669)", color: "#fff" }}
                    >
                      {submitting ? "Submitting..." : "Submit Payout Request"}
                    </button>
                  </div>
                </form>
              </motion.div>
            </div>
          )}
        </AnimatePresence>
      </div>
    </>
  );
};

export default SellerPayoutsPage;
