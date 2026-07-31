import api from "./api";

export const getAvailableCoupons = () => api.get("/coupons/available");

export const validateCoupon = (code, cartSubtotal) =>
  api.post("/coupons/validate", { code, cartSubtotal });

// Admin
export const getAllCoupons = (params) => api.get("/coupons", { params });
export const createCoupon = (data) => api.post("/coupons", data);
export const updateCoupon = (id, data) => api.put(`/coupons/${id}`, data);
export const disableCoupon = (id) => api.patch(`/coupons/${id}/disable`);
export const getCouponUsage = (id) => api.get(`/coupons/${id}/usage`);
export const deleteCoupon = (id) => api.delete(`/coupons/${id}`);
