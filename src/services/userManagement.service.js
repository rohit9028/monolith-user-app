import api from "./api";

export const userManagementService = {
  // Users CRUD
  getUsers: async (params = {}) => {
    const response = await api.get("/admin/users", { params });
    return response.data;
  },

  getUserById: async (id) => {
    const response = await api.get(`/admin/users/${id}`);
    return response.data;
  },

  updateUser: async (id, userData) => {
    const response = await api.put(`/admin/users/${id}`, userData);
    return response.data;
  },

  deleteUser: async (id) => {
    const response = await api.delete(`/admin/users/${id}`);
    return response.data;
  },

  toggleUserStatus: async (id, statusData) => {
    const response = await api.put(`/admin/users/status/${id}`, statusData);
    return response.data;
  },

  // Roles CRUD
  getRoles: async () => {
    const response = await api.get("/admin/roles");
    return response.data;
  },

  createRole: async (roleData) => {
    const response = await api.post("/admin/roles", roleData);
    return response.data;
  },

  updateRole: async (id, roleData) => {
    const response = await api.put(`/admin/roles/${id}`, roleData);
    return response.data;
  },

  deleteRole: async (id) => {
    const response = await api.delete(`/admin/roles/${id}`);
    return response.data;
  },

  // Permissions Matrix
  getPermissions: async () => {
    const response = await api.get("/admin/permissions");
    return response.data;
  },

  updatePermissions: async (roleId, permissionsData) => {
    const response = await api.put(`/admin/permissions/${roleId}`, permissionsData);
    return response.data;
  },

  // Audit Logs & Active Sessions
  getActivityLogs: async () => {
    const response = await api.get("/admin/activity-logs");
    return response.data;
  },

  getSessions: async () => {
    const response = await api.get("/admin/sessions");
    return response.data;
  },

  logoutSession: async (id) => {
    const response = await api.delete(`/admin/sessions/${id}`);
    return response.data;
  },
};

export default userManagementService;
