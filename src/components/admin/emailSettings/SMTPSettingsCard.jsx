import { useState } from "react";
import { FiMail, FiSend, FiLock, FiCheckCircle } from "react-icons/fi";
import Input from "../../ui/Input";
import Loader from "../../ui/Loader";
import NotificationToggle from "../../notification/NotificationToggle";

const SMTPSettingsCard = ({
  register,
  errors,
  watch,
  setValue,
  onTestSMTP,
  testingSmtp,
}) => {
  const isSmtpEnabled = watch("isSmtpEnabled", true);
  const encryption = watch("encryption", "TLS");
  const [testEmail, setTestEmail] = useState("");
  const [isTestModalOpen, setIsTestModalOpen] = useState(false);

  const handleRunTest = () => {
    onTestSMTP(testEmail);
    setIsTestModalOpen(false);
  };

  return (
    <div className="bg-white border border-line p-6 shadow-sm space-y-6 font-sans">
      <div className="border-b border-line pb-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h3 className="text-lg font-bold font-display text-ink tracking-tight flex items-center gap-2">
            <FiMail className="text-ink" /> SMTP Server & Email Sender Configuration
          </h3>
          <p className="text-xs text-muted mt-0.5">
            Configure transaction email gateway credentials via Nodemailer.
          </p>
        </div>

        <button
          type="button"
          onClick={() => setIsTestModalOpen(true)}
          className="btn-outline text-xs py-2 px-4 shrink-0"
        >
          <FiSend size={14} /> Send Test Email
        </button>
      </div>

      <div className="space-y-4">
        <NotificationToggle
          label="Enable SMTP Transactional Email Gateway"
          description="When enabled, system emails (order receipts, password resets) will be dispatched via SMTP"
          checked={isSmtpEnabled}
          onChange={(val) => setValue("isSmtpEnabled", val, { shouldDirty: true })}
        />

        {isSmtpEnabled && (
          <>
            {/* Host & Port */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="sm:col-span-2">
                <Input
                  label="SMTP Host *"
                  placeholder="e.g. smtp.gmail.com or smtp.mailgun.org"
                  {...register("smtpHost", { required: "SMTP host is required" })}
                  error={errors.smtpHost?.message}
                />
              </div>

              <Input
                label="SMTP Port *"
                type="number"
                placeholder="e.g. 587 or 465"
                {...register("smtpPort", { required: "SMTP port is required" })}
                error={errors.smtpPort?.message}
              />
            </div>

            {/* User & Pass */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Input
                label="SMTP Username / Account *"
                placeholder="e.g. support@monolith.com"
                {...register("smtpUsername")}
                error={errors.smtpUsername?.message}
              />

              <Input
                label="SMTP Password / App Key *"
                type="password"
                placeholder="••••••••••••••••"
                {...register("smtpPassword")}
                error={errors.smtpPassword?.message}
              />
            </div>

            {/* Sender Name & Email */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Input
                label="Sender Display Name *"
                placeholder="e.g. Monolith E-Store Support"
                {...register("senderName", { required: "Sender name is required" })}
                error={errors.senderName?.message}
              />

              <Input
                label="Sender Email Address *"
                type="email"
                placeholder="e.g. support@monolith.com"
                {...register("senderEmail", { required: "Sender email is required" })}
                error={errors.senderEmail?.message}
              />
            </div>

            {/* Encryption Mode */}
            <div>
              <label className="label-caps block mb-2">Encryption Mode</label>
              <div className="flex flex-wrap gap-2">
                {["TLS", "SSL", "NONE"].map((mode) => (
                  <button
                    key={mode}
                    type="button"
                    onClick={() => setValue("encryption", mode, { shouldDirty: true })}
                    className={`px-4 py-2 border text-xs font-bold uppercase tracking-wider transition-all ${
                      encryption === mode
                        ? "bg-ink text-white border-ink shadow-sm"
                        : "bg-paper border-line text-ink hover:border-ink/40"
                    }`}
                  >
                    {mode} {mode === "TLS" ? "(Port 587)" : mode === "SSL" ? "(Port 465)" : ""}
                  </button>
                ))}
              </div>
            </div>
          </>
        )}
      </div>

      {/* Test Email Popup Modal */}
      {isTestModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-ink/70 backdrop-blur-sm animate-fadeIn">
          <div className="bg-white border border-ink max-w-md w-full p-6 space-y-4 shadow-2xl">
            <h3 className="text-base font-bold font-display text-ink flex items-center gap-2">
              <FiSend /> Send Test Connection Email
            </h3>
            <p className="text-xs text-muted">
              Enter recipient email address to send a live test message and verify SMTP handshake.
            </p>

            <Input
              label="Recipient Email Address"
              type="email"
              placeholder="e.g. your-email@domain.com"
              value={testEmail}
              onChange={(e) => setTestEmail(e.target.value)}
            />

            <div className="flex items-center justify-end gap-3 pt-2">
              <button
                type="button"
                onClick={() => setIsTestModalOpen(false)}
                className="btn-outline text-xs py-2 px-4"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleRunTest}
                disabled={testingSmtp}
                className="btn-primary text-xs py-2 px-5"
              >
                {testingSmtp ? <Loader size="sm" /> : <FiCheckCircle size={14} />}
                <span>{testingSmtp ? "Sending..." : "Dispatch Test Email"}</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default SMTPSettingsCard;
