import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import api from "../../services/api";
import toast from "react-hot-toast";

// ── Registration ─────────────────────────────────────────────────────────
export const registerSeller = createAsyncThunk(
  "seller/register",
  async (payload, { rejectWithValue }) => {
    try {
      const response = await api.post("/seller/register", payload);
      toast.success("Seller application submitted!");
      return response.data.data;
    } catch (err) {
      const msg = err.response?.data?.message || "Registration failed";
      toast.error(msg);
      return rejectWithValue(msg);
    }
  }
);

// ── Profile & Metrics ─────────────────────────────────────────────────────
export const fetchSellerProfile = createAsyncThunk(
  "seller/fetchProfile",
  async (_, { rejectWithValue }) => {
    try {
      const res = await api.get("/seller/profile");
      return res.data.data;
    } catch (err) {
      return rejectWithValue(err.response?.data?.message || "Failed to load profile");
    }
  }
);

export const fetchSellerMetrics = createAsyncThunk(
  "seller/fetchMetrics",
  async (_, { rejectWithValue }) => {
    try {
      const response = await api.get("/seller/metrics");
      return response.data.data;
    } catch (err) {
      return rejectWithValue(err.response?.data?.message || "Failed to load seller metrics");
    }
  }
);

// ── Products ──────────────────────────────────────────────────────────────
export const fetchSellerProducts = createAsyncThunk(
  "seller/fetchProducts",
  async (params = {}, { rejectWithValue }) => {
    try {
      const response = await api.get("/seller/products", { params });
      return response.data.data;
    } catch (err) {
      return rejectWithValue(err.response?.data?.message || "Failed to load seller products");
    }
  }
);

export const addSellerProductAsync = createAsyncThunk(
  "seller/addProduct",
  async (data, { dispatch, rejectWithValue }) => {
    try {
      const res = await api.post("/seller/products", data);
      toast.success("Product listed!");
      dispatch(fetchSellerProducts());
      return res.data.data;
    } catch (err) {
      const msg = err.response?.data?.message || "Failed to add product";
      toast.error(msg);
      return rejectWithValue(msg);
    }
  }
);

export const updateSellerProductAsync = createAsyncThunk(
  "seller/updateProduct",
  async ({ id, data }, { dispatch, rejectWithValue }) => {
    try {
      const res = await api.put(`/seller/products/${id}`, data);
      toast.success("Product updated!");
      dispatch(fetchSellerProducts());
      return res.data.data;
    } catch (err) {
      const msg = err.response?.data?.message || "Failed to update product";
      toast.error(msg);
      return rejectWithValue(msg);
    }
  }
);

export const deleteSellerProductAsync = createAsyncThunk(
  "seller/deleteProduct",
  async (id, { dispatch, rejectWithValue }) => {
    try {
      await api.delete(`/seller/products/${id}`);
      toast.success("Product removed!");
      dispatch(fetchSellerProducts());
      return id;
    } catch (err) {
      const msg = err.response?.data?.message || "Failed to delete product";
      toast.error(msg);
      return rejectWithValue(msg);
    }
  }
);

export const updateSellerStockAsync = createAsyncThunk(
  "seller/updateStock",
  async ({ id, stock }, { dispatch, rejectWithValue }) => {
    try {
      const res = await api.patch(`/seller/products/${id}/stock`, { stock });
      toast.success("Stock updated!");
      dispatch(fetchSellerInventory());
      return res.data.data;
    } catch (err) {
      return rejectWithValue(err.response?.data?.message || "Failed to update stock");
    }
  }
);

// ── Orders ────────────────────────────────────────────────────────────────
export const fetchSellerOrders = createAsyncThunk(
  "seller/fetchOrders",
  async (params = {}, { rejectWithValue }) => {
    try {
      const res = await api.get("/seller/orders", { params });
      return res.data.data;
    } catch (err) {
      return rejectWithValue(err.response?.data?.message || "Failed to load orders");
    }
  }
);

// ── Inventory ─────────────────────────────────────────────────────────────
export const fetchSellerInventory = createAsyncThunk(
  "seller/fetchInventory",
  async (params = {}, { rejectWithValue }) => {
    try {
      const res = await api.get("/seller/inventory", { params });
      return res.data.data;
    } catch (err) {
      return rejectWithValue(err.response?.data?.message || "Failed to load inventory");
    }
  }
);

// ── Earnings ──────────────────────────────────────────────────────────────
export const fetchSellerEarnings = createAsyncThunk(
  "seller/fetchEarnings",
  async (_, { rejectWithValue }) => {
    try {
      const res = await api.get("/seller/earnings");
      return res.data.data;
    } catch (err) {
      return rejectWithValue(err.response?.data?.message || "Failed to load earnings");
    }
  }
);

// ── Payouts ───────────────────────────────────────────────────────────────
export const fetchSellerPayouts = createAsyncThunk(
  "seller/fetchPayouts",
  async (params = {}, { rejectWithValue }) => {
    try {
      const res = await api.get("/seller/payouts", { params });
      return res.data.data;
    } catch (err) {
      return rejectWithValue(err.response?.data?.message || "Failed to load payouts");
    }
  }
);

export const requestSellerPayout = createAsyncThunk(
  "seller/requestPayout",
  async (amount, { dispatch, rejectWithValue }) => {
    try {
      const response = await api.post("/seller/payout-request", { amount });
      toast.success("Payout request submitted!");
      dispatch(fetchSellerMetrics());
      dispatch(fetchSellerPayouts());
      return response.data.data;
    } catch (err) {
      const msg = err.response?.data?.message || "Payout request failed";
      toast.error(msg);
      return rejectWithValue(msg);
    }
  }
);

// ── Analytics ─────────────────────────────────────────────────────────────
export const fetchSellerAnalytics = createAsyncThunk(
  "seller/fetchAnalytics",
  async (params = {}, { rejectWithValue }) => {
    try {
      const res = await api.get("/seller/analytics", { params });
      return res.data.data;
    } catch (err) {
      return rejectWithValue(err.response?.data?.message || "Failed to load analytics");
    }
  }
);

// ── Slice ─────────────────────────────────────────────────────────────────
const sellerSlice = createSlice({
  name: "seller",
  initialState: {
    profile: null,
    metrics: null,
    products: [],
    orders: { list: [], total: 0 },
    inventory: [],
    earnings: null,
    payouts: { list: [], total: 0 },
    analytics: null,
    loading: false,
    ordersLoading: false,
    inventoryLoading: false,
    earningsLoading: false,
    payoutsLoading: false,
    analyticsLoading: false,
    submitting: false,
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    const pending = (key) => (state) => { state[key] = true; };
    const done = (key) => (state) => { state[key] = false; };

    builder
      // profile
      .addCase(fetchSellerProfile.fulfilled, (state, a) => { state.profile = a.payload; })

      // metrics
      .addCase(fetchSellerMetrics.pending, pending("loading"))
      .addCase(fetchSellerMetrics.fulfilled, (state, a) => { state.loading = false; state.metrics = a.payload; })
      .addCase(fetchSellerMetrics.rejected, (state, a) => { state.loading = false; state.error = a.payload; })

      // products
      .addCase(fetchSellerProducts.pending, pending("loading"))
      .addCase(fetchSellerProducts.fulfilled, (state, a) => { state.loading = false; state.products = a.payload || []; })
      .addCase(fetchSellerProducts.rejected, done("loading"))
      .addCase(addSellerProductAsync.pending, pending("submitting"))
      .addCase(addSellerProductAsync.fulfilled, done("submitting"))
      .addCase(addSellerProductAsync.rejected, done("submitting"))
      .addCase(updateSellerProductAsync.pending, pending("submitting"))
      .addCase(updateSellerProductAsync.fulfilled, done("submitting"))
      .addCase(updateSellerProductAsync.rejected, done("submitting"))

      // orders
      .addCase(fetchSellerOrders.pending, pending("ordersLoading"))
      .addCase(fetchSellerOrders.fulfilled, (state, a) => {
        state.ordersLoading = false;
        state.orders = { list: a.payload?.orders || [], total: a.payload?.total || 0 };
      })
      .addCase(fetchSellerOrders.rejected, done("ordersLoading"))

      // inventory
      .addCase(fetchSellerInventory.pending, pending("inventoryLoading"))
      .addCase(fetchSellerInventory.fulfilled, (state, a) => { state.inventoryLoading = false; state.inventory = a.payload || []; })
      .addCase(fetchSellerInventory.rejected, done("inventoryLoading"))

      // earnings
      .addCase(fetchSellerEarnings.pending, pending("earningsLoading"))
      .addCase(fetchSellerEarnings.fulfilled, (state, a) => { state.earningsLoading = false; state.earnings = a.payload; })
      .addCase(fetchSellerEarnings.rejected, done("earningsLoading"))

      // payouts
      .addCase(fetchSellerPayouts.pending, pending("payoutsLoading"))
      .addCase(fetchSellerPayouts.fulfilled, (state, a) => {
        state.payoutsLoading = false;
        state.payouts = { list: a.payload?.payouts || [], total: a.payload?.total || 0 };
      })
      .addCase(fetchSellerPayouts.rejected, done("payoutsLoading"))
      .addCase(requestSellerPayout.pending, pending("submitting"))
      .addCase(requestSellerPayout.fulfilled, done("submitting"))
      .addCase(requestSellerPayout.rejected, done("submitting"))

      // analytics
      .addCase(fetchSellerAnalytics.pending, pending("analyticsLoading"))
      .addCase(fetchSellerAnalytics.fulfilled, (state, a) => { state.analyticsLoading = false; state.analytics = a.payload; })
      .addCase(fetchSellerAnalytics.rejected, done("analyticsLoading"));
  },
});

// Selectors
export const selectSellerProfile = (state) => state.seller.profile;
export const selectSellerMetrics = (state) => state.seller.metrics;
export const selectSellerProducts = (state) => state.seller.products;
export const selectSellerOrders = (state) => state.seller.orders;
export const selectSellerInventory = (state) => state.seller.inventory;
export const selectSellerEarnings = (state) => state.seller.earnings;
export const selectSellerPayouts = (state) => state.seller.payouts;
export const selectSellerAnalytics = (state) => state.seller.analytics;

export default sellerSlice.reducer;
