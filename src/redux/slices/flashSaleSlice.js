import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import flashSaleService from "../../services/flashSale.service";
import toast from "react-hot-toast";

const extractData = (res) => res?.data || res;

export const fetchActiveFlashSale = createAsyncThunk(
  "flashSale/fetchActive",
  async (_, { rejectWithValue }) => {
    try {
      const res = await flashSaleService.getActiveFlashSale();
      const data = extractData(res);
      return {
        flashSale: data.flashSale || null,
        serverTime: data.serverTime || new Date().toISOString(),
      };
    } catch (err) {
      return rejectWithValue(err.response?.data?.message || "Failed to fetch active flash sale");
    }
  }
);

export const fetchAdminFlashSales = createAsyncThunk(
  "flashSale/fetchAdmin",
  async (_, { rejectWithValue }) => {
    try {
      const res = await flashSaleService.getAllFlashSalesAdmin();
      return extractData(res).flashSales || [];
    } catch (err) {
      return rejectWithValue(err.response?.data?.message || "Failed to fetch admin flash sales");
    }
  }
);

export const createFlashSaleAsync = createAsyncThunk(
  "flashSale/create",
  async (formDataOrData, { dispatch, rejectWithValue }) => {
    try {
      const res = await flashSaleService.createFlashSale(formDataOrData);
      toast.success("Flash sale created successfully!");
      dispatch(fetchAdminFlashSales());
      return extractData(res).flashSale;
    } catch (err) {
      const msg = err.response?.data?.message || "Failed to create flash sale";
      toast.error(msg);
      return rejectWithValue(msg);
    }
  }
);

export const updateFlashSaleAsync = createAsyncThunk(
  "flashSale/update",
  async ({ id, data }, { dispatch, rejectWithValue }) => {
    try {
      const res = await flashSaleService.updateFlashSale(id, data);
      toast.success("Flash sale updated successfully!");
      dispatch(fetchAdminFlashSales());
      return extractData(res).flashSale;
    } catch (err) {
      const msg = err.response?.data?.message || "Failed to update flash sale";
      toast.error(msg);
      return rejectWithValue(msg);
    }
  }
);

export const deleteFlashSaleAsync = createAsyncThunk(
  "flashSale/delete",
  async (id, { dispatch, rejectWithValue }) => {
    try {
      await flashSaleService.deleteFlashSale(id);
      toast.success("Flash sale campaign deleted!");
      dispatch(fetchAdminFlashSales());
      return id;
    } catch (err) {
      const msg = err.response?.data?.message || "Failed to delete flash sale";
      toast.error(msg);
      return rejectWithValue(msg);
    }
  }
);

export const toggleFlashSaleStatusAsync = createAsyncThunk(
  "flashSale/toggleStatus",
  async (id, { dispatch, rejectWithValue }) => {
    try {
      const res = await flashSaleService.toggleStatus(id);
      toast.success("Flash sale status updated!");
      dispatch(fetchAdminFlashSales());
      return extractData(res).flashSale;
    } catch (err) {
      const msg = err.response?.data?.message || "Failed to toggle status";
      toast.error(msg);
      return rejectWithValue(msg);
    }
  }
);

const initialState = {
  activeSale: null,
  serverTime: null,
  adminSales: [],
  loadingActive: false,
  loadingAdmin: false,
  submitting: false,
  error: null,
};

const flashSaleSlice = createSlice({
  name: "flashSale",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchActiveFlashSale.pending, (state) => {
        state.loadingActive = true;
      })
      .addCase(fetchActiveFlashSale.fulfilled, (state, action) => {
        state.loadingActive = false;
        state.activeSale = action.payload.flashSale;
        state.serverTime = action.payload.serverTime;
      })
      .addCase(fetchActiveFlashSale.rejected, (state, action) => {
        state.loadingActive = false;
        state.error = action.payload;
      })
      .addCase(fetchAdminFlashSales.pending, (state) => {
        state.loadingAdmin = true;
      })
      .addCase(fetchAdminFlashSales.fulfilled, (state, action) => {
        state.loadingAdmin = false;
        state.adminSales = action.payload;
      })
      .addCase(fetchAdminFlashSales.rejected, (state, action) => {
        state.loadingAdmin = false;
        state.error = action.payload;
      });
  },
});

export const selectActiveFlashSale = (state) => state.flashSale?.activeSale;
export const selectFlashSaleServerTime = (state) => state.flashSale?.serverTime;
export const selectAdminFlashSales = (state) => state.flashSale?.adminSales || [];

export default flashSaleSlice.reducer;
