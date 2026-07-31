import { useState } from "react";
import { FiRadio, FiSend } from "react-icons/fi";
import Input from "../../ui/Input";
import Loader from "../../ui/Loader";

const BroadcastCenterCard = ({ onSendBroadcast, broadcasting }) => {
  const [title, setTitle] = useState("");
  const [message, setMessage] = useState("");
  const [targetAudience, setTargetAudience] = useState("all");
  const [isAnnouncementBanner, setIsAnnouncementBanner] = useState(false);

  const handleSubmitBroadcast = (e) => {
    e.preventDefault();
    if (!title || !message) return;

    onSendBroadcast({
      title,
      message,
      targetAudience,
      isAnnouncementBanner,
    });

    setTitle("");
    setMessage("");
  };

  return (
    <div className="bg-white border border-line p-6 shadow-sm space-y-5 font-sans">
      <div className="border-b border-line pb-4">
        <h3 className="text-lg font-bold font-display text-ink tracking-tight flex items-center gap-2">
          <FiRadio className="text-ink" /> Live Broadcast Announcement Center
        </h3>
        <p className="text-xs text-muted mt-0.5">
          Push real-time Socket.IO notification broadcasts and banner announcements to connected users.
        </p>
      </div>

      <form onSubmit={handleSubmitBroadcast} className="space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="sm:col-span-2">
            <Input
              label="Broadcast Title *"
              placeholder="e.g. Flash Sale Alert! 20% OFF Site-Wide"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              required
            />
          </div>

          <div>
            <label className="label-caps block mb-1.5">Target Audience</label>
            <select
              value={targetAudience}
              onChange={(e) => setTargetAudience(e.target.value)}
              className="input-field"
            >
              <option value="all">All Active Users</option>
              <option value="customers">Customers Only</option>
              <option value="admins">Admins Only</option>
            </select>
          </div>
        </div>

        <div>
          <label className="label-caps block mb-1.5">Broadcast Message Content *</label>
          <textarea
            rows={3}
            placeholder="Type your announcement message here..."
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            required
            className="input-field resize-none"
          />
        </div>

        <label className="flex items-center gap-2 cursor-pointer pt-1 select-none">
          <input
            type="checkbox"
            checked={isAnnouncementBanner}
            onChange={(e) => setIsAnnouncementBanner(e.target.checked)}
            className="w-4 h-4 accent-black"
          />
          <span className="text-xs font-semibold text-ink">Pin as High-Priority Header Announcement Banner</span>
        </label>

        <div className="flex justify-end pt-2">
          <button
            type="submit"
            disabled={broadcasting || !title || !message}
            className="btn-primary text-xs py-2.5 px-6"
          >
            {broadcasting ? <Loader size="sm" /> : <FiSend size={14} />}
            <span>{broadcasting ? "Broadcasting..." : "Broadcast Live Announcement"}</span>
          </button>
        </div>
      </form>
    </div>
  );
};

export default BroadcastCenterCard;
