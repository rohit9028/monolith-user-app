import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  FiCreditCard,
  FiCheck,
  FiX,
  FiSearch,
  FiDollarSign,
  FiUser,
  FiCheckCircle,
  FiXCircle,
  FiRefreshCw,
} from "react-icons/fi";
import toast from "react-hot-toast";
import SEO from "../../components/common/SEO";
import api from "../../services/api";
import { formatCurrency } from "../../utils/formatters";

const AdminSellerPayoutsPage = () => {
  const [payouts, setPayouts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filterStatus, setFilterStatus] = useState("all");
  const [search, setSearch] = useState("");

  // Process Modal
  const [selectedPayout, setSelectedPayout] = useState(null);
  const [actionType, setActionType] = useState(""); // "approve" | "reject" | "process"
  const [transactionRef, setTransactionRef] = useState("");
  const [reason, setReason] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const loadPayouts = async () => {
    setLoading(true);
    try {
      const res = await api.get("/seller/admin/payouts");
      setPayouts(res.data?.data?.payouts || []);
    } catch {
      toast.error("Failed to load seller payouts");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadPayouts();
  }, []);

  const handleAction = async (e) => {
    e.preventDefault();
    if (!selectedPayout) return;

    setSubmitting(true);
    try {
      if (actionType === "approve") {
        await api.patch(`/seller/admin/payouts/${selectedPayout._id}/approve`);
        toast.success("Payout request approved!");
      } else if (actionType === "reject") {
        if (!reason.trim()) {
          setSubmitting(false);
          return toast.error("Rejection reason is required");
        }
        await api.patch(`/seller/admin/payouts/${selectedPayout._id}/reject`, { reason });
        toast.success("Payout rejected and balance returned to seller!");
      } else if (actionType === "process") {
        await api.patch(`/seller/admin/payouts/${selectedPayout._id}/process`, {
          status: "PAID",
          transactionRef,
        });
        toast.success("Payout marked as PAID!");
      }

      setSelectedPayout(null);
      setTransactionRef("");
      setReason("");
      loadPayouts();
    } catch (err) {
      toast.error(err.response?.data?.message || "Operation failed");
    } finally {
      setSubmitting(false);
    }
  };

  const filtered = payouts.filter((p) => {
    if (filterStatus !== "all" && p.status !== filterStatus) return false;
    if (search) {
      const sName = p.seller?.businessName || "";
      const sEmail = p.seller?.email || "";
      return sName.toLowerCase().includes(search.toLowerCase()) || sEmail.toLowerCase().includes(search.toLowerCase());
    }
    return true;
  });

  return (
    <>
      <SEO title="Seller Payout Management — Admin | E-Shop" description="Review and approve vendor payout requests" />

      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold" style={{ color: "#f1f5f9" }}>
              Seller Payout Management
            </h1>
            <p className="text-xs mt-1" style={{ color: "rgba(255,255,255,0.45)" }}>
              Review vendor withdrawal requests, verify bank details, and process payouts.
            </p>
          </div>
          <button
            onClick={loadPayouts}
            className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold shrink-0"
            style={{ background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.1)", color: "rgba(255,255,255,0.7)" }}
          >
            <FiRefreshCw size={13} />
            Refresh List
          </button>
        </div>

        {/* Filter bar */}
        <div className="flex flex-col sm:flex-row gap-3 items-center justify-between">
          <div className="flex items-center gap-2 overflow-x-auto w-full sm:w-auto">
            {["all", "PENDING", "APPROVED", "PAID", "REJECTED"].map((st) => (
              <button
                key={st}
                onClick={() => setFilterStatus(st)}
                className="px-3 py-1.5 rounded-xl text-xs font-semibold capitalize transition-all shrink-0"
                style={{
                  background: filterStatus === st ? "rgba(139,92,246,0.2)" : "rgba(255,255,255,0.04)",
                  border: `1px solid ${filterStatus === st ? "rgba(139,92,246,0.4)" : "rgba(255,255,255,0.08)"}`,
                  color: filterStatus === st ? "#a78bfa" : "rgba(255,255,255,0.5)",
                }}
              >
                {st}
              </button>
            ))}
          </div>

          <div className="relative w-full sm:w-64">
            <FiSearch size={14} className="absolute left-3 top-3" style={{ color: "rgba(255,255,255,0.3)" }} />
            <input
              type="text"
              placeholder="Search vendor name..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-9 pr-4 py-2 rounded-xl text-xs outline-none"
              style={{
                background: "rgba(255,255,255,0.04)",
                border: "1px solid rgba(255,255,255,0.08)",
                color: "#e2e8f0",
              }}
            />
          </div>
        </div>

        {/* Payouts Table */}
        {loading ? (
          <div className="py-20 text-center text-sm" style={{ color: "rgba(255,255,255,0.4)" }}>
            Loading vendor payout requests...
          </div>
        ) : filtered.length === 0 ? (
          <div
            className="py-16 text-center rounded-2xl"
            style={{ background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.06)" }}
          >
            <FiCreditCard size={36} className="mx-auto mb-3" style={{ color: "rgba(255,255,255,0.2)" }} />
            <p className="text-sm font-semibold" style={{ color: "#f1f5f9" }}>
              No payout requests found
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
                    <th className="p-3.5">Vendor Business</th>
                    <th className="p-3.5">Amount Requested</th>
                    <th className="p-3.5">Bank Details</th>
                    <th className="p-3.5">Status</th>
                    <th className="p-3.5">Date</th>
                    <th className="p-3.5 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y" style={{ borderColor: "rgba(255,255,255,0.04)" }}>
                  {filtered.map((p) => (
                    <tr key={p._id} className="hover:bg-white/[0.02] transition-colors">
                      <td className="p-3.5">
                        <div>
                          <p className="font-bold" style={{ color: "#f1f5f9" }}>
                            {p.seller?.businessName || "Vendor"}
                          </p>
                          <span className="text-[10px]" style={{ color: "rgba(255,255,255,0.4)" }}>
                            {p.seller?.email}
                          </span>
                        </div>
                      </td>
                      <td className="p-3.5 font-bold text-sm" style={{ color: "#34d399" }}>
                        {formatCurrency(p.amount)}
                      </td>
                      <td className="p-3.5 font-mono text-[11px]" style={{ color: "rgba(255,255,255,0.6)" }}>
                        {p.bankDetailsSnapshot?.accountNumber ? (
                          <div>
                            A/C: {p.bankDetailsSnapshot.accountNumber}
                            <br />
                            IFSC: {p.bankDetailsSnapshot.ifscCode}
                          </div>
                        ) : (
                          "No bank details"
                        )}
                      </td>
                      <td className="p-3.5">
                        <span
                          className="px-2 py-0.5 rounded text-[10px] font-black uppercase"
                          style={{
                            background:
                              p.status === "PAID"
                                ? "rgba(52,211,153,0.15)"
                                : p.status === "APPROVED"
                                ? "rgba(96,165,250,0.15)"
                                : p.status === "PENDING"
                                ? "rgba(245,158,11,0.15)"
                                : "rgba(239,68,68,0.15)",
                            color:
                              p.status === "PAID"
                                ? "#34d399"
                                : p.status === "APPROVED"
                                ? "#60a5fa"
                                : p.status === "PENDING"
                                ? "#f59e0b"
                                : "#ef4444",
                          }}
                        >
                          {p.status}
                        </span>
                      </td>
                      <td className="p-3.5" style={{ color: "rgba(255,255,255,0.4)" }}>
                        {new Date(p.createdAt).toLocaleDateString()}
                      </td>
                      <td className="p-3.5 text-right">
                        <div className="flex items-center justify-end gap-2">
                          {p.status === "PENDING" && (
                            <>
                              <button
                                onClick={() => {
                                  setSelectedPayout(p);
                                  setActionType("approve");
                                }}
                                className="px-2.5 py-1 rounded-lg text-xs font-bold"
                                style={{ background: "rgba(96,165,250,0.15)", color: "#60a5fa" }}
                              >
                                Approve
                              </button>
                              <button
                                onClick={() => {
                                  setSelectedPayout(p);
                                  setActionType("reject");
                                }}
                                className="px-2.5 py-1 rounded-lg text-xs font-bold"
                                style={{ background: "rgba(239,68,68,0.15)", color: "#f87171" }}
                              >
                                Reject
                              </button>
                            </>
                          )}
                          {p.status === "APPROVED" && (
                            <button
                              onClick={() => {
                                setSelectedPayout(p);
                                setActionType("process");
                              }}
                              className="px-2.5 py-1 rounded-lg text-xs font-bold"
                              style={{ background: "linear-gradient(135deg, #10b981, #059669)", color: "#fff" }}
                            >
                              Mark Paid
                            </button>
                          )}
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Modal: Action confirmation */}
        <AnimatePresence>
          {selectedPayout && (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setSelectedPayout(null)}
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
                  border: "1px solid rgba(139,92,246,0.3)",
                  boxShadow: "0 20px 60px rgba(0,0,0,0.5)",
                }}
              >
                <div className="flex items-center justify-between">
                  <h2 className="text-lg font-bold capitalize" style={{ color: "#f1f5f9" }}>
                    {actionType} Payout Request
                  </h2>
                  <button onClick={() => setSelectedPayout(null)} className="p-1.5 rounded-lg" style={{ color: "rgba(255,255,255,0.4)" }}>
                    <FiX size={16} />
                  </button>
                </div>

                <div className="p-3 rounded-xl text-xs space-y-1" style={{ background: "rgba(255,255,255,0.03)" }}>
                  <p style={{ color: "#f1f5f9" }}>
                    Vendor: <strong>{selectedPayout.seller?.businessName}</strong>
                  </p>
                  <p style={{ color: "#34d399" }}>
                    Amount: <strong>{formatCurrency(selectedPayout.amount)}</strong>
                  </p>
                </div>

                <form onSubmit={handleAction} className="space-y-4">
                  {actionType === "reject" && (
                    <div>
                      <label className="text-xs font-semibold block mb-1" style={{ color: "rgba(255,255,255,0.6)" }}>
                        Rejection Reason *
                      </label>
                      <textarea
                        required
                        rows={3}
                        placeholder="e.g. Invalid bank account details provided"
                        value={reason}
                        onChange={(e) => setReason(e.target.value)}
                        className="w-full px-3 py-2 rounded-xl text-xs outline-none"
                        style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.1)", color: "#f1f5f9" }}
                      />
                    </div>
                  )}

                  {actionType === "process" && (
                    <div>
                      <label className="text-xs font-semibold block mb-1" style={{ color: "rgba(255,255,255,0.6)" }}>
                        Bank Transaction Reference / UTR Number
                      </label>
                      <input
                        type="text"
                        placeholder="e.g. UTR123456789"
                        value={transactionRef}
                        onChange={(e) => setTransactionRef(e.target.value)}
                        className="w-full px-3 py-2.5 rounded-xl text-xs outline-none"
                        style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.1)", color: "#f1f5f9" }}
                      />
                    </div>
                  )}

                  <div className="flex gap-3 pt-2">
                    <button
                      type="button"
                      onClick={() => setSelectedPayout(null)}
                      className="flex-1 py-2.5 rounded-xl text-xs font-semibold"
                      style={{ background: "rgba(255,255,255,0.06)", color: "rgba(255,255,255,0.7)" }}
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      disabled={submitting}
                      className="flex-1 py-2.5 rounded-xl text-xs font-bold transition-all disabled:opacity-50"
                      style={{
                        background:
                          actionType === "reject"
                            ? "rgba(239,68,68,0.8)"
                            : "linear-gradient(135deg, #8b5cf6, #6d28d9)",
                        color: "#fff",
                      }}
                    >
                      {submitting ? "Processing..." : `Confirm ${actionType}`}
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

export default AdminSellerPayoutsPage;
