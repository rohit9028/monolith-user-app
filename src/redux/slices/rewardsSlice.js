import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import rewardsService from "../../services/rewards.service";
import toast from "react-hot-toast";

// Async Thunks
export const fetchRewardsOverview = createAsyncThunk(
  "rewards/fetchOverview",
  async (_, { rejectWithValue }) => {
    try {
      const response = await rewardsService.getOverview();
      return response.data;
    } catch (err) {
      const message = err.response?.data?.message || err.message || "Failed to fetch rewards overview";
      return rejectWithValue(message);
    }
  }
);

export const fetchWalletHistory = createAsyncThunk(
  "rewards/fetchWalletHistory",
  async (_, { rejectWithValue }) => {
    try {
      const response = await rewardsService.getWalletHistory();
      return response.data.transactions;
    } catch (err) {
      return rejectWithValue(err.response?.data?.message || err.message);
    }
  }
);

export const fetchGiftCards = createAsyncThunk(
  "rewards/fetchGiftCards",
  async (_, { rejectWithValue }) => {
    try {
      const response = await rewardsService.getGiftCards();
      return response.data.giftCards;
    } catch (err) {
      return rejectWithValue(err.response?.data?.message || err.message);
    }
  }
);

export const redeemGiftCardAsync = createAsyncThunk(
  "rewards/redeemGiftCard",
  async (code, { rejectWithValue, dispatch }) => {
    try {
      const response = await rewardsService.redeemGiftCard(code);
      toast.success(response.message || "Gift card redeemed! 🎁");
      dispatch(fetchRewardsOverview());
      dispatch(fetchWalletHistory());
      return response.data;
    } catch (err) {
      const message = err.response?.data?.message || err.message || "Failed to redeem gift card";
      toast.error(message);
      return rejectWithValue(message);
    }
  }
);

export const fetchMembership = createAsyncThunk(
  "rewards/fetchMembership",
  async (_, { rejectWithValue }) => {
    try {
      const response = await rewardsService.getMembership();
      return response.data.membership;
    } catch (err) {
      return rejectWithValue(err.response?.data?.message || err.message);
    }
  }
);

export const upgradeMembershipAsync = createAsyncThunk(
  "rewards/upgradeMembership",
  async (plan, { rejectWithValue, dispatch }) => {
    try {
      const response = await rewardsService.upgradeMembership(plan);
      toast.success(response.message || `Upgraded to ${plan}! ⭐`);
      dispatch(fetchRewardsOverview());
      return response.data.membership;
    } catch (err) {
      const message = err.response?.data?.message || err.message || "Failed to upgrade membership";
      toast.error(message);
      return rejectWithValue(message);
    }
  }
);

export const renewMembershipAsync = createAsyncThunk(
  "rewards/renewMembership",
  async (_, { rejectWithValue, dispatch }) => {
    try {
      const response = await rewardsService.renewMembership();
      toast.success("Membership renewed for 1 year!");
      dispatch(fetchRewardsOverview());
      return response.data.membership;
    } catch (err) {
      const message = err.response?.data?.message || err.message || "Failed to renew membership";
      toast.error(message);
      return rejectWithValue(message);
    }
  }
);

export const cancelMembershipAsync = createAsyncThunk(
  "rewards/cancelMembership",
  async (_, { rejectWithValue, dispatch }) => {
    try {
      const response = await rewardsService.cancelMembership();
      toast.success("Auto-renewal cancelled");
      dispatch(fetchRewardsOverview());
      return response.data.membership;
    } catch (err) {
      const message = err.response?.data?.message || err.message || "Failed to cancel membership auto-renewal";
      toast.error(message);
      return rejectWithValue(message);
    }
  }
);

export const fetchReferrals = createAsyncThunk(
  "rewards/fetchReferrals",
  async (_, { rejectWithValue }) => {
    try {
      const response = await rewardsService.getReferrals();
      return response.data.referrals;
    } catch (err) {
      return rejectWithValue(err.response?.data?.message || err.message);
    }
  }
);

const initialState = {
  rewards: null,
  benefits: [],
  walletHistory: [],
  giftCards: [],
  membership: null,
  referrals: null,
  loading: false,
  redeeming: false,
  error: null,
};

const rewardsSlice = createSlice({
  name: "rewards",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      // Fetch Overview
      .addCase(fetchRewardsOverview.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchRewardsOverview.fulfilled, (state, action) => {
        state.loading = false;
        state.rewards = action.payload.rewards;
        state.benefits = action.payload.benefits || [];
      })
      .addCase(fetchRewardsOverview.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // Fetch Wallet History
      .addCase(fetchWalletHistory.fulfilled, (state, action) => {
        state.walletHistory = action.payload || [];
      })

      // Fetch Gift Cards
      .addCase(fetchGiftCards.fulfilled, (state, action) => {
        state.giftCards = action.payload || [];
      })

      // Redeem Gift Card
      .addCase(redeemGiftCardAsync.pending, (state) => {
        state.redeeming = true;
      })
      .addCase(redeemGiftCardAsync.fulfilled, (state) => {
        state.redeeming = false;
      })
      .addCase(redeemGiftCardAsync.rejected, (state) => {
        state.redeeming = false;
      })

      // Fetch Referrals
      .addCase(fetchReferrals.fulfilled, (state, action) => {
        state.referrals = action.payload;
      });
  },
});

export const selectUserRewards = (state) => state.rewards.rewards;
export const selectRewardBenefits = (state) => state.rewards.benefits;
export const selectWalletHistory = (state) => state.rewards.walletHistory;
export const selectGiftCards = (state) => state.rewards.giftCards;
export const selectReferralData = (state) => state.rewards.referrals;
export const selectRewardsLoading = (state) => state.rewards.loading;
export const selectRedeemLoading = (state) => state.rewards.redeeming;

export default rewardsSlice.reducer;
