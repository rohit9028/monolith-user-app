import { useState, useMemo } from "react";
import { FiSearch, FiCheckSquare, FiTrash2, FiBellOff } from "react-icons/fi";
import NotificationCard from "./NotificationCard";
import EmptyState from "../common/EmptyState";

const NotificationHistoryList = ({
  notifications = [],
  unreadCount = 0,
  onMarkRead,
  onMarkAllRead,
  onDelete,
  onClearAll,
}) => {
  const [searchQuery, setSearchQuery] = useState("");
  const [typeFilter, setTypeFilter] = useState("all");
  const [readFilter, setReadFilter] = useState("all"); // "all" | "unread" | "read"

  const filteredNotifications = useMemo(() => {
    return notifications.filter((item) => {
      // Type filter
      if (typeFilter !== "all" && item.type !== typeFilter) {
        return false;
      }
      // Read filter
      if (readFilter === "unread" && item.isRead) return false;
      if (readFilter === "read" && !item.isRead) return false;
      // Search
      if (searchQuery.trim()) {
        const query = searchQuery.toLowerCase();
        return item.title.toLowerCase().includes(query) || item.message.toLowerCase().includes(query);
      }
      return true;
    });
  }, [notifications, typeFilter, readFilter, searchQuery]);

  return (
    <div className="space-y-4">
      {/* Top Toolbar */}
      <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4 bg-slate-900/60 border border-slate-800 p-4 rounded-2xl backdrop-blur-md">
        {/* Search */}
        <div className="relative flex-1 max-w-md">
          <input
            type="text"
            placeholder="Search notification title or content..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-9 pr-4 py-2 rounded-xl bg-slate-950/80 border border-slate-800 text-white text-xs placeholder:text-slate-500 focus:outline-none focus:border-violet-500"
          />
          <FiSearch className="absolute left-3 top-2.5 text-slate-500" size={14} />
        </div>

        {/* Filters & Actions */}
        <div className="flex flex-wrap items-center gap-2">
          {/* Category Dropdown */}
          <select
            value={typeFilter}
            onChange={(e) => setTypeFilter(e.target.value)}
            className="px-3 py-2 rounded-xl bg-slate-950/80 border border-slate-800 text-slate-300 text-xs focus:outline-none"
          >
            <option value="all">All Categories</option>
            <option value="order">Orders</option>
            <option value="wishlist">Wishlist & Price</option>
            <option value="security">Security Alerts</option>
            <option value="coupon">Coupons & Offers</option>
            <option value="system">System Updates</option>
          </select>

          {/* Read Status Tabs */}
          <div className="flex items-center gap-1 bg-slate-950/80 border border-slate-800 p-1 rounded-xl">
            <button
              onClick={() => setReadFilter("all")}
              className={`px-2.5 py-1 rounded-lg text-xs font-semibold transition-all ${
                readFilter === "all" ? "bg-violet-600 text-white" : "text-slate-400 hover:text-white"
              }`}
            >
              All ({notifications.length})
            </button>
            <button
              onClick={() => setReadFilter("unread")}
              className={`px-2.5 py-1 rounded-lg text-xs font-semibold transition-all ${
                readFilter === "unread" ? "bg-violet-600 text-white" : "text-slate-400 hover:text-white"
              }`}
            >
              Unread ({unreadCount})
            </button>
          </div>

          {/* Actions */}
          {unreadCount > 0 && onMarkAllRead && (
            <button
              onClick={onMarkAllRead}
              className="flex items-center gap-1 px-3 py-2 rounded-xl border border-violet-500/30 text-violet-400 hover:bg-violet-500/10 text-xs font-semibold transition-all"
            >
              <FiCheckSquare size={13} /> Mark All Read
            </button>
          )}

          {notifications.length > 0 && onClearAll && (
            <button
              onClick={onClearAll}
              className="flex items-center gap-1 px-3 py-2 rounded-xl border border-slate-800 text-slate-400 hover:text-rose-400 hover:border-rose-500/30 text-xs font-semibold transition-all"
            >
              <FiTrash2 size={13} /> Clear All
            </button>
          )}
        </div>
      </div>

      {/* Notifications List */}
      {filteredNotifications.length === 0 ? (
        <EmptyState
          icon={FiBellOff}
          title="No notifications found"
          description="Your notification inbox is clean and up to date."
        />
      ) : (
        <div className="space-y-3">
          {filteredNotifications.map((notification) => (
            <NotificationCard
              key={notification._id}
              notification={notification}
              onMarkRead={onMarkRead}
              onDelete={onDelete}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default NotificationHistoryList;
