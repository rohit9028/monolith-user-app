import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { motion } from "framer-motion";
import {
  FiArchive,
  FiAlertTriangle,
  FiCheckCircle,
  FiXCircle,
  FiEdit2,
  FiSearch,
  FiRefreshCw,
} from "react-icons/fi";
import toast from "react-hot-toast";
import SEO from "../../components/common/SEO";
import {
  fetchSellerInventory,
  updateSellerStockAsync,
  selectSellerInventory,
} from "../../redux/slices/sellerSlice";
import { formatCurrency, getImageUrl } from "../../utils/formatters";

const STATUS_CONFIG = {
  HEALTHY: { label: "IN STOCK", color: "#34d399", bg: "rgba(52,211,153,0.15)" },
  LOW: { label: "LOW STOCK", color: "#f59e0b", bg: "rgba(245,158,11,0.15)" },
  CRITICAL: { label: "CRITICAL STOCK", color: "#f97316", bg: "rgba(249,115,22,0.15)" },
  OUT_OF_STOCK: { label: "OUT OF STOCK", color: "#ef4444", bg: "rgba(239,68,68,0.15)" },
};

const SellerInventoryPage = () => {
  const dispatch = useDispatch();
  const inventory = useSelector(selectSellerInventory);
  const loading = useSelector((s) => s.seller.inventoryLoading);

  const [search, setSearch] = useState("");
  const [editingId, setEditingId] = useState(null);
  const [newStock, setNewStock] = useState("");

  useEffect(() => {
    dispatch(fetchSellerInventory());
  }, [dispatch]);

  const handleUpdateStock = async (productId) => {
    if (newStock === "" || isNaN(newStock) || Number(newStock) < 0) {
      return toast.error("Enter a valid stock quantity");
    }
    await dispatch(updateSellerStockAsync({ id: productId, stock: Number(newStock) }));
    setEditingId(null);
    setNewStock("");
  };

  const filtered = (inventory || []).filter(
    (p) =>
      p.name.toLowerCase().includes(search.toLowerCase()) ||
      (p.sku && p.sku.toLowerCase().includes(search.toLowerCase()))
  );

  const lowStockItems = (inventory || []).filter((p) => p.stock <= 15);

  return (
    <>
      <SEO title="Inventory — Seller Portal | E-Shop" description="Track and manage stock levels" />

      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold" style={{ color: "#f1f5f9" }}>
              Inventory Management
            </h1>
            <p className="text-xs mt-1" style={{ color: "rgba(255,255,255,0.45)" }}>
              Monitor stock levels, reserved quantities, and receive low-stock alerts.
            </p>
          </div>
          <button
            onClick={() => dispatch(fetchSellerInventory())}
            className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold transition-all shrink-0"
            style={{
              background: "rgba(255,255,255,0.06)",
              border: "1px solid rgba(255,255,255,0.1)",
              color: "rgba(255,255,255,0.7)",
            }}
          >
            <FiRefreshCw size={13} />
            Refresh Inventory
          </button>
        </div>

        {/* Low stock warning banner */}
        {lowStockItems.length > 0 && (
          <div
            className="p-4 rounded-2xl flex items-center gap-3"
            style={{
              background: "rgba(245,158,11,0.08)",
              border: "1px solid rgba(245,158,11,0.25)",
              color: "#f59e0b",
            }}
          >
            <FiAlertTriangle size={18} className="shrink-0" />
            <div className="text-xs">
              <span className="font-bold">{lowStockItems.length} product(s)</span> are running low on stock. Please restock soon to avoid missing customer orders.
            </div>
          </div>
        )}

        {/* Search */}
        <div className="relative max-w-md">
          <FiSearch size={14} className="absolute left-3 top-3" style={{ color: "rgba(255,255,255,0.3)" }} />
          <input
            type="text"
            placeholder="Filter stock by product name or SKU..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-9 pr-4 py-2 rounded-xl text-xs outline-none"
            style={{
              background: "rgba(255,255,255,0.04)",
              border: "1px solid rgba(255,255,255,0.08)",
              color: "#e2e8f0",
            }}
          />
        </div>

        {/* Inventory Table */}
        {loading ? (
          <div className="py-20 text-center text-sm" style={{ color: "rgba(255,255,255,0.4)" }}>
            Loading inventory...
          </div>
        ) : filtered.length === 0 ? (
          <div
            className="py-16 text-center rounded-2xl"
            style={{ background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.06)" }}
          >
            <FiArchive size={36} className="mx-auto mb-3" style={{ color: "rgba(255,255,255,0.2)" }} />
            <p className="text-sm font-semibold" style={{ color: "#f1f5f9" }}>
              No inventory records found
            </p>
          </div>
        ) : (
          <div className="rounded-2xl overflow-hidden" style={{ border: "1px solid rgba(255,255,255,0.08)" }}>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead
                  style={{
                    background: "rgba(139,92,246,0.08)",
                    borderBottom: "1px solid rgba(255,255,255,0.08)",
                    color: "rgba(255,255,255,0.5)",
                  }}
                >
                  <tr>
                    <th className="p-3.5">Product</th>
                    <th className="p-3.5">SKU</th>
                    <th className="p-3.5">Available Stock</th>
                    <th className="p-3.5">Status</th>
                    <th className="p-3.5 text-right">Quick Stock Update</th>
                  </tr>
                </thead>
                <tbody className="divide-y" style={{ borderColor: "rgba(255,255,255,0.04)" }}>
                  {filtered.map((p) => {
                    const cfg = STATUS_CONFIG[p.stockStatus] || STATUS_CONFIG.HEALTHY;
                    const isEditing = editingId === p._id;

                    return (
                      <tr key={p._id} className="hover:bg-white/[0.02] transition-colors">
                        <td className="p-3.5">
                          <div className="flex items-center gap-3">
                            <img
                              src={getImageUrl(p.thumbnail || p.images?.[0])}
                              alt={p.name}
                              className="w-10 h-10 object-cover rounded-lg shrink-0"
                            />
                            <div>
                              <p className="font-semibold line-clamp-1" style={{ color: "#f1f5f9" }}>
                                {p.name}
                              </p>
                              <span className="text-[10px]" style={{ color: "rgba(255,255,255,0.4)" }}>
                                {p.category?.name || "General"}
                              </span>
                            </div>
                          </div>
                        </td>
                        <td className="p-3.5 font-mono" style={{ color: "rgba(255,255,255,0.5)" }}>
                          {p.sku || "—"}
                        </td>
                        <td className="p-3.5">
                          <span className="font-bold text-sm" style={{ color: "#f1f5f9" }}>
                            {p.stock} units
                          </span>
                        </td>
                        <td className="p-3.5">
                          <span
                            className="px-2.5 py-1 rounded-md text-[10px] font-black tracking-wider uppercase"
                            style={{ background: cfg.bg, color: cfg.color }}
                          >
                            {cfg.label}
                          </span>
                        </td>
                        <td className="p-3.5 text-right">
                          {isEditing ? (
                            <div className="flex items-center justify-end gap-2">
                              <input
                                type="number"
                                min={0}
                                value={newStock}
                                onChange={(e) => setNewStock(e.target.value)}
                                className="w-20 px-2 py-1 rounded-lg text-xs outline-none"
                                style={{
                                  background: "rgba(255,255,255,0.06)",
                                  border: "1px solid rgba(139,92,246,0.4)",
                                  color: "#f1f5f9",
                                }}
                              />
                              <button
                                onClick={() => handleUpdateStock(p._id)}
                                className="px-3 py-1 rounded-lg text-xs font-bold"
                                style={{ background: "linear-gradient(135deg, #8b5cf6, #6d28d9)", color: "#fff" }}
                              >
                                Save
                              </button>
                              <button
                                onClick={() => setEditingId(null)}
                                className="px-2 py-1 rounded-lg text-xs"
                                style={{ color: "rgba(255,255,255,0.4)" }}
                              >
                                Cancel
                              </button>
                            </div>
                          ) : (
                            <button
                              onClick={() => {
                                setEditingId(p._id);
                                setNewStock(p.stock);
                              }}
                              className="flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-semibold ml-auto transition-all"
                              style={{
                                background: "rgba(255,255,255,0.05)",
                                border: "1px solid rgba(255,255,255,0.08)",
                                color: "rgba(255,255,255,0.7)",
                              }}
                            >
                              <FiEdit2 size={12} />
                              Update Stock
                            </button>
                          )}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    </>
  );
};

export default SellerInventoryPage;
