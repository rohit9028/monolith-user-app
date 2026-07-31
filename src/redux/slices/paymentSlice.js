import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import * as paymentService from "../../services/payment.service";

// ── Async Thunks ─────────────────────────────────────────────────────
export const createPaymentOrder = createAsyncThunk(
  "payment/createOrder",
  async (data, { rejectWithValue }) => {
    try {
      const res = await paymentService.createPaymentOrder(data);
      return res.data.data;
    } catch (err) {
      return rejectWithValue(err.message);
    }
  }
);

export const verifyPayment = createAsyncThunk(
  "payment/verify",
  async (data, { rejectWithValue }) => {
    try {
      const res = await paymentService.verifyPayment(data);
      return res.data.data;
    } catch (err) {
      return rejectWithValue(err.message);
    }
  }
);

export const placeCODOrder = createAsyncThunk(
  "payment/cod",
  async (data, { rejectWithValue }) => {
    try {
      const res = await paymentService.placeCODOrder(data);
      return res.data.data;
    } catch (err) {
      return rejectWithValue(err.message);
    }
  }
);

export const placeWalletOrder = createAsyncThunk(
  "payment/wallet",
  async (data, { rejectWithValue }) => {
    try {
      const res = await paymentService.placeWalletOrder(data);
      return res.data.data;
    } catch (err) {
      return rejectWithValue(err.message);
    }
  }
);

export const fetchPaymentStatus = createAsyncThunk(
  "payment/status",
  async (paymentId, { rejectWithValue }) => {
    try {
      const res = await paymentService.getPaymentStatus(paymentId);
      return res.data.data;
    } catch (err) {
      return rejectWithValue(err.message);
    }
  }
);

// ── Slice ────────────────────────────────────────────────────────────
const paymentSlice = createSlice({
  name: "payment",
  initialState: {
    razorpayOrder: null,     // { razorpayOrderId, amount, currency, key }
    paymentResult: null,     // result after verification
    paymentStatus: null,     // status check result
    loading: false,
    verifying: false,
    error: null,
    failureReason: null,
  },
  reducers: {
    setPaymentFailure: (state, action) => {
      state.failureReason = action.payload;
      state.error = action.payload;
    },
    clearPaymentState: (state) => {
      state.razorpayOrder = null;
      state.paymentResult = null;
      state.paymentStatus = null;
      state.loading = false;
      state.verifying = false;
      state.error = null;
      state.failureReason = null;
    },
  },
  extraReducers: (builder) => {
    // Create Razorpay order
    builder.addCase(createPaymentOrder.pending, (state) => {
      state.loading = true;
      state.error = null;
      state.failureReason = null;
    });
    builder.addCase(createPaymentOrder.fulfilled, (state, action) => {
      state.loading = false;
      state.razorpayOrder = action.payload;
    });
    builder.addCase(createPaymentOrder.rejected, (state, action) => {
      state.loading = false;
      state.error = action.payload;
    });

    // Verify payment
    builder.addCase(verifyPayment.pending, (state) => {
      state.verifying = true;
      state.error = null;
    });
    builder.addCase(verifyPayment.fulfilled, (state, action) => {
      state.verifying = false;
      state.paymentResult = action.payload;
    });
    builder.addCase(verifyPayment.rejected, (state, action) => {
      state.verifying = false;
      state.error = action.payload;
      state.failureReason = action.payload;
    });

    // COD order
    builder.addCase(placeCODOrder.pending, (state) => {
      state.loading = true;
      state.error = null;
    });
    builder.addCase(placeCODOrder.fulfilled, (state, action) => {
      state.loading = false;
      state.paymentResult = action.payload;
    });
    builder.addCase(placeCODOrder.rejected, (state, action) => {
      state.loading = false;
      state.error = action.payload;
    });

    // E-Wallet order
    builder.addCase(placeWalletOrder.pending, (state) => {
      state.loading = true;
      state.error = null;
    });
    builder.addCase(placeWalletOrder.fulfilled, (state, action) => {
      state.loading = false;
      state.paymentResult = action.payload;
    });
    builder.addCase(placeWalletOrder.rejected, (state, action) => {
      state.loading = false;
      state.error = action.payload;
    });

    // Payment status
    builder.addCase(fetchPaymentStatus.fulfilled, (state, action) => {
      state.paymentStatus = action.payload;
    });
  },
});

export const { setPaymentFailure, clearPaymentState } = paymentSlice.actions;

// Selectors
export const selectRazorpayOrder = (state) => state.payment.razorpayOrder;
export const selectPaymentResult = (state) => state.payment.paymentResult;
export const selectPaymentLoading = (state) => state.payment.loading;
export const selectPaymentVerifying = (state) => state.payment.verifying;
export const selectPaymentError = (state) => state.payment.error;
export const selectPaymentFailure = (state) => state.payment.failureReason;

export default paymentSlice.reducer;
