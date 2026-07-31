import api from "./api";

export const searchService = {
  // Visual search with image file or URL
  visualSearch: async (fileOrFormData) => {
    const isFormData = fileOrFormData instanceof FormData;
    const response = await api.post("/search/visual", fileOrFormData, {
      headers: isFormData ? { "Content-Type": "multipart/form-data" } : {},
    });
    return response.data;
  },

  // Admin search analytics
  getAnalyticsAdmin: async () => {
    const response = await api.get("/search/admin/analytics");
    return response.data;
  },
};

export default searchService;
