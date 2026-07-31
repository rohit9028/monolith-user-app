import { FiCreditCard, FiLock, FiCheckCircle, FiAlertCircle } from "react-icons/fi";
import Input from "../../ui/Input";
import Loader from "../../ui/Loader";

const GatewayCredentialsCard = ({
  register,
  errors,
  watch,
  setValue,
  onTestConnection,
  testingConnection,
  connectionStatus,
}) => {
  const environment = watch("environment", "test");
  const gatewayStatus = watch("gatewayStatus", "active");

  return (
    <div className="bg-white border border-line p-6 shadow-sm space-y-6 font-sans">
      <div className="border-b border-line pb-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h3 className="text-lg font-bold font-display text-ink tracking-tight flex items-center gap-2">
            <FiCreditCard className="text-ink" /> Razorpay Payment Gateway Credentials
          </h3>
          <p className="text-xs text-muted mt-0.5">
            Configure your merchant API Key ID and Secret Key for online checkout payments.
          </p>
        </div>

        {/* Gateway Status Switch */}
        <div className="flex items-center gap-2 p-1 bg-paper border border-line">
          <button
            type="button"
            onClick={() => setValue("gatewayStatus", "active", { shouldDirty: true })}
            className={`px-3 py-1 text-xs font-bold uppercase tracking-wider transition-all border ${
              gatewayStatus === "active" ? "bg-emerald-600 text-white border-emerald-600 shadow-sm" : "text-muted border-transparent"
            }`}
          >
            Gateway Active
          </button>
          <button
            type="button"
            onClick={() => setValue("gatewayStatus", "inactive", { shouldDirty: true })}
            className={`px-3 py-1 text-xs font-bold uppercase tracking-wider transition-all border ${
              gatewayStatus === "inactive" ? "bg-rose-600 text-white border-rose-600 shadow-sm" : "text-muted border-transparent"
            }`}
          >
            Gateway Inactive
          </button>
        </div>
      </div>

      <div className="space-y-4">
        {/* Environment Mode Selector */}
        <div>
          <label className="label-caps block mb-2">Environment Mode</label>
          <div className="grid grid-cols-2 gap-3 max-w-md">
            {[
              { id: "test", label: "Test Mode (Sandbox)", desc: "Use test API keys (rzp_test_...)" },
              { id: "live", label: "Live Mode (Production)", desc: "Real monetary transactions (rzp_live_...)" },
            ].map((env) => (
              <button
                key={env.id}
                type="button"
                onClick={() => setValue("environment", env.id, { shouldDirty: true })}
                className={`p-3 border text-left transition-all ${
                  environment === env.id
                    ? "bg-ink text-white border-ink shadow-md"
                    : "bg-paper border-line text-ink hover:border-ink/40"
                }`}
              >
                <span className="text-xs font-bold block">{env.label}</span>
                <span className={`text-[10px] block mt-0.5 ${environment === env.id ? "text-slate-300" : "text-muted"}`}>{env.desc}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Credentials Inputs */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Input
            label="Razorpay Key ID *"
            placeholder="e.g. rzp_test_123456789"
            {...register("razorpayKeyId", { required: "Key ID is required" })}
            error={errors.razorpayKeyId?.message}
          />

          <Input
            label="Razorpay Secret Key *"
            type="password"
            placeholder="••••••••••••••••"
            {...register("razorpaySecretKey")}
            error={errors.razorpaySecretKey?.message}
          />
        </div>

        {/* Webhook Settings */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
          <Input
            label="Razorpay Webhook Secret"
            placeholder="e.g. monolith_webhook_secret"
            {...register("webhookSecret")}
            error={errors.webhookSecret?.message}
          />

          <Input
            label="Webhook URL (Read Only)"
            readOnly
            {...register("webhookUrl")}
            className="opacity-60 cursor-not-allowed bg-paper"
          />
        </div>

        {/* Connection Test Bar */}
        <div className="p-4 bg-paper border border-line flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-0.5">
            <span className="text-xs font-bold text-ink flex items-center gap-1.5">
              <FiLock size={14} /> Validate Credentials
            </span>
            <p className="text-[11px] text-muted">
              Sends an authenticated test request to Razorpay REST API to verify Key ID & Secret Key validity.
            </p>

            {connectionStatus && (
              <div className="pt-1">
                {connectionStatus.success ? (
                  <span className="text-xs text-emerald-700 font-bold flex items-center gap-1">
                    <FiCheckCircle size={14} /> {connectionStatus.details?.message || "Razorpay API Connection Verified!"}
                  </span>
                ) : (
                  <span className="text-xs text-rose-700 font-bold flex items-center gap-1">
                    <FiAlertCircle size={14} /> {connectionStatus.message || "Connection Failed!"}
                  </span>
                )}
              </div>
            )}
          </div>

          <button
            type="button"
            onClick={onTestConnection}
            disabled={testingConnection}
            className="btn-outline text-xs py-2 px-5 shrink-0"
          >
            {testingConnection ? <Loader size="sm" /> : <FiCheckCircle size={14} />}
            <span>{testingConnection ? "Testing Connection..." : "Test Connection"}</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default GatewayCredentialsCard;
