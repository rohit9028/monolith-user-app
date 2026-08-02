import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { FiCreditCard, FiPlus, FiLock, FiShield } from "react-icons/fi";
import SEO from "../components/common/SEO";
import Breadcrumb from "../components/ui/Breadcrumb";
import SettingsTabs from "../components/settings/SettingsTabs";
import PaymentCard from "../components/payment/PaymentCard";
import PaymentMethodModal from "../components/payment/PaymentMethodModal";
import PaymentHistoryTable from "../components/payment/PaymentHistoryTable";
import PaymentDeleteModal from "../components/payment/PaymentDeleteModal";
import EmptyState from "../components/common/EmptyState";
import {
  fetchPaymentMethods,
  addPaymentMethodAsync,
  setDefaultPaymentMethodAsync,
  deletePaymentMethodAsync,
  fetchPaymentHistory,
  selectSavedPaymentMethods,
  selectPaymentHistory,
  selectPaymentMethodsLoading,
  selectPaymentActionLoading,
} from "../redux/slices/paymentMethodSlice";

const PaymentMethodsPage = () => {
  const dispatch = useDispatch();
  const paymentMethods = useSelector(selectSavedPaymentMethods);
  const paymentHistory = useSelector(selectPaymentHistory);
  const loading = useSelector(selectPaymentMethodsLoading);
  const actionLoading = useSelector(selectPaymentActionLoading);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [deletingId, setDeletingId] = useState(null);

  useEffect(() => {
    dispatch(fetchPaymentMethods());
    dispatch(fetchPaymentHistory());
  }, [dispatch]);

  const handleAddSubmit = async (formData) => {
    const result = await dispatch(addPaymentMethodAsync(formData));
    if (result.meta.requestStatus === "fulfilled") {
      setIsModalOpen(false);
    }
  };

  const handleSetDefault = async (id) => {
    await dispatch(setDefaultPaymentMethodAsync(id));
  };

  const handleConfirmDelete = async () => {
    if (!deletingId) return;
    await dispatch(deletePaymentMethodAsync(deletingId));
    setDeletingId(null);
  };

  return (
    <div className="container-app py-8 space-y-8 max-w-5xl mx-auto font-sans">
      <SEO
        title="Payment Methods & History — Monolith"
        description="Manage saved payment cards, UPI IDs, and view past transaction invoices."
      />

      <Breadcrumb
        items={[
          { label: "Account Settings", to: "/profile" },
          { label: "Payment Methods", to: "/payment-methods" },
        ]}
      />

      {/* Module Navigation Tabs */}
      <SettingsTabs />

      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/10 pb-5">
        <div>
          <h1 className="text-3xl sm:text-4xl font-bold font-display tracking-tight text-white flex items-center gap-3">
            <FiCreditCard className="text-pink-500" /> Saved Payment Methods
          </h1>
          <p className="text-slate-400 text-sm mt-1">
            Manage your tokenized credit/debit cards and UPI IDs for instant checkout.
          </p>
        </div>

        <button
          type="button"
          onClick={() => setIsModalOpen(true)}
          className="btn-primary text-xs py-2.5 px-5"
        >
          <FiPlus size={16} />
          Add Payment Method
        </button>
      </div>

      {/* Security Info Banner */}
      <div className="p-4 bg-[#121326] border border-white/10 rounded-2xl flex items-center gap-3 shadow-xl">
        <div className="p-2.5 bg-pink-500/20 text-pink-400 rounded-xl border border-pink-500/30 shrink-0">
          <FiShield size={20} />
        </div>
        <div>
          <h4 className="text-xs font-bold text-white flex items-center gap-1">
            <FiLock size={12} className="text-pink-500" /> 100% PCI-DSS Bank Grade Encryption
          </h4>
          <p className="text-[11px] text-slate-400 mt-0.5">
            Your full card numbers and CVV codes are NEVER stored on our servers. Transactions are processed securely via Razorpay tokenization.
          </p>
        </div>
      </div>

      {/* Section 1: Saved Payment Methods Grid */}
      <div className="space-y-4">
        <h3 className="text-lg font-bold font-display text-white tracking-tight">Your Saved Cards & UPI Accounts</h3>

        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {[...Array(3)].map((_, i) => (
              <div key={i} className="h-44 bg-[#121326] border border-white/10 rounded-2xl animate-pulse" />
            ))}
          </div>
        ) : paymentMethods.length === 0 ? (
          <EmptyState
            icon={FiCreditCard}
            title="No saved payment methods"
            description="Add your credit/debit card or UPI ID to complete purchases faster."
            actionLabel="Add Payment Method"
            onAction={() => setIsModalOpen(true)}
          />
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {paymentMethods.map((method) => (
              <PaymentCard
                key={method._id}
                method={method}
                onSetDefault={handleSetDefault}
                onDelete={(id) => setDeletingId(id)}
              />
            ))}
          </div>
        )}
      </div>

      {/* Section 2: Payment & Transaction History Table */}
      <PaymentHistoryTable history={paymentHistory} />

      {/* Add Payment Method Modal */}
      <PaymentMethodModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSubmit={handleAddSubmit}
        loading={actionLoading}
      />

      {/* Delete Confirmation Modal */}
      <PaymentDeleteModal
        isOpen={Boolean(deletingId)}
        onClose={() => setDeletingId(null)}
        onConfirm={handleConfirmDelete}
        loading={actionLoading}
      />
    </div>
  );
};

export default PaymentMethodsPage;
