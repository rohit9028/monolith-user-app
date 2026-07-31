import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "../../services/api";

export const fetchWalletSummary = createAsyncThunk(
  "wallet/fetchSummary",
  async (_, { rejectWithValue }) => {
    try {
      const response = await axios.get("/wallet");
      return response.data.data;
    } catch (err) {
      return rejectWithValue(err.response?.data?.message || "Failed to load wallet balance");
    }
  }
);

export const fetchWalletTransactions = createAsyncThunk(
  "wallet/fetchTransactions",
  async ({ page = 1, limit = 15 } = {}, { rejectWithValue }) => {
    try {
      const response = await axios.get(`/wallet/transactions?page=${page}&limit=${limit}`);
      return response.data.data;
    } catch (err) {
      return rejectWithValue(err.response?.data?.message || "Failed to load transactions");
    }
  }
);

export const applyWalletDiscount = createAsyncThunk(
  "wallet/applyDiscount",
  async ({ orderTotal }, { rejectWithValue }) => {
    try {
      const response = await axios.post("/wallet/apply", { orderTotal });
      return response.data.data;
    } catch (err) {
      return rejectWithValue(err.response?.data?.message || "Failed to apply wallet");
    }
  }
);

const walletSlice = createSlice({
  name: "wallet",
  initialState: {
    summary: { availableBalance: 0, totalRefunds: 0, totalCashback: 0 },
    transactions: [],
    pagination: { total: 0, page: 1, pages: 1 },
    appliedWallet: null,
    loading: false,
    error: null,
  },
  reducers: {
    clearAppliedWallet: (state) => {
      state.appliedWallet = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchWalletSummary.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchWalletSummary.fulfilled, (state, action) => {
        state.loading = false;
        state.summary = action.payload;
      })
      .addCase(fetchWalletSummary.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(fetchWalletTransactions.fulfilled, (state, action) => {
        state.transactions = action.payload.transactions;
        state.pagination = action.payload.pagination;
      })
      .addCase(applyWalletDiscount.fulfilled, (state, action) => {
        state.appliedWallet = action.payload;
      });
  },
});

export const { clearAppliedWallet } = walletSlice.actions;
export default walletSlice.reducer;
