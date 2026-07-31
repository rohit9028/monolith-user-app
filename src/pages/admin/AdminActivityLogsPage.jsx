import { useEffect, useState } from "react";
import api from "../../services/api";
import toast from "react-hot-toast";
import {
  FiActivity,
  FiSearch,
  FiClock,
  FiUser,
  FiInfo,
  FiShield,
  FiCheckSquare,
  FiAlertTriangle,
} from "react-icons/fi";
import Loader from "../../components/ui/Loader";
import Pagination from "../../components/ui/Pagination";
import SEO from "../../components/common/SEO";
import { formatDate } from "../../utils/formatters";

const ACTION_COLORS = {
  USER_BLOCKED: "bg-rose-950/80 text-rose-300 border-rose-500/40",
  USER_UNBLOCKED: "bg-emerald-950/80 text-emerald-300 border-emerald-500/40",
  USER_PASSWORD_RESET: "bg-amber-950/80 text-amber-300 border-amber-500/40",
  REPORT_EXPORT: "bg-blue-950/80 text-blue-300 border-blue-500/40",
  ORDER_UPDATED: "bg-purple-950/80 text-purple-300 border-purple-500/40",
  ROLE_CHANGE: "bg-indigo-950/80 text-indigo-300 border-indigo-500/40",
  USER_UPDATE: "bg-purple-950/80 text-purple-300 border-purple-500/40",
};

const AdminActivityLogsPage = () => {
  const [logs, setLogs] = useState([]);
  const [actions, setActions] = useState([]);
  const [loading, setLoading] = useState(true);

  const [search, setSearch] = useState("");
  const [selectedAction, setSelectedAction] = useState("");
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  const fetchLogs = async () => {
    setLoading(true);
    try {
      const res = await api.get("/activity-logs", {
        params: { search, action: selectedAction, page, limit: 15 },
      });
      setLogs(res.data.data.logs || []);
      setActions(res.data.data.distinctActions || []);
      setTotalPages(res.data.data.pages || 1);
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to load audit logs.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchLogs();
  }, [search, selectedAction, page]);

  return (
    <div className="space-y-6 text-slate-100">
      <SEO title="Admin Security Audit Log" />

      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-800 pb-5">
        <div>
          <h1 className="text-2xl font-bold font-display text-white flex items-center gap-2.5">
            <FiActivity className="text-purple-400" /> System Audit Logs
          </h1>
          <p className="text-xs text-slate-400 mt-1">
            Chronological record of administrative operations, security events, and role changes
          </p>
        </div>
      </div>

      {/* Filters Bar */}
      <div className="flex flex-col sm:flex-row gap-4 bg-slate-900/90 p-4 rounded-2xl border border-slate-800 shadow-xl">
        <div className="relative flex-1">
          <FiSearch className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-500" size={16} />
          <input
            type="text"
            placeholder="Search within operation description details..."
            className="w-full bg-[#1c182b] border border-purple-500/30 text-white rounded-xl pl-10 pr-4 py-2.5 text-sm focus:outline-none focus:border-purple-500 placeholder-slate-500 shadow-sm"
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setPage(1);
            }}
          />
        </div>
        <div className="flex gap-2">
          <select
            className="bg-[#1c182b] border border-purple-500/30 text-white rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-purple-500 shadow-sm"
            value={selectedAction}
            onChange={(e) => {
              setSelectedAction(e.target.value);
              setPage(1);
            }}
          >
            <option value="" className="bg-[#13111c]">All Operations</option>
            {actions.map((act) => (
              <option key={act} value={act} className="bg-[#13111c]">
                {act.replace(/_/g, " ")}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Logs Timeline Table */}
      <div className="overflow-hidden rounded-2xl border border-slate-800 bg-slate-900/70 shadow-2xl">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-sm">
            <thead>
              <tr className="uppercase text-xs font-extrabold border-b border-purple-500/20 bg-purple-950/40 text-purple-300">
                <th className="p-4">Timestamp</th>
                <th className="p-4">Administrator</th>
                <th className="p-4">Action Type</th>
                <th className="p-4">Description</th>
                <th className="p-4">IP Address</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/80">
              {loading ? (
                <tr>
                  <td colSpan="5" className="p-16 text-center">
                    <Loader />
                  </td>
                </tr>
              ) : logs.length === 0 ? (
                <tr>
                  <td colSpan="5" className="p-16 text-center text-slate-500 italic">
                    No system logs found matching criteria
                  </td>
                </tr>
              ) : (
                logs.map((log) => {
                  const actionKey = (log.action || "").toUpperCase().replace(/\s+/g, "_");
                  const badgeClass =
                    ACTION_COLORS[actionKey] || "bg-purple-950/80 text-purple-300 border-purple-500/40";

                  return (
                    <tr key={log._id} className="hover:bg-slate-800/50 transition-colors">
                      <td className="p-4 text-slate-300 font-mono text-xs">
                        <span className="flex items-center gap-1.5 whitespace-nowrap">
                          <FiClock className="text-purple-400" /> {formatDate(log.createdAt)}{" "}
                          {new Date(log.createdAt).toLocaleTimeString("en-IN", {
                            hour: "2-digit",
                            minute: "2-digit",
                          })}
                        </span>
                      </td>
                      <td className="p-4">
                        <div className="flex items-center gap-3">
                          <div className="h-9 w-9 rounded-xl bg-slate-950 flex items-center justify-center text-purple-400 text-sm border border-slate-800 font-bold">
                            {(log.admin?.name || log.user?.name || "S")[0].toUpperCase()}
                          </div>
                          <div>
                            <div className="font-bold text-white text-sm">
                              {log.admin?.name || log.user?.name || "System Operations"}
                            </div>
                            <div className="text-xs font-mono text-slate-400">
                              {log.admin?.email || log.user?.email || "internal@system"}
                            </div>
                          </div>
                        </div>
                      </td>
                      <td className="p-4">
                        <span
                          className={`inline-flex px-3 py-1 rounded-full text-[11px] font-black uppercase tracking-wider border shadow-sm ${badgeClass}`}
                        >
                          {log.action?.replace(/_/g, " ")}
                        </span>
                      </td>
                      <td className="p-4 text-slate-200 font-medium max-w-md">
                        <div className="flex items-start gap-1.5">
                          <FiInfo className="text-purple-400 mt-0.5 shrink-0" size={14} />
                          <span className="text-xs leading-relaxed">{log.details}</span>
                        </div>
                      </td>
                      <td className="p-4 text-xs font-mono text-slate-400">
                        {log.ipAddress || "—"}
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination controls */}
        {!loading && totalPages > 1 && (
          <div className="p-4 border-t border-slate-800 flex justify-center">
            <Pagination currentPage={page} totalPages={totalPages} onPageChange={setPage} />
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminActivityLogsPage;
