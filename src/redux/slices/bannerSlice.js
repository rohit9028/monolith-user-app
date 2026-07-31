import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import bannerService from "../../services/banner.service";
import toast from "react-hot-toast";

const extractData = (res) => res?.data || res;

export const fetchActiveBanners = createAsyncThunk(
  "banners/fetchActive",
  async (_, { rejectWithValue }) => {
    try {
      const res = await bannerService.getActiveBanners();
      return extractData(res).banners || [];
    } catch (err) {
      return rejectWithValue(err.response?.data?.message || "Failed to fetch active banners");
    }
  }
);

export const fetchAdminBanners = createAsyncThunk(
  "banners/fetchAdmin",
  async (_, { rejectWithValue }) => {
    try {
      const res = await bannerService.getAllBannersAdmin();
      return extractData(res).banners || [];
    } catch (err) {
      return rejectWithValue(err.response?.data?.message || "Failed to fetch admin banners");
    }
  }
);

export const createBannerAsync = createAsyncThunk(
  "banners/create",
  async (formDataOrData, { dispatch, rejectWithValue }) => {
    try {
      const res = await bannerService.createBanner(formDataOrData);
      toast.success("Banner created successfully!");
      dispatch(fetchAdminBanners());
      return extractData(res).banner;
    } catch (err) {
      const msg = err.response?.data?.message || "Failed to create banner";
      toast.error(msg);
      return rejectWithValue(msg);
    }
  }
);

export const updateBannerAsync = createAsyncThunk(
  "banners/update",
  async ({ id, data }, { dispatch, rejectWithValue }) => {
    try {
      const res = await bannerService.updateBanner(id, data);
      toast.success("Banner updated successfully!");
      dispatch(fetchAdminBanners());
      return extractData(res).banner;
    } catch (err) {
      const msg = err.response?.data?.message || "Failed to update banner";
      toast.error(msg);
      return rejectWithValue(msg);
    }
  }
);

export const deleteBannerAsync = createAsyncThunk(
  "banners/delete",
  async (id, { dispatch, rejectWithValue }) => {
    try {
      await bannerService.deleteBanner(id);
      toast.success("Banner deleted successfully!");
      dispatch(fetchAdminBanners());
      return id;
    } catch (err) {
      const msg = err.response?.data?.message || "Failed to delete banner";
      toast.error(msg);
      return rejectWithValue(msg);
    }
  }
);

export const toggleBannerStatusAsync = createAsyncThunk(
  "banners/toggleStatus",
  async (id, { dispatch, rejectWithValue }) => {
    try {
      const res = await bannerService.toggleStatus(id);
      toast.success("Banner status updated!");
      dispatch(fetchAdminBanners());
      return extractData(res).banner;
    } catch (err) {
      const msg = err.response?.data?.message || "Failed to toggle banner status";
      toast.error(msg);
      return rejectWithValue(msg);
    }
  }
);

export const reorderBannersAsync = createAsyncThunk(
  "banners/reorder",
  async (bannerOrders, { dispatch, rejectWithValue }) => {
    try {
      const res = await bannerService.reorderBanners(bannerOrders);
      toast.success("Banners reordered!");
      dispatch(fetchAdminBanners());
      return extractData(res).banners;
    } catch (err) {
      const msg = err.response?.data?.message || "Failed to reorder banners";
      toast.error(msg);
      return rejectWithValue(msg);
    }
  }
);

const initialState = {
  activeBanners: [],
  adminBanners: [],
  loadingActive: false,
  loadingAdmin: false,
  submitting: false,
  error: null,
};

const bannerSlice = createSlice({
  name: "banners",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchActiveBanners.pending, (state) => {
        state.loadingActive = true;
      })
      .addCase(fetchActiveBanners.fulfilled, (state, action) => {
        state.loadingActive = false;
        state.activeBanners = action.payload;
      })
      .addCase(fetchActiveBanners.rejected, (state, action) => {
        state.loadingActive = false;
        state.error = action.payload;
      })
      .addCase(fetchAdminBanners.pending, (state) => {
        state.loadingAdmin = true;
      })
      .addCase(fetchAdminBanners.fulfilled, (state, action) => {
        state.loadingAdmin = false;
        state.adminBanners = action.payload;
      })
      .addCase(fetchAdminBanners.rejected, (state, action) => {
        state.loadingAdmin = false;
        state.error = action.payload;
      });
  },
});

export const selectActiveBanners = (state) => state.banners?.activeBanners || [];
export const selectAdminBanners = (state) => state.banners?.adminBanners || [];
export const selectBannersLoading = (state) => state.banners?.loadingActive || state.banners?.loadingAdmin;

export default bannerSlice.reducer;
