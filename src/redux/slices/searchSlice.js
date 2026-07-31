import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import searchService from "../../services/search.service";
import toast from "react-hot-toast";

const extractData = (res) => res?.data || res;

export const executeVisualSearch = createAsyncThunk(
  "search/visual",
  async (formDataOrData, { rejectWithValue }) => {
    try {
      const res = await searchService.visualSearch(formDataOrData);
      return extractData(res).results || [];
    } catch (err) {
      const msg = err.response?.data?.message || "Visual search failed. Please try another image.";
      toast.error(msg);
      return rejectWithValue(msg);
    }
  }
);

export const fetchSearchAnalyticsAdmin = createAsyncThunk(
  "search/fetchAdminAnalytics",
  async (_, { rejectWithValue }) => {
    try {
      const res = await searchService.getAnalyticsAdmin();
      return extractData(res).metrics || {};
    } catch (err) {
      return rejectWithValue(err.response?.data?.message || "Failed to fetch search analytics");
    }
  }
);

const initialState = {
  visualSearchResults: [],
  searchingVisual: false,
  voiceSearchQuery: "",
  isVoiceSearchModalOpen: false,
  isVisualSearchModalOpen: false,
  adminSearchMetrics: null,
  error: null,
};

const searchSlice = createSlice({
  name: "search",
  initialState,
  reducers: {
    setVoiceSearchQuery: (state, action) => {
      state.voiceSearchQuery = action.payload;
    },
    openVoiceSearchModal: (state) => {
      state.isVoiceSearchModalOpen = true;
    },
    closeVoiceSearchModal: (state) => {
      state.isVoiceSearchModalOpen = false;
    },
    openVisualSearchModal: (state) => {
      state.isVisualSearchModalOpen = true;
    },
    closeVisualSearchModal: (state) => {
      state.isVisualSearchModalOpen = false;
      state.visualSearchResults = [];
    },
    clearVisualSearchResults: (state) => {
      state.visualSearchResults = [];
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(executeVisualSearch.pending, (state) => {
        state.searchingVisual = true;
        state.error = null;
      })
      .addCase(executeVisualSearch.fulfilled, (state, action) => {
        state.searchingVisual = false;
        state.visualSearchResults = action.payload;
      })
      .addCase(executeVisualSearch.rejected, (state, action) => {
        state.searchingVisual = false;
        state.error = action.payload;
      })
      .addCase(fetchSearchAnalyticsAdmin.fulfilled, (state, action) => {
        state.adminSearchMetrics = action.payload;
      });
  },
});

export const {
  setVoiceSearchQuery,
  openVoiceSearchModal,
  closeVoiceSearchModal,
  openVisualSearchModal,
  closeVisualSearchModal,
  clearVisualSearchResults,
} = searchSlice.actions;

export const selectVisualSearchResults = (state) => state.search?.visualSearchResults || [];
export const selectSearchingVisual = (state) => state.search?.searchingVisual;
export const selectIsVoiceModalOpen = (state) => state.search?.isVoiceSearchModalOpen;
export const selectIsVisualModalOpen = (state) => state.search?.isVisualSearchModalOpen;
export const selectSearchAnalytics = (state) => state.search?.adminSearchMetrics;

export default searchSlice.reducer;
