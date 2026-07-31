import api from "./api";

export const recommendationService = {
  // Record event analytics asynchronously
  recordEvent: async (eventData) => {
    try {
      const response = await api.post("/recommendations/events", eventData);
      return response.data;
    } catch (e) {
      return null;
    }
  },

  // Fetch home recommendations
  getHomeRecommendations: async () => {
    const response = await api.get("/recommendations/home");
    return response.data;
  },

  // Fetch product recommendations
  getProductRecommendations: async (productId) => {
    const response = await api.get(`/recommendations/product/${productId}`);
    return response.data;
  },

  // Fetch frequently bought together bundle
  getFrequentlyBoughtTogether: async (productId) => {
    const response = await api.get(`/recommendations/frequently-bought/${productId}`);
    return response.data;
  },

  // Fetch personalized recommendations
  getPersonalisedRecommendations: async () => {
    const response = await api.get("/recommendations/personalised");
    return response.data;
  },

  // Admin analytics
  getAnalyticsAdmin: async () => {
    const response = await api.get("/recommendations/admin/analytics");
    return response.data;
  },
};

export default recommendationService;
