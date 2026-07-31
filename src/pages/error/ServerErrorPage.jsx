import { Link } from "react-router-dom";
import SEO from "../../components/common/SEO";
import { FiAlertOctagon, FiRotateCw } from "react-icons/fi";

const ServerErrorPage = () => {
  return (
    <div
      className="min-h-screen flex items-center justify-center p-6 text-center relative overflow-hidden"
      style={{ background: "linear-gradient(135deg, #0f0f1a 0%, #12122a 50%, #0a0a14 100%)" }}
    >
      <SEO title="System Failure - 500" />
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
          style={{ background: "rgba(239,68,68,0.15)", border: "1px solid rgba(239,68,68,0.3)" }}
        >
          <FiAlertOctagon size={32} style={{ color: "#f87171" }} />
        </div>
        <div className="space-y-2">
          <h1 className="text-4xl font-extrabold font-display" style={{ color: "#f1f5f9" }}>500</h1>
          <h2 className="text-lg font-bold" style={{ color: "#f1f5f9" }}>Server Error</h2>
          <p className="text-sm" style={{ color: "rgba(255,255,255,0.5)" }}>
            The system encountered an internal failure while processing this request. Our engineering team has been notified.
          </p>
        </div>
        <div className="pt-2 flex flex-col gap-2">
          <button
            onClick={() => window.location.reload()}
            className="btn-primary w-full flex items-center justify-center gap-2"
          >
            <FiRotateCw /> Reload Page
          </button>
          <Link
            to="/"
            className="text-xs font-semibold uppercase tracking-wider transition-colors pt-2"
            style={{ color: "rgba(255,255,255,0.4)" }}
            onMouseEnter={(e) => { e.currentTarget.style.color = "#a78bfa"; }}
            onMouseLeave={(e) => { e.currentTarget.style.color = "rgba(255,255,255,0.4)"; }}
          >
            Return to Store
          </Link>
        </div>
      </div>
    </div>
  );
};

export default ServerErrorPage;
