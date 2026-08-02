import { FiSmartphone, FiLogOut, FiCheckCircle } from "react-icons/fi";
import { formatDate } from "../../utils/formatters";

const ActiveSessionsCard = ({ sessions = [], onLogoutAll }) => {
  const handleLogoutAll = () => {
    if (window.confirm("Are you sure you want to log out from all active devices? You will need to log in again.")) {
      onLogoutAll();
    }
  };

  return (
    <div className="bg-[#121326] border border-white/10 p-6 rounded-2xl shadow-xl space-y-5 font-sans">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-white/10 pb-4">
        <div>
          <h3 className="text-base font-bold font-display text-white flex items-center gap-2">
            <FiSmartphone className="text-pink-500" /> Active Sessions & Devices
          </h3>
          <p className="text-xs text-slate-400 mt-0.5">
            Devices where your account is currently signed in.
          </p>
        </div>

        <button
          type="button"
          onClick={handleLogoutAll}
          className="flex items-center gap-1.5 px-3.5 py-2 text-rose-400 border border-rose-500/30 hover:bg-rose-500/10 rounded-xl text-xs font-semibold transition-colors"
        >
          <FiLogOut size={14} /> Logout All Devices
        </button>
      </div>

      <div className="space-y-3">
        {sessions.length === 0 ? (
          <div className="p-4 bg-[#171833] border border-white/10 rounded-xl flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="p-2.5 bg-pink-500/20 text-pink-400 rounded-xl border border-pink-500/30">
                <FiSmartphone size={18} />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h4 className="text-xs font-bold text-white">Current Session (This Web Browser)</h4>
                  <span className="flex items-center gap-1 text-[10px] bg-emerald-500/20 text-emerald-400 px-2 py-0.5 font-bold border border-emerald-500/30 rounded-md">
                    <FiCheckCircle size={10} /> Active Now
                  </span>
                </div>
                <p className="text-[11px] text-slate-400 mt-0.5">Chrome / Desktop • 127.0.0.1</p>
              </div>
            </div>
          </div>
        ) : (
          sessions.map((sess, idx) => (
            <div
              key={sess._id || idx}
              className="p-4 bg-[#171833] border border-white/10 rounded-xl flex items-center justify-between hover:border-pink-500/30 transition-colors"
            >
              <div className="flex items-center gap-3">
                <div className="p-2.5 bg-pink-500/20 text-pink-400 rounded-xl border border-pink-500/30">
                  <FiSmartphone size={18} />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <h4 className="text-xs font-bold text-white">{sess.device || "Desktop Browser"}</h4>
                    {sess.isCurrent && (
                      <span className="flex items-center gap-1 text-[10px] bg-emerald-500/20 text-emerald-400 px-2 py-0.5 font-bold border border-emerald-500/30 rounded-md">
                        <FiCheckCircle size={10} /> Current Device
                      </span>
                    )}
                  </div>
                  <p className="text-[11px] text-slate-400 mt-0.5">
                    {sess.browser || "Chrome"} • IP: {sess.ip || "127.0.0.1"} • {sess.location || "Local Location"}
                  </p>
                </div>
              </div>

              <span className="text-[11px] text-slate-400">
                Last Active: {sess.lastActive ? formatDate(sess.lastActive) : "Now"}
              </span>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default ActiveSessionsCard;
