import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FiZap, FiClock } from "react-icons/fi";

/**
 * FlashSaleCountdown
 * Uses serverTime from API as reference point to avoid client clock drift.
 * Shows: "Starts In", "Ends In", or "SALE ENDED"
 */
const FlashSaleCountdown = ({
  startDate,
  endDate,
  serverTime,
  className = "",
  compact = false,
}) => {
  const computeTimeLeft = useCallback(() => {
    const now = new Date();
    // Offset between server time and client time when component first loaded
    const serverMs = serverTime ? new Date(serverTime).getTime() : now.getTime();
    const clientMs = now.getTime();
    const drift = clientMs - serverMs; // how much ahead/behind client is

    const adjustedNow = new Date(now.getTime() - drift);
    const start = new Date(startDate);
    const end = new Date(endDate);

    if (adjustedNow < start) {
      // Sale hasn't started
      const diff = start - adjustedNow;
      return { phase: "upcoming", diff };
    }
    if (adjustedNow >= start && adjustedNow < end) {
      // Sale is active
      const diff = end - adjustedNow;
      return { phase: "active", diff };
    }
    return { phase: "ended", diff: 0 };
  }, [startDate, endDate, serverTime]);

  const [timeLeft, setTimeLeft] = useState(computeTimeLeft);

  useEffect(() => {
    const interval = setInterval(() => {
      setTimeLeft(computeTimeLeft());
    }, 1000);
    return () => clearInterval(interval);
  }, [computeTimeLeft]);

  const formatUnit = (ms) => {
    const totalSeconds = Math.max(0, Math.floor(ms / 1000));
    const hh = Math.floor(totalSeconds / 3600);
    const mm = Math.floor((totalSeconds % 3600) / 60);
    const ss = totalSeconds % 60;
    return {
      hh: String(hh).padStart(2, "0"),
      mm: String(mm).padStart(2, "0"),
      ss: String(ss).padStart(2, "0"),
    };
  };

  const { hh, mm, ss } = formatUnit(timeLeft.diff);

  if (timeLeft.phase === "ended") {
    return (
      <div className={`flex items-center gap-2 ${className}`}>
        <div
          className="flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-bold"
          style={{
            background: "rgba(239,68,68,0.15)",
            border: "1px solid rgba(239,68,68,0.3)",
            color: "#f87171",
          }}
        >
          <FiClock size={14} />
          SALE ENDED
        </div>
      </div>
    );
  }

  const label = timeLeft.phase === "upcoming" ? "STARTS IN" : "ENDS IN";
  const accentColor = timeLeft.phase === "upcoming" ? "#f59e0b" : "#8b5cf6";
  const bgColor =
    timeLeft.phase === "upcoming" ? "rgba(245,158,11,0.1)" : "rgba(139,92,246,0.1)";
  const borderColor =
    timeLeft.phase === "upcoming" ? "rgba(245,158,11,0.25)" : "rgba(139,92,246,0.3)";

  if (compact) {
    return (
      <div
        className={`flex items-center gap-2 px-3 py-1.5 rounded-lg ${className}`}
        style={{ background: bgColor, border: `1px solid ${borderColor}` }}
      >
        <FiZap size={12} style={{ color: accentColor }} />
        <span className="text-xs font-bold" style={{ color: accentColor }}>
          {label}
        </span>
        <span className="text-xs font-mono font-black" style={{ color: "#f1f5f9" }}>
          {hh}:{mm}:{ss}
        </span>
      </div>
    );
  }

  const TimeBlock = ({ value, label: blockLabel }) => (
    <div className="flex flex-col items-center">
      <AnimatePresence mode="popLayout">
        <motion.div
          key={value}
          initial={{ y: -10, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 10, opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="flex items-center justify-center rounded-xl text-2xl md:text-4xl font-black font-mono min-w-[64px] md:min-w-[80px] py-3 md:py-4"
          style={{
            background: "rgba(139,92,246,0.12)",
            border: "1px solid rgba(139,92,246,0.25)",
            color: "#f1f5f9",
            textShadow: "0 0 20px rgba(139,92,246,0.5)",
          }}
        >
          {value}
        </motion.div>
      </AnimatePresence>
      <span
        className="text-[10px] uppercase tracking-widest mt-1.5 font-semibold"
        style={{ color: "rgba(255,255,255,0.4)" }}
      >
        {blockLabel}
      </span>
    </div>
  );

  const Colon = () => (
    <div
      className="text-xl md:text-3xl font-black pb-4 select-none"
      style={{ color: accentColor }}
    >
      :
    </div>
  );

  return (
    <div className={`flex flex-col items-center gap-3 ${className}`}>
      <div className="flex items-center gap-1.5">
        <FiZap size={14} style={{ color: accentColor }} />
        <span
          className="text-xs uppercase tracking-widest font-bold"
          style={{ color: accentColor }}
        >
          {label}
        </span>
      </div>
      <div className="flex items-end gap-2 md:gap-3">
        <TimeBlock value={hh} label="Hours" />
        <Colon />
        <TimeBlock value={mm} label="Mins" />
        <Colon />
        <TimeBlock value={ss} label="Secs" />
      </div>
    </div>
  );
};

export default FlashSaleCountdown;
