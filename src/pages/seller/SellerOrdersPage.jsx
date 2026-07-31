import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { motion, AnimatePresence } from "framer-motion";
import {
  FiShoppingBag,
  FiSearch,
  FiClock,
  FiCheckCircle,
  FiTruck,
  FiUser,
  FiX,
} from "react-icons/fi";
import SEO from "../../components/common/SEO";
import { fetchSellerOrders, selectSellerOrders } from "../../redux/slices/sellerSlice";
import { formatCurrency, getImageUrl } from "../../utils/formatters";

const STATUS_BADGES = {
  processing: { label: "PROCESSING", color: "#60a5fa", bg: "rgba(96,165,250,0.15)" },
  shipped: { label: "SHIPPED", color: "#f59e0b", bg: "rgba(245,158,11,0.15)" },
  delivered: { label: "DELIVERED", color: "#34d399", bg: "rgba(52,211,153,0.15)" },
  cancelled: { label: "CANCELLED", color: "#f87171", bg: "rgba(248,113,113,0.15)" },
};

const SellerOrdersPage = () => {
  const dispatch = useDispatch();
  const ordersData = useSelector(selectSellerOrders);
  const loading = useSelector((s) => s.seller.ordersLoading);

  const [selectedOrder, setSelectedOrder] = useState(null);
  const [filterStatus, setFilterStatus] = useState("all");

  useEffect(() => {
    dispatch(fetchSellerOrders());
  }, [dispatch]);

  const orders = ordersData?.list || [];

  const filteredOrders = orders.filter((o) => {
    if (filterStatus !== "all" && o.status !== filterStatus) return false;
    return true;
  });

  return (
    <>
      <SEO title="Seller Orders — Seller Portal | E-Shop" description="View and fulfill customer orders" />

      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold" style={{ color: "#f1f5f9" }}>
              Vendor Orders
            </h1>
            <p className="text-xs mt-1" style={{ color: "rgba(255,255,255,0.45)" }}>
              Orders filtered specifically for your store items.
            </p>
          </div>
        </div>

        {/* Status filters */}
        <div className="flex items-center gap-2 overflow-x-auto pb-1">
          {["all", "processing", "shipped", "delivered", "cancelled"].map((st) => (
            <button
              key={st}
              onClick={() => setFilterStatus(st)}
              className="px-3 py-1.5 rounded-xl text-xs font-semibold capitalize transition-all shrink-0"
              style={{
                background: filterStatus === st ? "rgba(139,92,246,0.2)" : "rgba(255,255,255,0.04)",
                border: `1px solid ${filterStatus === st ? "rgba(139,92,246,0.4)" : "rgba(255,255,255,0.08)"}`,
                color: filterStatus === st ? "#a78bfa" : "rgba(255,255,255,0.5)",
              }}
            >
              {st}
            </button>
          ))}
        </div>

        {/* Orders Table */}
        {loading ? (
          <div className="py-20 text-center text-sm" style={{ color: "rgba(255,255,255,0.4)" }}>
            Loading vendor orders...
          </div>
        ) : filteredOrders.length === 0 ? (
          <div
            className="py-16 text-center rounded-2xl"
            style={{ background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.06)" }}
          >
            <FiShoppingBag size={36} className="mx-auto mb-3" style={{ color: "rgba(255,255,255,0.2)" }} />
            <p className="text-sm font-semibold" style={{ color: "#f1f5f9" }}>
              No orders found
            </p>
          </div>
        ) : (
          <div className="space-y-4">
            {filteredOrders.map((order) => {
              const badge = STATUS_BADGES[order.status] || STATUS_BADGES.processing;
              // Calculate total value of seller's items in this order
              const sellerItemsTotal = (order.items || []).reduce(
                (sum, item) => sum + (item.sellerEarnings || item.price * item.quantity),
                0
              );

              return (
                <div
                  key={order._id}
                  className="p-5 rounded-2xl space-y-4 transition-all"
                  style={{
                    background: "rgba(255,255,255,0.03)",
                    border: "1px solid rgba(255,255,255,0.08)",
                  }}
                >
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                    <div className="flex items-center gap-3">
                      <span className="text-xs font-mono font-bold" style={{ color: "#a78bfa" }}>
                        #{order._id?.slice(-8).toUpperCase()}
                      </span>
                      <span
                        className="px-2.5 py-0.5 rounded text-[10px] font-black uppercase"
                        style={{ background: badge.bg, color: badge.color }}
                      >
                        {badge.label}
                      </span>
                      <span className="text-xs" style={{ color: "rgba(255,255,255,0.4)" }}>
                        {new Date(order.createdAt).toLocaleDateString("en-IN", {
                          day: "numeric",
                          month: "short",
                          year: "numeric",
                        })}
                      </span>
                    </div>

                    <div className="text-right">
                      <span className="text-xs" style={{ color: "rgba(255,255,255,0.4)" }}>
                        Your Items Payout:{" "}
                      </span>
                      <span className="text-sm font-black" style={{ color: "#34d399" }}>
                        {formatCurrency(sellerItemsTotal)}
                      </span>
                    </div>
                  </div>

                  {/* Seller Items List */}
                  <div className="space-y-2 pt-2" style={{ borderTop: "1px solid rgba(255,255,255,0.06)" }}>
                    {(order.items || []).map((item, idx) => (
                      <div key={idx} className="flex items-center justify-between gap-3 text-xs">
                        <div className="flex items-center gap-3">
                          {item.image && (
                            <img
                              src={getImageUrl(item.image)}
                              alt={item.name}
                              className="w-9 h-9 object-cover rounded-lg shrink-0"
                            />
                          )}
                          <div>
                            <p className="font-semibold" style={{ color: "#e2e8f0" }}>
                              {item.name}
                            </p>
                            <span style={{ color: "rgba(255,255,255,0.4)" }}>
                              Qty: {item.quantity} × {formatCurrency(item.price)}
                            </span>
                          </div>
                        </div>
                        <span className="font-bold" style={{ color: "#f1f5f9" }}>
                          {formatCurrency(item.price * item.quantity)}
                        </span>
                      </div>
                    ))}
                  </div>

                  {/* Customer info */}
                  {order.user && (
                    <div className="flex items-center gap-2 text-[11px]" style={{ color: "rgba(255,255,255,0.4)" }}>
                      <FiUser size={12} />
                      Customer: <strong style={{ color: "rgba(255,255,255,0.7)" }}>{order.user.name || order.user.email}</strong>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </div>
    </>
  );
};

export default SellerOrdersPage;
