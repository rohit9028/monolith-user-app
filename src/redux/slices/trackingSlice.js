import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "../../services/api";

export const fetchOrderTracking = createAsyncThunk(
  "tracking/fetchOrderTracking",
  async (orderId, { rejectWithValue }) => {
    try {
      const response = await axios.get(`/tracking/${orderId}/tracking`);
      return response.data.data;
    } catch (err) {
      return rejectWithValue(err.response?.data?.message || "Failed to load tracking data");
    }
  }
);

const trackingSlice = createSlice({
  name: "tracking",
  initialState: {
    shipment: null,
    loading: false,
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchOrderTracking.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchOrderTracking.fulfilled, (state, action) => {
        state.loading = false;
        state.shipment = action.payload;
      })
      .addCase(fetchOrderTracking.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export default trackingSlice.reducer;
