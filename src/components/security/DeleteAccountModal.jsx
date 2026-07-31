import { useState } from "react";
import { FiAlertTriangle, FiX, FiTrash2, FiPauseCircle } from "react-icons/fi";
import PasswordInput from "./PasswordInput";

const DeleteAccountModal = ({ isOpen, onClose, onDeactivate, onDelete }) => {
  const [mode, setMode] = useState("choose"); // "choose" | "deactivate" | "delete"
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  if (!isOpen) return null;

  const handleDeactivate = async () => {
    setLoading(true);
    setError("");
    try {
      await onDeactivate();
      onClose();
    } catch (err) {
      setError(err.message || "Failed to deactivate account.");
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteSubmit = async (e) => {
    e.preventDefault();
    if (!password) {
      setError("Please re-enter your password to confirm deletion.");
      return;
    }
    setLoading(true);
    setError("");
    try {
      await onDelete({ password });
      onClose();
    } catch (err) {
      setError(err.message || "Incorrect password. Account deletion aborted.");
    } finally {
      setLoading(false);
    }
  };

  const handleCloseModal = () => {
    setMode("choose");
    setPassword("");
    setError("");
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm animate-fadeIn">
      <div className="bg-slate-900 border border-slate-800 rounded-2xl max-w-md w-full p-6 space-y-5 shadow-2xl relative">
        {/* Close Button */}
        <button
          type="button"
          onClick={handleCloseModal}
          className="absolute top-4 right-4 text-slate-400 hover:text-white transition-colors"
        >
          <FiX size={18} />
        </button>

        {mode === "choose" && (
          <div className="space-y-4">
            <div className="flex items-center gap-3 text-rose-400">
              <div className="p-2.5 rounded-xl bg-rose-500/10 border border-rose-500/20">
                <FiAlertTriangle size={24} />
              </div>
              <div>
                <h3 className="text-lg font-bold font-display text-white">Account Management</h3>
                <p className="text-xs text-slate-400">Choose between temporary deactivation or permanent deletion.</p>
              </div>
            </div>

            <div className="space-y-3 pt-2">
              {/* Option A: Deactivate */}
              <button
                type="button"
                onClick={() => setMode("deactivate")}
                className="w-full text-left p-4 rounded-xl bg-slate-950/60 border border-slate-800 hover:border-violet-500/50 transition-all flex items-start gap-3 group"
              >
                <FiPauseCircle className="text-amber-400 mt-0.5 group-hover:scale-110 transition-transform" size={20} />
                <div>
                  <h4 className="text-xs font-bold text-white">Deactivate Account (Temporary)</h4>
                  <p className="text-[11px] text-slate-400 mt-0.5">
                    Temporarily hide your profile. You can reactivate anytime by logging back in.
                  </p>
                </div>
              </button>

              {/* Option B: Delete */}
              <button
                type="button"
                onClick={() => setMode("delete")}
                className="w-full text-left p-4 rounded-xl bg-slate-950/60 border border-slate-800 hover:border-rose-500/50 transition-all flex items-start gap-3 group"
              >
                <FiTrash2 className="text-rose-400 mt-0.5 group-hover:scale-110 transition-transform" size={20} />
                <div>
                  <h4 className="text-xs font-bold text-white">Delete Account (Permanent)</h4>
                  <p className="text-[11px] text-slate-400 mt-0.5">
                    Permanently delete your profile, saved addresses, order history, and preferences. Cannot be undone.
                  </p>
                </div>
              </button>
            </div>
          </div>
        )}

        {mode === "deactivate" && (
          <div className="space-y-4">
            <h3 className="text-lg font-bold font-display text-white flex items-center gap-2">
              <FiPauseCircle className="text-amber-400" /> Confirm Account Deactivation
            </h3>
            <p className="text-xs text-slate-300 leading-relaxed">
              Are you sure you want to deactivate your account? Your profile and details will be hidden until you log back in.
            </p>

            {error && <p className="text-xs text-rose-400 font-medium">{error}</p>}

            <div className="flex items-center justify-end gap-3 pt-3 border-t border-slate-800">
              <button
                type="button"
                onClick={() => setMode("choose")}
                className="px-4 py-2 rounded-xl bg-slate-800 text-slate-300 text-xs font-medium"
              >
                Back
              </button>
              <button
                type="button"
                onClick={handleDeactivate}
                disabled={loading}
                className="px-5 py-2 rounded-xl bg-amber-600 hover:bg-amber-500 text-white text-xs font-bold transition-all disabled:opacity-50"
              >
                {loading ? "Deactivating..." : "Yes, Deactivate Account"}
              </button>
            </div>
          </div>
        )}

        {mode === "delete" && (
          <form onSubmit={handleDeleteSubmit} className="space-y-4">
            <h3 className="text-lg font-bold font-display text-rose-400 flex items-center gap-2">
              <FiTrash2 /> Confirm Permanent Account Deletion
            </h3>
            <div className="p-3 bg-rose-500/10 border border-rose-500/20 rounded-xl text-xs text-rose-300">
              ⚠ Warning: This action is permanent and irreversible. All your personal data and account records will be purged.
            </div>

            <PasswordInput
              label="Re-enter Password to Confirm Deletion *"
              placeholder="Enter your current password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              error={error}
            />

            <div className="flex items-center justify-end gap-3 pt-3 border-t border-slate-800">
              <button
                type="button"
                onClick={() => setMode("choose")}
                className="px-4 py-2 rounded-xl bg-slate-800 text-slate-300 text-xs font-medium"
              >
                Back
              </button>
              <button
                type="submit"
                disabled={loading || !password}
                className="px-5 py-2 rounded-xl bg-rose-600 hover:bg-rose-500 text-white text-xs font-bold transition-all disabled:opacity-50"
              >
                {loading ? "Deleting Account..." : "Permanently Delete Account"}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};

export default DeleteAccountModal;
