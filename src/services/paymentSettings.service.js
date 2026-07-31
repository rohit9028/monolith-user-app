import api from "./api";

const PAYMENT_SETTINGS_API = "/admin/payment-settings";

export const paymentSettingsService = {
  // Fetch public payment settings for buyer storefront
  getPublicPaymentSettings: async () => {
    const response = await api.get("/payment-settings/public");
    return response.data;
  },

  // Fetch admin payment settings
  getPaymentSettings: async () => {
    const response = await api.get(PAYMENT_SETTINGS_API);
    return response.data;
  },

  // Update payment settings
  updatePaymentSettings: async (settingsData) => {
    const response = await api.put(PAYMENT_SETTINGS_API, settingsData);
    return response.data;
  },

  // Test Razorpay Connection
  testGatewayConnection: async (payload) => {
    const response = await api.post(`${PAYMENT_SETTINGS_API}/test-connection`, payload);
    return response.data;
  },
};

export default paymentSettingsService;
