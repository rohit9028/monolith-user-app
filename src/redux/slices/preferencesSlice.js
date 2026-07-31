import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import preferencesService from "../../services/preferences.service";
import toast from "react-hot-toast";

// Async Thunks
export const fetchPreferences = createAsyncThunk(
  "preferences/fetch",
  async (_, { rejectWithValue }) => {
    try {
      const response = await preferencesService.getPreferences();
      return response.data.preferences;
    } catch (err) {
      const message = err.response?.data?.message || err.message || "Failed to fetch user preferences";
      return rejectWithValue(message);
    }
  }
);

export const updatePreferencesAsync = createAsyncThunk(
  "preferences/update",
  async (preferencesData, { rejectWithValue }) => {
    try {
      const response = await preferencesService.updatePreferences(preferencesData);
      toast.success("Preferences updated! ⚙️");
      return response.data.preferences;
    } catch (err) {
      const message = err.response?.data?.message || err.message || "Failed to update preferences";
      toast.error(message);
      return rejectWithValue(message);
    }
  }
);

const initialState = {
  preferences: null,
  loading: false,
  updating: false,
  error: null,
};

const preferencesSlice = createSlice({
  name: "preferences",
  initialState,
  reducers: {
    resetPreferences: (state) => {
      state.preferences = null;
      state.loading = false;
      state.updating = false;
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      // Fetch
      .addCase(fetchPreferences.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchPreferences.fulfilled, (state, action) => {
        state.loading = false;
        state.preferences = action.payload;
        if (action.payload?.currency) {
          localStorage.setItem("user_currency", action.payload.currency);
          window.dispatchEvent(new Event("currency_changed"));
        }
        if (action.payload?.language) {
          localStorage.setItem("user_language", action.payload.language);
          window.dispatchEvent(new Event("language_changed"));
        }
      })
      .addCase(fetchPreferences.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // Update
      .addCase(updatePreferencesAsync.pending, (state) => {
        state.updating = true;
      })
      .addCase(updatePreferencesAsync.fulfilled, (state, action) => {
        state.updating = false;
        state.preferences = action.payload;
        if (action.payload?.currency) {
          localStorage.setItem("user_currency", action.payload.currency);
          window.dispatchEvent(new Event("currency_changed"));
        }
        if (action.payload?.language) {
          localStorage.setItem("user_language", action.payload.language);
          window.dispatchEvent(new Event("language_changed"));
        }
      })
      .addCase(updatePreferencesAsync.rejected, (state) => {
        state.updating = false;
      });
  },
});

export const { resetPreferences } = preferencesSlice.actions;

export const selectUserPreferences = (state) => state.preferences.preferences;
export const selectPreferencesLoading = (state) => state.preferences.loading;
export const selectPreferencesUpdating = (state) => state.preferences.updating;

export default preferencesSlice.reducer;
