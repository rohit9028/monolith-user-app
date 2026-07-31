import api from "./api";

export const bannerService = {
  // Fetch active banners for storefront
  getActiveBanners: async () => {
    const response = await api.get("/banners/active");
    return response.data;
  },

  // Track banner click
  trackClick: async (bannerId) => {
    const response = await api.post(`/banners/${bannerId}/click`);
    return response.data;
  },

  // Admin: fetch all banners
  getAllBannersAdmin: async () => {
    const response = await api.get("/banners/admin/banners");
    return response.data;
  },

  // Admin: create banner
  createBanner: async (formDataOrData) => {
    const isFormData = formDataOrData instanceof FormData;
    const response = await api.post("/banners/admin/banners", formDataOrData, {
      headers: isFormData ? { "Content-Type": "multipart/form-data" } : {},
    });
    return response.data;
  },

  // Admin: update banner
  updateBanner: async (id, formDataOrData) => {
    const isFormData = formDataOrData instanceof FormData;
    const response = await api.put(`/banners/admin/banners/${id}`, formDataOrData, {
      headers: isFormData ? { "Content-Type": "multipart/form-data" } : {},
    });
    return response.data;
  },

  // Admin: delete banner
  deleteBanner: async (id) => {
    const response = await api.delete(`/banners/admin/banners/${id}`);
    return response.data;
  },

  // Admin: toggle status
  toggleStatus: async (id) => {
    const response = await api.patch(`/banners/admin/banners/${id}/status`);
    return response.data;
  },

  // Admin: reorder priorities
  reorderBanners: async (bannerOrders) => {
    const response = await api.patch("/banners/admin/banners/reorder", { bannerOrders });
    return response.data;
  },
};

export default bannerService;
