import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { createReturnRequest } from "../redux/slices/returnSlice";
import { RotateCcw, Upload, CheckCircle } from "lucide-react";

const REASONS = [
  "Damaged Product",
  "Wrong Product",
  "Defective",
  "Size Issue",
  "Quality Issue",
  "Missing Item",
  "Other",
];

const ReturnPortalPage = () => {
  const dispatch = useDispatch();
  const { submitting } = useSelector((state) => state.return);

  const [orderId, setOrderId] = useState("");
  const [productId, setProductId] = useState("");
  const [reason, setReason] = useState(REASONS[0]);
  const [description, setDescription] = useState("");
  const [evidenceUrl, setEvidenceUrl] = useState("");
  const [refundPreference, setRefundPreference] = useState("WALLET");
  const [type, setType] = useState("RETURN");
  const [submittedRequest, setSubmittedRequest] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!orderId || !productId) return;

    const payload = {
      orderId,
      type,
      items: [
        {
          product: productId,
          quantity: 1,
          reason,
          description,
        },
      ],
      evidenceImages: evidenceUrl ? [evidenceUrl] : [],
      refundPreference,
    };

    const res = await dispatch(createReturnRequest(payload));
    if (createReturnRequest.fulfilled.match(res)) {
      setSubmittedRequest(res.payload);
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 p-6 md:p-10">
      <div className="max-w-3xl mx-auto space-y-8">
        <div>
          <h1 className="text-3xl font-bold text-white flex items-center gap-3">
            <RotateCcw className="w-8 h-8 text-rose-400" /> Return & Exchange Portal
          </h1>
          <p className="text-slate-400 text-sm mt-1">Submit a return or exchange request for your eligible delivered items.</p>
        </div>

        {submittedRequest ? (
          <div className="bg-emerald-950/60 border border-emerald-500/40 rounded-2xl p-8 text-center space-y-4">
            <CheckCircle className="w-16 h-16 text-emerald-400 mx-auto" />
            <h2 className="text-2xl font-bold text-white">Return Request Submitted</h2>
            <p className="text-slate-300 text-sm">Request ID: <span className="font-mono text-emerald-400 font-bold">{submittedRequest._id}</span></p>
            <p className="text-xs text-slate-400">Our support team will inspect evidence images and update status within 24 hours.</p>
            <button
              onClick={() => setSubmittedRequest(null)}
              className="px-6 py-2.5 bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-sm rounded-lg"
            >
              Submit Another Request
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="bg-slate-900 border border-slate-800 rounded-2xl p-6 md:p-8 space-y-6">
            <div className="flex gap-4 border-b border-slate-800 pb-4">
              <button
                type="button"
                onClick={() => setType("RETURN")}
                className={`flex-1 py-2.5 font-bold text-sm rounded-lg border ${
                  type === "RETURN" ? "bg-rose-500/20 text-rose-400 border-rose-500/40" : "bg-slate-950 border-slate-800 text-slate-400"
                }`}
              >
                Return Item (Refund)
              </button>
              <button
                type="button"
                onClick={() => setType("EXCHANGE")}
                className={`flex-1 py-2.5 font-bold text-sm rounded-lg border ${
                  type === "EXCHANGE" ? "bg-indigo-500/20 text-indigo-400 border-indigo-500/40" : "bg-slate-950 border-slate-800 text-slate-400"
                }`}
              >
                Exchange Item
              </button>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-300 uppercase mb-1">Order ID</label>
              <input
                type="text"
                required
                value={orderId}
                onChange={(e) => setOrderId(e.target.value)}
                placeholder="Paste Order MongoDB ID"
                className="w-full bg-slate-950 border border-slate-800 rounded-lg px-4 py-2.5 text-sm text-white focus:outline-none focus:border-rose-400"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-300 uppercase mb-1">Product ID</label>
              <input
                type="text"
                required
                value={productId}
                onChange={(e) => setProductId(e.target.value)}
                placeholder="Paste Product ID from Order"
                className="w-full bg-slate-950 border border-slate-800 rounded-lg px-4 py-2.5 text-sm text-white focus:outline-none focus:border-rose-400"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-300 uppercase mb-1">Reason for Return</label>
              <select
                value={reason}
                onChange={(e) => setReason(e.target.value)}
                className="w-full bg-slate-950 border border-slate-800 rounded-lg px-4 py-2.5 text-sm text-white focus:outline-none"
              >
                {REASONS.map((r) => (
                  <option key={r} value={r}>{r}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-300 uppercase mb-1">Description & Issue Details</label>
              <textarea
                rows={3}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Provide details about why you want to return this item..."
                className="w-full bg-slate-950 border border-slate-800 rounded-lg px-4 py-2.5 text-sm text-white focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-300 uppercase mb-1">Evidence Photo URL (Cloudinary / Image Link)</label>
              <div className="flex gap-2">
                <input
                  type="text"
                  value={evidenceUrl}
                  onChange={(e) => setEvidenceUrl(e.target.value)}
                  placeholder="https://res.cloudinary.com/... or image link"
                  className="flex-1 bg-slate-950 border border-slate-800 rounded-lg px-4 py-2.5 text-sm text-white focus:outline-none"
                />
                <div className="p-2.5 bg-slate-800 text-slate-400 rounded-lg flex items-center">
                  <Upload className="w-4 h-4" />
                </div>
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-300 uppercase mb-2">Refund Preference</label>
              <div className="grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => setRefundPreference("WALLET")}
                  className={`py-3 px-4 text-xs font-bold rounded-lg border text-left ${
                    refundPreference === "WALLET" ? "bg-emerald-500/20 text-emerald-400 border-emerald-500/40" : "bg-slate-950 border-slate-800 text-slate-400"
                  }`}
                >
                  ⚡ In-App Wallet (Instant)
                </button>
                <button
                  type="button"
                  onClick={() => setRefundPreference("ORIGINAL_PAYMENT")}
                  className={`py-3 px-4 text-xs font-bold rounded-lg border text-left ${
                    refundPreference === "ORIGINAL_PAYMENT" ? "bg-indigo-500/20 text-indigo-400 border-indigo-500/40" : "bg-slate-950 border-slate-800 text-slate-400"
                  }`}
                >
                  💳 Original Payment Mode
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="w-full py-3 bg-rose-600 hover:bg-rose-500 text-white font-bold rounded-lg text-sm transition"
            >
              {submitting ? "Submitting..." : "Submit Return Request"}
            </button>
          </form>
        )}
      </div>
    </div>
  );
};

export default ReturnPortalPage;
