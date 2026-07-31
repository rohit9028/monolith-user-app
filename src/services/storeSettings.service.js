import api from "./api";

const STORE_SETTINGS_API = "/admin/store-settings";

export const storeSettingsService = {
  // Fetch public store settings for buyer storefront
  getPublicStoreSettings: async () => {
    const response = await api.get("/store-settings/public");
    return response.data;
  },

  // Fetch admin store settings
  getStoreSettings: async () => {
    const response = await api.get(STORE_SETTINGS_API);
    return response.data;
  },

  // Update metadata fields
  updateStoreSettings: async (settingsData) => {
    const response = await api.put(STORE_SETTINGS_API, settingsData);
    return response.data;
  },

  // Upload Logo
  uploadLogo: async (formData) => {
    const response = await api.post(`${STORE_SETTINGS_API}/logo`, formData, {
      headers: { "Content-Type": "multipart/form-data" },
    });
    return response.data;
  },

  // Upload Banner
  uploadBanner: async (formData) => {
    const response = await api.post(`${STORE_SETTINGS_API}/banner`, formData, {
      headers: { "Content-Type": "multipart/form-data" },
    });
    return response.data;
  },

  // Upload Favicon
  uploadFavicon: async (formData) => {
    const response = await api.post(`${STORE_SETTINGS_API}/favicon`, formData, {
      headers: { "Content-Type": "multipart/form-data" },
    });
    return response.data;
  },

  // Delete Logo
  deleteLogo: async () => {
    const response = await api.delete(`${STORE_SETTINGS_API}/logo`);
    return response.data;
  },

  // Delete Banner
  deleteBanner: async () => {
    const response = await api.delete(`${STORE_SETTINGS_API}/banner`);
    return response.data;
  },

  // Delete Favicon
  deleteFavicon: async () => {
    const response = await api.delete(`${STORE_SETTINGS_API}/favicon`);
    return response.data;
  },
};

export default storeSettingsService;
