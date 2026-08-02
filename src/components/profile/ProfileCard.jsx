import { FiCheckCircle, FiMapPin, FiCalendar, FiClock, FiUser } from "react-icons/fi";
import { formatDate } from "../../utils/formatters";

const ProfileCard = ({ user }) => {
  if (!user) return null;

  const completion = user.profileCompletion ?? 50;
  const fullName =
    user.firstName || user.lastName
      ? `${user.firstName || ""} ${user.lastName || ""}`.trim()
      : user.name || "Valued Customer";

  return (
    <div className="bg-[#121326] border border-white/10 p-6 rounded-2xl space-y-6 shadow-xl font-sans">
      {/* Header Info */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-white/10 pb-5">
        <div className="space-y-1">
          <div className="flex items-center gap-3">
            <h2 className="text-2xl font-bold font-display tracking-tight text-white">{fullName}</h2>
            {user.role && (
              <span className="px-3 py-1 text-[10px] uppercase font-bold tracking-widest bg-pink-500/20 text-pink-400 border border-pink-500/30 rounded-md">
                {user.role}
              </span>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-3 text-xs text-slate-400">
            {user.username && (
              <span className="text-white font-semibold">@{user.username}</span>
            )}

            <div className="flex items-center gap-1.5 text-slate-200">
              <span>{user.email}</span>
              {user.isVerified !== false && (
                <span
                  className="flex items-center gap-1 text-emerald-400 font-semibold"
                  title="Email Verified Account"
                >
                  <FiCheckCircle size={14} />
                  <span>Verified</span>
                </span>
              )}
            </div>
          </div>
        </div>

        {(user.city || user.country) && (
          <div className="flex items-center gap-2 text-xs text-slate-200 bg-[#171833] px-3 py-1.5 rounded-xl border border-white/10 font-medium">
            <FiMapPin className="text-pink-500 shrink-0" size={14} />
            <span>
              {[user.city, user.state, user.country].filter(Boolean).join(", ")}
            </span>
          </div>
        )}
      </div>

      {/* Profile Completion Bar */}
      <div className="space-y-2">
        <div className="flex justify-between items-center text-xs font-semibold">
          <span className="text-white flex items-center gap-1.5">
            <FiUser className="text-pink-500" size={14} /> Profile Completion
          </span>
          <span className="text-white font-bold font-mono">{completion}%</span>
        </div>

        <div className="w-full h-2.5 bg-white/10 rounded-full overflow-hidden border border-white/10">
          <div
            className="h-full bg-gradient-to-r from-pink-500 to-purple-600 rounded-full transition-all duration-500"
            style={{ width: `${completion}%` }}
          />
        </div>

        {completion < 100 && (
          <p className="text-[11px] text-slate-400 italic">
            Complete all profile details (Bio, DOB, Address, Avatar) for 100% completion.
          </p>
        )}
      </div>

      {/* Timestamps */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-3 border-t border-white/10 text-xs text-slate-400">
        <div className="flex items-center gap-2">
          <FiCalendar className="text-slate-400" size={14} />
          <span>Member Since:</span>
          <strong className="text-white font-semibold">
            {user.createdAt ? formatDate(user.createdAt) : "N/A"}
          </strong>
        </div>

        <div className="flex items-center gap-2">
          <FiClock className="text-slate-400" size={14} />
          <span>Last Updated:</span>
          <strong className="text-white font-semibold">
            {user.updatedAt ? formatDate(user.updatedAt) : "N/A"}
          </strong>
        </div>
      </div>
    </div>
  );
};

export default ProfileCard;
