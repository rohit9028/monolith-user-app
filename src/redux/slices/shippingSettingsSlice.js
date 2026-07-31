import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import shippingSettingsService from "../../services/shippingSettings.service";
import toast from "react-hot-toast";

// Async Thunks
export const fetchShippingSettings = createAsyncThunk(
  "shippingSettings/fetch",
  async (_, { rejectWithValue }) => {
    try {
      const response = await shippingSettingsService.getShippingSettings();
      return response.data.settings;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to fetch shipping settings"
      );
    }
  }
);

export const updateShippingSettingsAsync = createAsyncThunk(
  "shippingSettings/update",
  async (settingsData, { rejectWithValue }) => {
    try {
      const response = await shippingSettingsService.updateShippingSettings(settingsData);
      toast.success("Shipping settings updated successfully!");
      return response.data.settings;
    } catch (error) {
      const msg = error.response?.data?.message || "Failed to update shipping settings";
      toast.error(msg);
      return rejectWithValue(msg);
    }
  }
);

export const fetchDeliveryZones = createAsyncThunk(
  "shippingSettings/fetchZones",
  async (_, { rejectWithValue }) => {
    try {
      const response = await shippingSettingsService.getDeliveryZones();
      return response.data.deliveryZones;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to fetch delivery zones"
      );
    }
  }
);

export const createDeliveryZoneAsync = createAsyncThunk(
  "shippingSettings/createZone",
  async (zoneData, { rejectWithValue }) => {
    try {
      const response = await shippingSettingsService.createDeliveryZone(zoneData);
      toast.success("Delivery zone created successfully!");
      return response.data.zone;
    } catch (error) {
      const msg = error.response?.data?.message || "Failed to create delivery zone";
      toast.error(msg);
      return rejectWithValue(msg);
    }
  }
);

export const updateDeliveryZoneAsync = createAsyncThunk(
  "shippingSettings/updateZone",
  async ({ id, zoneData }, { rejectWithValue }) => {
    try {
      const response = await shippingSettingsService.updateDeliveryZone(id, zoneData);
      toast.success("Delivery zone updated!");
      return response.data.zone;
    } catch (error) {
      const msg = error.response?.data?.message || "Failed to update delivery zone";
      toast.error(msg);
      return rejectWithValue(msg);
    }
  }
);

export const deleteDeliveryZoneAsync = createAsyncThunk(
  "shippingSettings/deleteZone",
  async (id, { rejectWithValue }) => {
    try {
      await shippingSettingsService.deleteDeliveryZone(id);
      toast.success("Delivery zone removed!");
      return id;
    } catch (error) {
      const msg = error.response?.data?.message || "Failed to delete delivery zone";
      toast.error(msg);
      return rejectWithValue(msg);
    }
  }
);

const initialState = {
  settings: null,
  deliveryZones: [],
  loading: false,
  updating: false,
  zoneLoading: false,
  error: null,
};

const shippingSettingsSlice = createSlice({
  name: "shippingSettings",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      // fetchShippingSettings
      .addCase(fetchShippingSettings.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchShippingSettings.fulfilled, (state, action) => {
        state.loading = false;
        state.settings = action.payload;
      })
      .addCase(fetchShippingSettings.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // updateShippingSettingsAsync
      .addCase(updateShippingSettingsAsync.pending, (state) => {
        state.updating = true;
      })
      .addCase(updateShippingSettingsAsync.fulfilled, (state, action) => {
        state.updating = false;
        state.settings = action.payload;
      })
      .addCase(updateShippingSettingsAsync.rejected, (state) => {
        state.updating = false;
      })

      // Delivery Zones CRUD
      .addCase(fetchDeliveryZones.fulfilled, (state, action) => {
        state.deliveryZones = action.payload;
      })
      .addCase(createDeliveryZoneAsync.fulfilled, (state, action) => {
        state.deliveryZones.unshift(action.payload);
      })
      .addCase(updateDeliveryZoneAsync.fulfilled, (state, action) => {
        const index = state.deliveryZones.findIndex((z) => z._id === action.payload._id);
        if (index !== -1) {
          state.deliveryZones[index] = action.payload;
        }
      })
      .addCase(deleteDeliveryZoneAsync.fulfilled, (state, action) => {
        state.deliveryZones = state.deliveryZones.filter((z) => z._id !== action.payload);
      });
  },
});

export const selectShippingSettings = (state) => state.shippingSettings?.settings;
export const selectDeliveryZones = (state) => state.shippingSettings?.deliveryZones;
export const selectShippingSettingsLoading = (state) => state.shippingSettings?.loading;
export const selectShippingSettingsUpdating = (state) => state.shippingSettings?.updating;

export default shippingSettingsSlice.reducer;
