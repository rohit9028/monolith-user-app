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
    <div className="bg-white border border-line p-6 space-y-6 shadow-sm font-sans">
      {/* Header Info */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-line pb-5">
        <div className="space-y-1">
          <div className="flex items-center gap-3">
            <h2 className="text-2xl font-bold font-display tracking-tight text-ink">{fullName}</h2>
            {user.role && (
              <span className="px-3 py-1 text-[10px] uppercase font-semibold tracking-widest bg-ink text-white">
                {user.role}
              </span>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-3 text-xs text-muted">
            {user.username && (
              <span className="text-ink font-semibold">@{user.username}</span>
            )}

            <div className="flex items-center gap-1.5 text-ink">
              <span>{user.email}</span>
              {user.isVerified !== false && (
                <span
                  className="flex items-center gap-1 text-emerald-600 font-semibold"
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
          <div className="flex items-center gap-2 text-xs text-ink bg-paper px-3 py-1.5 border border-line font-medium">
            <FiMapPin className="text-ink shrink-0" size={14} />
            <span>
              {[user.city, user.state, user.country].filter(Boolean).join(", ")}
            </span>
          </div>
        )}
      </div>

      {/* Profile Completion Bar */}
      <div className="space-y-2">
        <div className="flex justify-between items-center text-xs font-semibold">
          <span className="text-ink flex items-center gap-1.5">
            <FiUser className="text-ink" size={14} /> Profile Completion
          </span>
          <span className="text-ink font-bold font-mono">{completion}%</span>
        </div>

        <div className="w-full h-2.5 bg-paper overflow-hidden border border-line">
          <div
            className="h-full bg-ink transition-all duration-500"
            style={{ width: `${completion}%` }}
          />
        </div>

        {completion < 100 && (
          <p className="text-[11px] text-muted italic">
            Complete all profile details (Bio, DOB, Address, Avatar) for 100% completion.
          </p>
        )}
      </div>

      {/* Timestamps */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-3 border-t border-line text-xs text-muted">
        <div className="flex items-center gap-2">
          <FiCalendar className="text-muted" size={14} />
          <span>Member Since:</span>
          <strong className="text-ink font-semibold">
            {user.createdAt ? formatDate(user.createdAt) : "N/A"}
          </strong>
        </div>

        <div className="flex items-center gap-2">
          <FiClock className="text-muted" size={14} />
          <span>Last Updated:</span>
          <strong className="text-ink font-semibold">
            {user.updatedAt ? formatDate(user.updatedAt) : "N/A"}
          </strong>
        </div>
      </div>
    </div>
  );
};

export default ProfileCard;
