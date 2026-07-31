import api from "./api";

export const emailSettingsService = {
  // SMTP Configuration
  getSMTPSettings: async () => {
    const response = await api.get("/admin/email-settings");
    return response.data;
  },

  updateSMTPSettings: async (smtpData) => {
    const response = await api.put("/admin/email-settings", smtpData);
    return response.data;
  },

  testSMTPConnection: async (payload) => {
    const response = await api.post("/admin/email-settings/test", payload);
    return response.data;
  },

  // Email Templates
  getEmailTemplates: async () => {
    const response = await api.get("/admin/email-templates");
    return response.data;
  },

  updateEmailTemplate: async (id, templateData) => {
    const response = await api.put(`/admin/email-templates/${id}`, templateData);
    return response.data;
  },

  // Admin Notification Settings
  getNotificationSettingsAdmin: async () => {
    const response = await api.get("/admin/notification-settings");
    return response.data;
  },

  updateNotificationSettingsAdmin: async (notificationData) => {
    const response = await api.put("/admin/notification-settings", notificationData);
    return response.data;
  },

  // Broadcast
  sendBroadcast: async (broadcastData) => {
    const response = await api.post("/admin/broadcast", broadcastData);
    return response.data;
  },
};

export default emailSettingsService;
