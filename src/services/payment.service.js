import api from "./api";

export const createPaymentOrder = (data) =>
  api.post("/payments/create-order", data);

export const verifyPayment = (data) =>
  api.post("/payments/verify", data);

export const placeCODOrder = (data) =>
  api.post("/payments/cod", data);

export const placeWalletOrder = (data) =>
  api.post("/payments/wallet", data);

export const getPaymentStatus = (paymentId) =>
  api.get(`/payments/status/${paymentId}`);
