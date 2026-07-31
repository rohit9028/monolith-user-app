import { useEffect, useState, Fragment } from "react";
import { useDispatch, useSelector } from "react-redux";
import toast from "react-hot-toast";
import {
  FiPackage,
  FiDownload,
  FiRefreshCw,
  FiFilter,
  FiEye,
  FiXCircle,
  FiX,
  FiDollarSign,
  FiClock,
  FiCheckCircle,
  FiShoppingBag,
} from "react-icons/fi";
import { motion, AnimatePresence } from "framer-motion";

import Button from "../../components/ui/Button";
import Loader from "../../components/ui/Loader";

import {
  fetchAllOrders,
  updateOrderStatusAsync,
  processRefundAsync,
  downloadInvoiceAsync,
  cancelOrderAsync,
  selectAdminOrders,
  selectAdminOrderPagination,
  selectOrderLoading,
  selectOrderActionLoading,
  selectInvoiceLoading,
} from "../../redux/slices/orderSlice";
import { formatCurrency, formatDate } from "../../utils/formatters";

const ORDER_STATUSES = ["pending", "processing", "shipped", "delivered", "cancelled"];
const PAYMENT_STATUSES = ["pending", "paid", "failed", "refunded"];

const AdminOrdersPage = () => {
  const dispatch = useDispatch();
  const orders = useSelector(selectAdminOrders);
  const pagination = useSelector(selectAdminOrderPagination);
  const loading = useSelector(selectOrderLoading);
  const actionLoading = useSelector(selectOrderActionLoading);
  const invoiceLoading = useSelector(selectInvoiceLoading);

  const [page, setPage] = useState(1);
  const [filters, setFilters] = useState({ orderStatus: "", paymentStatus: "", paymentMethod: "" });
  const [showFilters, setShowFilters] = useState(false);
  const [expandedId, setExpandedId] = useState(null);

  // Refund modal state
  const [refundModal, setRefundModal] = useState(null);
  const [refundAmount, setRefundAmount] = useState("");
  const [refundNotes, setRefundNotes] = useState("");

  // Status update modal
  const [statusUpdateId, setStatusUpdateId] = useState(null);
  const [newOrderStatus, setNewOrderStatus] = useState("");
  const [newPaymentStatus, setNewPaymentStatus] = useState("");

  useEffect(() => {
    dispatch(fetchAllOrders({ page, limit: 15, ...filters }));
  }, [dispatch, page, filters]);

  const handleStatusUpdate = (orderId) => {
    const data = {};
    if (newOrderStatus) data.orderStatus = newOrderStatus;
    if (newPaymentStatus) data.paymentStatus = newPaymentStatus;
    if (!data.orderStatus && !data.paymentStatus) {
      toast.error("Select at least one status to update");
      return;
    }
    dispatch(updateOrderStatusAsync({ id: orderId, data }));
    setStatusUpdateId(null);
    setNewOrderStatus("");
    setNewPaymentStatus("");
  };

  const handleRefund = () => {
    if (!refundModal) return;
    dispatch(
      processRefundAsync({
        id: refundModal._id,
        data: {
          refundAmount: refundAmount ? Number(refundAmount) : undefined,
          notes: refundNotes || undefined,
        },
      })
    );
    setRefundModal(null);
    setRefundAmount("");
    setRefundNotes("");
  };

  // Helper for Order Status Badges
  const renderStatusBadge = (statusStr) => {
    const s = (statusStr || "").toLowerCase();
    let styleClasses = "bg-slate-950 text-slate-400 border-slate-800";

    if (s === "pending") {
      styleClasses = "bg-amber-950/80 text-amber-300 border-amber-500/40";
    } else if (s === "processing" || s === "shipped") {
      styleClasses = "bg-blue-950/80 text-blue-300 border-blue-500/40";
    } else if (s === "delivered" || s === "paid") {
      styleClasses = "bg-emerald-950/80 text-emerald-300 border-emerald-500/40";
    } else if (s === "cancelled" || s === "failed") {
      styleClasses = "bg-rose-950/80 text-rose-300 border-rose-500/40";
    } else if (s === "refunded") {
      styleClasses = "bg-purple-950/80 text-purple-300 border-purple-500/40";
    }

    return (
      <span className={`inline-flex px-2.5 py-1 text-[11px] font-black uppercase tracking-wider rounded-full border shadow-sm ${styleClasses}`}>
        {statusStr}
      </span>
    );
  };

  if (loading && orders.length === 0) {
    return (
      <div className="py-20 flex justify-center">
        <Loader />
      </div>
    );
  }

  // Calculate order stats
  const pendingCount = orders.filter((o) => o.orderStatus === "pending").length;
  const paidCount = orders.filter((o) => o.paymentStatus === "paid").length;
  const refundedCount = orders.filter((o) => o.paymentStatus === "refunded").length;

  return (
    <div className="space-y-6 text-slate-100">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-800 pb-5">
        <div>
          <h1 className="text-2xl font-bold font-display text-white flex items-center gap-2.5">
            <FiShoppingBag className="text-purple-400" /> Orders Management & Fulfillment
          </h1>
          <p className="text-xs text-slate-400 mt-1">
            Track customer orders, manage fulfillment statuses, invoices, and process bank refunds.
          </p>
        </div>
        <div className="flex items-center gap-2 self-start md:self-auto">
          <button
            onClick={() => setShowFilters(!showFilters)}
            className="px-4 py-2.5 bg-slate-900 hover:bg-slate-800 text-slate-200 border border-slate-700 rounded-xl text-xs font-bold transition flex items-center gap-2 shadow-sm"
          >
            <FiFilter className="text-purple-400" size={15} /> Filters
          </button>
          <button
            onClick={() => dispatch(fetchAllOrders({ page, limit: 15, ...filters }))}
            className="px-4 py-2.5 bg-purple-600/80 hover:bg-purple-500 text-white rounded-xl text-xs font-bold transition flex items-center gap-2 shadow-lg shadow-purple-600/30"
          >
            <FiRefreshCw size={15} /> Refresh List
          </button>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
        <div className="bg-slate-900/90 border border-slate-800 p-4 rounded-2xl flex items-center justify-between shadow-md">
          <div>
            <p className="text-xs text-slate-400 font-medium">Total Page Orders</p>
            <p className="text-2xl font-extrabold text-white mt-1">{orders.length}</p>
          </div>
          <div className="p-3 bg-purple-500/10 text-purple-400 rounded-xl border border-purple-500/20">
            <FiPackage size={20} />
          </div>
        </div>

        <div className="bg-slate-900/90 border border-slate-800 p-4 rounded-2xl flex items-center justify-between shadow-md">
          <div>
            <p className="text-xs text-slate-400 font-medium">Pending Orders</p>
            <p className="text-2xl font-extrabold text-amber-400 mt-1">{pendingCount}</p>
          </div>
          <div className="p-3 bg-amber-500/10 text-amber-400 rounded-xl border border-amber-500/20">
            <FiClock size={20} />
          </div>
        </div>

        <div className="bg-slate-900/90 border border-slate-800 p-4 rounded-2xl flex items-center justify-between shadow-md">
          <div>
            <p className="text-xs text-slate-400 font-medium">Paid Orders</p>
            <p className="text-2xl font-extrabold text-emerald-400 mt-1">{paidCount}</p>
          </div>
          <div className="p-3 bg-emerald-500/10 text-emerald-400 rounded-xl border border-emerald-500/20">
            <FiCheckCircle size={20} />
          </div>
        </div>

        <div className="bg-slate-900/90 border border-slate-800 p-4 rounded-2xl flex items-center justify-between shadow-md">
          <div>
            <p className="text-xs text-slate-400 font-medium">Refunded Orders</p>
            <p className="text-2xl font-extrabold text-rose-400 mt-1">{refundedCount}</p>
          </div>
          <div className="p-3 bg-rose-500/10 text-rose-400 rounded-xl border border-rose-500/20">
            <FiDollarSign size={20} />
          </div>
        </div>
      </div>

      {/* Filters Dropdown */}
      <AnimatePresence>
        {showFilters && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden"
          >
            <div className="p-4 bg-slate-900 border border-slate-800 rounded-2xl flex flex-wrap items-center gap-4 shadow-xl">
              <select
                value={filters.orderStatus}
                onChange={(e) => {
                  setFilters({ ...filters, orderStatus: e.target.value });
                  setPage(1);
                }}
                className="bg-[#1c182b] border border-purple-500/30 text-white rounded-xl px-3.5 py-2 text-sm focus:outline-none focus:border-purple-500"
              >
                <option value="" className="bg-[#13111c]">All Order Statuses</option>
                {ORDER_STATUSES.map((s) => (
                  <option key={s} value={s} className="bg-[#13111c]">
                    {s.charAt(0).toUpperCase() + s.slice(1)}
                  </option>
                ))}
              </select>

              <select
                value={filters.paymentStatus}
                onChange={(e) => {
                  setFilters({ ...filters, paymentStatus: e.target.value });
                  setPage(1);
                }}
                className="bg-[#1c182b] border border-purple-500/30 text-white rounded-xl px-3.5 py-2 text-sm focus:outline-none focus:border-purple-500"
              >
                <option value="" className="bg-[#13111c]">All Payment Statuses</option>
                {PAYMENT_STATUSES.map((s) => (
                  <option key={s} value={s} className="bg-[#13111c]">
                    {s.charAt(0).toUpperCase() + s.slice(1)}
                  </option>
                ))}
              </select>

              <select
                value={filters.paymentMethod}
                onChange={(e) => {
                  setFilters({ ...filters, paymentMethod: e.target.value });
                  setPage(1);
                }}
                className="bg-[#1c182b] border border-purple-500/30 text-white rounded-xl px-3.5 py-2 text-sm focus:outline-none focus:border-purple-500"
              >
                <option value="" className="bg-[#13111c]">All Payment Methods</option>
                <option value="card" className="bg-[#13111c]">Card / Razorpay</option>
                <option value="cod" className="bg-[#13111c]">Cash on Delivery</option>
                <option value="upi" className="bg-[#13111c]">UPI</option>
              </select>

              <button
                onClick={() => {
                  setFilters({ orderStatus: "", paymentStatus: "", paymentMethod: "" });
                  setPage(1);
                }}
                className="px-4 py-2 text-xs font-bold text-purple-400 hover:text-purple-300 hover:underline"
              >
                Clear Filters
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Orders Table */}
      {orders.length === 0 ? (
        <div className="text-center py-20 text-slate-500 bg-slate-900/60 border border-slate-800 rounded-2xl">
          <FiPackage className="mx-auto text-4xl mb-3 text-slate-600" />
          <p className="font-semibold text-slate-400">No orders found matching your criteria.</p>
        </div>
      ) : (
        <div className="overflow-hidden rounded-2xl border border-slate-800 bg-slate-900/70 shadow-2xl">
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left border-collapse">
              <thead>
                <tr className="uppercase text-xs font-extrabold border-b border-purple-500/20 bg-purple-950/40 text-purple-300">
                  <th className="px-4 py-3.5">Order Info</th>
                  <th className="px-4 py-3.5">Customer</th>
                  <th className="px-4 py-3.5">Date</th>
                  <th className="px-4 py-3.5">Total Amount</th>
                  <th className="px-4 py-3.5">Payment</th>
                  <th className="px-4 py-3.5">Order Status</th>
                  <th className="px-4 py-3.5 text-center">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/80">
                {orders.map((order) => (
                  <Fragment key={order._id}>
                    <tr className="hover:bg-slate-800/50 transition-colors">
                      <td className="px-4 py-3.5">
                        <p className="font-mono font-extrabold text-white text-sm">{order.orderNumber}</p>
                        <p className="text-xs text-slate-400 mt-0.5">{order.items?.length} item(s)</p>
                      </td>
                      <td className="px-4 py-3.5">
                        <p className="font-bold text-white">{order.user?.name || "—"}</p>
                        <p className="text-xs text-slate-400 font-mono">{order.user?.email || ""}</p>
                      </td>
                      <td className="px-4 py-3.5 text-slate-300 text-xs font-medium">
                        {formatDate(order.createdAt)}
                      </td>
                      <td className="px-4 py-3.5 font-mono font-extrabold text-white text-base">
                        {formatCurrency(order.totalAmount)}
                      </td>
                      <td className="px-4 py-3.5 space-y-1">
                        <div>{renderStatusBadge(order.paymentStatus)}</div>
                        <p className="text-[10px] font-mono font-bold text-purple-300 uppercase tracking-wider">
                          {order.paymentMethod}
                        </p>
                      </td>
                      <td className="px-4 py-3.5">
                        {renderStatusBadge(order.orderStatus)}
                      </td>
                      <td className="px-4 py-3.5">
                        <div className="flex items-center justify-center gap-1.5">
                          <button
                            onClick={() => setExpandedId(expandedId === order._id ? null : order._id)}
                            className="p-2 bg-slate-800 hover:bg-indigo-600 text-indigo-300 hover:text-white rounded-lg border border-slate-700 transition shadow-sm"
                            title="View Order Details"
                          >
                            <FiEye size={15} />
                          </button>

                          <button
                            onClick={() => dispatch(downloadInvoiceAsync(order._id))}
                            className="p-2 bg-slate-800 hover:bg-purple-600 text-purple-300 hover:text-white rounded-lg border border-slate-700 transition shadow-sm"
                            title="Download PDF Invoice"
                          >
                            <FiDownload size={15} />
                          </button>

                          <button
                            onClick={() => {
                              setStatusUpdateId(order._id);
                              setNewOrderStatus(order.orderStatus);
                              setNewPaymentStatus(order.paymentStatus);
                            }}
                            className="p-2 bg-slate-800 hover:bg-amber-600 text-amber-300 hover:text-white rounded-lg border border-slate-700 transition shadow-sm"
                            title="Update Status"
                          >
                            <FiRefreshCw size={15} />
                          </button>

                          {order.paymentStatus === "paid" && order.refundStatus !== "completed" && (
                            <button
                              onClick={() => setRefundModal(order)}
                              className="p-2 bg-rose-950/60 hover:bg-rose-600 text-rose-400 hover:text-white rounded-lg border border-rose-500/40 transition shadow-sm"
                              title="Process Bank Refund"
                            >
                              <FiXCircle size={15} />
                            </button>
                          )}
                        </div>
                      </td>
                    </tr>

                    {/* Order Details Expanded Panel */}
                    {expandedId === order._id && (
                      <tr className="bg-slate-950/80">
                        <td colSpan="7" className="px-6 py-5 border-b border-purple-500/20">
                          <div className="space-y-6 text-xs text-slate-300">
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                              {/* Products summary list */}
                              <div className="bg-slate-900 border border-slate-800 rounded-xl p-4 space-y-3 shadow-md">
                                <h4 className="font-extrabold text-purple-300 uppercase tracking-wider text-xs border-b border-purple-500/20 pb-2">
                                  Items Ordered ({order.items?.length})
                                </h4>
                                <div className="space-y-2 max-h-[240px] overflow-y-auto pr-1">
                                  {order.items?.map((item, itemIdx) => (
                                    <div
                                      key={itemIdx}
                                      className="flex items-center gap-3 bg-slate-950 border border-slate-800 p-2.5 rounded-lg"
                                    >
                                      {item.image ? (
                                        <img
                                          src={item.image}
                                          alt={item.name}
                                          className="h-10 w-10 object-cover rounded-lg border border-slate-700 bg-slate-900"
                                        />
                                      ) : (
                                        <div className="h-10 w-10 bg-slate-900 rounded-lg border border-slate-800 flex items-center justify-center text-slate-500">
                                          <FiPackage size={16} />
                                        </div>
                                      )}
                                      <div className="flex-1 min-w-0">
                                        <p className="font-bold text-white truncate text-xs">{item.name}</p>
                                        <p className="text-slate-400 font-mono text-[11px] mt-0.5">
                                          {item.quantity} x {formatCurrency(item.discountPrice || item.price)}
                                        </p>
                                      </div>
                                    </div>
                                  ))}
                                </div>
                              </div>

                              {/* Shipping address & Financials */}
                              <div className="bg-slate-900 border border-slate-800 rounded-xl p-4 space-y-3 shadow-md">
                                <h4 className="font-extrabold text-purple-300 uppercase tracking-wider text-xs border-b border-purple-500/20 pb-2">
                                  Dispatch & Billing Summary
                                </h4>
                                <div className="bg-slate-950 border border-slate-800 p-3 rounded-lg space-y-1 text-slate-300">
                                  <p className="font-bold text-white">{order.shippingAddress?.fullName}</p>
                                  <p>{order.shippingAddress?.addressLine1}</p>
                                  {order.shippingAddress?.addressLine2 && <p>{order.shippingAddress.addressLine2}</p>}
                                  <p>
                                    {order.shippingAddress?.city}, {order.shippingAddress?.state} - {order.shippingAddress?.postalCode}
                                  </p>
                                  <p className="pt-1 text-purple-300 font-mono text-[11px]">Phone: {order.shippingAddress?.phone}</p>
                                </div>

                                <div className="bg-slate-950 border border-slate-800 p-3 rounded-lg space-y-1.5 font-mono text-xs">
                                  <div className="flex justify-between text-slate-400">
                                    <span>Subtotal:</span>
                                    <span>{formatCurrency(order.subtotal)}</span>
                                  </div>
                                  <div className="flex justify-between text-slate-400">
                                    <span>Tax (18%):</span>
                                    <span>{formatCurrency(order.tax)}</span>
                                  </div>
                                  <div className="flex justify-between text-slate-400">
                                    <span>Shipping Charge:</span>
                                    <span>{formatCurrency(order.shippingCharge)}</span>
                                  </div>
                                  {order.discount + order.couponDiscount > 0 && (
                                    <div className="flex justify-between text-rose-400">
                                      <span>Discount Applied:</span>
                                      <span>-{formatCurrency(order.discount + order.couponDiscount)}</span>
                                    </div>
                                  )}
                                  <div className="flex justify-between text-emerald-400 border-t border-slate-800 pt-1.5 mt-1.5 font-extrabold text-sm">
                                    <span>Grand Total:</span>
                                    <span>{formatCurrency(order.totalAmount)}</span>
                                  </div>
                                </div>
                              </div>

                              {/* Chronological order timeline stages */}
                              <div className="bg-slate-900 border border-slate-800 rounded-xl p-4 space-y-3 shadow-md">
                                <h4 className="font-extrabold text-purple-300 uppercase tracking-wider text-xs border-b border-purple-500/20 pb-2">
                                  Order Stage Timeline
                                </h4>
                                <div className="space-y-4 pl-3 border-l-2 border-slate-800 relative mt-3 ml-2">
                                  {order.timeline && order.timeline.length > 0 ? (
                                    order.timeline.map((step, sIdx) => (
                                      <div key={sIdx} className="relative">
                                        <span className="absolute -left-[17px] top-1.5 h-2.5 w-2.5 rounded-full bg-purple-500 border border-slate-950 ring-4 ring-purple-950" />
                                        <div className="leading-tight">
                                          <span className="font-bold uppercase text-[10px] text-purple-300">
                                            {step.status}
                                          </span>
                                          <p className="text-[10px] text-slate-400 mt-0.5">{formatDate(step.timestamp)}</p>
                                          {step.remarks && (
                                            <p className="text-[10px] text-slate-400 italic mt-1 bg-slate-950 p-2 rounded border border-slate-800">
                                              {step.remarks}
                                            </p>
                                          )}
                                        </div>
                                      </div>
                                    ))
                                  ) : (
                                    <p className="text-slate-500 italic">No timeline entries registered.</p>
                                  )}
                                </div>
                              </div>
                            </div>
                          </div>
                        </td>
                      </tr>
                    )}
                  </Fragment>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Pagination */}
      {pagination && pagination.totalPages > 1 && (
        <div className="flex items-center justify-center gap-3 mt-8">
          <button
            disabled={page <= 1}
            onClick={() => setPage((p) => p - 1)}
            className="px-4 py-2 bg-slate-900 hover:bg-slate-800 disabled:opacity-50 text-slate-200 border border-slate-800 rounded-xl text-xs font-bold transition shadow-sm"
          >
            Previous
          </button>
          <span className="text-xs text-slate-400 font-mono px-4">
            Page {page} of {pagination.totalPages}
          </span>
          <button
            disabled={page >= pagination.totalPages}
            onClick={() => setPage((p) => p + 1)}
            className="px-4 py-2 bg-slate-900 hover:bg-slate-800 disabled:opacity-50 text-slate-200 border border-slate-800 rounded-xl text-xs font-bold transition shadow-sm"
          >
            Next
          </button>
        </div>
      )}

      {/* Status update modal */}
      {statusUpdateId && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4 animate-fade-in" onClick={() => setStatusUpdateId(null)}>
          <div className="bg-[#13111c] border border-purple-500/30 w-full max-w-md rounded-2xl shadow-2xl overflow-hidden text-slate-100 p-6 space-y-5" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between border-b border-purple-500/20 pb-3">
              <h3 className="font-bold text-lg text-white flex items-center gap-2">
                <FiRefreshCw className="text-purple-400" /> Update Order Status
              </h3>
              <button onClick={() => setStatusUpdateId(null)} className="text-slate-400 hover:text-white p-1 rounded-lg hover:bg-slate-800">
                <FiX size={18} />
              </button>
            </div>
            <div className="space-y-4">
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-purple-300 mb-1.5">Order Status</label>
                <select
                  value={newOrderStatus}
                  onChange={(e) => setNewOrderStatus(e.target.value)}
                  className="w-full bg-[#1c182b] border border-purple-500/30 text-white rounded-lg px-3.5 py-2.5 text-sm focus:outline-none focus:border-purple-500"
                >
                  {ORDER_STATUSES.map((s) => (
                    <option key={s} value={s} className="bg-[#13111c] text-white">
                      {s.charAt(0).toUpperCase() + s.slice(1)}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-purple-300 mb-1.5">Payment Status</label>
                <select
                  value={newPaymentStatus}
                  onChange={(e) => setNewPaymentStatus(e.target.value)}
                  className="w-full bg-[#1c182b] border border-purple-500/30 text-white rounded-lg px-3.5 py-2.5 text-sm focus:outline-none focus:border-purple-500"
                >
                  {PAYMENT_STATUSES.map((s) => (
                    <option key={s} value={s} className="bg-[#13111c] text-white">
                      {s.charAt(0).toUpperCase() + s.slice(1)}
                    </option>
                  ))}
                </select>
              </div>
              <div className="flex gap-3 pt-3 border-t border-purple-500/20">
                <button
                  onClick={() => handleStatusUpdate(statusUpdateId)}
                  disabled={actionLoading}
                  className="flex-1 bg-purple-600 hover:bg-purple-500 text-white font-bold py-2.5 rounded-lg text-sm transition shadow-lg shadow-purple-600/30"
                >
                  {actionLoading ? "Updating..." : "Update Status"}
                </button>
                <button
                  onClick={() => setStatusUpdateId(null)}
                  className="px-4 bg-slate-800 hover:bg-slate-700 text-slate-300 font-semibold py-2.5 rounded-lg text-sm transition"
                >
                  Cancel
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Process Refund modal */}
      {refundModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4 animate-fade-in" onClick={() => setRefundModal(null)}>
          <div className="bg-[#13111c] border border-purple-500/30 w-full max-w-md rounded-2xl shadow-2xl overflow-hidden text-slate-100 p-6 space-y-5" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between border-b border-purple-500/20 pb-3">
              <h3 className="font-bold text-lg text-white flex items-center gap-2">
                <FiDollarSign className="text-emerald-400" /> Process Refund
              </h3>
              <button onClick={() => setRefundModal(null)} className="text-slate-400 hover:text-white p-1 rounded-lg hover:bg-slate-800">
                <FiX size={18} />
              </button>
            </div>

            <div className="bg-purple-950/40 border border-purple-500/30 rounded-xl p-3.5 text-xs text-purple-200 flex items-center justify-between">
              <div>
                <p className="text-slate-400 font-medium">Order Number</p>
                <p className="font-bold text-white text-sm">{refundModal.orderNumber}</p>
              </div>
              <div className="text-right">
                <p className="text-slate-400 font-medium">Total Amount</p>
                <p className="font-extrabold text-emerald-400 text-base">{formatCurrency(refundModal.totalAmount)}</p>
              </div>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-purple-300 mb-1.5">
                  Refund Amount (Leave blank for full refund)
                </label>
                <input
                  type="number"
                  value={refundAmount}
                  onChange={(e) => setRefundAmount(e.target.value)}
                  placeholder={`Max: ${refundModal.totalAmount}`}
                  className="w-full bg-[#1c182b] border border-purple-500/30 text-white rounded-lg px-3.5 py-2.5 text-sm focus:outline-none focus:border-purple-500 placeholder-slate-500"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-purple-300 mb-1.5">
                  Refund Reason / Notes
                </label>
                <input
                  type="text"
                  value={refundNotes}
                  onChange={(e) => setRefundNotes(e.target.value)}
                  placeholder="e.g. Customer returned items / Order cancelled"
                  className="w-full bg-[#1c182b] border border-purple-500/30 text-white rounded-lg px-3.5 py-2.5 text-sm focus:outline-none focus:border-purple-500 placeholder-slate-500"
                />
              </div>

              <div className="flex gap-3 pt-3 border-t border-purple-500/20">
                <button
                  onClick={handleRefund}
                  disabled={actionLoading}
                  className="flex-1 bg-emerald-600 hover:bg-emerald-500 text-white font-bold py-2.5 rounded-lg text-sm transition shadow-lg shadow-emerald-600/30 flex items-center justify-center gap-1.5"
                >
                  {actionLoading ? "Processing..." : `Process ${refundAmount ? formatCurrency(refundAmount) : "Full"} Refund`}
                </button>
                <button
                  onClick={() => setRefundModal(null)}
                  className="px-4 bg-slate-800 hover:bg-slate-700 text-slate-300 font-semibold py-2.5 rounded-lg text-sm transition"
                >
                  Cancel
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminOrdersPage;
