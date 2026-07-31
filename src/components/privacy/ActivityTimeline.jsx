import { FiMonitor, FiSmartphone, FiClock, FiMapPin, FiShield } from "react-icons/fi";
import { formatDate } from "../../utils/formatters";

const ActivityTimeline = ({ activity }) => {
  const loginHistory = activity?.loginHistory || [];
  const activeSessions = activity?.activeSessions || [];

  return (
    <div className="space-y-6">
      {/* Active Sessions */}
      <div>
        <h4 className="label-caps mb-3 flex items-center gap-1.5">
          <FiShield className="text-ink" /> Active Signed-in Device Sessions
        </h4>
        <div className="space-y-2.5">
          {activeSessions.map((sess, idx) => (
            <div
              key={sess.id || idx}
              className="p-4 bg-paper border border-line flex items-center justify-between gap-4"
            >
              <div className="flex items-center gap-3">
                <div className="p-2 bg-ink text-white">
                  {sess.device?.includes("iPhone") ? <FiSmartphone size={16} /> : <FiMonitor size={16} />}
                </div>
                <div>
                  <h5 className="text-xs font-bold text-ink flex items-center gap-2">
                    {sess.device}
                    {sess.isCurrent && (
                      <span className="text-[10px] bg-ink text-white px-2 py-0.5 font-bold uppercase tracking-wider">
                        Current Session
                      </span>
                    )}
                  </h5>
                  <p className="text-[11px] text-muted flex items-center gap-2 mt-0.5">
                    <span>IP: {sess.ip}</span>
                    <span>•</span>
                    <span className="flex items-center gap-0.5"><FiMapPin size={10} /> {sess.location}</span>
                  </p>
                </div>
              </div>

              <span className="text-[11px] text-muted font-medium shrink-0">{sess.lastActive || "Active"}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Login History */}
      <div>
        <h4 className="label-caps mb-3 flex items-center gap-1.5">
          <FiClock className="text-ink" /> Recent Security & Sign-in Events
        </h4>
        <div className="space-y-2.5">
          {loginHistory.map((item, idx) => (
            <div key={idx} className="p-3 bg-paper border border-line flex items-center justify-between text-xs">
              <div className="flex items-center gap-2.5">
                <div className="w-2 h-2 rounded-full bg-ink" />
                <div>
                  <span className="font-semibold text-ink block">{item.device}</span>
                  <span className="text-[10px] text-muted">IP: {item.ip} — {item.location}</span>
                </div>
              </div>
              <span className="text-muted text-[11px]">{item.timestamp ? formatDate(item.timestamp) : "Recent"}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ActivityTimeline;
