import { FiAlertTriangle, FiX, FiTrash2 } from "react-icons/fi";

const AddressDeleteModal = ({ isOpen, onClose, onConfirm, loading = false }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-ink/70 backdrop-blur-sm animate-fadeIn font-sans">
      <div className="bg-white border border-ink p-6 space-y-5 shadow-2xl max-w-sm w-full relative">
        <button
          type="button"
          onClick={onClose}
          className="absolute top-4 right-4 text-muted hover:text-ink transition-colors"
        >
          <FiX size={18} />
        </button>

        <div className="flex items-center gap-3 text-ink">
          <div className="p-2.5 bg-paper border border-line">
            <FiAlertTriangle size={24} />
          </div>
          <div>
            <h3 className="text-base font-bold font-display text-ink">Delete Address</h3>
            <p className="text-xs text-muted">Confirm address removal</p>
          </div>
        </div>

        <p className="text-xs text-ink leading-relaxed">
          Are you sure you want to delete this delivery address? This action cannot be undone.
        </p>

        <div className="flex items-center justify-end gap-3 pt-3 border-t border-line">
          <button
            type="button"
            onClick={onClose}
            disabled={loading}
            className="btn-outline text-xs py-2 px-4"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={onConfirm}
            disabled={loading}
            className="flex items-center gap-1.5 px-4 py-2 bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold transition-colors"
          >
            <FiTrash2 size={14} />
            {loading ? "Deleting..." : "Delete Address"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default AddressDeleteModal;
