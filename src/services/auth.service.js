import api from "./api";

export const authService = {
  register: (payload) => api.post("/auth/register", payload).then((r) => r.data),
  login: (payload) => api.post("/auth/login", payload).then((r) => r.data),
  verifyOTP: (payload) => api.post("/auth/verify-otp", payload).then((r) => r.data),
  resendOTP: (payload) => api.post("/auth/resend-otp", payload).then((r) => r.data),
  googleLogin: (payload) => api.post("/auth/google", payload).then((r) => r.data),
  logout: () => api.post("/auth/logout").then((r) => r.data),
  getProfile: () => api.get("/auth/profile").then((r) => r.data),
  updateProfile: (payload) => api.put("/auth/update-profile", payload).then((r) => r.data),
  forgotPassword: (payload) => api.post("/auth/forgot-password", payload).then((r) => r.data),
  resetPassword: (token, payload) => api.post(`/auth/reset-password/${token}`, payload).then((r) => r.data),
};

