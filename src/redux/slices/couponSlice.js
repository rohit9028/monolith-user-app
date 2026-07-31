import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import toast from "react-hot-toast";
import * as couponService from "../../services/coupon.service";

// ─── Async Thunks ─────────────────────────────────────────────────────
export const validateCouponAsync = createAsyncThunk(
  "coupon/validate",
  async ({ code, cartSubtotal }, { rejectWithValue }) => {
    try {
      const res = await couponService.validateCoupon(code, cartSubtotal);
      return res.data.data;
    } catch (err) {
      return rejectWithValue(err.message);
    }
  }
);

export const fetchAvailableCouponsAsync = createAsyncThunk(
  "coupon/fetchAvailable",
  async (_, { rejectWithValue }) => {
    try {
      const res = await couponService.getAvailableCoupons();
      return res.data.data.coupons;
    } catch (err) {
      return rejectWithValue(err.message || "Failed to fetch available coupons");
    }
  }
);

// ─── Slice ────────────────────────────────────────────────────────────
const couponSlice = createSlice({
  name: "coupon",
  initialState: {
    code: null,
    description: null,
    discountType: null,
    discountValue: 0,
    discountAmount: 0,
    minimumPurchase: 0,
    maximumDiscount: null,
    loading: false,
    availableLoading: false,
    error: null,
    isValid: false,
    availableCoupons: [],
  },
  reducers: {
    clearCouponState: (state) => {
      state.code = null;
      state.description = null;
      state.discountType = null;
      state.discountValue = 0;
      state.discountAmount = 0;
      state.minimumPurchase = 0;
      state.isValid = false;
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder.addCase(validateCouponAsync.pending, (state) => {
      state.loading = true;
      state.error = null;
      state.isValid = false;
    });
    builder.addCase(validateCouponAsync.fulfilled, (state, action) => {
      state.loading = false;
      state.isValid = true;
      state.code = action.payload.code;
      state.description = action.payload.description;
      state.discountType = action.payload.discountType;
      state.discountValue = action.payload.discountValue;
      state.discountAmount = action.payload.discountAmount;
      state.minimumPurchase = action.payload.minimumPurchase;
      state.maximumDiscount = action.payload.maximumDiscount;
    });
    builder.addCase(validateCouponAsync.rejected, (state, action) => {
      state.loading = false;
      state.isValid = false;
      state.error = action.payload;
      toast.error(action.payload || "Invalid coupon code");
    });
    builder.addCase(fetchAvailableCouponsAsync.pending, (state) => {
      state.availableLoading = true;
    });
    builder.addCase(fetchAvailableCouponsAsync.fulfilled, (state, action) => {
      state.availableLoading = false;
      state.availableCoupons = action.payload || [];
    });
    builder.addCase(fetchAvailableCouponsAsync.rejected, (state) => {
      state.availableLoading = false;
    });
  },
});

export const { clearCouponState } = couponSlice.actions;

// Selectors
export const selectCoupon = (state) => state.coupon;
export const selectCouponLoading = (state) => state.coupon.loading;
export const selectCouponValid = (state) => state.coupon.isValid;
export const selectAvailableCoupons = (state) => state.coupon.availableCoupons;
export const selectAvailableCouponsLoading = (state) => state.coupon.availableLoading;

export default couponSlice.reducer;
