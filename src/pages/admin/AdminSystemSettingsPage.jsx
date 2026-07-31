import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useForm } from "react-hook-form";
import {
  FiShield,
  FiKey,
  FiLock,
  FiServer,
  FiZap,
  FiHardDrive,
  FiFileText,
  FiRefreshCw,
  FiSliders,
  FiCheckCircle,
  FiAlertTriangle,
  FiDownload,
  FiTrash2,
  FiPlay,
  FiRotateCcw,
  FiActivity,
  FiLayers,
  FiGlobe,
  FiDatabase,
  FiClock,
} from "react-icons/fi";
import {
  fetchSystemSettings,
  updateSystemSettings,
  clearCache,
  createBackup,
  restoreBackup,
  fetchLogs,
  clearLogs,
  retryFailedJobs,
} from "../../redux/slices/systemSettingsSlice";

const AdminSystemSettingsPage = () => {
  const dispatch = useDispatch();
  const { settings, logs, backups, queueStatus, loading, updating, logsLoading } = useSelector(
    (state) => state.systemSettings
  );

  const [activeTab, setActiveTab] = useState("auth");
  const [selectedLogCategory, setSelectedLogCategory] = useState("all");
  const [showRestoreModal, setShowRestoreModal] = useState(false);
  const [selectedBackupId, setSelectedBackupId] = useState(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { isDirty },
  } = useForm();

  useEffect(() => {
    dispatch(fetchSystemSettings());
    dispatch(fetchLogs({ category: "all" }));
  }, [dispatch]);

  useEffect(() => {
    if (settings) {
      reset(settings);
    }
  }, [settings, reset]);

  const handleSaveSettings = (data) => {
    dispatch(updateSystemSettings(data));
  };

  const handleClearCacheAction = (cacheType) => {
    dispatch(clearCache(cacheType));
  };

  const handleCreateBackupAction = (type) => {
    dispatch(createBackup(type));
  };

  const handleRestoreBackupAction = () => {
    if (selectedBackupId) {
      dispatch(restoreBackup(selectedBackupId));
      setShowRestoreModal(false);
    }
  };

  const handleLogCategoryChange = (cat) => {
    setSelectedLogCategory(cat);
    dispatch(fetchLogs({ category: cat }));
  };

  const handleClearLogsAction = () => {
    if (window.confirm("Are you sure you want to clear system logs?")) {
      dispatch(clearLogs(selectedLogCategory));
    }
  };

  const handleRetryQueueAction = () => {
    dispatch(retryFailedJobs());
  };

  const tabs = [
    { id: "auth", label: "Auth Security", icon: FiKey },
    { id: "2fa", label: "2FA Settings", icon: FiLock },
    { id: "api", label: "API Security", icon: FiShield },
    { id: "system", label: "System Config", icon: FiSliders },
    { id: "maintenance", label: "Maintenance", icon: FiServer },
    { id: "cache", label: "Cache Manager", icon: FiZap },
    { id: "logs", label: "Logs & Monitoring", icon: FiFileText },
    { id: "backup", label: "Backup & Restore", icon: FiHardDrive },
    { id: "queue", label: "Queue Monitor", icon: FiActivity },
  ];

  if (loading && !settings) {
    return (
      <div className="flex items-center justify-center min-h-[500px]">
        <div className="flex flex-col items-center space-y-4">
          <FiRefreshCw className="w-10 h-10 text-indigo-600 animate-spin" />
          <p className="text-gray-500 font-medium">Loading System & Security Configuration...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6 pb-12">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 bg-white dark:bg-slate-800 p-6 rounded-2xl border border-slate-200 dark:border-slate-700 shadow-sm">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <FiShield className="w-7 h-7 text-indigo-600" />
            Security & System Settings
          </h1>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
            Super Admin Control Panel — Manage authentication policies, API security, backups, logs, and server cache.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => dispatch(fetchSystemSettings())}
            className="px-4 py-2 text-sm font-medium text-slate-700 dark:text-slate-200 bg-slate-100 dark:bg-slate-700 rounded-xl hover:bg-slate-200 dark:hover:bg-slate-600 transition"
          >
            Refresh
          </button>
          <button
            type="button"
            onClick={handleSubmit(handleSaveSettings)}
            disabled={updating}
            className="px-5 py-2 text-sm font-semibold text-white bg-indigo-600 hover:bg-indigo-700 rounded-xl shadow-md transition disabled:opacity-50 flex items-center gap-2"
          >
            {updating && <FiRefreshCw className="w-4 h-4 animate-spin" />}
            Save All Changes
          </button>
        </div>
      </div>

      {/* Tabs Navigation */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none border-b border-slate-200 dark:border-slate-700">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-xl font-medium text-sm transition whitespace-nowrap ${
                isActive
                  ? "bg-indigo-600 text-white shadow-sm"
                  : "text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800"
              }`}
            >
              <Icon className="w-4 h-4" />
              {tab.label}
            </button>
          );
        })}
      </div>

      <form onSubmit={handleSubmit(handleSaveSettings)} className="space-y-6">
        {/* TAB 1: AUTH SECURITY */}
        {activeTab === "auth" && (
          <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 p-6 space-y-6 shadow-sm">
            <h2 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <FiKey className="w-5 h-5 text-indigo-600" /> Authentication & Password Security
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">
                  JWT Access Token Expiry
                </label>
                <input
                  type="text"
                  {...register("authSecurity.jwtAccessTokenExpiry")}
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-300 dark:border-slate-600 dark:bg-slate-900 dark:text-white text-sm focus:ring-2 focus:ring-indigo-500"
                />
                <span className="text-xs text-slate-400">e.g. 15m, 1h, 2h</span>
              </div>

              <div>
                <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">
                  JWT Refresh Token Expiry
                </label>
                <input
                  type="text"
                  {...register("authSecurity.jwtRefreshTokenExpiry")}
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-300 dark:border-slate-600 dark:bg-slate-900 dark:text-white text-sm focus:ring-2 focus:ring-indigo-500"
                />
                <span className="text-xs text-slate-400">e.g. 7d, 30d</span>
              </div>

              <div>
                <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">
                  Minimum Password Length
                </label>
                <input
                  type="number"
                  {...register("authSecurity.passwordPolicy.minPasswordLength")}
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-300 dark:border-slate-600 dark:bg-slate-900 dark:text-white text-sm focus:ring-2 focus:ring-indigo-500"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">
                  Max Failed Login Lockout Attempts
                </label>
                <input
                  type="number"
                  {...register("authSecurity.accountLockout.maxFailedAttempts")}
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-300 dark:border-slate-600 dark:bg-slate-900 dark:text-white text-sm focus:ring-2 focus:ring-indigo-500"
                />
              </div>
            </div>

            <div className="border-t border-slate-200 dark:border-slate-700 pt-6">
              <h3 className="text-sm font-semibold text-slate-800 dark:text-slate-200 mb-4">Password Complexity Rules</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
                <label className="flex items-center gap-3 p-3 rounded-xl border border-slate-200 dark:border-slate-700 cursor-pointer">
                  <input
                    type="checkbox"
                    {...register("authSecurity.passwordPolicy.requireUppercase")}
                    className="w-4 h-4 text-indigo-600 rounded"
                  />
                  <span className="text-xs font-medium text-slate-700 dark:text-slate-300">Require Uppercase (A-Z)</span>
                </label>

                <label className="flex items-center gap-3 p-3 rounded-xl border border-slate-200 dark:border-slate-700 cursor-pointer">
                  <input
                    type="checkbox"
                    {...register("authSecurity.passwordPolicy.requireLowercase")}
                    className="w-4 h-4 text-indigo-600 rounded"
                  />
                  <span className="text-xs font-medium text-slate-700 dark:text-slate-300">Require Lowercase (a-z)</span>
                </label>

                <label className="flex items-center gap-3 p-3 rounded-xl border border-slate-200 dark:border-slate-700 cursor-pointer">
                  <input
                    type="checkbox"
                    {...register("authSecurity.passwordPolicy.requireNumbers")}
                    className="w-4 h-4 text-indigo-600 rounded"
                  />
                  <span className="text-xs font-medium text-slate-700 dark:text-slate-300">Require Numbers (0-9)</span>
                </label>

                <label className="flex items-center gap-3 p-3 rounded-xl border border-slate-200 dark:border-slate-700 cursor-pointer">
                  <input
                    type="checkbox"
                    {...register("authSecurity.passwordPolicy.requireSpecialChars")}
                    className="w-4 h-4 text-indigo-600 rounded"
                  />
                  <span className="text-xs font-medium text-slate-700 dark:text-slate-300">Special Characters (!@#$)</span>
                </label>
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: 2FA SETTINGS */}
        {activeTab === "2fa" && (
          <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 p-6 space-y-6 shadow-sm">
            <h2 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <FiLock className="w-5 h-5 text-indigo-600" /> Two-Factor Authentication (2FA) Setup
            </h2>

            <div className="space-y-4">
              <label className="flex items-center justify-between p-4 rounded-xl border border-slate-200 dark:border-slate-700 cursor-pointer bg-slate-50 dark:bg-slate-900/50">
                <div>
                  <p className="font-semibold text-slate-800 dark:text-slate-200 text-sm">Global 2FA Security</p>
                  <p className="text-xs text-slate-500">Enable multi-factor verification across store accounts</p>
                </div>
                <input type="checkbox" {...register("twoFactorAuth.enabled")} className="w-5 h-5 text-indigo-600 rounded" />
              </label>

              <label className="flex items-center justify-between p-4 rounded-xl border border-slate-200 dark:border-slate-700 cursor-pointer">
                <div>
                  <p className="font-semibold text-slate-800 dark:text-slate-200 text-sm">Email OTP Verification</p>
                  <p className="text-xs text-slate-500">Send 6-digit security code via Nodemailer / Brevo</p>
                </div>
                <input type="checkbox" {...register("twoFactorAuth.emailOtp")} className="w-5 h-5 text-indigo-600 rounded" />
              </label>

              <label className="flex items-center justify-between p-4 rounded-xl border border-slate-200 dark:border-slate-700 cursor-pointer">
                <div>
                  <p className="font-semibold text-slate-800 dark:text-slate-200 text-sm">Google Authenticator App</p>
                  <p className="text-xs text-slate-500">Support TOTP authenticator app verification</p>
                </div>
                <input type="checkbox" {...register("twoFactorAuth.authenticatorApp")} className="w-5 h-5 text-indigo-600 rounded" />
              </label>

              <label className="flex items-center justify-between p-4 rounded-xl border border-slate-200 dark:border-slate-700 cursor-pointer">
                <div>
                  <p className="font-semibold text-slate-800 dark:text-slate-200 text-sm">Force 2FA For Super Admins</p>
                  <p className="text-xs text-slate-500">Mandate 2FA verification for admin dashboard logins</p>
                </div>
                <input type="checkbox" {...register("twoFactorAuth.force2FAForAdmins")} className="w-5 h-5 text-indigo-600 rounded" />
              </label>
            </div>
          </div>
        )}

        {/* TAB 3: API SECURITY */}
        {activeTab === "api" && (
          <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 p-6 space-y-6 shadow-sm">
            <h2 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <FiShield className="w-5 h-5 text-indigo-600" /> API Security & CORS Policy
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">
                  Max Requests Per Window (Rate Limit)
                </label>
                <input
                  type="number"
                  {...register("apiSecurity.rateLimiting.maxRequestsPerWindow")}
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-300 dark:border-slate-600 dark:bg-slate-900 dark:text-white text-sm focus:ring-2 focus:ring-indigo-500"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">
                  Rate Limit Window (Minutes)
                </label>
                <input
                  type="number"
                  {...register("apiSecurity.rateLimiting.windowMinutes")}
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-300 dark:border-slate-600 dark:bg-slate-900 dark:text-white text-sm focus:ring-2 focus:ring-indigo-500"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">
                Webhook Secret Key
              </label>
              <input
                type="text"
                {...register("apiSecurity.webhookSecret")}
                className="w-full px-4 py-2.5 rounded-xl border border-slate-300 dark:border-slate-600 dark:bg-slate-900 dark:text-white text-sm font-mono focus:ring-2 focus:ring-indigo-500"
              />
            </div>
          </div>
        )}

        {/* TAB 4: SYSTEM CONFIG */}
        {activeTab === "system" && (
          <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 p-6 space-y-6 shadow-sm">
            <h2 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <FiSliders className="w-5 h-5 text-indigo-600" /> Core System Configuration
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">Application Name</label>
                <input
                  type="text"
                  {...register("systemConfig.appName")}
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-300 dark:border-slate-600 dark:bg-slate-900 dark:text-white text-sm focus:ring-2 focus:ring-indigo-500"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">Environment</label>
                <select
                  {...register("systemConfig.environment")}
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-300 dark:border-slate-600 dark:bg-slate-900 dark:text-white text-sm focus:ring-2 focus:ring-indigo-500"
                >
                  <option value="development">Development</option>
                  <option value="staging">Staging</option>
                  <option value="production">Production</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">Default Currency</label>
                <select
                  {...register("systemConfig.defaultCurrency")}
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-300 dark:border-slate-600 dark:bg-slate-900 dark:text-white text-sm focus:ring-2 focus:ring-indigo-500"
                >
                  <option value="INR">INR (₹)</option>
                  <option value="USD">USD ($)</option>
                  <option value="EUR">EUR (€)</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">Default Timezone</label>
                <input
                  type="text"
                  {...register("systemConfig.defaultTimezone")}
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-300 dark:border-slate-600 dark:bg-slate-900 dark:text-white text-sm focus:ring-2 focus:ring-indigo-500"
                />
              </div>
            </div>
          </div>
        )}

        {/* TAB 5: MAINTENANCE */}
        {activeTab === "maintenance" && (
          <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 p-6 space-y-6 shadow-sm">
            <h2 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <FiServer className="w-5 h-5 text-indigo-600" /> Maintenance Mode & Emergency Controls
            </h2>

            <label className="flex items-center justify-between p-4 rounded-xl border border-rose-200 bg-rose-50/50 dark:bg-rose-950/20 cursor-pointer">
              <div>
                <p className="font-bold text-rose-700 dark:text-rose-400 text-sm">Enable Maintenance Mode</p>
                <p className="text-xs text-rose-500">Block public customer access and show maintenance banner</p>
              </div>
              <input type="checkbox" {...register("maintenance.maintenanceMode")} className="w-5 h-5 text-rose-600 rounded" />
            </label>

            <div>
              <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">Maintenance Message</label>
              <textarea
                rows={3}
                {...register("maintenance.maintenanceMessage")}
                className="w-full px-4 py-2.5 rounded-xl border border-slate-300 dark:border-slate-600 dark:bg-slate-900 dark:text-white text-sm focus:ring-2 focus:ring-indigo-500"
              />
            </div>
          </div>
        )}
      </form>

      {/* TAB 6: CACHE MANAGER */}
      {activeTab === "cache" && (
        <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 p-6 space-y-6 shadow-sm">
          <h2 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <FiZap className="w-5 h-5 text-indigo-600" /> Server Cache Management
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-4 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900/50">
              <h3 className="font-semibold text-slate-800 dark:text-slate-200 text-sm mb-1">Redis In-Memory Cache</h3>
              <p className="text-xs text-slate-500 mb-4">Fast lookup catalog & session storage</p>
              <button
                type="button"
                onClick={() => handleClearCacheAction("redis")}
                className="w-full py-2 px-3 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg text-xs font-semibold transition"
              >
                Purge Redis Cache
              </button>
            </div>

            <div className="p-4 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900/50">
              <h3 className="font-semibold text-slate-800 dark:text-slate-200 text-sm mb-1">API Response Cache</h3>
              <p className="text-xs text-slate-500 mb-4">Product list & store settings cache</p>
              <button
                type="button"
                onClick={() => handleClearCacheAction("api")}
                className="w-full py-2 px-3 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg text-xs font-semibold transition"
              >
                Clear API Cache
              </button>
            </div>

            <div className="p-4 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900/50">
              <h3 className="font-semibold text-slate-800 dark:text-slate-200 text-sm mb-1">Purge Everything</h3>
              <p className="text-xs text-slate-500 mb-4">Clear all application cache layers</p>
              <button
                type="button"
                onClick={() => handleClearCacheAction("all")}
                className="w-full py-2 px-3 bg-rose-600 hover:bg-rose-700 text-white rounded-lg text-xs font-semibold transition"
              >
                Flush All Cache
              </button>
            </div>
          </div>
        </div>
      )}

      {/* TAB 7: LOGS & MONITORING */}
      {activeTab === "logs" && (
        <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 p-6 space-y-6 shadow-sm">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <h2 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <FiFileText className="w-5 h-5 text-indigo-600" /> Audit & System Logs
            </h2>

            <div className="flex items-center gap-3">
              <select
                value={selectedLogCategory}
                onChange={(e) => handleLogCategoryChange(e.target.value)}
                className="px-3 py-1.5 rounded-lg border border-slate-300 dark:border-slate-600 text-xs bg-white dark:bg-slate-900"
              >
                <option value="all">All Categories</option>
                <option value="error">Error Logs</option>
                <option value="system">System Logs</option>
                <option value="auth">Auth Logs</option>
                <option value="api">API Logs</option>
              </select>

              <button
                type="button"
                onClick={handleClearLogsAction}
                className="px-3 py-1.5 bg-rose-600 hover:bg-rose-700 text-white rounded-lg text-xs font-semibold transition flex items-center gap-1"
              >
                <FiTrash2 className="w-3.5 h-3.5" /> Clear Logs
              </button>
            </div>
          </div>

          <div className="overflow-x-auto border border-slate-200 dark:border-slate-700 rounded-xl">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-100 dark:bg-slate-900 text-slate-600 dark:text-slate-400 font-semibold border-b border-slate-200 dark:border-slate-700">
                <tr>
                  <th className="p-3">Level</th>
                  <th className="p-3">Category</th>
                  <th className="p-3">Message</th>
                  <th className="p-3">IP Address</th>
                  <th className="p-3">Timestamp</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 dark:divide-slate-700">
                {logs.map((log, idx) => (
                  <tr key={log._id || idx} className="hover:bg-slate-50 dark:hover:bg-slate-900/50">
                    <td className="p-3">
                      <span
                        className={`px-2 py-0.5 rounded font-bold uppercase text-[10px] ${
                          log.level === "error"
                            ? "bg-rose-100 text-rose-700"
                            : log.level === "warning"
                            ? "bg-amber-100 text-amber-700"
                            : "bg-emerald-100 text-emerald-700"
                        }`}
                      >
                        {log.level}
                      </span>
                    </td>
                    <td className="p-3 font-semibold uppercase text-slate-500">{log.category}</td>
                    <td className="p-3 text-slate-800 dark:text-slate-200">{log.message}</td>
                    <td className="p-3 text-slate-500 font-mono">{log.ipAddress}</td>
                    <td className="p-3 text-slate-400">
                      {new Date(log.createdAt || Date.now()).toLocaleString("en-IN")}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* TAB 8: BACKUP & RESTORE */}
      {activeTab === "backup" && (
        <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 p-6 space-y-6 shadow-sm">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <h2 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <FiHardDrive className="w-5 h-5 text-indigo-600" /> Database Backup & Snapshot History
            </h2>

            <button
              type="button"
              onClick={() => handleCreateBackupAction("database")}
              className="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-semibold shadow-sm transition flex items-center gap-2"
            >
              <FiDatabase className="w-4 h-4" /> Create Manual Backup
            </button>
          </div>

          <div className="overflow-x-auto border border-slate-200 dark:border-slate-700 rounded-xl">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-100 dark:bg-slate-900 text-slate-600 dark:text-slate-400 font-semibold border-b border-slate-200 dark:border-slate-700">
                <tr>
                  <th className="p-3">Backup ID</th>
                  <th className="p-3">Filename</th>
                  <th className="p-3">Size</th>
                  <th className="p-3">Status</th>
                  <th className="p-3">Created At</th>
                  <th className="p-3 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 dark:divide-slate-700">
                {backups.map((bk) => (
                  <tr key={bk.backupId} className="hover:bg-slate-50 dark:hover:bg-slate-900/50">
                    <td className="p-3 font-mono font-bold text-indigo-600">{bk.backupId}</td>
                    <td className="p-3 font-medium text-slate-800 dark:text-slate-200">{bk.filename}</td>
                    <td className="p-3 text-slate-500">{(bk.sizeBytes / 1048576).toFixed(2)} MB</td>
                    <td className="p-3">
                      <span className="bg-emerald-100 text-emerald-700 px-2 py-0.5 rounded font-bold uppercase text-[10px]">
                        {bk.status}
                      </span>
                    </td>
                    <td className="p-3 text-slate-400">{new Date(bk.createdAt).toLocaleString("en-IN")}</td>
                    <td className="p-3 text-right">
                      <button
                        type="button"
                        onClick={() => {
                          setSelectedBackupId(bk.backupId);
                          setShowRestoreModal(true);
                        }}
                        className="px-2.5 py-1 bg-indigo-50 dark:bg-indigo-950 text-indigo-600 rounded-md font-semibold text-xs hover:bg-indigo-100 transition"
                      >
                        Restore
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* TAB 9: QUEUE MONITOR */}
      {activeTab === "queue" && (
        <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 p-6 space-y-6 shadow-sm">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <FiActivity className="w-5 h-5 text-indigo-600" /> Background Queue & Job Monitor
            </h2>

            <button
              type="button"
              onClick={handleRetryQueueAction}
              className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-xs font-semibold shadow-sm transition flex items-center gap-2"
            >
              <FiRotateCcw className="w-4 h-4" /> Retry Failed Jobs
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-5 rounded-2xl border border-slate-200 dark:border-slate-700 bg-indigo-50/50 dark:bg-indigo-950/20">
              <p className="text-xs font-bold uppercase text-indigo-600">Active Jobs</p>
              <p className="text-3xl font-extrabold text-slate-900 dark:text-white mt-1">{queueStatus.activeJobsCount}</p>
            </div>

            <div className="p-5 rounded-2xl border border-slate-200 dark:border-slate-700 bg-emerald-50/50 dark:bg-emerald-950/20">
              <p className="text-xs font-bold uppercase text-emerald-600">Completed Jobs</p>
              <p className="text-3xl font-extrabold text-slate-900 dark:text-white mt-1">{queueStatus.completedJobsCount}</p>
            </div>

            <div className="p-5 rounded-2xl border border-slate-200 dark:border-slate-700 bg-rose-50/50 dark:bg-rose-950/20">
              <p className="text-xs font-bold uppercase text-rose-600">Failed Jobs</p>
              <p className="text-3xl font-extrabold text-slate-900 dark:text-white mt-1">{queueStatus.failedJobsCount}</p>
            </div>
          </div>
        </div>
      )}

      {/* RESTORE MODAL */}
      {showRestoreModal && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white dark:bg-slate-800 rounded-2xl p-6 max-w-md w-full shadow-2xl border border-slate-200 dark:border-slate-700 space-y-4">
            <h3 className="text-lg font-bold text-slate-900 dark:text-white">Confirm System Restoration</h3>
            <p className="text-sm text-slate-600 dark:text-slate-300">
              Are you sure you want to restore database snapshot <b>{selectedBackupId}</b>? Active sessions and database state will be restored.
            </p>

            <div className="flex items-center justify-end gap-3 pt-4">
              <button
                type="button"
                onClick={() => setShowRestoreModal(false)}
                className="px-4 py-2 rounded-xl text-xs font-medium bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-200"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleRestoreBackupAction}
                className="px-4 py-2 rounded-xl text-xs font-semibold bg-rose-600 hover:bg-rose-700 text-white"
              >
                Restore Now
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminSystemSettingsPage;
