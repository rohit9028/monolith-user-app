import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { useDispatch, useSelector } from "react-redux";
import { FiSave, FiCreditCard, FiRefreshCcw } from "react-icons/fi";
import SEO from "../../components/common/SEO";
import Loader from "../../components/ui/Loader";
import AdminSettingsTabs from "../../components/admin/settings/AdminSettingsTabs";
import GatewayCredentialsCard from "../../components/admin/paymentSettings/GatewayCredentialsCard";
import SupportedPaymentMethodsCard from "../../components/admin/paymentSettings/SupportedPaymentMethodsCard";
import CODRulesCard from "../../components/admin/paymentSettings/CODRulesCard";
import TaxSettingsCard from "../../components/admin/paymentSettings/TaxSettingsCard";
import InvoiceSettingsCard from "../../components/admin/paymentSettings/InvoiceSettingsCard";
import RefundSettingsCard from "../../components/admin/paymentSettings/RefundSettingsCard";
import PaymentSecurityCard from "../../components/admin/paymentSettings/PaymentSecurityCard";
import {
  fetchPaymentSettings,
  updatePaymentSettingsAsync,
  testGatewayConnectionAsync,
  selectPaymentSettings,
  selectPaymentSettingsLoading,
  selectPaymentSettingsUpdating,
  selectTestingConnection,
  selectConnectionStatus,
} from "../../redux/slices/paymentSettingsSlice";

const AdminPaymentSettingsPage = () => {
  const dispatch = useDispatch();
  const settings = useSelector(selectPaymentSettings);
  const loading = useSelector(selectPaymentSettingsLoading);
  const updating = useSelector(selectPaymentSettingsUpdating);
  const testingConnection = useSelector(selectTestingConnection);
  const connectionStatus = useSelector(selectConnectionStatus);

  const {
    register,
    handleSubmit,
    reset,
    watch,
    setValue,
    formState: { errors },
  } = useForm();

  useEffect(() => {
    dispatch(fetchPaymentSettings());
  }, [dispatch]);

  useEffect(() => {
    if (settings) {
      reset({
        razorpayEnabled: settings.razorpayEnabled ?? true,
        razorpayKeyId: settings.razorpayKeyId || "",
        razorpaySecretKey: settings.razorpaySecretKey || "",
        environment: settings.environment || "test",
        webhookSecret: settings.webhookSecret || "",
        webhookUrl: settings.webhookUrl || "",
        gatewayStatus: settings.gatewayStatus || "active",
        enableCOD: settings.enableCOD ?? true,
        enableUPI: settings.enableUPI ?? true,
        enableCards: settings.enableCards ?? true,
        enableNetBanking: settings.enableNetBanking ?? true,
        enableWallet: settings.enableWallet ?? true,
        enableEMI: settings.enableEMI ?? false,
        codCharges: settings.codCharges ?? 50,
        minOrderAmountCOD: settings.minOrderAmountCOD ?? 100,
        maxOrderAmountCOD: settings.maxOrderAmountCOD ?? 10000,
        allowPartialPayments: settings.allowPartialPayments ?? false,
        autoCapturePayments: settings.autoCapturePayments ?? true,
        autoCancelFailedPayments: settings.autoCancelFailedPayments ?? true,
        enableGST: settings.enableGST ?? true,
        gstPercentage: settings.gstPercentage ?? 18,
        cgstPercentage: settings.cgstPercentage ?? 9,
        sgstPercentage: settings.sgstPercentage ?? 9,
        igstPercentage: settings.igstPercentage ?? 18,
        taxPricingType: settings.taxPricingType || "inclusive",
        autoGenerateInvoice: settings.autoGenerateInvoice ?? true,
        invoicePrefix: settings.invoicePrefix || "INV-",
        invoiceNumberFormat: settings.invoiceNumberFormat || "INV-YYYY-XXXX",
        companyGstNumber: settings.companyGstNumber || "",
        companyPanNumber: settings.companyPanNumber || "",
        invoiceFooterMessage: settings.invoiceFooterMessage || "",
        enableRefunds: settings.enableRefunds ?? true,
        autoRefund: settings.autoRefund ?? false,
        manualRefundApproval: settings.manualRefundApproval ?? true,
        refundProcessingTime: settings.refundProcessingTime || "3-5 Business Days",
        refundToWallet: settings.refundToWallet ?? true,
        refundToOriginalPaymentMethod: settings.refundToOriginalPaymentMethod ?? true,
        verifyRazorpaySignature: settings.verifyRazorpaySignature ?? true,
        failedPaymentRetryLimit: settings.failedPaymentRetryLimit ?? 3,
        paymentTimeoutMinutes: settings.paymentTimeoutMinutes ?? 15,
      });
    }
  }, [settings, reset]);

  const onSubmit = async (data) => {
    await dispatch(updatePaymentSettingsAsync(data));
  };

  const handleTestConnection = () => {
    const keyId = watch("razorpayKeyId");
    const secretKey = watch("razorpaySecretKey");
    dispatch(testGatewayConnectionAsync({ razorpayKeyId: keyId, razorpaySecretKey: secretKey }));
  };

  return (
    <div className="space-y-8 pb-16 font-sans">
      <SEO title="Payment Settings — Admin Dashboard" description="Configure Razorpay payment gateway, webhook verification, COD limits, taxes, and refunds." />

      <AdminSettingsTabs />

      {/* Header Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-line pb-5">
        <div>
          <h1 className="text-3xl font-bold font-display tracking-tight text-ink flex items-center gap-3">
            <FiCreditCard className="text-ink" /> Admin Payment & Tax Settings
          </h1>
          <p className="text-muted text-sm mt-1">
            Configure Razorpay merchant credentials, supported payment options, GST rates, invoice formats, and refund rules.
          </p>
        </div>

        <button
          type="button"
          onClick={handleSubmit(onSubmit)}
          disabled={updating}
          className="btn-primary text-xs py-3 px-6 shrink-0"
        >
          {updating ? <Loader size="sm" /> : <FiSave size={16} />}
          <span>{updating ? "Saving Settings..." : "Save All Payment Settings"}</span>
        </button>
      </div>

      {loading && !settings ? (
        <div className="space-y-6">
          {[...Array(4)].map((_, i) => (
            <div key={i} className="h-48 bg-paper border border-line animate-pulse" />
          ))}
        </div>
      ) : (
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-8" noValidate>
          {/* Section 1: Razorpay Gateway Credentials */}
          <GatewayCredentialsCard
            register={register}
            errors={errors}
            watch={watch}
            setValue={setValue}
            onTestConnection={handleTestConnection}
            testingConnection={testingConnection}
            connectionStatus={connectionStatus}
          />

          {/* Section 2: Supported Payment Methods */}
          <SupportedPaymentMethodsCard watch={watch} setValue={setValue} />

          {/* Section 3: COD Rules & Limits */}
          <CODRulesCard register={register} errors={errors} watch={watch} setValue={setValue} />

          {/* Section 4: Tax Settings (GST) */}
          <TaxSettingsCard register={register} errors={errors} watch={watch} setValue={setValue} />

          {/* Section 5: Automated Invoice Settings */}
          <InvoiceSettingsCard register={register} errors={errors} watch={watch} setValue={setValue} />

          {/* Section 6: Refund & Return Settings */}
          <RefundSettingsCard register={register} errors={errors} watch={watch} setValue={setValue} />

          {/* Section 7: Security & Signatures */}
          <PaymentSecurityCard register={register} errors={errors} watch={watch} setValue={setValue} />

          {/* Bottom Action Footer */}
          <div className="flex items-center justify-end gap-4 pt-4 border-t border-line">
            <button
              type="button"
              onClick={() => dispatch(fetchPaymentSettings())}
              className="btn-outline text-xs py-3 px-6"
            >
              <FiRefreshCcw size={14} /> Reload Original
            </button>
            <button
              type="submit"
              disabled={updating}
              className="btn-primary text-xs py-3 px-8"
            >
              {updating ? <Loader size="sm" /> : <FiSave size={16} />}
              <span>{updating ? "Saving Settings..." : "Save All Payment Settings"}</span>
            </button>
          </div>
        </form>
      )}
    </div>
  );
};

export default AdminPaymentSettingsPage;
