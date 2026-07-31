import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { FiPackage, FiDownload, FiEye, FiXCircle, FiChevronRight, FiTruck } from "react-icons/fi";
import { motion, AnimatePresence } from "framer-motion";

import SEO from "../components/common/SEO";
import Breadcrumb from "../components/ui/Breadcrumb";
import Button from "../components/ui/Button";
import EmptyState from "../components/common/EmptyState";
import Loader from "../components/ui/Loader";

import {
  fetchMyOrders,
  downloadInvoiceAsync,
  cancelOrderAsync,
  selectOrders,
  selectOrderLoading,
  selectOrderPagination,
  selectInvoiceLoading,
  selectOrderActionLoading,
} from "../redux/slices/orderSlice";
import { formatCurrency, formatDate } from "../utils/formatters";

const STATUS_COLORS = {
  pending:    "bg-yellow-50 text-yellow-800 border-yellow-200",
  processing: "bg-blue-50 text-blue-800 border-blue-200",
  shipped:    "bg-purple-50 text-purple-800 border-purple-200",
  delivered:  "bg-green-50 text-green-800 border-green-200",
  cancelled:  "bg-red-50 text-red-800 border-red-200",
};

const PAYMENT_COLORS = {
  paid:     "bg-green-100 text-green-800",
  pending:  "bg-yellow-100 text-yellow-800",
  failed:   "bg-red-100 text-red-800",
  refunded: "bg-gray-100 text-gray-800",
};

const OrdersPage = () => {
  const dispatch = useDispatch();
  const orders = useSelector(selectOrders);
  const loading = useSelector(selectOrderLoading);
  const pagination = useSelector(selectOrderPagination);
  const invoiceLoading = useSelector(selectInvoiceLoading);
  const actionLoading = useSelector(selectOrderActionLoading);

  const [page, setPage] = useState(1);
  const [expandedId, setExpandedId] = useState(null);
  const [cancelId, setCancelId] = useState(null);
  const [cancelReason, setCancelReason] = useState("");

  useEffect(() => {
    dispatch(fetchMyOrders({ page, limit: 10 }));
  }, [dispatch, page]);

  const handleCancel = (orderId) => {
    dispatch(cancelOrderAsync({ id: orderId, reason: cancelReason }));
    setCancelId(null);
    setCancelReason("");
  };

  if (loading && orders.length === 0) {
    return (
      <div className="py-16 flex justify-center">
        <Loader />
      </div>
    );
  }

  return (
    <div>
      <SEO title="My Orders" />
      <Breadcrumb items={[{ label: "Orders", to: "/orders" }]} />
      <h1 className="text-3xl font-bold font-display mt-4 mb-8">My Orders</h1>

      {orders.length === 0 ? (
        <EmptyState
          icon={FiPackage}
          title="No orders yet"
          description="When you place an order, it will show up here."
          actionLabel="Start Shopping"
          actionTo="/products"
        />
      ) : (
        <div className="space-y-4">
          {orders.map((order) => (
            <motion.div
              key={order._id}
              layout
              className="border border-line overflow-hidden"
            >
              {/* Order header */}
              <div
                className="flex flex-wrap items-center justify-between gap-4 p-4 sm:p-5 cursor-pointer hover:bg-ink/[0.01] transition-colors"
                onClick={() => setExpandedId(expandedId === order._id ? null : order._id)}
              >
                <div className="flex items-center gap-4">
                  {/* Product thumbnail mosaic */}
                  <div className="relative h-14 w-14 bg-ink/5 flex items-center justify-center shrink-0">
                    {order.items?.[0]?.image ? (
                      <img src={order.items[0].image} alt="" className="h-full w-full object-cover" />
                    ) : (
                      <FiPackage className="text-muted text-xl" />
                    )}
                    {order.items?.length > 1 && (
                      <span className="absolute -top-1 -right-1 h-5 w-5 bg-ink text-white text-[10px] font-bold flex items-center justify-center">
                        +{order.items.length - 1}
                      </span>
                    )}
                  </div>
                  <div>
                    <p className="font-bold text-sm sm:text-base">{order.orderNumber}</p>
                    <p className="text-xs text-muted">{formatDate(order.createdAt)}</p>
                  </div>
                </div>

                <div className="flex items-center gap-3 flex-wrap">
                  <span className={`text-xs font-semibold uppercase px-2 py-1 border ${STATUS_COLORS[order.orderStatus] || "bg-gray-50 text-gray-800 border-gray-200"}`}>
                    {order.orderStatus}
                  </span>
                  <span className={`text-xs font-semibold uppercase px-2 py-1 ${PAYMENT_COLORS[order.paymentStatus] || "bg-gray-100 text-gray-800"}`}>
                    {order.paymentStatus}
                  </span>
                  <p className="font-bold">{formatCurrency(order.totalAmount)}</p>
                  <FiChevronRight
                    className={`text-muted transition-transform duration-200 ${
                      expandedId === order._id ? "rotate-90" : ""
                    }`}
                  />
                </div>
              </div>

              {/* Expanded details */}
              <AnimatePresence>
                {expandedId === order._id && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.2 }}
                    className="overflow-hidden"
                  >
                    <div className="border-t border-line p-4 sm:p-5 bg-ink/[0.01]">
                      {/* Items */}
                      <div className="space-y-3 mb-4">
                        {order.items?.map((item, idx) => (
                          <div key={idx} className="flex items-center gap-3 text-sm">
                            <div className="h-10 w-10 bg-ink/5 shrink-0">
                              {item.image && (
                                <img src={item.image} alt={item.name} className="h-full w-full object-cover" />
                              )}
                            </div>
                            <div className="flex-1 min-w-0">
                              <p className="line-clamp-1">{item.name}</p>
                              <p className="text-xs text-muted">Qty: {item.quantity}</p>
                            </div>
                            <span className="font-medium">
                              {formatCurrency((item.discountPrice > 0 ? item.discountPrice : item.price) * item.quantity)}
                            </span>
                          </div>
                        ))}
                      </div>

                      {/* Totals */}
                      <div className="border-t border-line pt-3 space-y-1 text-sm mb-4">
                        <div className="flex justify-between"><span className="text-muted">Subtotal</span><span>{formatCurrency(order.subtotal)}</span></div>
                        {order.couponDiscount > 0 && (
                          <div className="flex justify-between text-green-600"><span>Coupon</span><span>-{formatCurrency(order.couponDiscount)}</span></div>
                        )}
                        <div className="flex justify-between"><span className="text-muted">Shipping</span><span>{order.shippingCharge === 0 ? "FREE" : formatCurrency(order.shippingCharge)}</span></div>
                        <div className="flex justify-between"><span className="text-muted">Tax</span><span>{formatCurrency(order.tax)}</span></div>
                        <div className="flex justify-between font-bold pt-2 border-t border-line"><span>Total</span><span>{formatCurrency(order.totalAmount)}</span></div>
                      </div>

                      {/* Shipping address */}
                      {order.shippingAddress && (
                        <div className="mb-4">
                          <p className="label-caps mb-1">Shipping To</p>
                          <p className="text-sm">
                            {order.shippingAddress.fullName} — {order.shippingAddress.addressLine1}, {order.shippingAddress.city}, {order.shippingAddress.state} {order.shippingAddress.postalCode}
                          </p>
                        </div>
                      )}

                      {/* Actions */}
                      <div className="flex flex-wrap gap-3">
                        <Link to={`/tracking/${order._id}`}>
                          <Button variant="primary" size="sm" icon={FiTruck}>Live Track Order</Button>
                        </Link>
                        <Link to={`/orders/${order._id}`}>
                          <Button variant="outline" size="sm" icon={FiEye}>View Details</Button>
                        </Link>
                        {(order.paymentStatus === "paid" || order.orderStatus === "delivered") && (
                          <Button
                            variant="outline"
                            size="sm"
                            icon={FiDownload}
                            onClick={() => dispatch(downloadInvoiceAsync(order._id))}
                            isLoading={invoiceLoading}
                          >
                            Invoice
                          </Button>
                        )}
                        {["pending", "processing"].includes(order.orderStatus) && (
                          <>
                            {cancelId === order._id ? (
                              <div className="flex items-center gap-2">
                                <input
                                  type="text"
                                  value={cancelReason}
                                  onChange={(e) => setCancelReason(e.target.value)}
                                  placeholder="Reason (optional)"
                                  className="input-field text-xs w-40"
                                />
                                <Button size="sm" onClick={() => handleCancel(order._id)} isLoading={actionLoading}>
                                  Confirm
                                </Button>
                                <Button size="sm" variant="ghost" onClick={() => setCancelId(null)}>
                                  No
                                </Button>
                              </div>
                            ) : (
                              <Button
                                variant="ghost"
                                size="sm"
                                icon={FiXCircle}
                                className="text-red-600 hover:text-red-800"
                                onClick={() => setCancelId(order._id)}
                              >
                                Cancel
                              </Button>
                            )}
                          </>
                        )}
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}

          {/* Pagination */}
          {pagination && pagination.totalPages > 1 && (
            <div className="flex items-center justify-center gap-2 mt-8">
              <Button
                variant="outline"
                size="sm"
                disabled={page <= 1}
                onClick={() => setPage((p) => p - 1)}
              >
                Previous
              </Button>
              <span className="text-sm text-muted px-4">
                Page {page} of {pagination.totalPages}
              </span>
              <Button
                variant="outline"
                size="sm"
                disabled={page >= pagination.totalPages}
                onClick={() => setPage((p) => p + 1)}
              >
                Next
              </Button>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default OrdersPage;
