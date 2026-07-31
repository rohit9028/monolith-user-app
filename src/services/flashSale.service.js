import api from "./api";

export const flashSaleService = {
  // Fetch active flash sale for storefront
  getActiveFlashSale: async () => {
    const response = await api.get("/flash-sales/active");
    return response.data;
  },

  // Fetch flash sale by ID
  getFlashSaleById: async (id) => {
    const response = await api.get(`/flash-sales/${id}`);
    return response.data;
  },

  // Admin: fetch all flash sales
  getAllFlashSalesAdmin: async () => {
    const response = await api.get("/flash-sales/admin/flash-sales");
    return response.data;
  },

  // Admin: create flash sale
  createFlashSale: async (formDataOrData) => {
    const isFormData = formDataOrData instanceof FormData;
    const response = await api.post("/flash-sales/admin/flash-sales", formDataOrData, {
      headers: isFormData ? { "Content-Type": "multipart/form-data" } : {},
    });
    return response.data;
  },

  // Admin: update flash sale
  updateFlashSale: async (id, formDataOrData) => {
    const isFormData = formDataOrData instanceof FormData;
    const response = await api.put(`/flash-sales/admin/flash-sales/${id}`, formDataOrData, {
      headers: isFormData ? { "Content-Type": "multipart/form-data" } : {},
    });
    return response.data;
  },

  // Admin: delete flash sale
  deleteFlashSale: async (id) => {
    const response = await api.delete(`/flash-sales/admin/flash-sales/${id}`);
    return response.data;
  },

  // Admin: toggle status
  toggleStatus: async (id) => {
    const response = await api.patch(`/flash-sales/admin/flash-sales/${id}/status`);
    return response.data;
  },
};

export default flashSaleService;
