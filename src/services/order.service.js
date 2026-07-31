import api from "./api";

// ── User ──────────────────────────────────────────────────────────────────────
export const getMyOrders = (params) =>
  api.get("/orders", { params });

export const getOrderById = (id) =>
  api.get(`/orders/${id}`);

export const downloadInvoice = (id) =>
  api.get(`/orders/${id}/invoice`, { responseType: "blob" });

export const cancelOrder = (id, reason) =>
  api.put(`/orders/${id}/cancel`, { reason });

// ── Admin ─────────────────────────────────────────────────────────────────────
export const getAllOrders = (params) =>
  api.get("/orders/admin/all", { params });

export const updateOrderStatus = (id, data) =>
  api.put(`/orders/admin/${id}/status`, data);

export const processRefund = (id, data) =>
  api.post(`/orders/admin/${id}/refund`, data);
