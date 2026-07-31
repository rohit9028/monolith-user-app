import { FiShoppingBag, FiHeart, FiShield, FiTag, FiInfo, FiTrash2, FiCheck } from "react-icons/fi";
import { formatDate } from "../../utils/formatters";

const typeIcons = {
  order: FiShoppingBag,
  wishlist: FiHeart,
  security: FiShield,
  coupon: FiTag,
  payment: FiTag,
  system: FiInfo,
};

const NotificationCard = ({ notification, onMarkRead, onDelete }) => {
  const Icon = typeIcons[notification.type] || FiInfo;
  const isUnread = !notification.isRead;

  return (
    <div
      className={`p-4 rounded-xl border transition-all duration-200 flex items-start justify-between gap-4 ${
        isUnread
          ? "bg-slate-900 border-violet-500/40 shadow-sm shadow-purple-950/20"
          : "bg-slate-900/40 border-slate-800/80 hover:border-slate-700"
      }`}
    >
      <div className="flex items-start gap-3.5">
        <div
          className={`p-2.5 rounded-xl shrink-0 ${
            notification.type === "security"
              ? "bg-rose-500/10 text-rose-400 border border-rose-500/20"
              : notification.type === "wishlist"
              ? "bg-purple-500/10 text-purple-400 border border-purple-500/20"
              : "bg-violet-500/10 text-violet-400 border border-violet-500/20"
          }`}
        >
          <Icon size={18} />
        </div>

        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <h4 className="text-xs font-bold text-white leading-tight">{notification.title}</h4>
            {isUnread && (
              <span className="w-2 h-2 rounded-full bg-violet-500 shadow-sm shadow-purple-500/50" />
            )}
          </div>
          <p className="text-xs text-slate-300 leading-relaxed">{notification.message}</p>
          <span className="text-[10px] text-slate-500 block pt-1">
            {notification.createdAt ? formatDate(notification.createdAt) : "Just now"}
          </span>
        </div>
      </div>

      <div className="flex items-center gap-1 shrink-0">
        {isUnread && onMarkRead && (
          <button
            type="button"
            onClick={() => onMarkRead(notification._id)}
            className="p-1.5 rounded-lg text-slate-400 hover:text-emerald-400 hover:bg-emerald-500/10 transition-colors"
            title="Mark as read"
          >
            <FiCheck size={14} />
          </button>
        )}
        {onDelete && (
          <button
            type="button"
            onClick={() => onDelete(notification._id)}
            className="p-1.5 rounded-lg text-slate-500 hover:text-rose-400 hover:bg-rose-500/10 transition-colors"
            title="Delete notification"
          >
            <FiTrash2 size={14} />
          </button>
        )}
      </div>
    </div>
  );
};

export default NotificationCard;
