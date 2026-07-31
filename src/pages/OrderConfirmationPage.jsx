import { useEffect } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { motion } from "framer-motion";
import { FiCheck, FiDownload, FiShoppingBag, FiPackage } from "react-icons/fi";

import SEO from "../components/common/SEO";
import Button from "../components/ui/Button";
import Loader from "../components/ui/Loader";

import { fetchOrderById, downloadInvoiceAsync, selectSelectedOrder, selectOrderDetailLoading, selectInvoiceLoading } from "../redux/slices/orderSlice";
import { formatCurrency, formatDate } from "../utils/formatters";

const OrderConfirmationPage = () => {
  const { id } = useParams();
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const order = useSelector(selectSelectedOrder);
  const loading = useSelector(selectOrderDetailLoading);
  const invoiceLoading = useSelector(selectInvoiceLoading);

  useEffect(() => {
    if (id) dispatch(fetchOrderById(id));
  }, [id, dispatch]);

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
        <p className="text-muted">Order not found.</p>
        <Link to="/orders" className="btn-primary mt-4 inline-flex">View My Orders</Link>
      </div>
    );
  }

  return (
    <div className="container-app py-8 max-w-3xl mx-auto">
      <SEO title="Order Confirmed" />

      {/* Success animation */}
      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ type: "spring", stiffness: 200, damping: 15 }}
        className="flex flex-col items-center text-center mb-10"
      >
        <div className="h-20 w-20 bg-green-100 text-green-600 flex items-center justify-center mb-4">
          <motion.div
            initial={{ scale: 0, rotate: -180 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ delay: 0.3, type: "spring" }}
          >
            <FiCheck size={40} />
          </motion.div>
        </div>
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="text-3xl sm:text-4xl font-bold font-display"
        >
          Order Confirmed!
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="text-muted mt-2"
        >
          Thank you for your purchase. Your order has been placed successfully.
        </motion.p>
      </motion.div>

      {/* Order details card */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6 }}
        className="border border-line"
      >
        {/* Header */}
        <div className="bg-ink text-white p-6">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-sm">
            <div>
              <p className="text-white/60 text-xs uppercase tracking-wider mb-1">Order Number</p>
              <p className="font-bold">{order.orderNumber}</p>
            </div>
            <div>
              <p className="text-white/60 text-xs uppercase tracking-wider mb-1">Invoice</p>
              <p className="font-bold">{order.invoiceNumber}</p>
            </div>
            <div>
              <p className="text-white/60 text-xs uppercase tracking-wider mb-1">Date</p>
              <p className="font-bold">{formatDate(order.createdAt)}</p>
            </div>
            <div>
              <p className="text-white/60 text-xs uppercase tracking-wider mb-1">Payment</p>
              <span className={`inline-block px-2 py-0.5 text-xs font-bold uppercase ${
                order.paymentStatus === "paid"
                  ? "bg-green-500 text-white"
                  : "bg-yellow-500 text-white"
              }`}>
                {order.paymentStatus}
              </span>
            </div>
          </div>
        </div>

        {/* Items */}
        <div className="p-6">
          <p className="label-caps mb-3">Items Ordered</p>
          <div className="space-y-3">
            {order.items?.map((item, idx) => (
              <div key={idx} className="flex items-center gap-4">
                <div className="h-14 w-14 bg-ink/5 flex items-center justify-center shrink-0">
                  {item.image ? (
                    <img src={item.image} alt={item.name} className="h-full w-full object-cover" />
                  ) : (
                    <FiPackage className="text-muted" />
                  )}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-medium line-clamp-1">{item.name}</p>
                  <p className="text-xs text-muted">Qty: {item.quantity}</p>
                </div>
                <p className="font-bold shrink-0">
                  {formatCurrency((item.discountPrice > 0 ? item.discountPrice : item.price) * item.quantity)}
                </p>
              </div>
            ))}
          </div>

          {/* Totals */}
          <div className="border-t border-line mt-6 pt-4 space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="text-muted">Subtotal</span>
              <span>{formatCurrency(order.subtotal)}</span>
            </div>
            {order.couponDiscount > 0 && (
              <div className="flex justify-between text-green-600">
                <span>Coupon ({order.couponCode})</span>
                <span>-{formatCurrency(order.couponDiscount)}</span>
              </div>
            )}
            <div className="flex justify-between">
              <span className="text-muted">Shipping</span>
              <span>{order.shippingCharge === 0 ? "FREE" : formatCurrency(order.shippingCharge)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted">Tax (GST 18%)</span>
              <span>{formatCurrency(order.tax)}</span>
            </div>
            <div className="flex justify-between font-bold text-lg border-t border-line pt-3 mt-2">
              <span>Grand Total</span>
              <span>{formatCurrency(order.totalAmount)}</span>
            </div>
          </div>

          {/* Shipping address */}
          {order.shippingAddress && (
            <div className="border-t border-line mt-6 pt-4">
              <p className="label-caps mb-2">Shipping Address</p>
              <p className="font-semibold">{order.shippingAddress.fullName}</p>
              <p className="text-sm text-muted">
                {order.shippingAddress.addressLine1}
                {order.shippingAddress.addressLine2 ? `, ${order.shippingAddress.addressLine2}` : ""}
              </p>
              <p className="text-sm text-muted">
                {order.shippingAddress.city}, {order.shippingAddress.state} — {order.shippingAddress.postalCode}
              </p>
              <p className="text-sm text-muted">{order.shippingAddress.phone}</p>
            </div>
          )}
        </div>
      </motion.div>

      {/* Actions */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.8 }}
        className="flex flex-col sm:flex-row gap-4 mt-8 justify-center"
      >
        {(order.paymentStatus === "paid" || order.orderStatus === "delivered") && (
          <Button
            icon={FiDownload}
            variant="outline"
            onClick={() => dispatch(downloadInvoiceAsync(order._id))}
            isLoading={invoiceLoading}
          >
            Download Invoice
          </Button>
        )}
        <Button onClick={() => navigate("/orders")} icon={FiPackage} variant="outline">
          View My Orders
        </Button>
        <Button onClick={() => navigate("/products")} icon={FiShoppingBag}>
          Continue Shopping
        </Button>
      </motion.div>
    </div>
  );
};

export default OrderConfirmationPage;
