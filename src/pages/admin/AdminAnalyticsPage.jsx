import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import toast from "react-hot-toast";
import { useAuth } from "../../hooks/useAuth";
import { useSocket } from "../../hooks/useSocket";
import { fetchAdminAnalytics } from "../../redux/slices/analyticsSlice";
import axios from "../../services/api";
import { getImageUrl, formatCurrency } from "../../utils/formatters";
import {
  BarChart3,
  Upload,
  Download,
  AlertTriangle,
  Shield,
  TrendingUp,
  Users,
  DollarSign,
  PackageCheck,
  Package,
} from "lucide-react";

const AdminAnalyticsPage = () => {
  const dispatch = useDispatch();
  const { token } = useAuth();
  const { data, loading } = useSelector((state) => state.analytics);

  const [importJsonText, setImportJsonText] = useState("");
  const [importResult, setImportResult] = useState(null);
  const [inventoryTab, setInventoryTab] = useState("lowStock"); // "lowStock" | "allProducts"

  useSocket(token, {
    order_updated: (payload) => {
      toast.success(
        `Order #${payload.orderNumber} updated to ${payload.status.toUpperCase()}`,
      );
      dispatch(fetchAdminAnalytics());
    },
    order_cancelled: (payload) => {
      toast.error(`Order #${payload.orderNumber} was cancelled`);
      dispatch(fetchAdminAnalytics());
    },
    order_refunded: (payload) => {
      toast.success(
        `Refund of ₹${payload.refundAmount} processed for order #${payload.orderNumber}`,
      );
      dispatch(fetchAdminAnalytics());
    },
    inventory_low_stock: () => {
      toast.warn("Inventory low stock alert received. Refreshing analytics...");
      dispatch(fetchAdminAnalytics());
    },
    inventory_updated: () => {
      dispatch(fetchAdminAnalytics());
    },
    audit_log_created: () => {
      dispatch(fetchAdminAnalytics());
    },
  });

  useEffect(() => {
    dispatch(fetchAdminAnalytics());
  }, [dispatch]);

  const handleCsvImport = async (e) => {
    e.preventDefault();
    try {
      const parsedData = JSON.parse(importJsonText);
      const res = await axios.post("/bulk/import/products", {
        productsData: parsedData,
        fileName: "batch_products.json",
      });
      setImportResult(res.data);
      dispatch(fetchAdminAnalytics());
    } catch (err) {
      toast.error(err.response?.data?.message || err.message || "Import failed");
    }
  };

  const handleExportCsv = async () => {
    try {
      const res = await axios.get("/bulk/export/products");
      const blob = new Blob([res.data], { type: "text/csv" });
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `catalog_export_${Date.now()}.csv`;
      a.click();
    } catch (err) {
      toast.error("Export failed");
    }
  };

  const displayedInventory =
    inventoryTab === "allProducts"
      ? data?.inventory?.allProducts || data?.inventory?.lowStockItems || []
      : data?.inventory?.lowStockItems || [];

  return (
    <div className="space-y-8 p-6 text-slate-100 bg-[#0c0b14] min-h-screen">
      {/* Header Banner */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-800 pb-5">
        <div>
          <h1 className="text-3xl font-extrabold tracking-tight text-white flex items-center gap-3">
            <BarChart3 className="w-8 h-8 text-purple-400" /> Business Analytics
            & Real-Time Operations
          </h1>
          <p className="text-sm text-slate-400 mt-1">
            Real-time live storefront telemetry, inventory health metrics, and catalog operations.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={handleExportCsv}
            className="px-4 py-2.5 bg-slate-800 hover:bg-slate-700 text-white rounded-xl font-bold text-xs flex items-center gap-2 border border-slate-700 transition shadow-lg"
          >
            <Download className="w-4 h-4 text-purple-400" /> Export CSV Catalog
          </button>
        </div>
      </div>

      {loading ? (
        <div className="py-20 text-center text-slate-400 font-semibold text-base animate-pulse">
          Connecting to Real-time Operations Engine…
        </div>
      ) : (
        <>
          {/* Executive KPI Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-5 shadow-xl relative overflow-hidden">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">
                  Total Sales Revenue
                </span>
                <span className="p-2 bg-emerald-500/10 text-emerald-400 rounded-xl border border-emerald-500/20">
                  <DollarSign className="w-5 h-5" />
                </span>
              </div>
              <div className="mt-3 text-3xl font-black text-white font-mono">
                ₹{data?.metrics?.totalRevenue?.toLocaleString("en-IN") || "0"}
              </div>
              <div className="mt-2 text-[11px] font-semibold text-emerald-400 flex items-center gap-1">
                <TrendingUp className="w-3.5 h-3.5" /> Live Gross Sales
              </div>
            </div>

            <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-5 shadow-xl relative overflow-hidden">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">
                  Average Order Value
                </span>
                <span className="p-2 bg-purple-500/10 text-purple-400 rounded-xl border border-purple-500/20">
                  <TrendingUp className="w-5 h-5" />
                </span>
              </div>
              <div className="mt-3 text-3xl font-black text-white font-mono">
                ₹{data?.metrics?.averageOrderValue?.toLocaleString("en-IN") || "0"}
              </div>
              <div className="mt-2 text-[11px] text-purple-400 font-medium">AOV per checkout</div>
            </div>

            <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-5 shadow-xl relative overflow-hidden">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">
                  Completed Orders
                </span>
                <span className="p-2 bg-amber-500/10 text-amber-400 rounded-xl border border-amber-500/20">
                  <PackageCheck className="w-5 h-5" />
                </span>
              </div>
              <div className="mt-3 text-3xl font-black text-white font-mono">
                {data?.metrics?.totalOrders || 0}
              </div>
              <div className="mt-2 text-[11px] text-amber-400 font-medium">Total Fulfilled Orders</div>
            </div>

            <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-5 shadow-xl relative overflow-hidden">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">
                  Active Customer Base
                </span>
                <span className="p-2 bg-indigo-500/10 text-indigo-400 rounded-xl border border-indigo-500/20">
                  <Users className="w-5 h-5" />
                </span>
              </div>
              <div className="mt-3 text-3xl font-black text-white font-mono">
                {data?.metrics?.totalCustomers || 0}
              </div>
              <div className="mt-2 text-[11px] text-indigo-400 font-medium">Registered Buyers</div>
            </div>
          </div>

          {/* Real-time Storefront Inventory & Catalog Stock Operations */}
          <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-6 space-y-5 shadow-2xl">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800 pb-4">
              <div>
                <h2 className="text-xl font-extrabold text-white flex items-center gap-2.5">
                  <AlertTriangle className="w-5 h-5 text-amber-400" /> Live Inventory & Website Stock Status
                </h2>
                <p className="text-xs text-slate-400 mt-0.5">
                  Live real-time stock levels of active products on your store frontend.
                </p>
              </div>

              {/* Tab Selector Buttons */}
              <div className="flex items-center gap-2 bg-slate-950 p-1 rounded-xl border border-slate-800">
                <button
                  type="button"
                  onClick={() => setInventoryTab("lowStock")}
                  className={`px-3.5 py-1.5 rounded-lg text-xs font-bold transition ${
                    inventoryTab === "lowStock"
                      ? "bg-purple-600 text-white shadow-md shadow-purple-600/30"
                      : "text-slate-400 hover:text-white"
                  }`}
                >
                  Low / Out of Stock ({data?.inventory?.lowStockItems?.length || 0})
                </button>
                <button
                  type="button"
                  onClick={() => setInventoryTab("allProducts")}
                  className={`px-3.5 py-1.5 rounded-lg text-xs font-bold transition ${
                    inventoryTab === "allProducts"
                      ? "bg-purple-600 text-white shadow-md shadow-purple-600/30"
                      : "text-slate-400 hover:text-white"
                  }`}
                >
                  All Live Store Products ({data?.inventory?.totalProducts || data?.inventory?.allProducts?.length || 0})
                </button>
              </div>
            </div>

            <div className="overflow-x-auto rounded-xl border border-slate-800/80">
              <table className="w-full text-left text-sm text-slate-200 min-w-[650px]">
                <thead className="bg-slate-950 text-xs text-purple-300 uppercase font-extrabold border-b border-slate-800">
                  <tr>
                    <th className="py-3.5 px-4">Live Product</th>
                    <th className="py-3.5 px-4">SKU</th>
                    <th className="py-3.5 px-4">Price</th>
                    <th className="py-3.5 px-4">Stock Left</th>
                    <th className="py-3.5 px-4">Min. Threshold</th>
                    <th className="py-3.5 px-4">Stock Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/60 font-medium">
                  {displayedInventory.length === 0 ? (
                    <tr>
                      <td colSpan={6} className="py-10 text-center text-slate-500 italic">
                        No items found in this section. All store products are well stocked!
                      </td>
                    </tr>
                  ) : (
                    displayedInventory.map((item) => {
                      const img = getImageUrl(item.thumbnail || item.images?.[0]);
                      const isOutOfStock = item.stock === 0;
                      const isLowStock = !isOutOfStock && item.stock <= (item.lowStockThreshold || 10);

                      return (
                        <tr key={item._id} className="hover:bg-slate-800/40 transition-colors">
                          <td className="py-3 px-4 flex items-center gap-3">
                            {img ? (
                              <img
                                src={img}
                                alt={item.name}
                                className="w-10 h-10 object-cover rounded-lg border border-slate-700 bg-slate-950"
                              />
                            ) : (
                              <div className="w-10 h-10 rounded-lg bg-slate-800 flex items-center justify-center text-slate-500">
                                <Package size={18} />
                              </div>
                            )}
                            <div>
                              <p className="font-bold text-white text-sm line-clamp-1">{item.name}</p>
                              <p className="text-[11px] font-mono text-slate-400">ID: {item._id?.slice(-6)}</p>
                            </div>
                          </td>
                          <td className="py-3 px-4 font-mono text-xs text-slate-400">
                            {item.sku || `SKU-${item._id?.slice(-5)}`}
                          </td>
                          <td className="py-3 px-4 font-mono font-bold text-emerald-400">
                            {formatCurrency(item.discountPrice > 0 ? item.discountPrice : item.price)}
                          </td>
                          <td className="py-3 px-4 font-mono font-bold text-base">
                            <span className={isOutOfStock ? "text-rose-400" : isLowStock ? "text-amber-400" : "text-emerald-400"}>
                              {item.stock} units
                            </span>
                          </td>
                          <td className="py-3 px-4 text-slate-400 font-mono">
                            {item.lowStockThreshold || 10} units
                          </td>
                          <td className="py-3 px-4">
                            <span
                              className={`px-3 py-1 text-[11px] font-black tracking-wider uppercase rounded-full border ${
                                isOutOfStock
                                  ? "bg-rose-950/80 text-rose-300 border-rose-500/40"
                                  : isLowStock
                                  ? "bg-amber-950/80 text-amber-300 border-amber-500/40"
                                  : "bg-emerald-950/80 text-emerald-300 border-emerald-500/40"
                              }`}
                            >
                              {isOutOfStock ? "OUT OF STOCK" : isLowStock ? "LOW STOCK" : "IN STOCK"}
                            </span>
                          </td>
                        </tr>
                      );
                    })
                  )}
                </tbody>
              </table>
            </div>
          </div>

          {/* Bulk Product CSV / JSON Import Hub */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-4 shadow-xl">
              <h2 className="text-lg font-bold text-white flex items-center gap-2">
                <Upload className="w-5 h-5 text-indigo-400" /> Bulk Product Batch Import
              </h2>
              <form onSubmit={handleCsvImport} className="space-y-3">
                <textarea
                  rows={4}
                  value={importJsonText}
                  onChange={(e) => setImportJsonText(e.target.value)}
                  placeholder='Paste JSON array of products e.g. [{"name":"Shirt","price":499,"stock":50}]'
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl p-3 text-xs font-mono text-slate-300 focus:outline-none focus:border-purple-500"
                />
                <button
                  type="submit"
                  className="w-full py-2.5 bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs uppercase tracking-wider rounded-xl transition shadow-lg shadow-indigo-600/30"
                >
                  Run Batch Import
                </button>
              </form>

              {importResult && (
                <div className="p-3 bg-emerald-950/60 border border-emerald-500/30 text-emerald-300 rounded-xl text-xs font-mono">
                  ✔ Imported {importResult.importedCount || 0} products successfully!
                </div>
              )}
            </div>

            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-4 shadow-xl">
              <h2 className="text-lg font-bold text-white flex items-center gap-2">
                <Shield className="w-5 h-5 text-purple-400" /> System Security & Audit Log Stream
              </h2>
              <div className="space-y-2 max-h-48 overflow-y-auto font-mono text-xs text-slate-400 pr-1">
                {data?.recentAuditLogs?.length === 0 ? (
                  <p className="italic text-slate-500">No recent audit events logged.</p>
                ) : (
                  data?.recentAuditLogs?.map((log) => (
                    <div
                      key={log._id}
                      className="p-2 bg-slate-950/70 rounded-lg border border-slate-800 flex items-center justify-between gap-2"
                    >
                      <span className="text-purple-300 truncate">{log.action || "SYSTEM_EVENT"}</span>
                      <span className="text-[10px] text-slate-500 shrink-0">
                        {new Date(log.createdAt).toLocaleTimeString()}
                      </span>
                    </div>
                  ))
                )}
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default AdminAnalyticsPage;
