import { FiClock, FiMonitor, FiMapPin, FiGlobe } from "react-icons/fi";
import { formatDate } from "../../utils/formatters";

const LoginHistoryTable = ({ history = [] }) => {
  return (
    <div className="bg-white border border-line p-6 shadow-sm space-y-4 font-sans">
      <div className="flex items-center justify-between border-b border-line pb-4">
        <div>
          <h3 className="text-base font-bold font-display text-ink flex items-center gap-2">
            <FiClock className="text-ink" /> Login History Log
          </h3>
          <p className="text-xs text-muted mt-0.5">
            Recent authentication events and device access history for your account.
          </p>
        </div>
        <span className="text-xs text-muted font-medium">{history.length} records</span>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left text-xs border-collapse">
          <thead>
            <tr className="border-b border-line text-muted uppercase tracking-wider font-semibold">
              <th className="py-3 px-3">Device & Browser</th>
              <th className="py-3 px-3">IP Address</th>
              <th className="py-3 px-3">Location</th>
              <th className="py-3 px-3">Timestamp</th>
              <th className="py-3 px-3 text-right">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-line text-ink">
            {history.length === 0 ? (
              <tr>
                <td colSpan={5} className="py-8 text-center text-muted italic">
                  No login history recorded yet.
                </td>
              </tr>
            ) : (
              history.map((log, idx) => (
                <tr key={log._id || idx} className="hover:bg-paper transition-colors">
                  <td className="py-3.5 px-3 font-medium text-ink flex items-center gap-2">
                    <FiMonitor className="text-ink shrink-0" size={14} />
                    <span>{log.device || log.browser || "Desktop Browser"}</span>
                  </td>
                  <td className="py-3.5 px-3 font-mono text-muted">
                    <span className="flex items-center gap-1">
                      <FiGlobe size={12} className="text-muted" />
                      {log.ip || "127.0.0.1"}
                    </span>
                  </td>
                  <td className="py-3.5 px-3 text-muted">
                    <span className="flex items-center gap-1">
                      <FiMapPin size={12} className="text-muted" />
                      {log.location || "Local Location"}
                    </span>
                  </td>
                  <td className="py-3.5 px-3 text-muted">
                    {log.timestamp ? formatDate(log.timestamp) : "Just Now"}
                  </td>
                  <td className="py-3.5 px-3 text-right">
                    <span
                      className={`inline-block px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider ${
                        log.status === "Failed"
                          ? "bg-rose-100 text-rose-800 border border-rose-300"
                          : "bg-emerald-100 text-emerald-800 border border-emerald-300"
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
