import api from "./api";

export const couponSettingsService = {
  // Coupons CRUD & Status
  getCoupons: async () => {
    const response = await api.get("/admin/coupons");
    return response.data;
  },

  createCoupon: async (couponData) => {
    const response = await api.post("/admin/coupons", couponData);
    return response.data;
  },

  updateCoupon: async (id, couponData) => {
    const response = await api.put(`/admin/coupons/${id}`, couponData);
    return response.data;
  },

  deleteCoupon: async (id) => {
    const response = await api.delete(`/admin/coupons/${id}`);
    return response.data;
  },

  toggleCouponStatus: async (id) => {
    const response = await api.put(`/admin/coupons/status/${id}`);
    return response.data;
  },

  // Offers CRUD
  getOffers: async () => {
    const response = await api.get("/admin/offers");
    return response.data;
  },

  createOffer: async (offerData) => {
    const response = await api.post("/admin/offers", offerData);
    return response.data;
  },

  updateOffer: async (id, offerData) => {
    const response = await api.put(`/admin/offers/${id}`, offerData);
    return response.data;
  },

  deleteOffer: async (id) => {
    const response = await api.delete(`/admin/offers/${id}`);
    return response.data;
  },

  // Referral, Loyalty & Stacking Settings
  getRewardSettings: async () => {
    const response = await api.get("/admin/coupon-settings/rewards");
    return response.data;
  },

  updateRewardSettings: async (rewardData) => {
    const response = await api.put("/admin/coupon-settings/rewards", rewardData);
    return response.data;
  },
};

export default couponSettingsService;
