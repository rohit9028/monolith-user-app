import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import paymentSettingsService from "../../services/paymentSettings.service";
import toast from "react-hot-toast";

// Async Thunks
export const fetchPaymentSettings = createAsyncThunk(
  "paymentSettings/fetch",
  async (_, { rejectWithValue }) => {
    try {
      const response = await paymentSettingsService.getPaymentSettings();
      return response.data.settings;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to fetch payment settings"
      );
    }
  }
);

export const updatePaymentSettingsAsync = createAsyncThunk(
  "paymentSettings/update",
  async (settingsData, { rejectWithValue }) => {
    try {
      const response = await paymentSettingsService.updatePaymentSettings(settingsData);
      toast.success("Payment settings updated successfully!");
      return response.data.settings;
    } catch (error) {
      const msg = error.response?.data?.message || "Failed to update payment settings";
      toast.error(msg);
      return rejectWithValue(msg);
    }
  }
);

export const testGatewayConnectionAsync = createAsyncThunk(
  "paymentSettings/testConnection",
  async (payload, { rejectWithValue }) => {
    try {
      const response = await paymentSettingsService.testGatewayConnection(payload);
      toast.success(response.message || "Razorpay Gateway connection successful!");
      return response.data;
    } catch (error) {
      const msg = error.response?.data?.message || "Razorpay connection test failed";
      toast.error(msg);
      return rejectWithValue(msg);
    }
  }
);

const initialState = {
  settings: null,
  loading: false,
  updating: false,
  testingConnection: false,
  connectionStatus: null,
  error: null,
};

const paymentSettingsSlice = createSlice({
  name: "paymentSettings",
  initialState,
  reducers: {
    resetConnectionStatus: (state) => {
      state.connectionStatus = null;
    },
  },
  extraReducers: (builder) => {
    builder
      // fetchPaymentSettings
      .addCase(fetchPaymentSettings.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchPaymentSettings.fulfilled, (state, action) => {
        state.loading = false;
        state.settings = action.payload;
      })
      .addCase(fetchPaymentSettings.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // updatePaymentSettingsAsync
      .addCase(updatePaymentSettingsAsync.pending, (state) => {
        state.updating = true;
      })
      .addCase(updatePaymentSettingsAsync.fulfilled, (state, action) => {
        state.updating = false;
        state.settings = action.payload;
      })
      .addCase(updatePaymentSettingsAsync.rejected, (state) => {
        state.updating = false;
      })

      // testGatewayConnectionAsync
      .addCase(testGatewayConnectionAsync.pending, (state) => {
        state.testingConnection = true;
        state.connectionStatus = null;
      })
      .addCase(testGatewayConnectionAsync.fulfilled, (state, action) => {
        state.testingConnection = false;
        state.connectionStatus = { success: true, details: action.payload };
      })
      .addCase(testGatewayConnectionAsync.rejected, (state, action) => {
        state.testingConnection = false;
        state.connectionStatus = { success: false, message: action.payload };
      });
  },
});

export const { resetConnectionStatus } = paymentSettingsSlice.actions;

export const selectPaymentSettings = (state) => state.paymentSettings?.settings;
export const selectPaymentSettingsLoading = (state) => state.paymentSettings?.loading;
export const selectPaymentSettingsUpdating = (state) => state.paymentSettings?.updating;
export const selectTestingConnection = (state) => state.paymentSettings?.testingConnection;
export const selectConnectionStatus = (state) => state.paymentSettings?.connectionStatus;

export default paymentSettingsSlice.reducer;
