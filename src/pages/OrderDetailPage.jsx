import { useEffect, useState } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { motion } from "framer-motion";
import {
  FiPackage, FiDownload, FiXCircle, FiArrowLeft,
  FiMapPin, FiCreditCard, FiTruck, FiCheck, FiClock,
} from "react-icons/fi";

import SEO from "../components/common/SEO";
import Breadcrumb from "../components/ui/Breadcrumb";
import Button from "../components/ui/Button";
import Loader from "../components/ui/Loader";

import {
  fetchOrderById,
  downloadInvoiceAsync,
  cancelOrderAsync,
  selectSelectedOrder,
  selectOrderDetailLoading,
  selectInvoiceLoading,
  selectOrderActionLoading,
} from "../redux/slices/orderSlice";
import { formatCurrency, formatDate } from "../utils/formatters";

const TIMELINE_STEPS = [
  { status: "pending",    label: "Order Placed",  icon: FiClock },
  { status: "processing", label: "Processing",    icon: FiPackage },
  { status: "shipped",    label: "Shipped",        icon: FiTruck },
  { status: "delivered",  label: "Delivered",      icon: FiCheck },
];

const OrderDetailPage = () => {
  const { id } = useParams();
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const order = useSelector(selectSelectedOrder);
  const loading = useSelector(selectOrderDetailLoading);
  const invoiceLoading = useSelector(selectInvoiceLoading);
  const actionLoading = useSelector(selectOrderActionLoading);

  const [showCancelForm, setShowCancelForm] = useState(false);
  const [cancelReason, setCancelReason] = useState("");

  useEffect(() => {
    if (id) dispatch(fetchOrderById(id));
  }, [id, dispatch]);

  const handleCancel = () => {
    dispatch(cancelOrderAsync({ id, reason: cancelReason }));
    setShowCancelForm(false);
  };

  if (loading) {
    return (
      <div className="container-app py-16 flex justify-center">
        <Loader />
      </div>
    );
  }

  if (!order) {
    return (
      <div className="container-app py-16 text-center">
        <p className="text-muted text-lg">Order not found.</p>
        <Link to="/orders" className="btn-primary mt-4 inline-flex">Back to Orders</Link>
      </div>
    );
  }

  const isCancelled = order.orderStatus === "cancelled";
  const currentStepIdx = TIMELINE_STEPS.findIndex((s) => s.status === order.orderStatus);

  return (
    <div>
      <SEO title={`Order ${order.orderNumber}`} />
      <Breadcrumb items={[{ label: "Orders", to: "/orders" }, { label: order.orderNumber }]} />

      <div className="flex items-center justify-between mt-4 mb-8 flex-wrap gap-4">
        <div>
          <button
            onClick={() => navigate("/orders")}
            className="flex items-center gap-1 text-sm text-muted hover:text-ink transition-colors mb-2"
          >
            <FiArrowLeft /> Back to Orders
          </button>
          <h1 className="text-2xl sm:text-3xl font-bold font-display">
            Order {order.orderNumber}
          </h1>
          <p className="text-sm text-muted mt-1">
            Placed on {formatDate(order.createdAt)} • Invoice {order.invoiceNumber}
          </p>
        </div>
        <div className="flex gap-3 flex-wrap items-center">
          <Link
            to={`/tracking/${order._id}`}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-sm shadow-md shadow-indigo-600/20 transition-all"
          >
            <span className="relative flex h-2.5 w-2.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-400"></span>
            </span>
            <FiTruck className="w-4 h-4" /> Track Live on Map
          </Link>

          {(order.paymentStatus === "paid" || order.orderStatus === "delivered") && (
            <Button
              variant="outline"
              size="sm"
              icon={FiDownload}
              onClick={() => dispatch(downloadInvoiceAsync(order._id))}
              isLoading={invoiceLoading}
            >
              Download Invoice
            </Button>
          )}
        </div>
      </div>

      {/* Live Tracking Banner Callout Card */}
      {!isCancelled && (
        <div className="mb-6 p-4 sm:p-5 rounded-2xl bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 border border-indigo-500/30 text-white flex flex-wrap items-center justify-between gap-4 shadow-xl">
          <div className="flex items-center gap-3">
            <div className="p-3 rounded-xl bg-indigo-500/20 border border-indigo-500/40 text-indigo-400">
              <FiTruck className="w-6 h-6 animate-bounce" />
            </div>
            <div>
              <div className="text-sm font-bold text-white flex items-center gap-2">
                Live GPS Telemetry Active
                <span className="px-2 py-0.5 rounded-full text-[10px] uppercase tracking-wider font-bold bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                  En Route
                </span>
              </div>
              <p className="text-xs text-slate-300 mt-0.5">
                Simulate driver movement, check live ETA, speed, and delivery executive contact details.
              </p>
            </div>
          </div>
          <Link
            to={`/tracking/${order._id}`}
            className="px-4 py-2.5 rounded-xl bg-white text-slate-950 hover:bg-indigo-50 font-bold text-xs transition-colors shadow-md"
          >
            Launch Map Simulation ➔
          </Link>
        </div>
      )}

      {/* Order timeline */}
      {!isCancelled && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="border border-line p-6 mb-6 rounded-2xl"
        >
          <p className="label-caps mb-4">Order Status</p>
          <div className="flex items-center justify-between relative">
            {/* Progress line */}
            <div className="absolute top-5 left-0 right-0 h-0.5 bg-ink/10" />
            <div
              className="absolute top-5 left-0 h-0.5 bg-green-500 transition-all duration-500"
              style={{ width: `${Math.max(0, (currentStepIdx / (TIMELINE_STEPS.length - 1)) * 100)}%` }}
            />

            {TIMELINE_STEPS.map((step, idx) => {
              const StepIcon = step.icon;
              const isDone = idx <= currentStepIdx;
              return (
                <div key={step.status} className="relative z-10 flex flex-col items-center gap-2">
                  <div
                    className={`h-10 w-10 flex items-center justify-center transition-colors ${
                      isDone ? "bg-green-500 text-white" : "bg-ink/5 text-muted"
                    }`}
                  >
                    <StepIcon size={18} />
                  </div>
                  <span className={`text-xs font-medium ${isDone ? "text-green-700" : "text-muted"}`}>
                    {step.label}
                  </span>
                </div>
              );
            })}
          </div>
        </motion.div>
      )}

      {/* Cancelled banner */}
      {isCancelled && (
        <div className="bg-red-50 border border-red-200 p-4 mb-6">
          <p className="font-semibold text-red-800">Order Cancelled</p>
          {order.cancelReason && <p className="text-sm text-red-600 mt-1">Reason: {order.cancelReason}</p>}
          {order.cancelledAt && <p className="text-xs text-red-500 mt-1">Cancelled on {formatDate(order.cancelledAt)}</p>}
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Items — spans 2 cols */}
        <div className="lg:col-span-2 border border-line p-6">
          <p className="label-caps mb-4">Items ({order.items?.length})</p>
          <div className="space-y-4">
            {order.items?.map((item, idx) => (
              <div key={idx} className="flex items-center gap-4">
                <div className="h-16 w-16 bg-ink/5 shrink-0 flex items-center justify-center">
                  {item.image ? (
                    <img src={item.image} alt={item.name} className="h-full w-full object-cover" />
                  ) : (
                    <FiPackage className="text-muted" />
                  )}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-medium line-clamp-1">{item.name}</p>
                  {item.selectedVariant && <p className="text-xs text-muted">{item.selectedVariant}</p>}
                  <p className="text-sm text-muted">Qty: {item.quantity} × {formatCurrency(item.discountPrice > 0 ? item.discountPrice : item.price)}</p>
                </div>
                <p className="font-bold shrink-0">
                  {formatCurrency((item.discountPrice > 0 ? item.discountPrice : item.price) * item.quantity)}
                </p>
              </div>
            ))}
          </div>

          {/* Totals */}
          <div className="border-t border-line mt-6 pt-4 space-y-2 text-sm">
            <div className="flex justify-between"><span className="text-muted">Subtotal</span><span>{formatCurrency(order.subtotal)}</span></div>
            {order.discount > 0 && <div className="flex justify-between text-green-600"><span>Item Discounts</span><span>-{formatCurrency(order.discount)}</span></div>}
            {order.couponDiscount > 0 && <div className="flex justify-between text-green-600"><span>Coupon ({order.couponCode})</span><span>-{formatCurrency(order.couponDiscount)}</span></div>}
            <div className="flex justify-between"><span className="text-muted">Shipping ({order.shippingMethod})</span><span>{order.shippingCharge === 0 ? "FREE" : formatCurrency(order.shippingCharge)}</span></div>
            <div className="flex justify-between"><span className="text-muted">Tax (18% GST)</span><span>{formatCurrency(order.tax)}</span></div>
            <div className="flex justify-between font-bold text-lg border-t border-line pt-3"><span>Grand Total</span><span>{formatCurrency(order.totalAmount)}</span></div>
          </div>
        </div>

        {/* Sidebar details */}
        <div className="space-y-4">
          {/* Shipping address */}
          <div className="border border-line p-5">
            <p className="label-caps mb-3 flex items-center gap-1"><FiMapPin size={12} /> Shipping Address</p>
            {order.shippingAddress ? (
              <>
                <p className="font-semibold">{order.shippingAddress.fullName}</p>
                <p className="text-sm text-muted mt-1">
                  {order.shippingAddress.addressLine1}
                  {order.shippingAddress.addressLine2 ? `, ${order.shippingAddress.addressLine2}` : ""}
                </p>
                <p className="text-sm text-muted">{order.shippingAddress.city}, {order.shippingAddress.state} — {order.shippingAddress.postalCode}</p>
                <p className="text-sm text-muted">{order.shippingAddress.phone}</p>
              </>
            ) : (
              <p className="text-sm text-muted">Not available</p>
            )}
          </div>

          {/* Payment info */}
          <div className="border border-line p-5">
            <p className="label-caps mb-3 flex items-center gap-1"><FiCreditCard size={12} /> Payment</p>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between"><span className="text-muted">Method</span><span className="font-medium uppercase">{order.paymentMethod}</span></div>
              <div className="flex justify-between">
                <span className="text-muted">Status</span>
                <span className={`font-semibold uppercase text-xs px-2 py-0.5 ${
                  order.paymentStatus === "paid" ? "bg-green-100 text-green-800" :
                  order.paymentStatus === "failed" ? "bg-red-100 text-red-800" :
                  order.paymentStatus === "refunded" ? "bg-gray-100 text-gray-800" :
                  "bg-yellow-100 text-yellow-800"
                }`}>
                  {order.paymentStatus}
                </span>
              </div>
              {order.razorpayPaymentId && (
                <div className="flex justify-between"><span className="text-muted">Transaction ID</span><span className="text-xs font-mono">{order.razorpayPaymentId}</span></div>
              )}
              {order.paidAt && (
                <div className="flex justify-between"><span className="text-muted">Paid At</span><span>{formatDate(order.paidAt)}</span></div>
              )}
            </div>
          </div>

          {/* Refund info */}
          {order.refundStatus !== "none" && (
            <div className="border border-line p-5">
              <p className="label-caps mb-3">Refund</p>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between"><span className="text-muted">Status</span><span className="font-semibold uppercase">{order.refundStatus}</span></div>
                {order.refundAmount > 0 && <div className="flex justify-between"><span className="text-muted">Amount</span><span>{formatCurrency(order.refundAmount)}</span></div>}
                {order.refundAt && <div className="flex justify-between"><span className="text-muted">Refunded At</span><span>{formatDate(order.refundAt)}</span></div>}
              </div>
            </div>
          )}

          {/* Cancel action */}
          {["pending", "processing"].includes(order.orderStatus) && (
            <div className="border border-line p-5">
              {showCancelForm ? (
                <div className="space-y-3">
                  <p className="font-semibold text-red-800">Cancel this order?</p>
                  <input
                    type="text"
                    value={cancelReason}
                    onChange={(e) => setCancelReason(e.target.value)}
                    placeholder="Reason for cancellation (optional)"
                    className="input-field"
                  />
                  <div className="flex gap-2">
                    <Button size="sm" onClick={handleCancel} isLoading={actionLoading}>
                      Confirm Cancel
                    </Button>
                    <Button size="sm" variant="outline" onClick={() => setShowCancelForm(false)}>
                      Nevermind
                    </Button>
                  </div>
                </div>
              ) : (
                <Button
                  variant="ghost"
                  size="sm"
                  icon={FiXCircle}
                  className="text-red-600 hover:text-red-800 w-full justify-center"
                  onClick={() => setShowCancelForm(true)}
                >
                  Cancel Order
                </Button>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default OrderDetailPage;
