import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { useNotifications } from "../../hooks/useNotifications";
import { FiBell, FiTrash2, FiCheck, FiInbox } from "react-icons/fi";
import { useClickOutside } from "../../hooks/useClickOutside";
import { classNames, formatDate } from "../../utils/formatters";

const PRIORITY_COLORS = {
  low: "#64748b",
  medium: "#3b82f6",
  high: "#f59e0b",
  critical: "#ef4444",
};

export const NotificationBell = () => {
  const {
    notifications,
    unreadCount,
    getNotifications,
    markRead,
    markAllRead,
    deleteNotification,
  } = useNotifications();

  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef(null);

  useClickOutside(dropdownRef, () => setIsOpen(false), isOpen);

  useEffect(() => {
    if (isOpen) {
      getNotifications({ page: 1, limit: 5 });
    }
  }, [isOpen, getNotifications]);

  const handleMarkRead = (e, id) => {
    e.stopPropagation();
    e.preventDefault();
    markRead(id);
  };

  const handleDelete = (e, id) => {
    e.stopPropagation();
    e.preventDefault();
    deleteNotification(id);
  };

  return (
    <div ref={dropdownRef} className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        aria-label="Toggle notifications dropdown"
        className={classNames(
          "relative p-2.5 transition-colors flex items-center justify-center rounded-lg",
          isOpen
            ? "bg-purple-500/15 text-purple-400"
            : "text-white/50 hover:text-purple-400 hover:bg-white/5"
        )}
      >
        <FiBell size={18} />
        {unreadCount > 0 && (
          <span
            className="absolute top-1 right-1 h-4 w-4 rounded-full text-white text-[9px] font-bold flex items-center justify-center"
            style={{ background: "linear-gradient(135deg, #8b5cf6, #6d28d9)", boxShadow: "0 0 8px rgba(139,92,246,0.6)" }}
          >
            {unreadCount > 9 ? "9+" : unreadCount}
          </span>
        )}
      </button>

      {isOpen && (
        <div
          className="absolute right-0 mt-2 w-80 py-2 z-40"
          style={{
            background: "rgba(18, 18, 42, 0.97)",
            backdropFilter: "blur(20px)",
            border: "1px solid rgba(139, 92, 246, 0.2)",
            borderRadius: "16px",
            boxShadow: "0 20px 60px rgba(0,0,0,0.6)",
          }}
        >
          {/* Header */}
          <div
            className="flex justify-between items-center px-4 py-2"
            style={{ borderBottom: "1px solid rgba(255,255,255,0.08)" }}
          >
            <span className="font-bold text-xs uppercase" style={{ color: "#a78bfa" }}>
              Notifications
            </span>
            {unreadCount > 0 && (
              <button
                onClick={() => markAllRead()}
                className="text-[10px] font-extrabold flex items-center gap-0.5 uppercase transition-colors"
                style={{ color: "rgba(139,92,246,0.8)" }}
                onMouseEnter={(e) => { e.currentTarget.style.color = "#a78bfa"; }}
                onMouseLeave={(e) => { e.currentTarget.style.color = "rgba(139,92,246,0.8)"; }}
              >
                <FiCheck size={10} /> Mark all read
              </button>
            )}
          </div>

          {/* List */}
          <div className="max-h-72 overflow-y-auto">
            {notifications.length === 0 ? (
              <div className="py-10 text-center space-y-2 flex flex-col items-center">
                <FiInbox size={24} style={{ color: "rgba(255,255,255,0.2)" }} />
                <p className="text-xs" style={{ color: "rgba(255,255,255,0.35)" }}>Your inbox is clear</p>
              </div>
            ) : (
              notifications.slice(0, 5).map((n) => (
                <div
                  key={n._id}
                  className="p-3.5 space-y-1.5 relative group transition-colors"
                  style={{
                    background: !n.isRead ? "rgba(139,92,246,0.06)" : "transparent",
                    borderBottom: "1px solid rgba(255,255,255,0.05)",
                  }}
                  onMouseEnter={(e) => { e.currentTarget.style.background = "rgba(139,92,246,0.10)"; }}
                  onMouseLeave={(e) => { e.currentTarget.style.background = !n.isRead ? "rgba(139,92,246,0.06)" : "transparent"; }}
                >
                  <div className="flex justify-between items-start gap-2">
                    <div className="flex gap-1.5 items-center">
                      <span
                        className="h-1.5 w-1.5 rounded-full shrink-0"
                        style={{ background: PRIORITY_COLORS[n.priority] || "#8b5cf6" }}
                        title={`Priority: ${n.priority}`}
                      />
                      <span
                        className="text-xs leading-none"
                        style={{
                          color: n.isRead ? "rgba(255,255,255,0.55)" : "#f1f5f9",
                          fontWeight: n.isRead ? 600 : 700,
                        }}
                      >
                        {n.title}
                      </span>
                    </div>
                    <span className="text-[9px] whitespace-nowrap" style={{ color: "rgba(255,255,255,0.3)" }}>
                      {formatDate(n.createdAt)}
                    </span>
                  </div>

                  <p className="text-[11px] leading-normal line-clamp-2" style={{ color: "rgba(255,255,255,0.4)" }}>
                    {n.message}
                  </p>

                  <div className="flex items-center gap-2 pt-1">
                    {!n.isRead && (
                      <button
                        onClick={(e) => handleMarkRead(e, n._id)}
                        className="text-[9px] font-bold uppercase flex items-center gap-0.5 transition-colors"
                        style={{ color: "rgba(139,92,246,0.7)" }}
                        onMouseEnter={(e) => { e.currentTarget.style.color = "#a78bfa"; }}
                        onMouseLeave={(e) => { e.currentTarget.style.color = "rgba(139,92,246,0.7)"; }}
                      >
                        <FiCheck size={10} /> Mark Read
                      </button>
                    )}
                    <button
                      onClick={(e) => handleDelete(e, n._id)}
                      className="text-[9px] font-bold uppercase flex items-center gap-0.5 ml-auto opacity-0 group-hover:opacity-100 transition-opacity"
                      style={{ color: "rgba(248,113,113,0.7)" }}
                      onMouseEnter={(e) => { e.currentTarget.style.color = "#f87171"; }}
                      onMouseLeave={(e) => { e.currentTarget.style.color = "rgba(248,113,113,0.7)"; }}
                    >
                      <FiTrash2 size={10} /> Delete
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>

          {/* Footer */}
          <div className="pt-2 text-center" style={{ borderTop: "1px solid rgba(255,255,255,0.08)" }}>
            <Link
              to="/notifications"
              onClick={() => setIsOpen(false)}
              className="block text-xs font-bold uppercase tracking-wider py-1.5 transition-colors"
              style={{ color: "rgba(139,92,246,0.8)" }}
              onMouseEnter={(e) => { e.currentTarget.style.color = "#a78bfa"; }}
              onMouseLeave={(e) => { e.currentTarget.style.color = "rgba(139,92,246,0.8)"; }}
            >
              View All Notifications
            </Link>
          </div>
        </div>
      )}
    </div>
  );
};

export default NotificationBell;
