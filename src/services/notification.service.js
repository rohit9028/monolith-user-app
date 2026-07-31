import api from "./api";

export const notificationService = {
  getSettings: async () => {
    const response = await api.get("/notification-settings");
    return response.data;
  },

  updateSettings: async (settingsData) => {
    const response = await api.put("/notification-settings", settingsData);
    return response.data;
  },

  getNotifications: async (params = {}) => {
    const response = await api.get("/notifications", { params });
    return response.data;
  },

  markAsRead: async (id) => {
    const response = await api.put(`/notifications/read/${id}`);
    return response.data;
  },

  markAllRead: async () => {
    const response = await api.put("/notifications/read-all");
    return response.data;
  },

  deleteNotification: async (id) => {
    const response = await api.delete(`/notifications/${id}`);
    return response.data;
  },

  clearAllNotifications: async () => {
    const response = await api.delete("/notifications/clear-all");
    return response.data;
  },
};

export default notificationService;
