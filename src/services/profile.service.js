import api from "./api";

export const profileService = {
  getProfile: async () => {
    const response = await api.get("/profile");
    return response.data;
  },

  updateProfile: async (profileData) => {
    const response = await api.put("/profile", profileData);
    return response.data;
  },

  uploadAvatar: async (formData) => {
    const response = await api.post("/profile/avatar", formData, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    });
    return response.data;
  },

  deleteAvatar: async () => {
    const response = await api.delete("/profile/avatar");
    return response.data;
  },
};

export default profileService;
