import api from "./api";

export const orderPreferenceService = {
  getOrderPreferences: async () => {
    const response = await api.get("/order-preferences");
    return response.data;
  },

  updateOrderPreferences: async (data) => {
    const response = await api.put("/order-preferences", data);
    return response.data;
  },

  getWishlistPreferences: async () => {
    const response = await api.get("/wishlist/preferences");
    return response.data;
  },

  updateWishlistPreferences: async (data) => {
    const response = await api.put("/wishlist/preferences", data);
    return response.data;
  },
};

export default orderPreferenceService;
