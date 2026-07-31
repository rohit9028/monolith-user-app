import { FiMonitor, FiLogOut, FiGlobe } from "react-icons/fi";

const ActiveSessionsTable = ({ sessions = [], onLogoutSession }) => {
  return (
    <div className="bg-white border border-line p-6 shadow-sm space-y-5 font-sans">
      <div className="border-b border-line pb-4">
        <h3 className="text-lg font-bold font-display text-ink tracking-tight flex items-center gap-2">
          <FiMonitor className="text-ink" /> Active User Device & Session Inspector
        </h3>
        <p className="text-xs text-muted mt-0.5">
          View active logged-in device sessions with IP address, browser details, and force logout capability.
        </p>
      </div>

      <div className="overflow-x-auto border border-line">
        <table className="w-full text-left border-collapse text-xs">
          <thead>
            <tr className="bg-paper border-b border-line text-ink font-bold uppercase tracking-wider text-[11px]">
              <th className="py-3 px-4">User</th>
              <th className="py-3 px-4">Device & Browser</th>
              <th className="py-3 px-4">IP & Location</th>
              <th className="py-3 px-4">Last Active</th>
              <th className="py-3 px-4 text-right">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-line">
            {sessions.length === 0 ? (
              <tr>
                <td colSpan={5} className="py-8 text-center text-muted">
                  No active session tokens found.
                </td>
              </tr>
            ) : (
              sessions.map((s) => (
                <tr key={s.sessionId} className="hover:bg-paper/60 transition-colors">
                  <td className="py-3 px-4 font-bold text-ink font-display">
                    {s.userName}
                    <span className="block text-[10px] text-muted font-mono font-normal">{s.userEmail} ({s.userRole})</span>
                  </td>
                  <td className="py-3 px-4 text-ink font-medium">
                    <span className="flex items-center gap-1.5">
                      <FiMonitor size={13} /> {s.device} — {s.browser}
                    </span>
                  </td>
                  <td className="py-3 px-4 text-muted font-mono">
                    <span className="flex items-center gap-1">
                      <FiGlobe size={12} /> {s.ip} ({s.location})
                    </span>
                  </td>
                  <td className="py-3 px-4 text-muted font-mono">
                    {new Date(s.lastActive || Date.now()).toLocaleTimeString()}
                  </td>
                  <td className="py-3 px-4 text-right">
                    <button
                      type="button"
                      onClick={() => onLogoutSession(s.sessionId)}
                      className="btn-outline text-[11px] py-1 px-3 text-rose-600 border-rose-200 hover:bg-rose-50"
                    >
                      <FiLogOut size={12} /> Terminate
                    </button>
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

export default ActiveSessionsTable;
