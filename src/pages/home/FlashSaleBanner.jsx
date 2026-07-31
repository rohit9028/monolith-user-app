import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { useSelector, useDispatch } from "react-redux";
import { fetchActiveFlashSale, selectActiveFlashSale } from "../../redux/slices/flashSaleSlice";

const getTimeLeft = (targetDate) => {
  if (!targetDate) return { h: "00", m: "00", s: "00", isExpired: true };
  const diff = Math.max(0, new Date(targetDate).getTime() - Date.now());
  return {
    h: String(Math.floor(diff / 3600000)).padStart(2, "0"),
    m: String(Math.floor((diff % 3600000) / 60000)).padStart(2, "0"),
    s: String(Math.floor((diff % 60000) / 1000)).padStart(2, "0"),
    isExpired: diff <= 0,
  };
};

const FlashSaleBanner = () => {
  const dispatch = useDispatch();
  const activeSale = useSelector(selectActiveFlashSale);

  useEffect(() => {
    dispatch(fetchActiveFlashSale());
  }, [dispatch]);

  const [time, setTime] = useState(() => getTimeLeft(activeSale?.endDate));

  useEffect(() => {
    if (!activeSale?.endDate) return;

    const timer = setInterval(() => {
      setTime(getTimeLeft(activeSale.endDate));
    }, 1000);

    return () => clearInterval(timer);
  }, [activeSale?.endDate]);

  // Do not render any dummy banner if no active flash sale campaign exists in MongoDB or sale expired
  if (!activeSale || time.isExpired) {
    return null;
  }

  return (
    <section
      className="relative overflow-hidden"
      style={{
        background: "linear-gradient(135deg, #1a0f2e 0%, #12122a 50%, #0f0f1a 100%)",
        borderTop: "1px solid rgba(139,92,246,0.15)",
        borderBottom: "1px solid rgba(139,92,246,0.15)",
      }}
    >
      {/* Ambient glow */}
      <div
        className="absolute left-0 top-1/2 -translate-y-1/2 w-64 h-64 rounded-full pointer-events-none"
        style={{ background: "radial-gradient(circle, rgba(139,92,246,0.15) 0%, transparent 70%)", filter: "blur(30px)" }}
      />
      <div
        className="absolute right-0 top-1/2 -translate-y-1/2 w-64 h-64 rounded-full pointer-events-none"
        style={{ background: "radial-gradient(circle, rgba(99,102,241,0.12) 0%, transparent 70%)", filter: "blur(30px)" }}
      />

      <div className="container-app py-14 flex flex-col sm:flex-row items-center justify-between gap-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <span
            className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest px-3 py-1 rounded-full mb-3"
            style={{ background: "rgba(139,92,246,0.15)", border: "1px solid rgba(139,92,246,0.35)", color: "#a78bfa" }}
          >
            <span className="w-1.5 h-1.5 rounded-full animate-pulse" style={{ background: "#8b5cf6" }} />
            Limited Time Campaign
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold font-display text-white">
            {activeSale.name || "Flash Sale"} —{" "}
            <span style={{ background: "linear-gradient(135deg, #a78bfa, #818cf8)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>
              Live Deals
            </span>
          </h2>
          <p className="mt-2 text-sm text-white/50">
            {activeSale.description || "Ends soon. Grab deals before the clock runs out."}
          </p>
        </motion.div>

        {/* Real Live Countdown */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="flex items-center gap-3"
        >
          {[["Hrs", time.h], ["Min", time.m], ["Sec", time.s]].map(([label, val]) => (
            <div key={label} className="text-center">
              <div
                className="w-16 h-16 flex items-center justify-center text-2xl font-black font-display rounded-xl"
                style={{
                  background: "rgba(139,92,246,0.15)",
                  border: "1px solid rgba(139,92,246,0.35)",
                  color: "#f1f5f9",
                  boxShadow: "0 0 20px rgba(139,92,246,0.15)",
                }}
              >
                {val}
              </div>
              <span className="text-[10px] uppercase tracking-widest mt-1 block text-white/40">
                {label}
              </span>
            </div>
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <Link to="/flash-sale" className="btn-primary shrink-0">
            Shop the Sale
          </Link>
        </motion.div>
      </div>
    </section>
  );
};

export default FlashSaleBanner;
