import api from "./api";

export const privacyService = {
  getPrivacy: async () => {
    const response = await api.get("/privacy");
    return response.data;
  },

  updatePrivacy: async (data) => {
    const response = await api.put("/privacy", data);
    return response.data;
  },

  exportData: async () => {
    const response = await api.get("/privacy/export-data");
    return response.data;
  },

  getActivity: async () => {
    const response = await api.get("/privacy/activity");
    return response.data;
  },

  clearSearchHistory: async () => {
    const response = await api.delete("/privacy/search-history");
    return response.data;
  },

  clearBrowsingHistory: async () => {
    const response = await api.delete("/privacy/browsing-history");
    return response.data;
  },

  clearRecentlyViewed: async () => {
    const response = await api.delete("/privacy/recently-viewed");
    return response.data;
  },
};

export default privacyService;
