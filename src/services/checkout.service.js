import api from "./api";

export const getCheckoutSummary = (params) =>
  api.get("/checkout/summary", { params });

export const validateCheckout = (data) =>
  api.post("/checkout/validate", data);

export const applyCouponToCheckout = (data) =>
  api.post("/checkout/apply-coupon", data);

export const getShippingRates = () =>
  api.get("/checkout/shipping-rates");
