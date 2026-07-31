import api from "./api";

export const securityService = {
  getSecurityStatus: async () => {
    const response = await api.get("/account/security");
    return response.data;
  },

  changePassword: async (passwordData) => {
    const response = await api.put("/account/change-password", passwordData);
    return response.data;
  },

  forgotPassword: async (data) => {
    const response = await api.post("/account/forgot-password", data);
    return response.data;
  },

  resetPassword: async (data) => {
    const response = await api.post("/account/reset-password", data);
    return response.data;
  },

  sendVerification: async () => {
    const response = await api.post("/account/send-verification");
    return response.data;
  },

  verifyEmail: async (data) => {
    const response = await api.post("/account/verify-email", data);
    return response.data;
  },

  getLoginHistory: async () => {
    const response = await api.get("/account/login-history");
    return response.data;
  },

  getActiveSessions: async () => {
    const response = await api.get("/account/active-sessions");
    return response.data;
  },

  logoutAllDevices: async () => {
    const response = await api.delete("/account/logout-all");
    return response.data;
  },

  deactivateAccount: async () => {
    const response = await api.put("/account/deactivate");
    return response.data;
  },

  deleteAccount: async (data) => {
    const response = await api.delete("/account/delete", { data });
    return response.data;
  },
};

export default securityService;
