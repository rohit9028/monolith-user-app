import { FiActivity, FiClock, FiUserCheck, FiSliders, FiShield } from "react-icons/fi";

const ActivityLogsTimeline = ({ logs = [] }) => {
  return (
    <div className="bg-white border border-line p-6 shadow-sm space-y-5 font-sans">
      <div className="border-b border-line pb-4">
        <h3 className="text-lg font-bold font-display text-ink tracking-tight flex items-center gap-2">
          <FiActivity className="text-ink" /> Real-time System Audit Activity Timeline
        </h3>
        <p className="text-xs text-muted mt-0.5">
          Audit trail of admin log-ins, security configuration updates, and RBAC role modifications.
        </p>
      </div>

      <div className="space-y-3 max-h-96 overflow-y-auto pr-2">
        {logs.length === 0 ? (
          <div className="py-8 text-center text-muted text-xs">No activity logs recorded.</div>
        ) : (
          logs.map((log) => (
            <div
              key={log._id}
              className="p-3.5 bg-paper border border-line flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs"
            >
              <div className="flex items-center gap-3">
                <div className="p-2 bg-white border border-line text-ink">
                  {log.category === "AUTH" ? (
                    <FiUserCheck size={14} />
                  ) : log.category === "ROLE" ? (
                    <FiShield size={14} />
                  ) : (
                    <FiSliders size={14} />
                  )}
                </div>
                <div>
                  <span className="font-bold text-ink font-mono uppercase text-[10px] bg-white border border-line px-1.5 py-0.5 mr-2">
                    {log.action}
                  </span>
                  <span className="text-ink font-semibold">{log.details}</span>
                  <p className="text-[11px] text-muted font-mono mt-0.5">
                    User: {log.user?.name || "System Admin"} ({log.user?.email || "admin@monolith.com"}) • IP: {log.ip || "127.0.0.1"}
                  </p>
                </div>
              </div>

              <span className="text-[11px] text-muted font-mono shrink-0 flex items-center gap-1">
                <FiClock size={12} /> {new Date(log.createdAt).toLocaleString()}
              </span>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default ActivityLogsTimeline;
