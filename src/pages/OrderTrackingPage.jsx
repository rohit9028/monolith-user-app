import React, { useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { fetchOrderTracking } from "../redux/slices/trackingSlice";
import { Truck, Clock, MapPin, AlertCircle, ArrowLeft } from "lucide-react";
import LiveOrderMapSimulation from "../components/order/LiveOrderMapSimulation";

const OrderTrackingPage = () => {
  const { orderId } = useParams();
  const dispatch = useDispatch();
  const { shipment, loading, error } = useSelector((state) => state.tracking);

  useEffect(() => {
    if (orderId) {
      dispatch(fetchOrderTracking(orderId));
    }
  }, [dispatch, orderId]);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 p-4 sm:p-6 md:p-10">
      <div className="max-w-5xl mx-auto space-y-8">
        <div>
          <Link
            to={shipment?.order ? `/orders/${shipment.order}` : "/orders"}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-400 hover:text-indigo-400 transition-colors mb-3"
          >
            <ArrowLeft className="w-4 h-4" /> Back to Order Details
          </Link>
          <h1 className="text-2xl sm:text-3xl font-bold text-white flex items-center gap-3">
            <Truck className="w-8 h-8 text-indigo-400" /> Interactive Live Order Tracking
          </h1>
          <p className="text-slate-400 text-sm mt-1">
            Real-time GPS route simulation, milestone updates, and driver telemetry.
          </p>
        </div>

        {loading ? (
          <div className="py-20 text-center text-slate-400 flex flex-col items-center gap-3">
            <div className="w-10 h-10 border-4 border-indigo-500/30 border-t-indigo-500 rounded-full animate-spin" />
            <span>Loading live shipment telemetry...</span>
          </div>
        ) : error ? (
          <div className="p-6 bg-rose-950/60 border border-rose-500/30 rounded-2xl flex items-center gap-3 text-rose-300">
            <AlertCircle className="w-6 h-6" /> {error}
          </div>
        ) : shipment ? (
          <div className="space-y-8">
            {/* Shipment Header Details */}
            <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 grid grid-cols-1 sm:grid-cols-3 gap-6 shadow-xl">
              <div>
                <div className="text-xs uppercase text-slate-400 font-semibold tracking-wider">Courier Partner</div>
                <div className="text-lg font-bold text-white mt-1">{shipment.courier}</div>
              </div>
              <div>
                <div className="text-xs uppercase text-slate-400 font-semibold tracking-wider">Tracking Number</div>
                <div className="text-lg font-mono font-bold text-indigo-400 mt-1">{shipment.trackingNumber}</div>
              </div>
              <div>
                <div className="text-xs uppercase text-slate-400 font-semibold tracking-wider">Estimated Delivery</div>
                <div className="text-lg font-bold text-emerald-400 mt-1">
                  {new Date(shipment.estimatedDelivery).toLocaleDateString("en-IN", {
                    month: "short",
                    day: "numeric",
                    year: "numeric",
                  })}
                </div>
              </div>
            </div>

            {/* Interactive Live Map Simulation Component */}
            <LiveOrderMapSimulation shipment={shipment} />

            {/* Checkpoint Logs */}
            <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 space-y-4 shadow-xl">
              <h2 className="text-lg font-bold text-white flex items-center gap-2">
                <Clock className="w-5 h-5 text-indigo-400" /> Tracking Checkpoints Log
              </h2>
              <div className="space-y-3">
                {shipment.checkpoints && shipment.checkpoints.length > 0 ? (
                  shipment.checkpoints
                    .slice()
                    .reverse()
                    .map((cp, i) => (
                      <div
                        key={i}
                        className="p-4 bg-slate-950 rounded-2xl border border-slate-800 flex items-start justify-between gap-4 hover:border-slate-700 transition-colors"
                      >
                        <div>
                          <div className="text-sm font-semibold text-white">{cp.message}</div>
                          <div className="text-xs text-slate-400 flex items-center gap-1.5 mt-1">
                            <MapPin className="w-3.5 h-3.5 text-indigo-400" /> {cp.location || "Logistics Hub"}
                          </div>
                        </div>
                        <div className="text-xs text-slate-500 font-mono shrink-0">
                          {new Date(cp.timestamp).toLocaleString("en-IN")}
                        </div>
                      </div>
                    ))
                ) : (
                  <div className="text-sm text-slate-500 py-4 text-center">No checkpoints logged yet.</div>
                )}
              </div>
            </div>
          </div>
        ) : null}
      </div>
    </div>
  );
};

export default OrderTrackingPage;

