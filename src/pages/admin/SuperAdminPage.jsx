import React, { useState, useEffect, useCallback } from "react";
import { useDispatch, useSelector } from "react-redux";
import { motion, AnimatePresence } from "framer-motion";
import toast from "react-hot-toast";
import {
  Shield,
  Users,
  Key,
  Activity,
  Settings,
  Database,
  ToggleLeft,
  ToggleRight,
  Package,
  ChevronRight,
  Search,
  Plus,
  Edit2,
  Trash2,
  Copy,
  Check,
  X,
  AlertTriangle,
  CheckCircle,
  XCircle,
  Clock,
  RefreshCw,
  Download,
  Cpu,
  Server,
  Zap,
  Lock,
  Unlock,
  LogOut,
  RotateCcw,
  Eye,
  EyeOff,
  BarChart3,
  Globe,
  Mail,
  MessageSquare,
  ShoppingCart,
  TrendingUp,
  Star,
  Gift,
  Wallet,
  UserCheck,
  UserX,
  Filter,
  MoreVertical,
  Info,
} from "lucide-react";

// Redux actions
import {
  fetchAdmins,
  fetchAdminStats,
  createAdmin,
  updateAdminStatus,
  updateAdminRole,
  forceLogoutAdmin,
  deleteAdmin,
} from "../../redux/slices/superAdminSlice";
import {
  fetchRoles,
  createRole,
  updateRolePermissions,
  cloneRole,
  deleteRole,
  fetchPermissionSchema,
} from "../../redux/slices/roleSlice";
import {
  fetchAuditLogs,
  fetchAuditLogStats,
} from "../../redux/slices/auditLogSlice";
import { useAuth } from "../../hooks/useAuth";
import { useSocket } from "../../hooks/useSocket";
import api from "../../services/api";
import {
  fetchSystemLogs,
  fetchSystemHealth,
  fetchLogStats,
} from "../../redux/slices/systemLogSlice";
import {
  fetchIntegrations,
  toggleIntegration,
  testIntegration,
  fetchApiKeys,
  generateApiKey,
  revokeApiKey,
  clearNewKey,
} from "../../redux/slices/integrationSlice";
import {
  fetchFeatureFlags,
  toggleFeatureFlag,
} from "../../redux/slices/featureFlagSlice";
import {
  fetchBackups,
  fetchBackupStats,
  createBackup,
  pollBackupStatus,
  verifyBackup,
  initiateRestore,
} from "../../redux/slices/backupSlice";

// ══════════════════════════════════════════════════════════════════
// CONSTANTS & THEME MAPS
// ══════════════════════════════════════════════════════════════════
const TABS = [
  { id: "overview", label: "Overview", icon: BarChart3 },
  { id: "admins", label: "Admin Accounts", icon: Users },
  { id: "roles", label: "Roles & Permissions", icon: Shield },
  { id: "audit", label: "Audit Logs", icon: Activity },
  { id: "system", label: "System Health", icon: Server },
  { id: "integrations", label: "API & Integrations", icon: Key },
  { id: "features", label: "Feature Flags", icon: ToggleLeft },
  { id: "backups", label: "Backup & Restore", icon: Database },
  { id: "appinfo", label: "App Info", icon: Info },
];

const STATUS_COLORS = {
  active: "bg-emerald-500/15 text-emerald-400 border-emerald-500/30",
  suspended: "bg-rose-500/15 text-rose-400 border-rose-500/30",
  locked: "bg-amber-500/15 text-amber-400 border-amber-500/30",
  inactive: "bg-slate-500/15 text-slate-400 border-slate-500/30",
};

const ROLE_COLORS = {
  superadmin: "bg-purple-500/20 text-purple-300 border border-purple-500/30",
  admin: "bg-indigo-500/20 text-indigo-300 border border-indigo-500/30",
  manager: "bg-blue-500/20 text-blue-300 border border-blue-500/30",
  support: "bg-cyan-500/20 text-cyan-300 border border-cyan-500/30",
};

const COLOR_THEMES = {
  indigo: {
    bg: "bg-indigo-500/15 border border-indigo-500/30",
    icon: "text-indigo-400",
  },
  purple: {
    bg: "bg-purple-500/15 border border-purple-500/30",
    icon: "text-purple-400",
  },
  rose: {
    bg: "bg-rose-500/15 border border-rose-500/30",
    icon: "text-rose-400",
  },
  blue: {
    bg: "bg-blue-500/15 border border-blue-500/30",
    icon: "text-blue-400",
  },
  emerald: {
    bg: "bg-emerald-500/15 border border-emerald-500/30",
    icon: "text-emerald-400",
  },
  amber: {
    bg: "bg-amber-500/15 border border-amber-500/30",
    icon: "text-amber-400",
  },
};

const ALL_ACTIONS = [
  "view",
  "create",
  "update",
  "delete",
  "export",
  "import",
  "publish",
  "refund",
  "cancel",
  "transfer",
  "suspend",
  "assign",
];
const ALL_MODULES = [
  "dashboard",
  "products",
  "categories",
  "brands",
  "orders",
  "customers",
  "inventory",
  "coupons",
  "reviews",
  "reports",
  "settings",
  "user_management",
  "cms",
  "analytics",
  "admin_management",
  "system",
  "payments",
  "sellers",
];

// ══════════════════════════════════════════════════════════════════
// HELPER COMPONENTS
// ══════════════════════════════════════════════════════════════════
const Badge = ({ children, color = "slate" }) => (
  <span
    className={`text-[10px] font-bold uppercase px-2.5 py-0.5 rounded-full border ${STATUS_COLORS[color] || "bg-slate-500/15 text-slate-400 border-slate-500/30"}`}
  >
    {children}
  </span>
);

const Card = ({ children, className = "" }) => (
  <div
    className={`bg-slate-900/90 border border-slate-800 rounded-2xl p-5 shadow-xl shadow-slate-950/50 backdrop-blur-md ${className}`}
  >
    {children}
  </div>
);

const StatCard = ({ icon: Icon, label, value, color = "indigo", sub }) => {
  const theme = COLOR_THEMES[color] || COLOR_THEMES.indigo;
  return (
    <Card className="flex items-center gap-4 transition-all duration-200 hover:border-slate-700 hover:bg-slate-900">
      <div
        className={`w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0 ${theme.bg}`}
      >
        <Icon className={`w-6 h-6 ${theme.icon}`} />
      </div>
      <div className="min-w-0 flex-1">
        <div className="text-xl font-bold text-white tracking-tight truncate">
          {value ?? "—"}
        </div>
        <div className="text-xs text-slate-400 font-medium truncate">
          {label}
        </div>
        {sub && (
          <div className="text-[11px] text-slate-500 mt-0.5 truncate">
            {sub}
          </div>
        )}
      </div>
    </Card>
  );
};

const Modal = ({ open, onClose, title, children }) => (
  <AnimatePresence>
    {open && (
      <motion.div
        className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
      >
        <motion.div
          className="bg-slate-900 border border-slate-750 rounded-2xl w-full max-w-lg shadow-2xl overflow-hidden"
          initial={{ scale: 0.95, opacity: 0, y: 10 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          exit={{ scale: 0.95, opacity: 0, y: 10 }}
          onClick={(e) => e.stopPropagation()}
        >
          <div className="flex items-center justify-between p-5 border-b border-slate-800 bg-slate-950/50">
            <h3 className="text-white font-bold text-lg">{title}</h3>
            <button
              onClick={onClose}
              className="p-1 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
          <div className="p-6">{children}</div>
        </motion.div>
      </motion.div>
    )}
  </AnimatePresence>
);

const Input = ({ label, ...props }) => (
  <div className="space-y-1.5">
    {label && (
      <label className="text-xs text-slate-400 font-semibold uppercase tracking-wider">
        {label}
      </label>
    )}
    <input
      className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2.5 text-sm text-slate-100 placeholder-slate-500 focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition"
      {...props}
    />
  </div>
);

const Select = ({ label, children, ...props }) => (
  <div className="space-y-1.5">
    {label && (
      <label className="text-xs text-slate-400 font-semibold uppercase tracking-wider">
        {label}
      </label>
    )}
    <select
      className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2.5 text-sm text-slate-100 focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition"
      {...props}
    >
      {children}
    </select>
  </div>
);

const Btn = ({
  children,
  onClick,
  variant = "primary",
  size = "md",
  disabled,
  className = "",
  icon: Icon,
}) => {
  const base =
    "inline-flex items-center justify-center gap-2 font-semibold rounded-xl transition-all duration-200 focus:outline-none disabled:opacity-50 cursor-pointer";
  const sizes = {
    sm: "px-3 py-1.5 text-xs",
    md: "px-4 py-2 text-sm",
    lg: "px-5 py-2.5 text-sm",
  };
  const variants = {
    primary:
      "bg-indigo-600 hover:bg-indigo-500 active:bg-indigo-700 text-white shadow-lg shadow-indigo-600/20 border border-indigo-500/30",
    danger:
      "bg-rose-600 hover:bg-rose-500 active:bg-rose-700 text-white shadow-lg shadow-rose-600/20 border border-rose-500/30",
    ghost:
      "bg-slate-800/80 hover:bg-slate-700 text-slate-200 border border-slate-700/80",
    success:
      "bg-emerald-600 hover:bg-emerald-500 active:bg-emerald-700 text-white shadow-lg shadow-emerald-600/20 border border-emerald-500/30",
    warning:
      "bg-amber-500 hover:bg-amber-400 text-black font-bold shadow-lg shadow-amber-500/20",
  };
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={`${base} ${sizes[size]} ${variants[variant]} ${className}`}
    >
      {Icon && <Icon className="w-4 h-4" />}
      {children}
    </button>
  );
};

// ══════════════════════════════════════════════════════════════════
// MODULE: OVERVIEW DASHBOARD
// ══════════════════════════════════════════════════════════════════
const OverviewTab = ({
  adminStats,
  backupStats,
  logStats,
  health,
  rolesCount,
  featuresActiveCount,
  integrationsCount,
}) => (
  <div className="space-y-6">
    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
      <StatCard
        icon={Users}
        label="Active Admins"
        value={adminStats?.active ?? "—"}
        color="indigo"
      />
      <StatCard
        icon={Shield}
        label="Roles Defined"
        value={rolesCount ?? "—"}
        color="purple"
      />
      <StatCard
        icon={AlertTriangle}
        label="Critical Errors"
        value={logStats?.criticals ?? 0}
        color="rose"
      />
      <StatCard
        icon={Key}
        label="Integrations"
        value={integrationsCount ?? 7}
        color="blue"
      />
      <StatCard
        icon={ToggleLeft}
        label="Features Active"
        value={featuresActiveCount ?? "—"}
        color="emerald"
      />
      <StatCard
        icon={Database}
        label="Last Backup"
        value={
          backupStats?.lastBackup
            ? new Date(backupStats.lastBackup).toLocaleDateString("en-IN")
            : "Never"
        }
        color="amber"
      />
    </div>

    {/* System Status */}
    <Card>
      <h2 className="text-white font-bold mb-4 flex items-center gap-2 text-base">
        <Server className="w-5 h-5 text-indigo-400" /> Infrastructure &amp;
        System Health
      </h2>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { label: "API Server", status: "operational", icon: Globe },
          {
            label: "Database",
            status:
              health?.database?.status === "connected"
                ? "operational"
                : "degraded",
            icon: Database,
          },
          {
            label: "Payment Gateway",
            status: "operational",
            icon: ShoppingCart,
          },
          { label: "Email Service", status: "operational", icon: Mail },
        ].map(({ label, status, icon: Icon }) => (
          <div
            key={label}
            className={`flex items-center gap-3.5 p-3.5 rounded-xl border transition ${status === "operational" ? "bg-emerald-500/5 border-emerald-500/20" : "bg-rose-500/5 border-rose-500/20"}`}
          >
            <div
              className={`w-9 h-9 rounded-lg flex items-center justify-center ${status === "operational" ? "bg-emerald-500/10 text-emerald-400" : "bg-rose-500/10 text-rose-400"}`}
            >
              <Icon className="w-5 h-5" />
            </div>
            <div>
              <div className="text-xs font-bold text-white">{label}</div>
              <div
                className={`text-[10px] font-semibold uppercase tracking-wider ${status === "operational" ? "text-emerald-400" : "text-rose-400"}`}
              >
                {status}
              </div>
            </div>
          </div>
        ))}
      </div>
    </Card>

    {/* DB & Memory Metrics */}
    {health && (
      <div className="grid md:grid-cols-2 gap-4">
        <Card>
          <h3 className="text-white font-semibold mb-3 flex items-center gap-2 text-sm">
            <Cpu className="w-4 h-4 text-purple-400" /> Node.js Server Metrics
          </h3>
          <div className="space-y-2.5 text-xs">
            <div className="flex justify-between text-slate-400 pb-1.5 border-b border-slate-800">
              <span>Node Version</span>
              <span className="text-white font-mono">
                {health.server?.nodeVersion}
              </span>
            </div>
            <div className="flex justify-between text-slate-400 pb-1.5 border-b border-slate-800">
              <span>System Uptime</span>
              <span className="text-emerald-400 font-mono font-semibold">
                {health.server?.uptimeHuman}
              </span>
            </div>
            <div className="flex justify-between text-slate-400 pb-1.5 border-b border-slate-800">
              <span>Heap Memory</span>
              <span className="text-white font-mono">
                {health.memory?.heapUsedMB}MB / {health.memory?.heapTotalMB}MB
              </span>
            </div>
            <div className="flex justify-between text-slate-400">
              <span>RSS Memory</span>
              <span className="text-white font-mono">
                {health.memory?.rssMB}MB
              </span>
            </div>
          </div>
        </Card>
        <Card>
          <h3 className="text-white font-semibold mb-3 flex items-center gap-2 text-sm">
            <Database className="w-4 h-4 text-blue-400" /> Database &amp; Log
            Metrics
          </h3>
          <div className="space-y-2.5 text-xs">
            <div className="flex justify-between text-slate-400 pb-1.5 border-b border-slate-800">
              <span>Connection</span>
              <span className="text-emerald-400 font-bold uppercase">
                {health.database?.status}
              </span>
            </div>
            <div className="flex justify-between text-slate-400 pb-1.5 border-b border-slate-800">
              <span>Ping Latency</span>
              <span className="text-white font-mono">
                {health.database?.latencyMs}ms
              </span>
            </div>
            <div className="flex justify-between text-slate-400 pb-1.5 border-b border-slate-800">
              <span>Log Error Rate</span>
              <span className="text-amber-400 font-mono">
                {health.logs?.errorRate}
              </span>
            </div>
            <div className="flex justify-between text-slate-400">
              <span>Errors (24h)</span>
              <span className="text-rose-400 font-mono">
                {health.logs?.recentErrors}
              </span>
            </div>
          </div>
        </Card>
      </div>
    )}
  </div>
);

// ══════════════════════════════════════════════════════════════════
// MODULE: ADMIN ACCOUNTS
// ══════════════════════════════════════════════════════════════════
const AdminsTab = () => {
  const dispatch = useDispatch();
  const superAdminState = useSelector((s) => s.superAdmin) || {};
  const admins = superAdminState.admins || [];
  const loading = superAdminState.loading || false;
  const stats = superAdminState.stats || null;
  const [search, setSearch] = useState("");
  const [roleFilter, setRoleFilter] = useState("");
  const [showCreate, setShowCreate] = useState(false);
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    role: "admin",
    password: "",
  });
  const [confirmAction, setConfirmAction] = useState(null);

  useEffect(() => {
    dispatch(fetchAdmins({ search, role: roleFilter }));
    dispatch(fetchAdminStats());
  }, [dispatch, search, roleFilter]);

  const handleCreate = async () => {
    const res = await dispatch(createAdmin(form));
    if (!res.error) {
      toast.success("Admin created successfully");
      setShowCreate(false);
      setForm({ name: "", email: "", phone: "", role: "admin", password: "" });
      dispatch(fetchAdminStats());
    } else {
      toast.error(res.payload || "Failed to create admin");
    }
  };

  const handleStatusChange = async (id, status) => {
    const res = await dispatch(updateAdminStatus({ id, status }));
    if (!res.error) {
      toast.success(`Admin ${status}`);
      setConfirmAction(null);
      dispatch(fetchAdminStats());
    } else {
      toast.error(res.payload || "Status update failed");
    }
  };

  const handleForceLogout = async (id) => {
    const res = await dispatch(forceLogoutAdmin(id));
    if (!res.error) {
      toast.success("All sessions terminated");
      setConfirmAction(null);
    } else toast.error(res.payload);
  };

  const handleDelete = async (id) => {
    const res = await dispatch(deleteAdmin(id));
    if (!res.error) {
      toast.success("Admin deactivated");
      setConfirmAction(null);
      dispatch(fetchAdminStats());
    } else {
      toast.error(res.payload);
    }
  };

  return (
    <div className="space-y-5">
      {/* Stats Row */}
      {stats && (
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          <StatCard
            icon={Users}
            label="Total Admins"
            value={stats.total}
            color="indigo"
          />
          <StatCard
            icon={UserCheck}
            label="Active"
            value={stats.active}
            color="emerald"
          />
          <StatCard
            icon={UserX}
            label="Suspended"
            value={stats.suspended}
            color="rose"
          />
          <StatCard
            icon={Shield}
            label="Super Admins"
            value={stats.superAdminCount}
            color="purple"
          />
        </div>
      )}

      {/* Search & Filters */}
      <Card>
        <div className="flex flex-wrap gap-3 items-center justify-between mb-5">
          <div className="flex gap-3 flex-wrap flex-1">
            <div className="relative flex-1 min-w-56">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
              <input
                className="w-full bg-slate-950 border border-slate-800 rounded-xl pl-10 pr-3.5 py-2 text-sm text-slate-200 focus:outline-none focus:border-indigo-500 transition"
                placeholder="Search by name or email..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
            <select
              className="bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2 text-sm text-slate-300 focus:outline-none focus:border-indigo-500 transition"
              value={roleFilter}
              onChange={(e) => setRoleFilter(e.target.value)}
            >
              <option value="">All Roles</option>
              <option value="superadmin">Super Admin</option>
              <option value="admin">Admin</option>
              <option value="manager">Manager</option>
              <option value="support">Support</option>
            </select>
          </div>
          <Btn icon={Plus} onClick={() => setShowCreate(true)}>
            Create Admin
          </Btn>
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="text-xs text-slate-400 uppercase border-b border-slate-800 bg-slate-950/40">
              <tr>
                {["Name", "Email", "Role", "Status", "Created", "Actions"].map(
                  (h) => (
                    <th key={h} className="py-3 px-4 font-semibold">
                      {h}
                    </th>
                  ),
                )}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/60">
              {loading ? (
                <tr>
                  <td colSpan={6} className="py-12 text-center text-slate-500">
                    Loading admins...
                  </td>
                </tr>
              ) : admins.length === 0 ? (
                <tr>
                  <td colSpan={6} className="py-12 text-center text-slate-500">
                    No admin accounts found
                  </td>
                </tr>
              ) : (
                admins.map((adm) => (
                  <tr
                    key={adm._id}
                    className="hover:bg-slate-800/30 transition"
                  >
                    <td className="py-3.5 px-4">
                      <div className="flex items-center gap-3">
                        <div className="w-9 h-9 rounded-xl bg-indigo-600/20 border border-indigo-500/30 flex items-center justify-center text-xs font-bold text-indigo-300">
                          {adm.name?.[0]?.toUpperCase()}
                        </div>
                        <div>
                          <span className="font-semibold text-white block">
                            {adm.name}
                          </span>
                          {adm.phone && (
                            <span className="text-[11px] text-slate-500">
                              {adm.phone}
                            </span>
                          )}
                        </div>
                      </div>
                    </td>
                    <td className="py-3.5 px-4 text-slate-300 font-mono text-xs">
                      {adm.email}
                    </td>
                    <td className="py-3.5 px-4">
                      <span
                        className={`text-xs font-bold px-2.5 py-1 rounded-full capitalize ${ROLE_COLORS[adm.role] || "bg-slate-800 text-slate-300"}`}
                      >
                        {adm.role}
                      </span>
                    </td>
                    <td className="py-3.5 px-4">
                      <Badge color={adm.isBlocked ? "suspended" : "active"}>
                        {adm.isBlocked ? "Suspended" : "Active"}
                      </Badge>
                    </td>
                    <td className="py-3.5 px-4 text-slate-400 text-xs">
                      {adm.createdAt
                        ? new Date(adm.createdAt).toLocaleDateString("en-IN")
                        : "—"}
                    </td>
                    <td className="py-3.5 px-4">
                      <div className="flex items-center gap-1">
                        <button
                          onClick={() =>
                            setConfirmAction({
                              type: adm.isBlocked ? "activate" : "suspend",
                              id: adm._id,
                              name: adm.name,
                            })
                          }
                          className={`p-2 rounded-lg transition ${adm.isBlocked ? "text-emerald-400 hover:bg-emerald-500/15" : "text-amber-400 hover:bg-amber-500/15"}`}
                          title={adm.isBlocked ? "Activate" : "Suspend"}
                        >
                          {adm.isBlocked ? (
                            <Unlock className="w-4 h-4" />
                          ) : (
                            <Lock className="w-4 h-4" />
                          )}
                        </button>
                        <button
                          onClick={() =>
                            setConfirmAction({
                              type: "forceLogout",
                              id: adm._id,
                              name: adm.name,
                            })
                          }
                          className="p-2 text-blue-400 hover:bg-blue-500/15 rounded-lg transition"
                          title="Force Logout All Sessions"
                        >
                          <LogOut className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() =>
                            setConfirmAction({
                              type: "delete",
                              id: adm._id,
                              name: adm.name,
                            })
                          }
                          className="p-2 text-rose-400 hover:bg-rose-500/15 rounded-lg transition"
                          title="Deactivate Account"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </Card>

      {/* Create Admin Modal */}
      <Modal
        open={showCreate}
        onClose={() => setShowCreate(false)}
        title="Create Admin Account"
      >
        <div className="space-y-4">
          <Input
            label="Full Name"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            placeholder="John Doe"
          />
          <Input
            label="Email Address"
            type="email"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            placeholder="john@company.com"
          />
          <Input
            label="Phone Number"
            value={form.phone}
            onChange={(e) => setForm({ ...form, phone: e.target.value })}
            placeholder="+91 98765 43210"
          />
          <Select
            label="Role Assignment"
            value={form.role}
            onChange={(e) => setForm({ ...form, role: e.target.value })}
          >
            <option value="admin">Admin</option>
            <option value="manager">Manager</option>
            <option value="support">Support</option>
            <option value="superadmin">Super Admin</option>
          </Select>
          <Input
            label="Initial Password"
            type="password"
            value={form.password}
            onChange={(e) => setForm({ ...form, password: e.target.value })}
            placeholder="Min 8 characters"
          />
          <div className="flex gap-3 pt-3">
            <Btn onClick={handleCreate} className="flex-1">
              Create Admin
            </Btn>
            <Btn
              variant="ghost"
              onClick={() => setShowCreate(false)}
              className="flex-1"
            >
              Cancel
            </Btn>
          </div>
        </div>
      </Modal>

      {/* Confirm Action Modal */}
      <Modal
        open={!!confirmAction}
        onClose={() => setConfirmAction(null)}
        title={
          confirmAction?.type === "delete"
            ? "⚠️ Deactivate Account"
            : "Confirm Action"
        }
      >
        {confirmAction && (
          <div className="space-y-4">
            <p className="text-slate-300 text-sm">
              {confirmAction.type === "delete" &&
                `Are you sure you want to deactivate ${confirmAction.name}? This will revoke their access immediately.`}
              {confirmAction.type === "forceLogout" &&
                `Terminate all active sessions for ${confirmAction.name}?`}
              {confirmAction.type === "suspend" &&
                `Suspend ${confirmAction.name}'s account?`}
              {confirmAction.type === "activate" &&
                `Restore ${confirmAction.name}'s account access?`}
            </p>
            <div className="flex gap-3 pt-2">
              <Btn
                variant={confirmAction.type === "delete" ? "danger" : "warning"}
                onClick={() => {
                  if (confirmAction.type === "delete")
                    handleDelete(confirmAction.id);
                  else if (confirmAction.type === "forceLogout")
                    handleForceLogout(confirmAction.id);
                  else
                    handleStatusChange(
                      confirmAction.id,
                      confirmAction.type === "activate"
                        ? "active"
                        : "suspended",
                    );
                }}
                className="flex-1"
              >
                Confirm
              </Btn>
              <Btn
                variant="ghost"
                onClick={() => setConfirmAction(null)}
                className="flex-1"
              >
                Cancel
              </Btn>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
};

// ══════════════════════════════════════════════════════════════════
// MODULE: ROLES & PERMISSIONS
// ══════════════════════════════════════════════════════════════════
const RolesTab = () => {
  const dispatch = useDispatch();
  const rolesState = useSelector((s) => s.roles) || {};
  const roles = rolesState.roles || [];
  const loading = rolesState.loading || false;
  const [selected, setSelected] = useState(null);
  const [localPerms, setLocalPerms] = useState([]);
  const [saving, setSaving] = useState(false);
  const [showCreate, setShowCreate] = useState(false);
  const [newRole, setNewRole] = useState({
    roleName: "",
    roleKey: "",
    description: "",
    color: "#6366f1",
  });

  useEffect(() => {
    dispatch(fetchRoles());
  }, [dispatch]);
  useEffect(() => {
    if (selected) {
      setLocalPerms(
        ALL_MODULES.map((mod) => {
          const existing = selected.permissions?.find((p) => p.module === mod);
          return (
            existing || {
              module: mod,
              view: false,
              create: false,
              update: false,
              delete: false,
              export: false,
              import: false,
              publish: false,
              refund: false,
              cancel: false,
              transfer: false,
              suspend: false,
              assign: false,
            }
          );
        }),
      );
    }
  }, [selected]);

  const togglePerm = (modIdx, action) => {
    setLocalPerms((prev) =>
      prev.map((p, i) => (i === modIdx ? { ...p, [action]: !p[action] } : p)),
    );
  };

  const toggleModule = (modIdx) => {
    setLocalPerms((prev) => {
      const allOn = ALL_ACTIONS.every((a) => prev[modIdx][a]);
      return prev.map((p, i) =>
        i === modIdx
          ? { ...p, ...Object.fromEntries(ALL_ACTIONS.map((a) => [a, !allOn])) }
          : p,
      );
    });
  };

  const handleSave = async () => {
    setSaving(true);
    const res = await dispatch(
      updateRolePermissions({ id: selected._id, permissions: localPerms }),
    );
    setSaving(false);
    if (!res.error) {
      toast.success("Role permissions updated & saved");
      dispatch(fetchRoles());
    } else {
      toast.error(res.payload || "Failed to save permissions");
    }
  };

  const handleCreate = async () => {
    const res = await dispatch(createRole(newRole));
    if (!res.error) {
      toast.success("New role created");
      setShowCreate(false);
      setNewRole({
        roleName: "",
        roleKey: "",
        description: "",
        color: "#6366f1",
      });
      dispatch(fetchRoles());
    } else {
      toast.error(res.payload);
    }
  };

  const handleClone = async (id) => {
    const res = await dispatch(cloneRole(id));
    if (!res.error) {
      toast.success("Role cloned successfully");
      dispatch(fetchRoles());
    } else {
      toast.error(res.payload);
    }
  };

  const handleDelete = async (id) => {
    const res = await dispatch(deleteRole(id));
    if (!res.error) {
      toast.success("Role deleted");
      if (selected?._id === id) setSelected(null);
      dispatch(fetchRoles());
    } else {
      toast.error(res.payload);
    }
  };

  return (
    <div className="grid lg:grid-cols-[280px_1fr] gap-6">
      {/* Role List */}
      <div className="space-y-3">
        <div className="flex items-center justify-between pb-1 border-b border-slate-800">
          <h3 className="text-white font-bold text-sm uppercase tracking-wider">
            Defined Roles
          </h3>
          <Btn size="sm" icon={Plus} onClick={() => setShowCreate(true)}>
            New Role
          </Btn>
        </div>
        {loading ? (
          <div className="text-slate-500 text-sm py-8 text-center">
            Loading roles...
          </div>
        ) : (
          roles.map((role) => (
            <button
              key={role._id}
              onClick={() => setSelected(role)}
              className={`w-full text-left p-4 rounded-xl border transition-all ${selected?._id === role._id ? "border-indigo-500 bg-indigo-500/10 shadow-lg shadow-indigo-500/10" : "border-slate-800 bg-slate-900/60 hover:border-slate-700"}`}
            >
              <div className="flex items-center justify-between mb-1.5">
                <span className="font-bold text-white text-sm">
                  {role.roleName}
                </span>
                {role.isSystemRole && (
                  <span className="text-[9px] bg-purple-500/20 text-purple-300 px-2 py-0.5 rounded-full border border-purple-500/30 font-bold">
                    SYSTEM
                  </span>
                )}
              </div>
              <div className="flex items-center justify-between text-xs text-slate-400">
                <span className="font-mono text-slate-400">{role.roleKey}</span>
                <span className="text-slate-500 font-medium">
                  {role.userCount ?? 0} admins
                </span>
              </div>
            </button>
          ))
        )}
      </div>

      {/* Permission Matrix */}
      {selected ? (
        <Card className="space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-slate-800">
            <div>
              <h3 className="text-white font-bold text-lg">
                {selected.roleName} Permissions
              </h3>
              <p className="text-xs text-slate-400 font-mono mt-0.5">
                key: {selected.roleKey}
              </p>
            </div>
            <div className="flex gap-2">
              <Btn
                size="sm"
                variant="ghost"
                icon={Copy}
                onClick={() => handleClone(selected._id)}
              >
                Clone
              </Btn>
              {!selected.isSystemRole && (
                <Btn
                  size="sm"
                  variant="ghost"
                  icon={Trash2}
                  onClick={() => handleDelete(selected._id)}
                  className="text-rose-400 hover:text-rose-300"
                >
                  Delete
                </Btn>
              )}
              <Btn size="sm" onClick={handleSave} disabled={saving}>
                {saving ? "Saving..." : "Save Matrix"}
              </Btn>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-xs text-left">
              <thead className="bg-slate-950/60 text-slate-400 border-b border-slate-800">
                <tr>
                  <th className="py-2.5 px-3 font-semibold">Module</th>
                  {ALL_ACTIONS.map((a) => (
                    <th
                      key={a}
                      className="text-center py-2.5 px-1.5 font-semibold capitalize"
                    >
                      {a}
                    </th>
                  ))}
                  <th className="text-center py-2.5 px-2 font-semibold">All</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/50">
                {localPerms.map((perm, modIdx) => (
                  <tr
                    key={perm.module}
                    className="hover:bg-slate-800/20 transition"
                  >
                    <td className="py-2.5 px-3">
                      <span className="capitalize font-medium text-slate-200">
                        {perm.module.replace(/_/g, " ")}
                      </span>
                    </td>
                    {ALL_ACTIONS.map((action) => (
                      <td key={action} className="text-center py-2.5 px-1.5">
                        <button
                          onClick={() => togglePerm(modIdx, action)}
                          className={`w-5 h-5 rounded border transition-all flex items-center justify-center ${perm[action] ? "bg-indigo-600 border-indigo-500 text-white shadow-md shadow-indigo-600/30" : "border-slate-700 text-transparent hover:border-slate-500"}`}
                        >
                          {perm[action] && <Check className="w-3.5 h-3.5" />}
                        </button>
                      </td>
                    ))}
                    <td className="text-center py-2.5 px-2">
                      <button
                        onClick={() => toggleModule(modIdx)}
                        className={`w-5 h-5 rounded border transition-all flex items-center justify-center ${ALL_ACTIONS.every((a) => perm[a]) ? "bg-purple-600 border-purple-500 text-white" : "border-slate-700 hover:border-slate-500"}`}
                      >
                        {ALL_ACTIONS.every((a) => perm[a]) && (
                          <Check className="w-3.5 h-3.5" />
                        )}
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      ) : (
        <Card className="flex items-center justify-center h-80 text-slate-500">
          <div className="text-center">
            <Shield className="w-12 h-12 mx-auto mb-3 text-slate-700" />
            <p className="text-sm font-medium text-slate-400">
              Select a role from the left list to edit module permissions
            </p>
          </div>
        </Card>
      )}

      {/* Create Role Modal */}
      <Modal
        open={showCreate}
        onClose={() => setShowCreate(false)}
        title="Create Custom Role"
      >
        <div className="space-y-4">
          <Input
            label="Role Name"
            value={newRole.roleName}
            onChange={(e) =>
              setNewRole({ ...newRole, roleName: e.target.value })
            }
            placeholder="Product Manager"
          />
          <Input
            label="Role Key (Unique identifier)"
            value={newRole.roleKey}
            onChange={(e) =>
              setNewRole({ ...newRole, roleKey: e.target.value })
            }
            placeholder="product_manager"
          />
          <Input
            label="Description"
            value={newRole.description}
            onChange={(e) =>
              setNewRole({ ...newRole, description: e.target.value })
            }
            placeholder="Manages catalog and products"
          />
          <div className="flex gap-3 pt-3">
            <Btn onClick={handleCreate} className="flex-1">
              Create Role
            </Btn>
            <Btn
              variant="ghost"
              onClick={() => setShowCreate(false)}
              className="flex-1"
            >
              Cancel
            </Btn>
          </div>
        </div>
      </Modal>
    </div>
  );
};

// ══════════════════════════════════════════════════════════════════
// MODULE: AUDIT LOGS
// ══════════════════════════════════════════════════════════════════
const AuditTab = () => {
  const dispatch = useDispatch();
  const { token } = useAuth();
  const auditLogState = useSelector((s) => s.auditLog) || {};
  const logs = auditLogState.logs || [];
  const loading = auditLogState.loading || false;
  const pagination = auditLogState.pagination || null;
  const stats = auditLogState.stats || null;
  const [filters, setFilters] = useState({
    page: 1,
    limit: 25,
    search: "",
    module: "",
    result: "",
  });

  useSocket(token, {
    audit_log_created: () => {
      toast.success("New audit log entry received. Updating table...");
      dispatch(fetchAuditLogs(filters));
      dispatch(fetchAuditLogStats());
    },
  });

  useEffect(() => {
    dispatch(fetchAuditLogs(filters));
    dispatch(fetchAuditLogStats());
  }, [dispatch, filters]);

  return (
    <div className="space-y-5">
      {stats && (
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          <StatCard
            icon={Activity}
            label="Total Audit Events"
            value={stats.total}
            color="indigo"
          />
          <StatCard
            icon={Clock}
            label="Last 7 Days"
            value={stats.recent}
            color="blue"
          />
          <StatCard
            icon={XCircle}
            label="Failed Operations"
            value={stats.failures}
            color="rose"
          />
        </div>
      )}

      <Card>
        <div className="flex flex-wrap gap-3 mb-5">
          <div className="relative flex-1 min-w-56">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
            <input
              className="w-full bg-slate-950 border border-slate-800 rounded-xl pl-10 pr-3.5 py-2 text-sm text-slate-200 focus:outline-none focus:border-indigo-500 transition"
              placeholder="Search action, actor, target..."
              value={filters.search}
              onChange={(e) =>
                setFilters({ ...filters, search: e.target.value, page: 1 })
              }
            />
          </div>
          <select
            className="bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2 text-sm text-slate-300 focus:outline-none"
            value={filters.module}
            onChange={(e) =>
              setFilters({ ...filters, module: e.target.value, page: 1 })
            }
          >
            <option value="">All Modules</option>
            {[
              "admin_management",
              "roles",
              "system",
              "feature_flags",
              "orders",
              "products",
              "backups",
              "integrations",
            ].map((m) => (
              <option key={m} value={m}>
                {m.replace(/_/g, " ")}
              </option>
            ))}
          </select>
          <select
            className="bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2 text-sm text-slate-300 focus:outline-none"
            value={filters.result}
            onChange={(e) =>
              setFilters({ ...filters, result: e.target.value, page: 1 })
            }
          >
            <option value="">All Statuses</option>
            <option value="success">Success</option>
            <option value="failure">Failure</option>
          </select>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="text-slate-400 border-b border-slate-800 bg-slate-950/40 uppercase">
              <tr>
                {[
                  "Timestamp",
                  "Actor",
                  "Action",
                  "Module",
                  "Target",
                  "Result",
                ].map((h) => (
                  <th key={h} className="py-3 px-4 font-semibold">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/60">
              {loading ? (
                <tr>
                  <td colSpan={6} className="py-12 text-center text-slate-500">
                    Loading audit logs...
                  </td>
                </tr>
              ) : logs.length === 0 ? (
                <tr>
                  <td colSpan={6} className="py-12 text-center text-slate-500">
                    No audit records logged yet
                  </td>
                </tr>
              ) : (
                logs.map((log) => (
                  <tr
                    key={log._id}
                    className="hover:bg-slate-800/30 transition"
                  >
                    <td className="py-3 px-4 text-slate-400 font-mono whitespace-nowrap">
                      {new Date(log.createdAt).toLocaleString("en-IN", {
                        dateStyle: "short",
                        timeStyle: "medium",
                      })}
                    </td>
                    <td className="py-3 px-4">
                      <div className="font-semibold text-slate-100">
                        {log.actorName || log.actor?.name || "System"}
                      </div>
                      <div className="text-[10px] text-slate-500 capitalize">
                        {log.actorRole || log.actor?.role || "Unknown"}
                      </div>
                    </td>
                    <td className="py-3 px-4 font-mono font-bold text-indigo-300">
                      {log.action}
                    </td>
                    <td className="py-3 px-4">
                      <span className="px-2 py-0.5 bg-slate-800 rounded-md text-slate-300 font-medium">
                        {log.module}
                      </span>
                    </td>
                    <td className="py-3 px-4 text-slate-400 font-mono">
                      {log.targetType || log.targetId || "—"}
                    </td>
                    <td className="py-3 px-4">
                      <span
                        className={`font-bold uppercase tracking-wider text-[11px] ${log.result === "success" ? "text-emerald-400" : "text-rose-400"}`}
                      >
                        {log.result === "success"
                          ? "✓ Success"
                          : log.result === "failure"
                            ? "✗ Failure"
                            : log.result || "Unknown"}
                      </span>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {pagination && pagination.pages > 1 && (
          <div className="flex items-center justify-between mt-4 text-xs text-slate-400 pt-3 border-t border-slate-800">
            <span>
              Page {filters.page} of {pagination.pages} ({pagination.total}{" "}
              total logs)
            </span>
            <div className="flex gap-2">
              <button
                onClick={() => setFilters((f) => ({ ...f, page: f.page - 1 }))}
                disabled={filters.page <= 1}
                className="px-3 py-1.5 bg-slate-800 hover:bg-slate-700 rounded-lg disabled:opacity-40 transition"
              >
                ← Prev
              </button>
              <button
                onClick={() => setFilters((f) => ({ ...f, page: f.page + 1 }))}
                disabled={filters.page >= pagination.pages}
                className="px-3 py-1.5 bg-slate-800 hover:bg-slate-700 rounded-lg disabled:opacity-40 transition"
              >
                Next →
              </button>
            </div>
          </div>
        )}
      </Card>
    </div>
  );
};

// ══════════════════════════════════════════════════════════════════
// MODULE: SYSTEM HEALTH & LOGS
// ══════════════════════════════════════════════════════════════════
const SystemTab = () => {
  const dispatch = useDispatch();
  const systemLogState = useSelector((s) => s.systemLog) || {};
  const logs = systemLogState.logs || [];
  const loading = systemLogState.loading || false;
  const health = systemLogState.health || null;
  const stats = systemLogState.stats || null;
  const [filters, setFilters] = useState({
    page: 1,
    limit: 30,
    level: "",
    category: "",
    search: "",
  });

  useEffect(() => {
    dispatch(fetchSystemLogs(filters));
    dispatch(fetchSystemHealth());
    dispatch(fetchLogStats());
  }, [dispatch, filters]);

  const LEVEL_COLORS = {
    info: "text-blue-400 border-blue-500/30",
    warning: "text-amber-400 border-amber-500/30",
    error: "text-rose-400 border-rose-500/30",
    critical: "bg-rose-500/20 text-rose-300 border-rose-500/40",
  };
  const LEVEL_BG = {
    info: "bg-blue-500/5",
    warning: "bg-amber-500/5",
    error: "bg-rose-500/5",
    critical: "bg-rose-600/10",
  };

  return (
    <div className="space-y-5">
      {stats && (
        <div className="grid grid-cols-3 gap-4">
          <StatCard
            icon={AlertTriangle}
            label="Critical Errors (24h)"
            value={stats.criticals}
            color="rose"
          />
          <StatCard
            icon={XCircle}
            label="Server Errors (24h)"
            value={stats.errors}
            color="amber"
          />
          <StatCard
            icon={Activity}
            label="Warnings (24h)"
            value={stats.warnings}
            color="blue"
          />
        </div>
      )}

      <Card>
        <div className="flex flex-wrap gap-3 mb-4 items-center justify-between">
          <div className="flex gap-3 flex-wrap flex-1">
            <div className="relative flex-1 min-w-56">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
              <input
                className="w-full bg-slate-950 border border-slate-800 rounded-xl pl-10 pr-3.5 py-2 text-sm text-slate-200 focus:outline-none focus:border-indigo-500 transition"
                placeholder="Search log entries..."
                value={filters.search}
                onChange={(e) =>
                  setFilters({ ...filters, search: e.target.value, page: 1 })
                }
              />
            </div>
            <select
              className="bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2 text-sm text-slate-300"
              value={filters.level}
              onChange={(e) =>
                setFilters({ ...filters, level: e.target.value, page: 1 })
              }
            >
              <option value="">All Severity</option>
              {["info", "warning", "error", "critical"].map((l) => (
                <option key={l} value={l}>
                  {l}
                </option>
              ))}
            </select>
          </div>
          <Btn
            size="sm"
            variant="ghost"
            icon={RefreshCw}
            onClick={() => {
              dispatch(fetchSystemLogs(filters));
              dispatch(fetchSystemHealth());
            }}
          >
            Refresh Logs
          </Btn>
        </div>

        <div className="space-y-2 max-h-[520px] overflow-y-auto pr-1">
          {loading ? (
            <div className="text-center text-slate-500 py-12">
              Loading logs...
            </div>
          ) : logs.length === 0 ? (
            <div className="text-center text-slate-500 py-12">
              No logs found matching filters
            </div>
          ) : (
            logs.map((log) => (
              <div
                key={log._id}
                className={`flex gap-3.5 p-3 rounded-xl border border-slate-800/80 ${LEVEL_BG[log.level] || "bg-slate-900"}`}
              >
                <span
                  className={`text-[10px] font-bold uppercase px-2 py-0.5 rounded-md self-start border ${LEVEL_COLORS[log.level]}`}
                >
                  {log.level}
                </span>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-mono text-slate-200 break-all">
                    {log.message}
                  </p>
                  <div className="flex gap-4 text-[11px] text-slate-400 mt-1 font-mono">
                    <span>
                      {new Date(log.createdAt).toLocaleString("en-IN", {
                        dateStyle: "short",
                        timeStyle: "medium",
                      })}
                    </span>
                    {log.category && (
                      <span className="text-indigo-400">[{log.category}]</span>
                    )}
                    {log.endpoint && (
                      <span className="text-slate-400 font-sans truncate max-w-44">
                        {log.endpoint}
                      </span>
                    )}
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </Card>
    </div>
  );
};

// ══════════════════════════════════════════════════════════════════
// MODULE: API KEYS & INTEGRATIONS
// ══════════════════════════════════════════════════════════════════
const IntegrationsTab = () => {
  const dispatch = useDispatch();
  const integrationState = useSelector((s) => s.integrations) || {};
  const integrations = integrationState.integrations || [];
  const apiKeys = integrationState.apiKeys || [];
  const newKeySecret = integrationState.newKeySecret || null;
  const loading = integrationState.loading || false;
  const [view, setView] = useState("integrations");
  const [newKeyForm, setNewKeyForm] = useState({
    name: "",
    description: "",
    scopes: [],
  });
  const [showGenerate, setShowGenerate] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    dispatch(fetchIntegrations());
    dispatch(fetchApiKeys());
  }, [dispatch]);

  const handleToggle = async (provider) => {
    const res = await dispatch(toggleIntegration(provider));
    if (!res.error) {
      toast.success("Integration toggled");
      dispatch(fetchIntegrations());
    } else {
      toast.error(res.payload);
    }
  };

  const handleRevoke = async (id) => {
    const res = await dispatch(revokeApiKey(id));
    if (!res.error) {
      toast.success("API key revoked");
      dispatch(fetchApiKeys());
    } else {
      toast.error(res.payload);
    }
  };

  const handleGenerate = async () => {
    const res = await dispatch(generateApiKey(newKeyForm));
    if (!res.error) {
      toast.success("API key generated");
      setShowGenerate(false);
      setNewKeyForm({ name: "", description: "", scopes: [] });
    } else {
      toast.error(res.payload);
    }
  };

  const copyKey = () => {
    navigator.clipboard.writeText(newKeySecret);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const CATEGORY_ICONS = {
    payment: ShoppingCart,
    storage: Database,
    email: Mail,
    sms: MessageSquare,
    analytics: TrendingUp,
    shipping: Package,
    other: Globe,
  };

  return (
    <div className="space-y-5">
      <div className="flex gap-2 pb-1 border-b border-slate-800">
        {[
          { id: "integrations", label: "Third-Party Integrations" },
          { id: "apikeys", label: "Application API Keys" },
        ].map((v) => (
          <button
            key={v.id}
            onClick={() => setView(v.id)}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${view === v.id ? "bg-indigo-600 text-white shadow-lg shadow-indigo-600/20" : "bg-slate-900 text-slate-400 hover:text-white"}`}
          >
            {v.label}
          </button>
        ))}
      </div>

      {view === "integrations" && (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {loading ? (
            <div className="col-span-3 text-center text-slate-500 py-12">
              Loading integrations...
            </div>
          ) : (
            integrations.map((int) => {
              const Icon = CATEGORY_ICONS[int.category] || Globe;
              return (
                <Card key={int.provider} className="space-y-3.5">
                  <div className="flex items-start justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-indigo-500/10 border border-indigo-500/20 rounded-xl flex items-center justify-center text-indigo-400">
                        <Icon className="w-5 h-5" />
                      </div>
                      <div>
                        <div className="font-bold text-white text-sm">
                          {int.name}
                        </div>
                        <div className="text-[11px] text-slate-400 capitalize">
                          {int.category}
                        </div>
                      </div>
                    </div>
                    <Badge
                      color={int.status === "active" ? "active" : "inactive"}
                    >
                      {int.status}
                    </Badge>
                  </div>
                  <p className="text-xs text-slate-400 leading-relaxed">
                    {int.description}
                  </p>
                  <div className="text-xs text-slate-500 font-mono">
                    {int.keyMask ? (
                      <span>
                        Key:{" "}
                        <span className="text-slate-300">{int.keyMask}</span>
                      </span>
                    ) : (
                      "No API key configured"
                    )}
                  </div>
                  <div className="flex gap-2 pt-2 border-t border-slate-800">
                    <Btn
                      size="sm"
                      variant="ghost"
                      onClick={() => handleToggle(int.provider)}
                      className="flex-1"
                    >
                      {int.status === "active" ? "Disable" : "Enable"}
                    </Btn>
                    <Btn
                      size="sm"
                      variant="ghost"
                      icon={Zap}
                      onClick={async () => {
                        const res = await dispatch(
                          testIntegration(int.provider),
                        );
                        if (!res.error)
                          toast.success(
                            `Ping Test: ${res.payload?.result?.message || "Connection OK"}`,
                          );
                      }}
                    >
                      Test Ping
                    </Btn>
                  </div>
                </Card>
              );
            })
          )}
        </div>
      )}

      {view === "apikeys" && (
        <div className="space-y-4">
          <div className="flex justify-between items-center">
            <h3 className="text-white font-bold text-sm">Issued API Keys</h3>
            <Btn icon={Plus} onClick={() => setShowGenerate(true)}>
              Generate Key
            </Btn>
          </div>

          {newKeySecret && (
            <div className="p-4 bg-emerald-950/80 border border-emerald-500/50 rounded-2xl space-y-3">
              <div className="flex items-center gap-2 text-emerald-400 font-bold text-sm">
                <CheckCircle className="w-5 h-5" /> API Key Generated — Copy Now
                (Will NOT be shown again)
              </div>
              <div className="flex items-center gap-3">
                <code className="flex-1 font-mono text-xs bg-slate-950 p-3 rounded-xl border border-emerald-500/30 text-emerald-300 break-all">
                  {newKeySecret}
                </code>
                <button
                  onClick={copyKey}
                  className="p-2.5 bg-emerald-600 hover:bg-emerald-500 rounded-xl transition text-white flex-shrink-0"
                >
                  {copied ? (
                    <Check className="w-4 h-4" />
                  ) : (
                    <Copy className="w-4 h-4" />
                  )}
                </button>
              </div>
              <button
                onClick={() => dispatch(clearNewKey())}
                className="text-xs text-slate-400 hover:text-white font-medium"
              >
                Dismiss Warning
              </button>
            </div>
          )}

          <Card>
            <div className="overflow-x-auto">
              <table className="w-full text-xs text-left">
                <thead className="text-slate-400 border-b border-slate-800 bg-slate-950/40 uppercase">
                  <tr>
                    {[
                      "Name",
                      "Key Prefix",
                      "Scopes",
                      "Status",
                      "Created",
                      "Actions",
                    ].map((h) => (
                      <th key={h} className="py-3 px-4 font-semibold">
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/60">
                  {apiKeys.map((key) => (
                    <tr
                      key={key._id}
                      className="hover:bg-slate-800/30 transition"
                    >
                      <td className="py-3 px-4 font-bold text-white">
                        {key.name}
                      </td>
                      <td className="py-3 px-4 font-mono text-indigo-300">
                        {key.keyPrefix}••••••••
                      </td>
                      <td className="py-3 px-4 text-slate-400">
                        {key.scopes?.join(", ") || "Full access"}
                      </td>
                      <td className="py-3 px-4">
                        <Badge
                          color={
                            key.status === "active" ? "active" : "suspended"
                          }
                        >
                          {key.status}
                        </Badge>
                      </td>
                      <td className="py-3 px-4 text-slate-400">
                        {new Date(key.createdAt).toLocaleDateString("en-IN")}
                      </td>
                      <td className="py-3 px-4">
                        {key.status === "active" && (
                          <button
                            onClick={() => handleRevoke(key._id)}
                            className="p-1.5 text-rose-400 hover:text-rose-300 rounded-lg hover:bg-rose-500/10 transition"
                            title="Revoke Key"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Card>

          <Modal
            open={showGenerate}
            onClose={() => setShowGenerate(false)}
            title="Generate Application API Key"
          >
            <div className="space-y-4">
              <Input
                label="Key Identification Name"
                value={newKeyForm.name}
                onChange={(e) =>
                  setNewKeyForm({ ...newKeyForm, name: e.target.value })
                }
                placeholder="Mobile App Service"
              />
              <Input
                label="Description"
                value={newKeyForm.description}
                onChange={(e) =>
                  setNewKeyForm({ ...newKeyForm, description: e.target.value })
                }
                placeholder="For mobile client integration"
              />
              <div className="flex gap-3 pt-3">
                <Btn onClick={handleGenerate} className="flex-1">
                  Generate Key
                </Btn>
                <Btn
                  variant="ghost"
                  onClick={() => setShowGenerate(false)}
                  className="flex-1"
                >
                  Cancel
                </Btn>
              </div>
            </div>
          </Modal>
        </div>
      )}
    </div>
  );
};

// ══════════════════════════════════════════════════════════════════
// MODULE: FEATURE FLAGS
// ══════════════════════════════════════════════════════════════════
const FeaturesTab = () => {
  const dispatch = useDispatch();
  const featureFlagState = useSelector((s) => s.featureFlags) || {};
  const flags = featureFlagState.flags || [];
  const loading = featureFlagState.loading || false;
  const updating = featureFlagState.updating || null;

  useEffect(() => {
    dispatch(fetchFeatureFlags());
  }, [dispatch]);

  const handleToggle = async (key) => {
    const res = await dispatch(toggleFeatureFlag(key));
    if (!res.error) {
      toast.success("Feature flag updated");
      dispatch(fetchFeatureFlags());
    } else {
      toast.error(res.payload);
    }
  };

  const CATEGORY_COLORS = {
    commerce: "text-emerald-400 bg-emerald-500/10 border-emerald-500/20",
    engagement: "text-blue-400 bg-blue-500/10 border-blue-500/20",
    ai: "text-purple-400 bg-purple-500/10 border-purple-500/20",
    communication: "text-orange-400 bg-orange-500/10 border-orange-500/20",
    admin: "text-rose-400 bg-rose-500/10 border-rose-500/20",
    other: "text-slate-400 bg-slate-800 border-slate-700",
  };

  const grouped = (flags || []).reduce((acc, f) => {
    const cat = f.category || "other";
    if (!acc[cat]) acc[cat] = [];
    acc[cat].push(f);
    return acc;
  }, {});

  if (loading)
    return (
      <div className="text-center text-slate-500 py-20">
        Loading feature flags...
      </div>
    );

  return (
    <div className="space-y-6">
      {Object.entries(grouped).map(([category, categoryFlags]) => (
        <div key={category} className="space-y-3">
          <div className="flex items-center gap-2">
            <span
              className={`text-xs font-bold uppercase px-3 py-1 rounded-full border ${CATEGORY_COLORS[category] || CATEGORY_COLORS.other}`}
            >
              {category} Modules
            </span>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {categoryFlags.map((flag) => (
              <Card
                key={flag.key}
                className={`flex items-start justify-between gap-4 transition-all duration-200 ${flag.enabled ? "border-indigo-500/40 bg-slate-900/90" : "opacity-60 border-slate-800"}`}
              >
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="font-bold text-white text-sm">
                      {flag.name}
                    </span>
                    <span className="text-[10px] font-mono text-slate-500">
                      [{flag.key}]
                    </span>
                  </div>
                  <p className="text-xs text-slate-400 leading-relaxed">
                    {flag.description}
                  </p>
                </div>
                <button
                  onClick={() => handleToggle(flag.key)}
                  disabled={updating === flag.key}
                  className={`flex-shrink-0 w-12 h-6 rounded-full transition-all duration-300 relative cursor-pointer ${flag.enabled ? "bg-indigo-600 shadow-lg shadow-indigo-600/40" : "bg-slate-800"}`}
                >
                  <span
                    className={`absolute top-0.5 h-5 w-5 bg-white rounded-full shadow transition-all duration-300 ${flag.enabled ? "left-[25px]" : "left-0.5"}`}
                  />
                </button>
              </Card>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
};

// ══════════════════════════════════════════════════════════════════
// MODULE: BACKUP & RESTORE
// ══════════════════════════════════════════════════════════════════
const BackupsTab = () => {
  const dispatch = useDispatch();
  const backupState = useSelector((s) => s.backups) || {};
  const backups = backupState.backups || [];
  const loading = backupState.loading || false;
  const creating = backupState.creating || false;
  const stats = backupState.stats || null;
  const [showRestore, setShowRestore] = useState(null);
  const [confirmPwd, setConfirmPwd] = useState("");
  const [restoring, setRestoring] = useState(false);

  useEffect(() => {
    dispatch(fetchBackups());
    dispatch(fetchBackupStats());
  }, [dispatch]);

  // Poll running backups
  useEffect(() => {
    const running = (backups || []).filter(
      (b) => b?.status === "QUEUED" || b?.status === "RUNNING",
    );
    if (running.length === 0) return;
    const interval = setInterval(() => {
      running.forEach((b) => dispatch(pollBackupStatus(b._id)));
    }, 3000);
    return () => clearInterval(interval);
  }, [backups, dispatch]);

  const handleCreate = async (type) => {
    const res = await dispatch(createBackup({ type }));
    if (!res.error) {
      toast.success("Backup job queued");
      dispatch(fetchBackups());
      dispatch(fetchBackupStats());
    } else {
      toast.error(res.payload);
    }
  };

  const handleRestore = async () => {
    if (!confirmPwd)
      return toast.error("Enter your password to confirm restore");
    setRestoring(true);
    const res = await dispatch(
      initiateRestore({ id: showRestore._id, confirmPassword: confirmPwd }),
    );
    setRestoring(false);
    if (!res.error) {
      toast.success("Restore process logged & initiated");
      setShowRestore(null);
      setConfirmPwd("");
    } else {
      toast.error(res.payload);
    }
  };

  const STATUS_BADGE = {
    COMPLETED: "active",
    FAILED: "suspended",
    QUEUED: "inactive",
    RUNNING: "inactive",
  };
  const STATUS_ICON = {
    COMPLETED: <CheckCircle className="w-4 h-4 text-emerald-400" />,
    FAILED: <XCircle className="w-4 h-4 text-rose-400" />,
    QUEUED: <Clock className="w-4 h-4 text-amber-400 animate-spin" />,
    RUNNING: <RefreshCw className="w-4 h-4 text-blue-400 animate-spin" />,
  };

  return (
    <div className="space-y-5">
      {stats && (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <StatCard
            icon={Database}
            label="Total Backups"
            value={stats.total}
            color="indigo"
          />
          <StatCard
            icon={CheckCircle}
            label="Completed"
            value={stats.completed}
            color="emerald"
          />
          <StatCard
            icon={XCircle}
            label="Failed"
            value={stats.failed}
            color="rose"
          />
          <StatCard
            icon={Clock}
            label="Last Backup"
            value={
              stats.lastBackup
                ? new Date(stats.lastBackup).toLocaleDateString("en-IN")
                : "Never"
            }
            color="amber"
          />
        </div>
      )}

      <Card>
        <h3 className="text-white font-bold mb-4 text-sm flex items-center gap-2">
          <Plus className="w-4 h-4 text-indigo-400" /> Create Manual Backup
        </h3>
        <div className="flex flex-wrap gap-3">
          {["DATABASE", "FULL", "CONFIGURATION"].map((type) => (
            <Btn
              key={type}
              variant="ghost"
              icon={Database}
              onClick={() => handleCreate(type)}
              disabled={creating}
            >
              {creating ? "Queuing..." : `New ${type} Backup`}
            </Btn>
          ))}
        </div>
      </Card>

      <Card>
        <div className="overflow-x-auto">
          <table className="w-full text-xs text-left">
            <thead className="text-slate-400 border-b border-slate-800 bg-slate-950/40 uppercase">
              <tr>
                {[
                  "Status",
                  "Type",
                  "Size",
                  "Created By",
                  "Date",
                  "Verification",
                  "Actions",
                ].map((h) => (
                  <th key={h} className="py-3 px-4 font-semibold">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/60">
              {loading ? (
                <tr>
                  <td colSpan={7} className="py-12 text-center text-slate-500">
                    Loading backups...
                  </td>
                </tr>
              ) : (
                backups.map((bk) => (
                  <tr key={bk._id} className="hover:bg-slate-800/30 transition">
                    <td className="py-3.5 px-4">
                      <div className="flex items-center gap-2">
                        {STATUS_ICON[bk.status]}
                        <Badge color={STATUS_BADGE[bk.status]}>
                          {bk.status}
                        </Badge>
                      </div>
                    </td>
                    <td className="py-3.5 px-4 font-mono font-bold text-indigo-300">
                      {bk.type}
                    </td>
                    <td className="py-3.5 px-4 text-slate-300 font-mono">
                      {bk.size || "—"}
                    </td>
                    <td className="py-3.5 px-4 text-slate-400">
                      {bk.createdBy?.name || "System"}
                    </td>
                    <td className="py-3.5 px-4 text-slate-400 font-mono">
                      {new Date(bk.createdAt).toLocaleString("en-IN", {
                        dateStyle: "short",
                        timeStyle: "short",
                      })}
                    </td>
                    <td className="py-3.5 px-4">
                      <span
                        className={`font-semibold capitalize ${bk.verificationStatus === "verified" ? "text-emerald-400" : "text-slate-500"}`}
                      >
                        {bk.verificationStatus}
                      </span>
                    </td>
                    <td className="py-3.5 px-4">
                      {bk.status === "COMPLETED" && (
                        <div className="flex items-center gap-2">
                          <button
                            onClick={async () => {
                              const res = await dispatch(verifyBackup(bk._id));
                              if (!res.error) toast.success("Backup verified");
                            }}
                            className="p-1.5 text-blue-400 hover:text-blue-300 hover:bg-blue-500/10 rounded-lg transition"
                            title="Verify Checksum"
                          >
                            <CheckCircle className="w-4 h-4" />
                          </button>
                          <button
                            onClick={() => setShowRestore(bk)}
                            className="p-1.5 text-amber-400 hover:text-amber-300 hover:bg-amber-500/10 rounded-lg transition"
                            title="Restore Data"
                          >
                            <RotateCcw className="w-4 h-4" />
                          </button>
                        </div>
                      )}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </Card>

      <Modal
        open={!!showRestore}
        onClose={() => {
          setShowRestore(null);
          setConfirmPwd("");
        }}
        title="⚠️ Confirm Database Restore"
      >
        {showRestore && (
          <div className="space-y-4">
            <div className="p-3.5 bg-rose-950/80 border border-rose-500/40 rounded-xl text-rose-300 text-xs space-y-1.5">
              <p className="font-bold text-sm">⚠️ High-Risk Action!</p>
              <p>
                Restoring backup from{" "}
                {new Date(showRestore.createdAt).toLocaleString("en-IN")}.
              </p>
              <p>
                This action is audit-logged and requires password confirmation.
              </p>
            </div>
            <Input
              label="Enter Password to Confirm"
              type="password"
              value={confirmPwd}
              onChange={(e) => setConfirmPwd(e.target.value)}
              placeholder="Your admin password"
            />
            <div className="flex gap-3 pt-2">
              <Btn
                variant="danger"
                onClick={handleRestore}
                disabled={restoring}
                className="flex-1"
              >
                {restoring ? "Initiating..." : "Confirm Restore"}
              </Btn>
              <Btn
                variant="ghost"
                onClick={() => {
                  setShowRestore(null);
                  setConfirmPwd("");
                }}
                className="flex-1"
              >
                Cancel
              </Btn>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
};

// ══════════════════════════════════════════════════════════════════
// MODULE: APP INFO
// ══════════════════════════════════════════════════════════════════
const AppInfoTab = () => {
  const [info, setInfo] = useState(null);
  const [versions, setVersions] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      setLoading(true);
      try {
        const [infoRes, versRes] = await Promise.all([
          api.get("/super-admin/app-info"),
          api.get("/super-admin/app-versions"),
        ]);
        setInfo(infoRes.data?.data || infoRes.data || null);
        const versionList =
          versRes.data?.data ||
          (Array.isArray(versRes.data) ? versRes.data : []);
        setVersions(Array.isArray(versionList) ? versionList : []);
      } catch (err) {
        toast.error(err.response?.data?.message || "Failed to load app info");
        setVersions([]);
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  if (loading)
    return (
      <div className="text-center text-slate-500 py-20">
        Loading app info...
      </div>
    );

  const versionArray = Array.isArray(versions) ? versions : [];

  return (
    <div className="space-y-5 max-w-4xl">
      {info && (
        <Card>
          <div className="flex items-start gap-6">
            <div className="w-16 h-16 bg-indigo-500/10 border border-indigo-500/20 rounded-2xl flex items-center justify-center flex-shrink-0 text-indigo-400">
              <Package className="w-8 h-8" />
            </div>
            <div className="flex-1">
              <h2 className="text-2xl font-bold text-white">
                {info.applicationName || "E-Shop Commerce Platform"}
              </h2>
              <p className="text-slate-400 text-sm mb-4">
                {info.description || ""}
              </p>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {[
                  {
                    label: "Version",
                    value: `v${info.currentVersion || "2.5.0"}`,
                    color: "indigo",
                  },
                  {
                    label: "Environment",
                    value: info.environment || "production",
                    color:
                      info.environment === "production" ? "emerald" : "amber",
                  },
                  {
                    label: "Build",
                    value: info.buildNumber || "2026.07.27",
                    color: "slate",
                  },
                  {
                    label: "Node.js",
                    value: info.nodeVersion || "v20",
                    color: "slate",
                  },
                ].map(({ label, value, color }) => (
                  <div
                    key={label}
                    className="bg-slate-950 rounded-xl p-3 border border-slate-800"
                  >
                    <div className="text-xs text-slate-400 mb-1">{label}</div>
                    <div
                      className={`font-bold text-sm text-${color}-400 font-mono`}
                    >
                      {value}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
          <div className="mt-5 pt-4 border-t border-slate-800 grid grid-cols-2 md:grid-cols-3 gap-4 text-sm font-mono">
            <div>
              <span className="text-slate-400 font-sans">Frontend:</span>{" "}
              <span className="text-white">
                v{info.frontendVersion || "2.5.0"}
              </span>
            </div>
            <div>
              <span className="text-slate-400 font-sans">Backend:</span>{" "}
              <span className="text-white">
                v{info.backendVersion || "2.5.0"}
              </span>
            </div>
            <div>
              <span className="text-slate-400 font-sans">Uptime:</span>{" "}
              <span className="text-emerald-400">{info.uptime || "0h 0m"}</span>
            </div>
            <div>
              <span className="text-slate-400 font-sans">License:</span>{" "}
              <span className="text-white">
                {info.licenseType || "Open Source"}
              </span>
            </div>
            <div>
              <span className="text-slate-400 font-sans">Status:</span>{" "}
              <Badge color="active">{info.licenseStatus || "ACTIVE"}</Badge>
            </div>
            <div>
              <span className="text-slate-400 font-sans">Organization:</span>{" "}
              <span className="text-white">
                {info.organization || "E-Shop Team"}
              </span>
            </div>
          </div>
        </Card>
      )}

      <Card>
        <h3 className="text-white font-bold mb-4 text-sm flex items-center gap-2">
          <Clock className="w-4 h-4 text-indigo-400" /> Release History
        </h3>
        <div className="space-y-3">
          {versionArray.length === 0 ? (
            <div className="text-slate-500 text-sm py-4">
              No release records found.
            </div>
          ) : (
            versionArray.map((v) => (
              <div
                key={v._id || v.version}
                className={`flex gap-4 p-4 rounded-xl border ${v.isCurrent ? "border-indigo-500/40 bg-indigo-500/5" : "border-slate-800 bg-slate-950/40"}`}
              >
                <div className="flex-shrink-0 text-center">
                  <div
                    className={`font-black font-mono text-sm ${v.isCurrent ? "text-indigo-400" : "text-slate-400"}`}
                  >
                    v{v.version}
                  </div>
                  {v.isCurrent && (
                    <span className="text-[9px] bg-indigo-500/20 text-indigo-400 border border-indigo-500/40 px-1.5 py-0.5 rounded-full font-bold">
                      CURRENT
                    </span>
                  )}
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-slate-400 text-xs">
                      {v.buildDate
                        ? new Date(v.buildDate).toLocaleDateString("en-IN", {
                            dateStyle: "medium",
                          })
                        : "N/A"}
                    </span>
                    <Badge
                      color={
                        v.deploymentStatus === "deployed"
                          ? "active"
                          : "inactive"
                      }
                    >
                      {v.deploymentStatus || "deployed"}
                    </Badge>
                  </div>
                  <p className="text-sm text-slate-300">{v.releaseNotes}</p>
                </div>
              </div>
            ))
          )}
        </div>
      </Card>
    </div>
  );
};

// ══════════════════════════════════════════════════════════════════
// MAIN SUPER ADMIN PAGE
// ══════════════════════════════════════════════════════════════════
const SuperAdminPage = () => {
  const dispatch = useDispatch();
  const [activeTab, setActiveTab] = useState("overview");

  const superAdminState = useSelector((s) => s.superAdmin) || {};
  const backupState = useSelector((s) => s.backups) || {};
  const systemLogState = useSelector((s) => s.systemLog) || {};
  const rolesState = useSelector((s) => s.roles) || {};
  const featureFlagState = useSelector((s) => s.featureFlags) || {};
  const integrationState = useSelector((s) => s.integrations) || {};

  const adminStats = superAdminState.stats || null;
  const backupStats = backupState.stats || null;
  const logStats = systemLogState.stats || null;
  const health = systemLogState.health || null;
  const rolesCount = rolesState.roles?.length || 0;
  const featuresActiveCount =
    featureFlagState.flags?.filter((f) => f.enabled).length || 0;
  const integrationsCount = integrationState.integrations?.length || 7;

  // Load all overview data on mount & tab change
  useEffect(() => {
    dispatch(fetchAdminStats());
    dispatch(fetchBackupStats());
    dispatch(fetchLogStats());
    dispatch(fetchSystemHealth());
    dispatch(fetchRoles());
    dispatch(fetchFeatureFlags());
    dispatch(fetchIntegrations());
  }, [dispatch, activeTab]);

  return (
    <div className="space-y-6">
      {/* Page Title Header */}
      <div className="flex items-center justify-between pb-4 border-b border-slate-800">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-purple-500/15 border border-purple-500/30 flex items-center justify-center text-purple-400">
            <Shield className="w-6 h-6" />
          </div>
          <div>
            <h1 className="text-xl font-bold text-white leading-tight">
              Super Admin Settings
            </h1>
            <p className="text-xs text-slate-400">
              Enterprise Control &amp; System Configuration Panel
            </p>
          </div>
        </div>
      </div>

      {/* Horizontal Tabs Bar (Replaces Inner Sidebar to eliminate double-sidebar look) */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none border-b border-slate-800">
        {TABS.map(({ id, label, icon: Icon }) => (
          <button
            key={id}
            onClick={() => setActiveTab(id)}
            className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold whitespace-nowrap transition-all duration-200 cursor-pointer ${
              activeTab === id
                ? "bg-indigo-600 text-white shadow-lg shadow-indigo-600/30 border border-indigo-500/50"
                : "bg-slate-900/80 text-slate-400 hover:text-slate-200 hover:bg-slate-800/80 border border-slate-800/80"
            }`}
          >
            <Icon className="w-4 h-4" />
            {label}
          </button>
        ))}
      </div>

      {/* Main Tab Content */}
      <AnimatePresence mode="wait">
        <motion.div
          key={activeTab}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.15 }}
        >
          {activeTab === "overview" && (
            <OverviewTab
              adminStats={adminStats}
              backupStats={backupStats}
              logStats={logStats}
              health={health}
              rolesCount={rolesCount}
              featuresActiveCount={featuresActiveCount}
              integrationsCount={integrationsCount}
            />
          )}
          {activeTab === "admins" && <AdminsTab />}
          {activeTab === "roles" && <RolesTab />}
          {activeTab === "audit" && <AuditTab />}
          {activeTab === "system" && <SystemTab />}
          {activeTab === "integrations" && <IntegrationsTab />}
          {activeTab === "features" && <FeaturesTab />}
          {activeTab === "backups" && <BackupsTab />}
          {activeTab === "appinfo" && <AppInfoTab />}
        </motion.div>
      </AnimatePresence>
    </div>
  );
};

export default SuperAdminPage;
