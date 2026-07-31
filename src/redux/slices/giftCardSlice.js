import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "../../services/api";

export const createGiftCardOrderAsync = createAsyncThunk(
  "giftCard/createOrder",
  async (payload, { rejectWithValue }) => {
    try {
      const response = await axios.post("/gift-cards/create-order", payload);
      return response.data.data;
    } catch (err) {
      return rejectWithValue(err.response?.data?.message || "Failed to create gift card order");
    }
  }
);

export const verifyGiftCardPurchaseAsync = createAsyncThunk(
  "giftCard/verifyPurchase",
  async (payload, { rejectWithValue }) => {
    try {
      const response = await axios.post("/gift-cards/verify-purchase", payload);
      return response.data.data;
    } catch (err) {
      return rejectWithValue(err.response?.data?.message || "Failed to verify gift card payment");
    }
  }
);

export const purchaseGiftCard = createAsyncThunk(
  "giftCard/purchase",
  async (payload, { rejectWithValue }) => {
    try {
      const response = await axios.post("/gift-cards/purchase", payload);
      return response.data.data;
    } catch (err) {
      return rejectWithValue(err.response?.data?.message || "Failed to purchase gift card");
    }
  }
);

export const checkGiftCardBalance = createAsyncThunk(
  "giftCard/checkBalance",
  async (code, { rejectWithValue }) => {
    try {
      const response = await axios.get(`/gift-cards/balance/${code}`);
      return response.data.data;
    } catch (err) {
      return rejectWithValue(err.response?.data?.message || "Invalid or expired gift card");
    }
  }
);

export const redeemGiftCard = createAsyncThunk(
  "giftCard/redeem",
  async ({ code, orderTotal }, { rejectWithValue }) => {
    try {
      const response = await axios.post("/gift-cards/redeem", { code, orderTotal });
      return response.data.data;
    } catch (err) {
      return rejectWithValue(err.response?.data?.message || "Failed to redeem gift card");
    }
  }
);

export const claimGiftCardToWallet = createAsyncThunk(
  "giftCard/claimToWallet",
  async (code, { rejectWithValue }) => {
    try {
      const response = await axios.post("/gift-cards/claim", { code });
      return response.data;
    } catch (err) {
      try {
        const fallbackResponse = await axios.post("/wallet/claim", { code });
        return fallbackResponse.data;
      } catch (fallbackErr) {
        return rejectWithValue(
          err.response?.data?.message || fallbackErr.response?.data?.message || "Failed to claim voucher to wallet"
        );
      }
    }
  }
);

const giftCardSlice = createSlice({
  name: "giftCard",
  initialState: {
    activeCardDetails: null,
    appliedGiftCard: null,
    loading: false,
    error: null,
  },
  reducers: {
    clearAppliedGiftCard: (state) => {
      state.appliedGiftCard = null;
      state.activeCardDetails = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(purchaseGiftCard.pending, (state) => {
        state.loading = true;
      })
      .addCase(purchaseGiftCard.fulfilled, (state, action) => {
        state.loading = false;
        state.activeCardDetails = action.payload;
      })
      .addCase(purchaseGiftCard.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(verifyGiftCardPurchaseAsync.pending, (state) => {
        state.loading = true;
      })
      .addCase(verifyGiftCardPurchaseAsync.fulfilled, (state, action) => {
        state.loading = false;
        state.activeCardDetails = action.payload;
      })
      .addCase(verifyGiftCardPurchaseAsync.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(checkGiftCardBalance.fulfilled, (state, action) => {
        state.activeCardDetails = action.payload;
      })
      .addCase(redeemGiftCard.fulfilled, (state, action) => {
        state.appliedGiftCard = action.payload;
      });
  },
});

export const { clearAppliedGiftCard } = giftCardSlice.actions;
export default giftCardSlice.reducer;
