import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import orderPreferenceService from "../../services/orderPreference.service";
import toast from "react-hot-toast";

// Async Thunks
export const fetchOrderPreferences = createAsyncThunk(
  "orderPreferences/fetch",
  async (_, { rejectWithValue }) => {
    try {
      const response = await orderPreferenceService.getOrderPreferences();
      return response.data.orderPreferences;
    } catch (err) {
      const message = err.response?.data?.message || err.message || "Failed to fetch order preferences";
      return rejectWithValue(message);
    }
  }
);

export const updateOrderPreferencesAsync = createAsyncThunk(
  "orderPreferences/update",
  async (data, { rejectWithValue }) => {
    try {
      const response = await orderPreferenceService.updateOrderPreferences(data);
      toast.success("Order & delivery preferences updated! 🚚");
      return response.data.orderPreferences;
    } catch (err) {
      const message = err.response?.data?.message || err.message || "Failed to update order preferences";
      toast.error(message);
      return rejectWithValue(message);
    }
  }
);

export const fetchWishlistPreferences = createAsyncThunk(
  "orderPreferences/fetchWishlistPref",
  async (_, { rejectWithValue }) => {
    try {
      const response = await orderPreferenceService.getWishlistPreferences();
      return response.data.wishlistPreferences;
    } catch (err) {
      const message = err.response?.data?.message || err.message || "Failed to fetch wishlist preferences";
      return rejectWithValue(message);
    }
  }
);

export const updateWishlistPreferencesAsync = createAsyncThunk(
  "orderPreferences/updateWishlistPref",
  async (data, { rejectWithValue }) => {
    try {
      const response = await orderPreferenceService.updateWishlistPreferences(data);
      toast.success("Wishlist preferences updated! ❤️");
      return response.data.wishlistPreferences;
    } catch (err) {
      const message = err.response?.data?.message || err.message || "Failed to update wishlist preferences";
      toast.error(message);
      return rejectWithValue(message);
    }
  }
);

const initialState = {
  orderPreferences: null,
  wishlistPreferences: null,
  loading: false,
  updating: false,
  error: null,
};

const orderPreferenceSlice = createSlice({
  name: "orderPreferences",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      // Fetch Order Prefs
      .addCase(fetchOrderPreferences.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchOrderPreferences.fulfilled, (state, action) => {
        state.loading = false;
        state.orderPreferences = action.payload;
      })
      .addCase(fetchOrderPreferences.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // Update Order Prefs
      .addCase(updateOrderPreferencesAsync.pending, (state) => {
        state.updating = true;
      })
      .addCase(updateOrderPreferencesAsync.fulfilled, (state, action) => {
        state.updating = false;
        state.orderPreferences = action.payload;
      })
      .addCase(updateOrderPreferencesAsync.rejected, (state) => {
        state.updating = false;
      })

      // Fetch Wishlist Prefs
      .addCase(fetchWishlistPreferences.fulfilled, (state, action) => {
        state.wishlistPreferences = action.payload;
      })

      // Update Wishlist Prefs
      .addCase(updateWishlistPreferencesAsync.fulfilled, (state, action) => {
        state.wishlistPreferences = action.payload;
      });
  },
});

export const selectOrderPreferences = (state) => state.orderPreferences.orderPreferences;
export const selectWishlistPreferences = (state) => state.orderPreferences.wishlistPreferences;
export const selectOrderPreferencesLoading = (state) => state.orderPreferences.loading;
export const selectOrderPreferencesUpdating = (state) => state.orderPreferences.updating;

export default orderPreferenceSlice.reducer;
