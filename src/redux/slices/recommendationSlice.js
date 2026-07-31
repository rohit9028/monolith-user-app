import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import recommendationService from "../../services/recommendation.service";

const extractData = (res) => res?.data || res;

export const fetchHomeRecommendations = createAsyncThunk(
  "recommendations/fetchHome",
  async (_, { rejectWithValue }) => {
    try {
      const res = await recommendationService.getHomeRecommendations();
      return extractData(res).products || [];
    } catch (err) {
      return rejectWithValue(err.response?.data?.message || "Failed to fetch home recommendations");
    }
  }
);

export const fetchProductRecommendations = createAsyncThunk(
  "recommendations/fetchProduct",
  async (productId, { rejectWithValue }) => {
    try {
      const res = await recommendationService.getProductRecommendations(productId);
      const data = extractData(res);
      return {
        customersAlsoBought: data.customersAlsoBought || [],
        viewedAlsoViewed: data.viewedAlsoViewed || [],
      };
    } catch (err) {
      return rejectWithValue(err.response?.data?.message || "Failed to fetch product recommendations");
    }
  }
);

export const fetchFrequentlyBoughtTogether = createAsyncThunk(
  "recommendations/fetchFrequentlyBought",
  async (productId, { rejectWithValue }) => {
    try {
      const res = await recommendationService.getFrequentlyBoughtTogether(productId);
      return extractData(res);
    } catch (err) {
      return rejectWithValue(err.response?.data?.message || "Failed to fetch bundle");
    }
  }
);

export const fetchPersonalisedRecommendations = createAsyncThunk(
  "recommendations/fetchPersonalised",
  async (_, { rejectWithValue }) => {
    try {
      const res = await recommendationService.getPersonalisedRecommendations();
      return extractData(res).products || [];
    } catch (err) {
      return rejectWithValue(err.response?.data?.message || "Failed to fetch personalised recommendations");
    }
  }
);

export const fetchRecommendationAnalyticsAdmin = createAsyncThunk(
  "recommendations/fetchAdminAnalytics",
  async (_, { rejectWithValue }) => {
    try {
      const res = await recommendationService.getAnalyticsAdmin();
      return extractData(res).metrics || {};
    } catch (err) {
      return rejectWithValue(err.response?.data?.message || "Failed to fetch analytics");
    }
  }
);

const initialState = {
  homeRecommendations: [],
  customersAlsoBought: [],
  viewedAlsoViewed: [],
  frequentlyBoughtBundle: null,
  personalisedRecommendations: [],
  adminAnalytics: null,
  loading: false,
  error: null,
};

const recommendationSlice = createSlice({
  name: "recommendations",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchHomeRecommendations.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchHomeRecommendations.fulfilled, (state, action) => {
        state.loading = false;
        state.homeRecommendations = action.payload;
      })
      .addCase(fetchProductRecommendations.fulfilled, (state, action) => {
        state.customersAlsoBought = action.payload.customersAlsoBought;
        state.viewedAlsoViewed = action.payload.viewedAlsoViewed;
      })
      .addCase(fetchFrequentlyBoughtTogether.fulfilled, (state, action) => {
        state.frequentlyBoughtBundle = action.payload;
      })
      .addCase(fetchPersonalisedRecommendations.fulfilled, (state, action) => {
        state.personalisedRecommendations = action.payload;
      })
      .addCase(fetchRecommendationAnalyticsAdmin.fulfilled, (state, action) => {
        state.adminAnalytics = action.payload;
      });
  },
});

export const selectHomeRecommendations = (state) => state.recommendations?.homeRecommendations || [];
export const selectCustomersAlsoBought = (state) => state.recommendations?.customersAlsoBought || [];
export const selectViewedAlsoViewed = (state) => state.recommendations?.viewedAlsoViewed || [];
export const selectFrequentlyBoughtBundle = (state) => state.recommendations?.frequentlyBoughtBundle;
export const selectPersonalisedRecommendations = (state) => state.recommendations?.personalisedRecommendations || [];
export const selectRecommendationAnalytics = (state) => state.recommendations?.adminAnalytics;

export default recommendationSlice.reducer;
