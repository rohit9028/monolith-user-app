import api from "./api";

export const rewardsService = {
  getOverview: async () => {
    const response = await api.get("/rewards");
    return response.data;
  },

  getWalletHistory: async () => {
    const response = await api.get("/wallet/transactions");
    return response.data;
  },

  getGiftCards: async () => {
    const response = await api.get("/gift-cards");
    return response.data;
  },

  redeemGiftCard: async (code) => {
    const response = await api.post("/gift-cards/claim", { code });
    return response.data;
  },

  getMembership: async () => {
    const response = await api.get("/membership");
    return response.data;
  },

  upgradeMembership: async (plan) => {
    const response = await api.post("/membership/upgrade", { plan });
    return response.data;
  },

  renewMembership: async () => {
    const response = await api.put("/membership/renew");
    return response.data;
  },

  cancelMembership: async () => {
    const response = await api.delete("/membership/cancel");
    return response.data;
  },

  getReferrals: async () => {
    const response = await api.get("/referrals");
    return response.data;
  },
};

export default rewardsService;
