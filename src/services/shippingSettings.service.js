import api from "./api";

const SHIPPING_SETTINGS_API = "/admin/shipping-settings";

export const shippingSettingsService = {
  // Fetch shipping settings
  getShippingSettings: async () => {
    const response = await api.get(SHIPPING_SETTINGS_API);
    return response.data;
  },

  // Update shipping settings
  updateShippingSettings: async (settingsData) => {
    const response = await api.put(SHIPPING_SETTINGS_API, settingsData);
    return response.data;
  },

  // Get delivery zones
  getDeliveryZones: async () => {
    const response = await api.get(`${SHIPPING_SETTINGS_API}/zones`);
    return response.data;
  },

  // Create delivery zone
  createDeliveryZone: async (zoneData) => {
    const response = await api.post(`${SHIPPING_SETTINGS_API}/zones`, zoneData);
    return response.data;
  },

  // Update delivery zone
  updateDeliveryZone: async (id, zoneData) => {
    const response = await api.put(`${SHIPPING_SETTINGS_API}/zones/${id}`, zoneData);
    return response.data;
  },

  // Delete delivery zone
  deleteDeliveryZone: async (id) => {
    const response = await api.delete(`${SHIPPING_SETTINGS_API}/zones/${id}`);
    return response.data;
  },
};

export default shippingSettingsService;
