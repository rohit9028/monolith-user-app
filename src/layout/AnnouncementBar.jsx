import React, { useEffect, useState } from "react";
import axios from "axios";

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || import.meta.env.VITE_API_URL || "http://localhost:5000/api";

const AnnouncementBar = () => {
  const [announcement, setAnnouncement] = useState(null);

  useEffect(() => {
    let isMounted = true;
    const fetchActiveAnnouncements = async () => {
      try {
        const response = await axios.get(`${API_BASE_URL}/cms/public/announcements/active`);
        const list = response.data?.data?.announcements || [];
        // Find top bar announcement
        const barAnn = list.find((a) => a.type === "bar" && a.isActive);
        if (barAnn && isMounted) {
          setAnnouncement(barAnn);
        }
      } catch (error) {
        // Silently fallback if backend API is cold starting
      }
    };

    fetchActiveAnnouncements();
    return () => {
      isMounted = false;
    };
  }, []);

  if (!announcement) {
    return (
      <div
        className="text-center text-xs py-2.5 px-4 tracking-wide font-medium relative overflow-hidden"
        style={{
          background: "linear-gradient(90deg, #1a0f2e 0%, #2d1b69 30%, #1e1b4b 60%, #1a0f2e 100%)",
          borderBottom: "1px solid rgba(139,92,246,0.2)",
          color: "rgba(255,255,255,0.8)",
        }}
      >
        {/* Animated shimmer line */}
        <div
          className="absolute inset-0 opacity-30"
          style={{
            background: "linear-gradient(90deg, transparent 0%, rgba(139,92,246,0.3) 50%, transparent 100%)",
            animation: "shimmer 3s linear infinite",
            backgroundSize: "200% 100%",
          }}
        />
        <span className="relative z-10">
          ✨ Free shipping on orders over ₹999 —{" "}
          <span style={{ color: "#a78bfa", fontWeight: 600 }}>SS/26 collection</span> now live.
        </span>
      </div>
    );
  }

  return (
    <div
      style={{
        backgroundColor: announcement.backgroundColor || "#2d1b69",
        color: announcement.textColor || "#FFFFFF",
        borderBottom: "1px solid rgba(139,92,246,0.2)",
      }}
      className="text-center text-xs py-2.5 px-4 tracking-wide font-semibold flex items-center justify-center gap-2"
    >
      <span>
        <b>{announcement.title}:</b> {announcement.message}
      </span>
      {announcement.link && (
        <a
          href={announcement.link}
          target="_blank"
          rel="noopener noreferrer"
          className="underline hover:opacity-80 font-bold ml-1"
        >
          {announcement.buttonText || "Learn More"} &rarr;
        </a>
      )}
    </div>
  );
};

export default AnnouncementBar;
