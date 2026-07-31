import { FiAlertTriangle } from "react-icons/fi";

const ApiError = ({ message = "Something went wrong.", onRetry }) => (
  <div className="flex flex-col items-center justify-center text-center py-20 px-4">
    <div
      className="h-16 w-16 rounded-2xl flex items-center justify-center mb-5"
      style={{ background: "rgba(248,113,113,0.12)", border: "1px solid rgba(248,113,113,0.25)" }}
    >
      <FiAlertTriangle size={26} style={{ color: "#f87171" }} />
    </div>
    <h3 className="text-lg font-bold" style={{ color: "#f1f5f9" }}>We hit a snag</h3>
    <p className="text-sm mt-2 max-w-sm" style={{ color: "rgba(255,255,255,0.45)" }}>{message}</p>
    {onRetry && (
      <button onClick={onRetry} className="btn-primary mt-6">
        Retry
      </button>
    )}
  </div>
);

export default ApiError;
