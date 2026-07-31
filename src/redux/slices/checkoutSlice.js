import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import * as checkoutService from "../../services/checkout.service";

// ── Async Thunks ─────────────────────────────────────────────────────
export const fetchCheckoutSummary = createAsyncThunk(
  "checkout/fetchSummary",
  async (params, { rejectWithValue }) => {
    try {
      const res = await checkoutService.getCheckoutSummary(params);
      return res.data.data;
    } catch (err) {
      return rejectWithValue(err.message);
    }
  }
);

export const validateCheckout = createAsyncThunk(
  "checkout/validate",
  async (data, { rejectWithValue }) => {
    try {
      const res = await checkoutService.validateCheckout(data);
      return res.data.data;
    } catch (err) {
      return rejectWithValue(err.message);
    }
  }
);

export const applyCouponToCheckout = createAsyncThunk(
  "checkout/applyCoupon",
  async (data, { rejectWithValue }) => {
    try {
      const res = await checkoutService.applyCouponToCheckout(data);
      return res.data.data;
    } catch (err) {
      return rejectWithValue(err.message);
    }
  }
);

export const fetchShippingRates = createAsyncThunk(
  "checkout/shippingRates",
  async (_, { rejectWithValue }) => {
    try {
      const res = await checkoutService.getShippingRates();
      return res.data.data;
    } catch (err) {
      return rejectWithValue(err.message);
    }
  }
);

// ── Slice ────────────────────────────────────────────────────────────
const checkoutSlice = createSlice({
  name: "checkout",
  initialState: {
    step: 1,           // 1=Address, 2=Shipping, 3=Coupon, 4=Payment, 5=Summary
    summary: null,     // full checkout summary from API
    shippingRates: [],
    selectedShipping: "standard",
    selectedPaymentMethod: "card", // "card" (razorpay) | "cod"
    couponCode: "",
    couponResult: null,
    loading: false,
    validating: false,
    error: null,
  },
  reducers: {
    setStep: (state, action) => {
      state.step = action.payload;
    },
    nextStep: (state) => {
      if (state.step < 5) state.step += 1;
    },
    prevStep: (state) => {
      if (state.step > 1) state.step -= 1;
    },
    setShippingMethod: (state, action) => {
      state.selectedShipping = action.payload;
    },
    setPaymentMethod: (state, action) => {
      state.selectedPaymentMethod = action.payload;
    },
    setCouponCode: (state, action) => {
      state.couponCode = action.payload;
    },
    clearCouponResult: (state) => {
      state.couponResult = null;
      state.couponCode = "";
    },
    resetCheckout: (state) => {
      state.step = 1;
      state.summary = null;
      state.couponCode = "";
      state.couponResult = null;
      state.selectedShipping = "standard";
      state.selectedPaymentMethod = "card";
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    // Fetch summary
    builder.addCase(fetchCheckoutSummary.pending, (state) => {
      state.loading = true;
      state.error = null;
    });
    builder.addCase(fetchCheckoutSummary.fulfilled, (state, action) => {
      state.loading = false;
      state.summary = action.payload;
    });
    builder.addCase(fetchCheckoutSummary.rejected, (state, action) => {
      state.loading = false;
      state.error = action.payload;
    });

    // Validate checkout
    builder.addCase(validateCheckout.pending, (state) => {
      state.validating = true;
      state.error = null;
    });
    builder.addCase(validateCheckout.fulfilled, (state, action) => {
      state.validating = false;
      state.summary = action.payload;
    });
    builder.addCase(validateCheckout.rejected, (state, action) => {
      state.validating = false;
      state.error = action.payload;
    });

    // Apply coupon
    builder.addCase(applyCouponToCheckout.pending, (state) => {
      state.validating = true;
    });
    builder.addCase(applyCouponToCheckout.fulfilled, (state, action) => {
      state.validating = false;
      state.couponResult = action.payload;
      // Merge coupon totals into summary
      if (state.summary) {
        state.summary.couponDiscount = action.payload.couponDiscount;
        state.summary.totalAmount = action.payload.totalAmount;
        state.summary.tax = action.payload.tax;
      }
    });
    builder.addCase(applyCouponToCheckout.rejected, (state, action) => {
      state.validating = false;
      state.couponResult = null;
    });

    // Shipping rates
    builder.addCase(fetchShippingRates.fulfilled, (state, action) => {
      state.shippingRates = action.payload.rates || [];
    });
  },
});

export const {
  setStep,
  nextStep,
  prevStep,
  setShippingMethod,
  setPaymentMethod,
  setCouponCode,
  clearCouponResult,
  resetCheckout,
} = checkoutSlice.actions;

// Selectors
export const selectCheckoutStep = (state) => state.checkout.step;
export const selectCheckoutSummary = (state) => state.checkout.summary;
export const selectShippingRates = (state) => state.checkout.shippingRates;
export const selectSelectedShipping = (state) => state.checkout.selectedShipping;
export const selectPaymentMethod = (state) => state.checkout.selectedPaymentMethod;
export const selectCheckoutLoading = (state) => state.checkout.loading;
export const selectCheckoutValidating = (state) => state.checkout.validating;
export const selectCheckoutError = (state) => state.checkout.error;
export const selectCouponCode = (state) => state.checkout.couponCode;
export const selectCouponResult = (state) => state.checkout.couponResult;

export default checkoutSlice.reducer;
