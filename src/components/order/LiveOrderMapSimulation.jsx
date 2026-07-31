import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Truck,
  MapPin,
  Navigation,
  Play,
  Pause,
  RotateCcw,
  PhoneCall,
  ShieldCheck,
  Zap,
  Clock,
  Compass,
  Package,
  Home,
  Building2,
  Radio,
  Share2,
} from "lucide-react";
import toast from "react-hot-toast";

const MILESTONES = [
  { key: "ORDER_CONFIRMED", label: "Order Placed", icon: Package, progressPct: 0 },
  { key: "PROCESSING", label: "Processing", icon: Clock, progressPct: 20 },
  { key: "PACKED", label: "Packed", icon: ShieldCheck, progressPct: 40 },
  { key: "SHIPPED", label: "Shipped", icon: Building2, progressPct: 60 },
  { key: "IN_TRANSIT", label: "In Transit", icon: Navigation, progressPct: 75 },
  { key: "OUT_FOR_DELIVERY", label: "Out for Delivery", icon: Truck, progressPct: 90 },
  { key: "DELIVERED", label: "Delivered", icon: Home, progressPct: 100 },
];

const ROUTE_POINTS = [
  { x: 60, y: 180, label: "Warehouse Central", sub: "Bhiwandi Hub" },
  { x: 220, y: 80, label: "Sorting Facility", sub: "North Logistics" },
  { x: 420, y: 150, label: "Local Delivery Hub", sub: "Sector 4 Depot" },
  { x: 620, y: 90, label: "Customer Address", sub: "Shipping Destination" },
];

const LiveOrderMapSimulation = ({ shipment, orderAddress }) => {
  const currentStatusIndex = MILESTONES.findIndex(
    (m) => m.key === (shipment?.status || "SHIPPED")
  );
  const initialIndex = currentStatusIndex >= 0 ? currentStatusIndex : 4;

  const [activeStepIndex, setActiveStepIndex] = useState(initialIndex);
  const [isPlaying, setIsPlaying] = useState(true);
  const [simSpeed, setSimSpeed] = useState(1);
  const [progress, setProgress] = useState(MILESTONES[initialIndex]?.progressPct || 65);
  const [callModalOpen, setCallModalOpen] = useState(false);

  // Sync when shipment status updates
  useEffect(() => {
    if (shipment?.status) {
      const idx = MILESTONES.findIndex((m) => m.key === shipment.status);
      if (idx >= 0) {
        setActiveStepIndex(idx);
        setProgress(MILESTONES[idx].progressPct);
      }
    }
  }, [shipment?.status]);

  // Simulation Animation Loop
  useEffect(() => {
    let interval = null;
    if (isPlaying) {
      interval = setInterval(() => {
        setProgress((prevPct) => {
          if (prevPct >= 100) {
            setIsPlaying(false);
            return 100;
          }
          const next = prevPct + 0.5 * simSpeed;
          // Update step index based on progress threshold
          const matchingStep = MILESTONES.slice().reverse().find((m) => next >= m.progressPct);
          if (matchingStep) {
            const idx = MILESTONES.findIndex((m) => m.key === matchingStep.key);
            if (idx !== activeStepIndex) setActiveStepIndex(idx);
          }
          return next;
        });
      }, 100);
    }
    return () => clearInterval(interval);
  }, [isPlaying, simSpeed, activeStepIndex]);

  // Calculate Vehicle position on SVG Curve
  const getVehiclePosition = (pct) => {
    const t = Math.max(0, Math.min(100, pct)) / 100;
    // Cubic bezier path control points matching SVG
    const p0 = { x: 60, y: 180 };
    const p1 = { x: 220, y: 50 };
    const p2 = { x: 420, y: 220 };
    const p3 = { x: 620, y: 90 };

    const x =
      Math.pow(1 - t, 3) * p0.x +
      3 * Math.pow(1 - t, 2) * t * p1.x +
      3 * (1 - t) * Math.pow(t, 2) * p2.x +
      Math.pow(t, 3) * p3.x;

    const y =
      Math.pow(1 - t, 3) * p0.y +
      3 * Math.pow(1 - t, 2) * t * p1.y +
      3 * (1 - t) * Math.pow(t, 2) * p2.y +
      Math.pow(t, 3) * p3.y;

    return { x, y };
  };

  const vehiclePos = getVehiclePosition(progress);
  const currentStep = MILESTONES[activeStepIndex];

  // Calculated distance & ETA
  const remainingDist = (Math.max(0, 100 - progress) * 0.12).toFixed(1);
  const estimatedMins = Math.ceil(remainingDist * 4.5);

  const handleResetSimulation = () => {
    setProgress(0);
    setActiveStepIndex(0);
    setIsPlaying(true);
    toast.success("Simulation reset to start!");
  };

  const handleShareTracking = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(window.location.href);
      toast.success("Tracking link copied to clipboard!");
    }
  };

  return (
    <div className="space-y-6">
      {/* Visual Live Interactive Map Container */}
      <div className="bg-slate-900 border border-slate-800 rounded-3xl overflow-hidden shadow-2xl relative">
        {/* Map Header Overlay */}
        <div className="p-4 sm:p-6 bg-slate-950/80 backdrop-blur-md border-b border-slate-800 flex flex-wrap items-center justify-between gap-4 z-20 relative">
          <div className="flex items-center gap-3">
            <div className="relative">
              <div className="w-10 h-10 rounded-2xl bg-indigo-500/20 border border-indigo-500/40 flex items-center justify-center text-indigo-400">
                <Radio className="w-5 h-5 animate-pulse" />
              </div>
              <span className="absolute -top-1 -right-1 w-3 h-3 rounded-full bg-emerald-500 ring-4 ring-slate-950 animate-ping" />
              <span className="absolute -top-1 -right-1 w-3 h-3 rounded-full bg-emerald-500 ring-4 ring-slate-950" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-lg font-bold text-white font-display">Live Route Simulation</h3>
                <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-indigo-500/10 border border-indigo-500/30 text-indigo-300">
                  {currentStep?.label}
                </span>
              </div>
              <p className="text-xs text-slate-400">
                GPS Telemetry • {remainingDist > 0 ? `${remainingDist} km remaining` : "Package Arrived"}
              </p>
            </div>
          </div>

          {/* Simulation Playback & Speed Controls */}
          <div className="flex items-center gap-2 bg-slate-950/90 border border-slate-800 p-1.5 rounded-2xl">
            <button
              onClick={() => setIsPlaying(!isPlaying)}
              className={`p-2 rounded-xl text-xs font-medium flex items-center gap-1.5 transition-all ${
                isPlaying
                  ? "bg-amber-500/20 text-amber-300 border border-amber-500/30 hover:bg-amber-500/30"
                  : "bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 hover:bg-emerald-500/30"
              }`}
              title={isPlaying ? "Pause Simulation" : "Play Simulation"}
            >
              {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
              <span className="hidden sm:inline">{isPlaying ? "Pause" : "Play"}</span>
            </button>

            <div className="flex items-center bg-slate-900 border border-slate-800 rounded-xl p-0.5">
              {[1, 2, 5].map((speed) => (
                <button
                  key={speed}
                  onClick={() => setSimSpeed(speed)}
                  className={`px-2.5 py-1 rounded-lg text-xs font-bold transition-colors ${
                    simSpeed === speed
                      ? "bg-indigo-600 text-white shadow-md shadow-indigo-500/20"
                      : "text-slate-400 hover:text-white"
                  }`}
                >
                  {speed}x
                </button>
              ))}
            </div>

            <button
              onClick={handleResetSimulation}
              className="p-2 rounded-xl text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
              title="Reset Simulation"
            >
              <RotateCcw className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Interactive Vector Route Map Canvas */}
        <div className="relative w-full h-[320px] sm:h-[380px] bg-slate-950 overflow-hidden select-none">
          {/* Map Grid Pattern */}
          <div className="absolute inset-0 bg-[radial-gradient(#1e293b_1px,transparent_1px)] [background-size:20px_20px] opacity-60" />

          {/* Topographic Contour Decorative Accents */}
          <svg className="absolute inset-0 w-full h-full opacity-10 pointer-events-none">
            <circle cx="200" cy="150" r="120" stroke="#6366f1" strokeWidth="1" fill="none" />
            <circle cx="200" cy="150" r="220" stroke="#6366f1" strokeWidth="1" fill="none" />
            <circle cx="500" cy="120" r="160" stroke="#10b981" strokeWidth="1" fill="none" />
          </svg>

          {/* Map SVG Layer */}
          <svg viewBox="0 0 680 260" className="w-full h-full relative z-10">
            <defs>
              <linearGradient id="routeGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#6366f1" />
                <stop offset="50%" stopColor="#38bdf8" />
                <stop offset="100%" stopColor="#10b981" />
              </linearGradient>

              <filter id="glow" x="-20%" y="-20%" width="140%" height="140%">
                <feGaussianBlur stdDeviation="4" result="glow" />
                <feComposite in="SourceGraphic" in2="glow" operator="over" />
              </filter>
            </defs>

            {/* Background Static Route Line */}
            <path
              d="M 60,180 C 220,50 420,220 620,90"
              fill="none"
              stroke="#334155"
              strokeWidth="6"
              strokeLinecap="round"
              strokeDasharray="8 8"
            />

            {/* Animated Active Progress Route Line */}
            <path
              d="M 60,180 C 220,50 420,220 620,90"
              fill="none"
              stroke="url(#routeGradient)"
              strokeWidth="6"
              strokeLinecap="round"
              filter="url(#glow)"
              strokeDasharray="1000"
              strokeDashoffset={1000 - (1000 * Math.min(progress, 100)) / 100}
              className="transition-all duration-300"
            />

            {/* Waypoints */}
            {ROUTE_POINTS.map((pt, i) => {
              const isPassed = progress >= (i / (ROUTE_POINTS.length - 1)) * 100;

              return (
                <g key={i} className="cursor-pointer group">
                  {/* Outer Ripple */}
                  {isPassed && (
                    <circle cx={pt.x} cy={pt.y} r="18" className="fill-indigo-500/20 animate-ping" />
                  )}
                  {/* Waypoint Marker Circle */}
                  <circle
                    cx={pt.x}
                    cy={pt.y}
                    r="10"
                    className={`transition-all duration-300 ${
                      isPassed
                        ? i === ROUTE_POINTS.length - 1
                          ? "fill-emerald-400 stroke-emerald-200"
                          : "fill-indigo-500 stroke-indigo-300"
                        : "fill-slate-800 stroke-slate-600"
                    }`}
                    strokeWidth="3"
                  />
                  <circle cx={pt.x} cy={pt.y} r="4" fill="#ffffff" />

                  {/* Waypoint Label Box */}
                  <g transform={`translate(${pt.x - 50}, ${pt.y + 18})`}>
                    <rect
                      x="0"
                      y="0"
                      width="100"
                      height="32"
                      rx="8"
                      className="fill-slate-900/90 stroke-slate-800"
                      strokeWidth="1"
                    />
                    <text
                      x="50"
                      y="14"
                      textAnchor="middle"
                      className="fill-slate-200 text-[10px] font-bold"
                    >
                      {pt.label}
                    </text>
                    <text
                      x="50"
                      y="25"
                      textAnchor="middle"
                      className="fill-slate-400 text-[8px]"
                    >
                      {pt.sub}
                    </text>
                  </g>
                </g>
              );
            })}

            {/* Animated Delivery Truck / Vehicle Marker */}
            <g
              transform={`translate(${vehiclePos.x - 18}, ${vehiclePos.y - 18})`}
              className="transition-all duration-200"
            >
              {/* Vehicle Glow Shadow */}
              <circle cx="18" cy="18" r="22" className="fill-indigo-500/30 filter blur-sm" />
              {/* Vehicle Outer Pin Badge */}
              <rect
                x="2"
                y="2"
                width="32"
                height="32"
                rx="10"
                className="fill-indigo-600 stroke-white"
                strokeWidth="2.5"
              />
              {/* Icon Inside */}
              <foreignObject x="6" y="6" width="24" height="24">
                <div className="w-full h-full flex items-center justify-center text-white">
                  <Truck className="w-4 h-4 animate-bounce" />
                </div>
              </foreignObject>
            </g>
          </svg>

          {/* Live Telemetry Floating Widget */}
          <div className="absolute bottom-4 left-4 right-4 sm:left-6 sm:right-auto bg-slate-900/90 backdrop-blur-md border border-slate-800 p-3.5 sm:p-4 rounded-2xl flex items-center gap-4 shadow-xl z-20 max-w-sm">
            <div className="w-12 h-12 rounded-xl bg-indigo-600/20 border border-indigo-500/40 flex items-center justify-center text-indigo-400 shrink-0">
              <Zap className="w-6 h-6 animate-pulse" />
            </div>
            <div className="flex-1 min-w-0">
              <div className="text-xs text-slate-400 flex items-center gap-1 font-mono">
                <Compass className="w-3.5 h-3.5 text-indigo-400" /> GPS TELEMETRY
              </div>
              <div className="text-sm font-bold text-white truncate">
                {progress >= 100 ? "Delivered to Customer" : `En Route • ${estimatedMins} mins away`}
              </div>
              <div className="text-xs text-slate-400 mt-0.5 flex items-center gap-2">
                <span>Speed: <strong className="text-emerald-400 font-mono">38 km/h</strong></span>
                <span>•</span>
                <span>Signal: <strong className="text-indigo-400 font-mono">98%</strong></span>
              </div>
            </div>
          </div>

          {/* Share Action Overlay */}
          <div className="absolute top-4 right-4 z-20 flex gap-2">
            <button
              onClick={handleShareTracking}
              className="p-2.5 rounded-2xl bg-slate-900/80 backdrop-blur-md border border-slate-800 text-slate-300 hover:text-white hover:bg-slate-800 transition-colors shadow-lg"
              title="Share Tracking"
            >
              <Share2 className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Milestone Stepper Navigation */}
        <div className="p-4 sm:p-6 bg-slate-900 border-t border-slate-800">
          <div className="overflow-x-auto pb-2 scrollbar-none">
            <div className="flex items-center justify-between min-w-[620px] relative">
              {/* Stepper Progress Bar */}
              <div className="absolute top-5 left-8 right-8 h-1 bg-slate-800 z-0">
                <div
                  className="h-full bg-gradient-to-r from-indigo-500 via-sky-400 to-emerald-400 transition-all duration-500"
                  style={{ width: `${progress}%` }}
                />
              </div>

              {MILESTONES.map((step, idx) => {
                const IconComp = step.icon;
                const isPassed = idx <= activeStepIndex;
                const isCurrent = idx === activeStepIndex;

                return (
                  <button
                    key={step.key}
                    onClick={() => {
                      setActiveStepIndex(idx);
                      setProgress(step.progressPct);
                    }}
                    className="flex flex-col items-center relative z-10 group focus:outline-none"
                  >
                    <div
                      className={`w-10 h-10 rounded-2xl flex items-center justify-center transition-all duration-300 ${
                        isPassed
                          ? "bg-indigo-600 text-white shadow-lg shadow-indigo-600/30 scale-105"
                          : "bg-slate-800 text-slate-500 border border-slate-700 hover:border-slate-600"
                      } ${isCurrent ? "ring-4 ring-indigo-500/30 bg-indigo-500" : ""}`}
                    >
                      <IconComp className="w-4 h-4" />
                    </div>
                    <span
                      className={`text-xs font-semibold mt-2 text-center transition-colors ${
                        isPassed ? "text-white" : "text-slate-500 group-hover:text-slate-400"
                      }`}
                    >
                      {step.label}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Driver & Courier Information Card */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* Delivery Agent Profile */}
        <div className="bg-slate-900 border border-slate-800 rounded-3xl p-5 flex items-center gap-4">
          <div className="relative">
            <div className="w-14 h-14 rounded-2xl bg-slate-800 border border-slate-700 overflow-hidden flex items-center justify-center font-bold text-indigo-400 text-xl">
              RS
            </div>
            <span className="absolute bottom-0 right-0 w-4 h-4 bg-emerald-500 border-2 border-slate-900 rounded-full" />
          </div>
          <div className="flex-1 min-w-0">
            <div className="text-xs text-indigo-400 font-semibold uppercase tracking-wider">Delivery Executive</div>
            <div className="text-base font-bold text-white truncate mt-0.5">Ramesh Sharma</div>
            <div className="text-xs text-slate-400 font-mono mt-0.5">⭐ 4.9 Rating (1.2k deliveries)</div>
          </div>
          <button
            onClick={() => setCallModalOpen(true)}
            className="p-3 rounded-2xl bg-indigo-600/20 text-indigo-300 border border-indigo-500/30 hover:bg-indigo-600 hover:text-white transition-all shadow-md shrink-0"
            title="Call Delivery Executive"
          >
            <PhoneCall className="w-5 h-5" />
          </button>
        </div>

        {/* Vehicle & Courier Info */}
        <div className="bg-slate-900 border border-slate-800 rounded-3xl p-5 flex items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400 shrink-0">
            <Truck className="w-6 h-6" />
          </div>
          <div>
            <div className="text-xs text-slate-400 font-semibold uppercase tracking-wider">Delivery Vehicle</div>
            <div className="text-sm font-bold text-white mt-0.5">E-Shop Express Van</div>
            <div className="text-xs font-mono text-emerald-400 font-bold mt-0.5">MH-02-CS-8891</div>
          </div>
        </div>

        {/* Address Info */}
        <div className="bg-slate-900 border border-slate-800 rounded-3xl p-5 flex items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-sky-500/10 border border-sky-500/20 flex items-center justify-center text-sky-400 shrink-0">
            <MapPin className="w-6 h-6" />
          </div>
          <div className="flex-1 min-w-0">
            <div className="text-xs text-slate-400 font-semibold uppercase tracking-wider">Destination Address</div>
            <div className="text-sm font-bold text-white truncate mt-0.5">
              {orderAddress?.street || "Customer Residence"}
            </div>
            <div className="text-xs text-slate-400 truncate mt-0.5">
              {orderAddress?.city ? `${orderAddress.city}, ${orderAddress.postalCode || ""}` : "Mumbai, Maharashtra"}
            </div>
          </div>
        </div>
      </div>

      {/* Call Modal simulation */}
      <AnimatePresence>
        {callModalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-slate-950/80 backdrop-blur-sm z-50 flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-slate-900 border border-slate-800 rounded-3xl p-6 max-w-sm w-full space-y-6 text-center shadow-2xl"
            >
              <div className="w-16 h-16 rounded-full bg-emerald-500/20 border border-emerald-500/40 text-emerald-400 flex items-center justify-center mx-auto animate-bounce">
                <PhoneCall className="w-8 h-8" />
              </div>

              <div>
                <h4 className="text-lg font-bold text-white">Contact Delivery Executive</h4>
                <p className="text-slate-400 text-xs mt-1">Connecting to Ramesh Sharma (+91 98765 43210)...</p>
              </div>

              <div className="p-3 bg-slate-950 rounded-2xl border border-slate-800 text-xs text-slate-400 flex items-center justify-between font-mono">
                <span>Passcode:</span>
                <span className="font-bold text-indigo-400">4 9 2 0</span>
              </div>

              <div className="flex gap-3">
                <button
                  onClick={() => {
                    setCallModalOpen(false);
                    toast.success("Call connected to delivery executive!");
                  }}
                  className="flex-1 py-3 rounded-2xl bg-emerald-600 text-white font-bold text-sm hover:bg-emerald-500 transition-colors shadow-lg shadow-emerald-600/20"
                >
                  Call Now
                </button>
                <button
                  onClick={() => setCallModalOpen(false)}
                  className="px-4 py-3 rounded-2xl bg-slate-800 text-slate-300 font-semibold text-sm hover:text-white transition-colors"
                >
                  Close
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default LiveOrderMapSimulation;
