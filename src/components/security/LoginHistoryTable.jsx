import { FiClock, FiMonitor, FiMapPin, FiGlobe } from "react-icons/fi";
import { formatDate } from "../../utils/formatters";

const LoginHistoryTable = ({ history = [] }) => {
  return (
    <div className="bg-[#121326] border border-white/10 p-6 rounded-2xl shadow-xl space-y-4 font-sans">
      <div className="flex items-center justify-between border-b border-white/10 pb-4">
        <div>
          <h3 className="text-base font-bold font-display text-white flex items-center gap-2">
            <FiClock className="text-pink-500" /> Login History Log
          </h3>
          <p className="text-xs text-slate-400 mt-0.5">
            Recent authentication events and device access history for your account.
          </p>
        </div>
        <span className="text-xs text-slate-400 font-medium">{history.length} records</span>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left text-xs border-collapse">
          <thead>
            <tr className="border-b border-white/10 text-slate-400 uppercase tracking-wider font-semibold">
              <th className="py-3 px-3">Device & Browser</th>
              <th className="py-3 px-3">IP Address</th>
              <th className="py-3 px-3">Location</th>
              <th className="py-3 px-3">Timestamp</th>
              <th className="py-3 px-3 text-right">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/10 text-slate-200">
            {history.length === 0 ? (
              <tr>
                <td colSpan={5} className="py-8 text-center text-slate-400 italic">
                  No login history recorded yet.
                </td>
              </tr>
            ) : (
              history.map((log, idx) => (
                <tr key={log._id || idx} className="hover:bg-white/5 transition-colors">
                  <td className="py-3.5 px-3 font-medium text-white flex items-center gap-2">
                    <FiMonitor className="text-pink-500 shrink-0" size={14} />
                    <span>{log.device || log.browser || "Desktop Browser"}</span>
                  </td>
                  <td className="py-3.5 px-3 font-mono text-slate-400">
                    <span className="flex items-center gap-1">
                      <FiGlobe size={12} className="text-slate-400" />
                      {log.ip || "127.0.0.1"}
                    </span>
                  </td>
                  <td className="py-3.5 px-3 text-slate-400">
                    <span className="flex items-center gap-1">
                      <FiMapPin size={12} className="text-slate-400" />
                      {log.location || "Local Location"}
                    </span>
                  </td>
                  <td className="py-3.5 px-3 text-slate-400">
                    {log.timestamp ? formatDate(log.timestamp) : "Just Now"}
                  </td>
                  <td className="py-3.5 px-3 text-right">
                    <span
                      className={`inline-block px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider rounded-md ${
                        log.status === "Failed"
                          ? "bg-rose-500/20 text-rose-400 border border-rose-500/30"
                          : "bg-emerald-500/20 text-emerald-400 border border-emerald-500/30"
                      }`}
                    >
                      {log.status || "Success"}
                    </span>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default LoginHistoryTable;
