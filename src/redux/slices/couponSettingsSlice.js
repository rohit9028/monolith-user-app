import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import couponSettingsService from "../../services/couponSettings.service";
import toast from "react-hot-toast";

// Async Thunks
export const fetchCoupons = createAsyncThunk(
  "couponSettings/fetchCoupons",
  async (_, { rejectWithValue }) => {
    try {
      const response = await couponSettingsService.getCoupons();
      return response.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to fetch coupons"
      );
    }
  }
);

export const createCouponAsync = createAsyncThunk(
  "couponSettings/createCoupon",
  async (couponData, { rejectWithValue }) => {
    try {
      const response = await couponSettingsService.createCoupon(couponData);
      toast.success("Coupon code created successfully!");
      return response.data.coupon;
    } catch (error) {
      const msg = error.response?.data?.message || "Failed to create coupon";
      toast.error(msg);
      return rejectWithValue(msg);
    }
  }
);

export const updateCouponAsync = createAsyncThunk(
  "couponSettings/updateCoupon",
  async ({ id, couponData }, { rejectWithValue }) => {
    try {
      const response = await couponSettingsService.updateCoupon(id, couponData);
      toast.success("Coupon updated!");
      return response.data.coupon;
    } catch (error) {
      const msg = error.response?.data?.message || "Failed to update coupon";
      toast.error(msg);
      return rejectWithValue(msg);
    }
  }
);

export const deleteCouponAsync = createAsyncThunk(
  "couponSettings/deleteCoupon",
  async (id, { rejectWithValue }) => {
    try {
      await couponSettingsService.deleteCoupon(id);
      toast.success("Coupon code removed!");
      return id;
    } catch (error) {
      const msg = error.response?.data?.message || "Failed to delete coupon";
      toast.error(msg);
      return rejectWithValue(msg);
    }
  }
);

export const toggleCouponStatusAsync = createAsyncThunk(
  "couponSettings/toggleCouponStatus",
  async (id, { rejectWithValue }) => {
    try {
      const response = await couponSettingsService.toggleCouponStatus(id);
      toast.success(response.message || "Coupon status toggled");
      return response.data.coupon;
    } catch (error) {
      const msg = error.response?.data?.message || "Failed to toggle status";
      toast.error(msg);
      return rejectWithValue(msg);
    }
  }
);

export const fetchOffers = createAsyncThunk(
  "couponSettings/fetchOffers",
  async (_, { rejectWithValue }) => {
    try {
      const response = await couponSettingsService.getOffers();
      return response.data.offers;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to fetch offers"
      );
    }
  }
);

export const createOfferAsync = createAsyncThunk(
  "couponSettings/createOffer",
  async (offerData, { rejectWithValue }) => {
    try {
      const response = await couponSettingsService.createOffer(offerData);
      toast.success("Offer campaign created!");
      return response.data.offer;
    } catch (error) {
      const msg = error.response?.data?.message || "Failed to create offer";
      toast.error(msg);
      return rejectWithValue(msg);
    }
  }
);

export const updateOfferAsync = createAsyncThunk(
  "couponSettings/updateOffer",
  async ({ id, offerData }, { rejectWithValue }) => {
    try {
      const response = await couponSettingsService.updateOffer(id, offerData);
      toast.success("Offer campaign updated!");
      return response.data.offer;
    } catch (error) {
      const msg = error.response?.data?.message || "Failed to update offer";
      toast.error(msg);
      return rejectWithValue(msg);
    }
  }
);

export const deleteOfferAsync = createAsyncThunk(
  "couponSettings/deleteOffer",
  async (id, { rejectWithValue }) => {
    try {
      await couponSettingsService.deleteOffer(id);
      toast.success("Offer campaign removed!");
      return id;
    } catch (error) {
      const msg = error.response?.data?.message || "Failed to delete offer";
      toast.error(msg);
      return rejectWithValue(msg);
    }
  }
);

export const fetchRewardSettings = createAsyncThunk(
  "couponSettings/fetchRewardSettings",
  async (_, { rejectWithValue }) => {
    try {
      const response = await couponSettingsService.getRewardSettings();
      return response.data.rewardSettings;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to fetch reward settings"
      );
    }
  }
);

export const updateRewardSettingsAsync = createAsyncThunk(
  "couponSettings/updateRewardSettings",
  async (rewardData, { rejectWithValue }) => {
    try {
      const response = await couponSettingsService.updateRewardSettings(rewardData);
      toast.success("Reward & Stacking settings saved!");
      return response.data.rewardSettings;
    } catch (error) {
      const msg = error.response?.data?.message || "Failed to update reward settings";
      toast.error(msg);
      return rejectWithValue(msg);
    }
  }
);

const initialState = {
  coupons: [],
  offers: [],
  rewardSettings: null,
  analytics: null,
  loading: false,
  updating: false,
  error: null,
};

const couponSettingsSlice = createSlice({
  name: "couponSettings",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      // Coupons
      .addCase(fetchCoupons.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchCoupons.fulfilled, (state, action) => {
        state.loading = false;
        state.coupons = action.payload.coupons;
        state.analytics = action.payload.analytics;
      })
      .addCase(fetchCoupons.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(createCouponAsync.fulfilled, (state, action) => {
        state.coupons.unshift(action.payload);
      })
      .addCase(updateCouponAsync.fulfilled, (state, action) => {
        const index = state.coupons.findIndex((c) => c._id === action.payload._id);
        if (index !== -1) {
          state.coupons[index] = action.payload;
        }
      })
      .addCase(deleteCouponAsync.fulfilled, (state, action) => {
        state.coupons = state.coupons.filter((c) => c._id !== action.payload);
      })
      .addCase(toggleCouponStatusAsync.fulfilled, (state, action) => {
        const index = state.coupons.findIndex((c) => c._id === action.payload._id);
        if (index !== -1) {
          state.coupons[index] = action.payload;
        }
      })

      // Offers
      .addCase(fetchOffers.fulfilled, (state, action) => {
        state.offers = action.payload;
      })
      .addCase(createOfferAsync.fulfilled, (state, action) => {
        state.offers.unshift(action.payload);
      })
      .addCase(updateOfferAsync.fulfilled, (state, action) => {
        const index = state.offers.findIndex((o) => o._id === action.payload._id);
        if (index !== -1) {
          state.offers[index] = action.payload;
        }
      })
      .addCase(deleteOfferAsync.fulfilled, (state, action) => {
        state.offers = state.offers.filter((o) => o._id !== action.payload);
      })

      // Reward & Stacking Settings
      .addCase(fetchRewardSettings.fulfilled, (state, action) => {
        state.rewardSettings = action.payload;
      })
      .addCase(updateRewardSettingsAsync.fulfilled, (state, action) => {
        state.rewardSettings = action.payload;
      });
  },
});

export const selectCoupons = (state) => state.couponSettings?.coupons;
export const selectOffers = (state) => state.couponSettings?.offers;
export const selectRewardSettings = (state) => state.couponSettings?.rewardSettings;
export const selectCouponAnalytics = (state) => state.couponSettings?.analytics;
export const selectCouponSettingsLoading = (state) => state.couponSettings?.loading;
export const selectCouponSettingsUpdating = (state) => state.couponSettings?.updating;

export default couponSettingsSlice.reducer;
