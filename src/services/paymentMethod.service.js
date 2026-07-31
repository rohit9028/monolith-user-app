import api from "./api";

export const paymentMethodService = {
  getPaymentMethods: async () => {
    const response = await api.get("/payment-methods");
    return response.data;
  },

  addPaymentMethod: async (data) => {
    const response = await api.post("/payment-methods", data);
    return response.data;
  },

  updatePaymentMethod: async (id, data) => {
    const response = await api.put(`/payment-methods/${id}`, data);
    return response.data;
  },

  setDefault: async (id) => {
    const response = await api.put(`/payment-methods/default/${id}`);
    return response.data;
  },

  deletePaymentMethod: async (id) => {
    const response = await api.delete(`/payment-methods/${id}`);
    return response.data;
  },

  getPaymentHistory: async () => {
    const response = await api.get("/payments/history");
    return response.data;
  },
};

export default paymentMethodService;
