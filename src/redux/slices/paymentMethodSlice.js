import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import toast from "react-hot-toast";
import paymentMethodService from "../../services/paymentMethod.service";

// Async Thunks
export const fetchPaymentMethods = createAsyncThunk(
  "paymentMethods/fetch",
  async (_, { rejectWithValue }) => {
    try {
      const response = await paymentMethodService.getPaymentMethods();
      return response.data.paymentMethods;
    } catch (err) {
      const message = err.response?.data?.message || err.message || "Failed to fetch payment methods";
      return rejectWithValue(message);
    }
  }
);

export const addPaymentMethodAsync = createAsyncThunk(
  "paymentMethods/add",
  async (data, { rejectWithValue }) => {
    try {
      const response = await paymentMethodService.addPaymentMethod(data);
      toast.success("Payment method saved successfully! 💳");
      return response.data.paymentMethod;
    } catch (err) {
      const message = err.response?.data?.message || err.message || "Failed to save payment method";
      toast.error(message);
      return rejectWithValue(message);
    }
  }
);

export const updatePaymentMethodAsync = createAsyncThunk(
  "paymentMethods/update",
  async ({ id, data }, { rejectWithValue }) => {
    try {
      const response = await paymentMethodService.updatePaymentMethod(id, data);
      toast.success("Payment method updated!");
      return response.data.paymentMethod;
    } catch (err) {
      const message = err.response?.data?.message || err.message || "Failed to update payment method";
      toast.error(message);
      return rejectWithValue(message);
    }
  }
);

export const setDefaultPaymentMethodAsync = createAsyncThunk(
  "paymentMethods/setDefault",
  async (id, { rejectWithValue }) => {
    try {
      const response = await paymentMethodService.setDefault(id);
      toast.success("Default payment method updated");
      return response.data.paymentMethods;
    } catch (err) {
      const message = err.response?.data?.message || err.message || "Failed to set default payment method";
      toast.error(message);
      return rejectWithValue(message);
    }
  }
);

export const deletePaymentMethodAsync = createAsyncThunk(
  "paymentMethods/delete",
  async (id, { rejectWithValue }) => {
    try {
      const response = await paymentMethodService.deletePaymentMethod(id);
      toast.success("Payment method removed");
      return response.data.paymentMethods;
    } catch (err) {
      const message = err.response?.data?.message || err.message || "Failed to delete payment method";
      toast.error(message);
      return rejectWithValue(message);
    }
  }
);

export const fetchPaymentHistory = createAsyncThunk(
  "paymentMethods/fetchHistory",
  async (_, { rejectWithValue }) => {
    try {
      const response = await paymentMethodService.getPaymentHistory();
      return response.data.paymentHistory;
    } catch (err) {
      const message = err.response?.data?.message || err.message || "Failed to fetch payment history";
      return rejectWithValue(message);
    }
  }
);

const initialState = {
  paymentMethods: [],
  paymentHistory: [],
  loading: false,
  actionLoading: false,
  error: null,
};

const paymentMethodSlice = createSlice({
  name: "paymentMethods",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      // Fetch Methods
      .addCase(fetchPaymentMethods.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchPaymentMethods.fulfilled, (state, action) => {
        state.loading = false;
        state.paymentMethods = action.payload || [];
      })
      .addCase(fetchPaymentMethods.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // Add Method
      .addCase(addPaymentMethodAsync.pending, (state) => {
        state.actionLoading = true;
      })
      .addCase(addPaymentMethodAsync.fulfilled, (state, action) => {
        state.actionLoading = false;
        state.paymentMethods.unshift(action.payload);
      })
      .addCase(addPaymentMethodAsync.rejected, (state) => {
        state.actionLoading = false;
      })

      // Update Method
      .addCase(updatePaymentMethodAsync.fulfilled, (state, action) => {
        const idx = state.paymentMethods.findIndex((m) => m._id === action.payload._id);
        if (idx !== -1) state.paymentMethods[idx] = action.payload;
      })

      // Set Default Method
      .addCase(setDefaultPaymentMethodAsync.fulfilled, (state, action) => {
        state.paymentMethods = action.payload;
      })

      // Delete Method
      .addCase(deletePaymentMethodAsync.fulfilled, (state, action) => {
        state.paymentMethods = action.payload;
      })

      // Fetch History
      .addCase(fetchPaymentHistory.fulfilled, (state, action) => {
        state.paymentHistory = action.payload || [];
      });
  },
});

export const selectSavedPaymentMethods = (state) => state.paymentMethods.paymentMethods;
export const selectDefaultPaymentMethod = (state) => state.paymentMethods.paymentMethods.find((m) => m.isDefault);
export const selectPaymentHistory = (state) => state.paymentMethods.paymentHistory;
export const selectPaymentMethodsLoading = (state) => state.paymentMethods.loading;
export const selectPaymentActionLoading = (state) => state.paymentMethods.actionLoading;

export default paymentMethodSlice.reducer;
