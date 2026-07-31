import api from "./api";

export const preferencesService = {
  getPreferences: async () => {
    const response = await api.get("/preferences");
    return response.data;
  },

  updatePreferences: async (data) => {
    const response = await api.put("/preferences", data);
    return response.data;
  },
};

export default preferencesService;
