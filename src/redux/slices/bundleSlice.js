import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import api from "../../services/api";
import toast from "react-hot-toast";

// ── Async Thunks ─────────────────────────────────────────────────────────

export const fetchBundleByProduct = createAsyncThunk(
  "bundle/fetchByProduct",
  async (productId, { rejectWithValue }) => {
    try {
      const res = await api.get(`/bundles/product/${productId}`);
      return res.data?.data?.bundle || null;
    } catch (err) {
      return rejectWithValue(err.response?.data?.message || "Failed to fetch bundle");
    }
  }
);

export const calculateBundlePriceAsync = createAsyncThunk(
  "bundle/calculate",
  async ({ bundleId, selectedProductIds }, { rejectWithValue }) => {
    try {
      const res = await api.post("/bundles/calculate", { bundleId, selectedProductIds });
      return res.data?.data;
    } catch (err) {
      return rejectWithValue(err.response?.data?.message || "Failed to calculate bundle price");
    }
  }
);

// ── Admin Thunks ──────────────────────────────────────────────────────────

export const fetchAdminBundles = createAsyncThunk(
  "bundle/fetchAdmin",
  async (params = {}, { rejectWithValue }) => {
    try {
      const res = await api.get("/bundles/admin", { params });
      return res.data?.data;
    } catch (err) {
      return rejectWithValue(err.response?.data?.message || "Failed to fetch bundles");
    }
  }
);

export const createBundleAsync = createAsyncThunk(
  "bundle/create",
  async (data, { dispatch, rejectWithValue }) => {
    try {
      const res = await api.post("/bundles/admin", data);
      toast.success("Bundle created successfully!");
      dispatch(fetchAdminBundles());
      return res.data?.data?.bundle;
    } catch (err) {
      const msg = err.response?.data?.message || "Failed to create bundle";
      toast.error(msg);
      return rejectWithValue(msg);
    }
  }
);

export const updateBundleAsync = createAsyncThunk(
  "bundle/update",
  async ({ id, data }, { dispatch, rejectWithValue }) => {
    try {
      const res = await api.put(`/bundles/admin/${id}`, data);
      toast.success("Bundle updated!");
      dispatch(fetchAdminBundles());
      return res.data?.data?.bundle;
    } catch (err) {
      const msg = err.response?.data?.message || "Failed to update bundle";
      toast.error(msg);
      return rejectWithValue(msg);
    }
  }
);

export const deleteBundleAsync = createAsyncThunk(
  "bundle/delete",
  async (id, { dispatch, rejectWithValue }) => {
    try {
      await api.delete(`/bundles/admin/${id}`);
      toast.success("Bundle deleted!");
      dispatch(fetchAdminBundles());
      return id;
    } catch (err) {
      const msg = err.response?.data?.message || "Failed to delete bundle";
      toast.error(msg);
      return rejectWithValue(msg);
    }
  }
);

export const toggleBundleAsync = createAsyncThunk(
  "bundle/toggle",
  async (id, { dispatch, rejectWithValue }) => {
    try {
      const res = await api.patch(`/bundles/admin/${id}/toggle`);
      toast.success("Bundle status updated!");
      dispatch(fetchAdminBundles());
      return res.data?.data?.bundle;
    } catch (err) {
      return rejectWithValue(err.response?.data?.message || "Failed to toggle bundle");
    }
  }
);

// ── Slice ─────────────────────────────────────────────────────────────────

const bundleSlice = createSlice({
  name: "bundle",
  initialState: {
    currentBundle: null,     // bundle for current product page
    calculatedPrice: null,   // server-computed bundle price
    adminBundles: [],
    adminTotal: 0,
    loading: false,
    calculating: false,
    adminLoading: false,
    submitting: false,
    error: null,
  },
  reducers: {
    clearCurrentBundle: (state) => {
      state.currentBundle = null;
      state.calculatedPrice = null;
    },
  },
  extraReducers: (builder) => {
    builder
      // fetchBundleByProduct
      .addCase(fetchBundleByProduct.pending, (state) => { state.loading = true; state.error = null; })
      .addCase(fetchBundleByProduct.fulfilled, (state, action) => {
        state.loading = false;
        state.currentBundle = action.payload;
      })
      .addCase(fetchBundleByProduct.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // calculateBundlePriceAsync
      .addCase(calculateBundlePriceAsync.pending, (state) => { state.calculating = true; })
      .addCase(calculateBundlePriceAsync.fulfilled, (state, action) => {
        state.calculating = false;
        state.calculatedPrice = action.payload;
      })
      .addCase(calculateBundlePriceAsync.rejected, (state) => { state.calculating = false; })

      // fetchAdminBundles
      .addCase(fetchAdminBundles.pending, (state) => { state.adminLoading = true; })
      .addCase(fetchAdminBundles.fulfilled, (state, action) => {
        state.adminLoading = false;
        state.adminBundles = action.payload?.bundles || [];
        state.adminTotal = action.payload?.total || 0;
      })
      .addCase(fetchAdminBundles.rejected, (state) => { state.adminLoading = false; })

      // create/update
      .addCase(createBundleAsync.pending, (state) => { state.submitting = true; })
      .addCase(createBundleAsync.fulfilled, (state) => { state.submitting = false; })
      .addCase(createBundleAsync.rejected, (state) => { state.submitting = false; })
      .addCase(updateBundleAsync.pending, (state) => { state.submitting = true; })
      .addCase(updateBundleAsync.fulfilled, (state) => { state.submitting = false; })
      .addCase(updateBundleAsync.rejected, (state) => { state.submitting = false; });
  },
});

export const { clearCurrentBundle } = bundleSlice.actions;

// Selectors
export const selectCurrentBundle = (state) => state.bundle.currentBundle;
export const selectCalculatedPrice = (state) => state.bundle.calculatedPrice;
export const selectAdminBundles = (state) => state.bundle.adminBundles;
export const selectBundleLoading = (state) => state.bundle.loading;

export default bundleSlice.reducer;
