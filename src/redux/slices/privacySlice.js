import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import privacyService from "../../services/privacy.service";
import toast from "react-hot-toast";

export const fetchPrivacySettings = createAsyncThunk(
  "privacy/fetchSettings",
  async (_, { rejectWithValue }) => {
    try {
      const response = await privacyService.getPrivacy();
      return response.data.privacy;
    } catch (err) {
      const message = err.response?.data?.message || err.message || "Failed to fetch privacy settings";
      return rejectWithValue(message);
    }
  }
);

export const updatePrivacySettingsAsync = createAsyncThunk(
  "privacy/updateSettings",
  async (data, { rejectWithValue }) => {
    try {
      const response = await privacyService.updatePrivacy(data);
      toast.success("Privacy preferences updated! 🛡️");
      return response.data.privacy;
    } catch (err) {
      const message = err.response?.data?.message || err.message || "Failed to update privacy settings";
      toast.error(message);
      return rejectWithValue(message);
    }
  }
);

export const exportUserDataAsync = createAsyncThunk(
  "privacy/exportData",
  async (_, { rejectWithValue }) => {
    try {
      const response = await privacyService.exportData();
      const exportPackage = response.data.exportPackage;
      const filename = response.data.filename || "user_data_export.json";

      // Download JSON Blob
      const blob = new Blob([JSON.stringify(exportPackage, null, 2)], { type: "application/json" });
      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = filename;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);

      toast.success("User data package exported! 📦");
      return true;
    } catch (err) {
      const message = err.response?.data?.message || err.message || "Failed to export user data";
      toast.error(message);
      return rejectWithValue(message);
    }
  }
);

export const fetchActivityAsync = createAsyncThunk(
  "privacy/fetchActivity",
  async (_, { rejectWithValue }) => {
    try {
      const response = await privacyService.getActivity();
      return response.data;
    } catch (err) {
      return rejectWithValue(err.response?.data?.message || err.message);
    }
  }
);

export const clearSearchHistoryAsync = createAsyncThunk(
  "privacy/clearSearchHistory",
  async (_, { rejectWithValue }) => {
    try {
      await privacyService.clearSearchHistory();
      toast.success("Search history cleared");
      return true;
    } catch (err) {
      return rejectWithValue(err.response?.data?.message || err.message);
    }
  }
);

export const clearBrowsingHistoryAsync = createAsyncThunk(
  "privacy/clearBrowsingHistory",
  async (_, { rejectWithValue }) => {
    try {
      await privacyService.clearBrowsingHistory();
      toast.success("Browsing history cleared");
      return true;
    } catch (err) {
      return rejectWithValue(err.response?.data?.message || err.message);
    }
  }
);

export const clearRecentlyViewedAsync = createAsyncThunk(
  "privacy/clearRecentlyViewed",
  async (_, { rejectWithValue }) => {
    try {
      await privacyService.clearRecentlyViewed();
      toast.success("Recently viewed products cleared");
      return true;
    } catch (err) {
      return rejectWithValue(err.response?.data?.message || err.message);
    }
  }
);

const initialState = {
  privacySettings: null,
  activity: null,
  loading: false,
  updating: false,
  exporting: false,
  error: null,
};

const privacySlice = createSlice({
  name: "privacy",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      // Fetch Privacy
      .addCase(fetchPrivacySettings.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchPrivacySettings.fulfilled, (state, action) => {
        state.loading = false;
        state.privacySettings = action.payload;
      })
      .addCase(fetchPrivacySettings.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // Update Privacy
      .addCase(updatePrivacySettingsAsync.pending, (state) => {
        state.updating = true;
      })
      .addCase(updatePrivacySettingsAsync.fulfilled, (state, action) => {
        state.updating = false;
        state.privacySettings = action.payload;
      })
      .addCase(updatePrivacySettingsAsync.rejected, (state) => {
        state.updating = false;
      })

      // Export Data
      .addCase(exportUserDataAsync.pending, (state) => {
        state.exporting = true;
      })
      .addCase(exportUserDataAsync.fulfilled, (state) => {
        state.exporting = false;
      })
      .addCase(exportUserDataAsync.rejected, (state) => {
        state.exporting = false;
      })

      // Fetch Activity
      .addCase(fetchActivityAsync.fulfilled, (state, action) => {
        state.activity = action.payload;
      });
  },
});

export const selectPrivacySettings = (state) => state.privacy.privacySettings;
export const selectUserActivity = (state) => state.privacy.activity;
export const selectPrivacyLoading = (state) => state.privacy.loading;
export const selectPrivacyUpdating = (state) => state.privacy.updating;
export const selectDataExporting = (state) => state.privacy.exporting;

export default privacySlice.reducer;
