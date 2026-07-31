import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import inventorySettingsService from "../../services/inventorySettings.service";
import toast from "react-hot-toast";

// Async Thunks
export const fetchInventorySettings = createAsyncThunk(
  "inventorySettings/fetch",
  async (_, { rejectWithValue }) => {
    try {
      const response = await inventorySettingsService.getInventorySettings();
      return response.data.settings;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to fetch inventory settings"
      );
    }
  }
);

export const updateInventorySettingsAsync = createAsyncThunk(
  "inventorySettings/update",
  async (settingsData, { rejectWithValue }) => {
    try {
      const response = await inventorySettingsService.updateInventorySettings(settingsData);
      toast.success("Inventory settings updated successfully!");
      return response.data.settings;
    } catch (error) {
      const msg = error.response?.data?.message || "Failed to update inventory settings";
      toast.error(msg);
      return rejectWithValue(msg);
    }
  }
);

export const fetchWarehouses = createAsyncThunk(
  "inventorySettings/fetchWarehouses",
  async (_, { rejectWithValue }) => {
    try {
      const response = await inventorySettingsService.getWarehouses();
      return response.data.warehouses;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to fetch warehouses"
      );
    }
  }
);

export const createWarehouseAsync = createAsyncThunk(
  "inventorySettings/createWarehouse",
  async (warehouseData, { rejectWithValue }) => {
    try {
      const response = await inventorySettingsService.createWarehouse(warehouseData);
      toast.success("Warehouse created successfully!");
      return response.data.warehouse;
    } catch (error) {
      const msg = error.response?.data?.message || "Failed to create warehouse";
      toast.error(msg);
      return rejectWithValue(msg);
    }
  }
);

export const updateWarehouseAsync = createAsyncThunk(
  "inventorySettings/updateWarehouse",
  async ({ id, warehouseData }, { rejectWithValue }) => {
    try {
      const response = await inventorySettingsService.updateWarehouse(id, warehouseData);
      toast.success("Warehouse updated!");
      return response.data.warehouse;
    } catch (error) {
      const msg = error.response?.data?.message || "Failed to update warehouse";
      toast.error(msg);
      return rejectWithValue(msg);
    }
  }
);

export const deleteWarehouseAsync = createAsyncThunk(
  "inventorySettings/deleteWarehouse",
  async (id, { rejectWithValue }) => {
    try {
      await inventorySettingsService.deleteWarehouse(id);
      toast.success("Warehouse removed!");
      return id;
    } catch (error) {
      const msg = error.response?.data?.message || "Failed to delete warehouse";
      toast.error(msg);
      return rejectWithValue(msg);
    }
  }
);

const initialState = {
  inventorySettings: null,
  warehouses: [],
  loading: false,
  updating: false,
  warehouseLoading: false,
  error: null,
};

const inventorySettingsSlice = createSlice({
  name: "inventorySettings",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      // Settings
      .addCase(fetchInventorySettings.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchInventorySettings.fulfilled, (state, action) => {
        state.loading = false;
        state.inventorySettings = action.payload;
      })
      .addCase(fetchInventorySettings.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(updateInventorySettingsAsync.pending, (state) => {
        state.updating = true;
      })
      .addCase(updateInventorySettingsAsync.fulfilled, (state, action) => {
        state.updating = false;
        state.inventorySettings = action.payload;
      })
      .addCase(updateInventorySettingsAsync.rejected, (state) => {
        state.updating = false;
      })

      // Warehouses CRUD
      .addCase(fetchWarehouses.fulfilled, (state, action) => {
        state.warehouses = action.payload;
      })
      .addCase(createWarehouseAsync.fulfilled, (state, action) => {
        if (action.payload.isDefault) {
          state.warehouses.forEach((w) => (w.isDefault = false));
        }
        state.warehouses.unshift(action.payload);
      })
      .addCase(updateWarehouseAsync.fulfilled, (state, action) => {
        if (action.payload.isDefault) {
          state.warehouses.forEach((w) => (w.isDefault = false));
        }
        const index = state.warehouses.findIndex((w) => w._id === action.payload._id);
        if (index !== -1) {
          state.warehouses[index] = action.payload;
        }
      })
      .addCase(deleteWarehouseAsync.fulfilled, (state, action) => {
        state.warehouses = state.warehouses.filter((w) => w._id !== action.payload);
      });
  },
});

export const selectInventorySettings = (state) => state.inventorySettings?.inventorySettings;
export const selectWarehouses = (state) => state.inventorySettings?.warehouses;
export const selectInventorySettingsLoading = (state) => state.inventorySettings?.loading;
export const selectInventorySettingsUpdating = (state) => state.inventorySettings?.updating;

export default inventorySettingsSlice.reducer;
