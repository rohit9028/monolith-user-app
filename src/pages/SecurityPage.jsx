import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { useDispatch, useSelector } from "react-redux";
import { FiShield, FiLock, FiAlertOctagon, FiKey, FiSave } from "react-icons/fi";
import SEO from "../components/common/SEO";
import Breadcrumb from "../components/ui/Breadcrumb";
import SettingsTabs from "../components/settings/SettingsTabs";
import Button from "../components/ui/Button";
import PasswordInput from "../components/security/PasswordInput";
import VerificationStatusCard from "../components/security/VerificationStatusCard";
import ActiveSessionsCard from "../components/security/ActiveSessionsCard";
import LoginHistoryTable from "../components/security/LoginHistoryTable";
import DeleteAccountModal from "../components/security/DeleteAccountModal";
import {
  fetchSecurityStatus,
  changePassword,
  sendVerification,
  verifyEmail,
  fetchLoginHistory,
  fetchActiveSessions,
  logoutAllDevices,
  deactivateAccount,
  deleteAccount,
  selectSecurityStatus,
  selectLoginHistory,
  selectActiveSessions,
  selectSecurityLoading,
  selectSecurityUpdating,
} from "../redux/slices/securitySlice";
import { required } from "../utils/validators";

const calculatePasswordStrength = (password) => {
  if (!password) return { score: 0, label: "Empty", color: "bg-line" };
  let score = 0;
  if (password.length >= 8) score += 25;
  if (/[A-Z]/.test(password)) score += 25;
  if (/[0-9]/.test(password)) score += 25;
  if (/[@$!%*?&]/.test(password)) score += 25;

  if (score >= 100) return { score: 100, label: "Very Strong", color: "bg-emerald-600" };
  if (score >= 75) return { score: 75, label: "Strong", color: "bg-teal-600" };
  if (score >= 50) return { score: 50, label: "Medium", color: "bg-amber-500" };
  return { score: 25, label: "Weak", color: "bg-rose-600" };
};

const SecurityPage = () => {
  const dispatch = useDispatch();
  const securityStatus = useSelector(selectSecurityStatus);
  const loginHistory = useSelector(selectLoginHistory);
  const activeSessions = useSelector(selectActiveSessions);
  const loading = useSelector(selectSecurityLoading);
  const updating = useSelector(selectSecurityUpdating);

  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    watch,
    formState: { errors },
  } = useForm();

  const newPasswordVal = watch("newPassword", "");
  const strength = calculatePasswordStrength(newPasswordVal);

  useEffect(() => {
    dispatch(fetchSecurityStatus());
    dispatch(fetchLoginHistory());
    dispatch(fetchActiveSessions());
  }, [dispatch]);

  const onChangePasswordSubmit = async (data) => {
    const result = await dispatch(changePassword(data));
    if (result.meta.requestStatus === "fulfilled") {
      reset();
    }
  };

  const handleSendVerificationCode = async () => {
    await dispatch(sendVerification());
  };

  const handleVerifyEmailCode = async (otpData) => {
    await dispatch(verifyEmail(otpData));
  };

  const handleLogoutAll = async () => {
    await dispatch(logoutAllDevices());
  };

  const handleDeactivateAccount = async () => {
    await dispatch(deactivateAccount());
  };

  const handleDeleteAccount = async (passwordData) => {
    await dispatch(deleteAccount(passwordData));
  };

  return (
    <div className="container-app py-8 space-y-8 max-w-5xl mx-auto font-sans">
      <SEO
        title="Account & Security Settings — Monolith"
        description="Manage your account security, change password, sessions, and privacy settings."
      />

      <Breadcrumb
        items={[
          { label: "Account Settings", to: "/profile" },
          { label: "Account & Security", to: "/security" },
        ]}
      />

      <SettingsTabs />

      {/* Header Title */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/10 pb-5">
        <div>
          <h1 className="text-3xl sm:text-4xl font-bold font-display tracking-tight text-white flex items-center gap-3">
            <FiShield className="text-pink-500" /> Account & Security
          </h1>
          <p className="text-slate-400 text-sm mt-1">
            Manage your password, login verification, active devices, and account status.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <span className="px-3 py-1.5 bg-[#121326] border border-white/10 text-slate-300 rounded-xl text-xs font-semibold flex items-center gap-1.5 shadow-sm">
            <FiLock size={14} className="text-pink-500" /> 256-Bit SSL Protected
          </span>
        </div>
      </div>

      {/* Section 1: Email Verification Status */}
      <VerificationStatusCard
        status={securityStatus}
        onSendCode={handleSendVerificationCode}
        onVerifyCode={handleVerifyEmailCode}
      />

      {/* Section 2: Change Password Card */}
      <div className="bg-[#121326] border border-white/10 p-6 rounded-2xl shadow-xl space-y-6">
        <div className="border-b border-white/10 pb-4">
          <h3 className="text-lg font-bold font-display text-white tracking-tight flex items-center gap-2">
            <FiKey className="text-pink-500" /> Change Account Password
          </h3>
          <p className="text-xs text-slate-400 mt-0.5">
            Ensure your account is using a strong, unique password to prevent unauthorized access.
          </p>
        </div>

        <form onSubmit={handleSubmit(onChangePasswordSubmit)} className="space-y-5" noValidate>
          <PasswordInput
            label="Current Password *"
            placeholder="Enter your current password"
            {...register("currentPassword", { required: required("Current password") })}
            error={errors.currentPassword?.message}
          />

          <div className="space-y-2">
            <PasswordInput
              label="New Password *"
              placeholder="Enter new strong password"
              {...register("newPassword", {
                required: required("New password"),
                minLength: { value: 8, message: "Password must be at least 8 characters long" },
                pattern: {
                  value: /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&]).+$/,
                  message: "Password must contain uppercase, lowercase, number, and special character",
                },
              })}
              error={errors.newPassword?.message}
            />

            {/* Password Strength Bar */}
            {newPasswordVal && (
              <div className="space-y-1.5 pt-1">
                <div className="flex justify-between items-center text-[11px] font-semibold">
                  <span className="text-slate-400">Password Strength:</span>
                  <span className="text-white font-bold">{strength.label}</span>
                </div>
                <div className="w-full h-1.5 bg-white/10 rounded-full overflow-hidden">
                  <div
                    className={`h-full ${strength.color} transition-all duration-300`}
                    style={{ width: `${strength.score}%` }}
                  />
                </div>
              </div>
            )}
          </div>

          <PasswordInput
            label="Confirm New Password *"
            placeholder="Re-enter new password"
            {...register("confirmPassword", {
              required: required("Confirm password"),
              validate: (val) => val === newPasswordVal || "New password and confirm password do not match",
            })}
            error={errors.confirmPassword?.message}
          />

          <div className="pt-2 flex justify-end">
            <Button
              type="submit"
              isLoading={updating}
              disabled={updating}
              className="btn-primary text-xs py-2.5 px-6"
            >
              <FiSave size={16} />
              {updating ? "Updating Password..." : "Update Password"}
            </Button>
          </div>
        </form>
      </div>

      {/* Section 3: Active Device Sessions */}
      <ActiveSessionsCard sessions={activeSessions} onLogoutAll={handleLogoutAll} />

      {/* Section 4: Login History Log */}
      <LoginHistoryTable history={loginHistory} />

      {/* Section 5: Account Management & Danger Zone */}
      <div className="bg-[#171833] border border-rose-500/30 p-6 rounded-2xl space-y-4 shadow-xl">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <h3 className="text-base font-bold font-display text-rose-400 flex items-center gap-2">
              <FiAlertOctagon /> Danger Zone — Account Management
            </h3>
            <p className="text-xs text-slate-400 mt-1">
              Deactivate your profile temporarily or permanently delete your account and personal data.
            </p>
          </div>

          <button
            type="button"
            onClick={() => setIsDeleteModalOpen(true)}
            className="flex items-center gap-1.5 px-4 py-2 bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold rounded-xl transition-colors shadow-md"
          >
            Manage Account Status
          </button>
        </div>
      </div>

      {/* Account Deletion / Deactivation Modal */}
      <DeleteAccountModal
        isOpen={isDeleteModalOpen}
        onClose={() => setIsDeleteModalOpen(false)}
        onDeactivate={handleDeactivateAccount}
        onDelete={handleDeleteAccount}
      />
    </div>
  );
};

export default SecurityPage;
