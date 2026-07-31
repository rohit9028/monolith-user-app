import api from "./api";

export const inventorySettingsService = {
  // Inventory Settings
  getInventorySettings: async () => {
    const response = await api.get("/admin/inventory-settings");
    return response.data;
  },

  updateInventorySettings: async (settingsData) => {
    const response = await api.put("/admin/inventory-settings", settingsData);
    return response.data;
  },

  // Warehouses CRUD
  getWarehouses: async () => {
    const response = await api.get("/admin/warehouses");
    return response.data;
  },

  createWarehouse: async (warehouseData) => {
    const response = await api.post("/admin/warehouses", warehouseData);
    return response.data;
  },

  updateWarehouse: async (id, warehouseData) => {
    const response = await api.put(`/admin/warehouses/${id}`, warehouseData);
    return response.data;
  },

  deleteWarehouse: async (id) => {
    const response = await api.delete(`/admin/warehouses/${id}`);
    return response.data;
  },
};

export default inventorySettingsService;
