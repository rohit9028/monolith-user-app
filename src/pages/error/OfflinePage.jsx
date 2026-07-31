import { useState } from "react";
import SEO from "../../components/common/SEO";
import { FiWifiOff, FiRefreshCw } from "react-icons/fi";
import Button from "../../components/ui/Button";

const OfflinePage = () => {
  const [checking, setChecking] = useState(false);

  const handleRetry = () => {
    setChecking(true);
    setTimeout(() => {
      setChecking(false);
      if (navigator.onLine) {
        window.location.reload();
      }
    }, 1000);
  };

  return (
    <div
      className="min-h-screen flex items-center justify-center p-6 text-center relative overflow-hidden"
      style={{ background: "linear-gradient(135deg, #0f0f1a 0%, #12122a 50%, #0a0a14 100%)" }}
    >
      <SEO title="You are Offline" />
      <div className="absolute top-1/4 left-1/4 w-80 h-80 rounded-full pointer-events-none" style={{ background: "radial-gradient(circle, rgba(139,92,246,0.08) 0%, transparent 70%)", filter: "blur(50px)" }} />
      
      <div
        className="p-10 max-w-md w-full space-y-6 relative z-10"
        style={{
          background: "rgba(18, 18, 42, 0.95)",
          backdropFilter: "blur(20px)",
          border: "1px solid rgba(139, 92, 246, 0.2)",
          borderRadius: "20px",
          boxShadow: "0 25px 80px rgba(0,0,0,0.6)",
        }}
      >
        <div
          className="h-16 w-16 rounded-2xl flex items-center justify-center mx-auto"
          style={{ background: "rgba(139,92,246,0.15)", border: "1px solid rgba(139,92,246,0.3)" }}
        >
          <FiWifiOff size={32} style={{ color: "#a78bfa" }} />
        </div>
        <div className="space-y-2">
          <h1 className="text-xl font-bold font-display" style={{ color: "#f1f5f9" }}>Connection Lost</h1>
          <p className="text-sm" style={{ color: "rgba(255,255,255,0.5)" }}>
            You are currently offline. Please check your network connection, Wi-Fi or mobile data settings.
          </p>
        </div>
        <div className="pt-2">
          <Button
            onClick={handleRetry}
            isLoading={checking}
            className="w-full flex items-center justify-center gap-2"
          >
            <FiRefreshCw className={checking ? "animate-spin" : ""} /> Retry Connection
          </Button>
        </div>
      </div>
    </div>
  );
};

export default OfflinePage;
