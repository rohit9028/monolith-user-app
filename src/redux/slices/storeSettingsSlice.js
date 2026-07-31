import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import storeSettingsService from "../../services/storeSettings.service";
import toast from "react-hot-toast";

const extractSettings = (response) => {
  if (!response) return null;
  if (response.data?.settings) return response.data.settings;
  if (response.settings) return response.settings;
  if (response.data && typeof response.data === "object" && !response.data.statusCode) return response.data;
  return response;
};

// Async Thunks
export const fetchStoreSettings = createAsyncThunk(
  "storeSettings/fetch",
  async (_, { rejectWithValue }) => {
    try {
      const response = await storeSettingsService.getPublicStoreSettings();
      return extractSettings(response);
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to fetch store settings"
      );
    }
  }
);

export const updateStoreSettingsAsync = createAsyncThunk(
  "storeSettings/update",
  async (settingsData, { rejectWithValue }) => {
    try {
      const response = await storeSettingsService.updateStoreSettings(settingsData);
      toast.success("Store settings updated successfully!");
      return extractSettings(response);
    } catch (error) {
      const msg = error.response?.data?.message || "Failed to update store settings";
      toast.error(msg);
      return rejectWithValue(msg);
    }
  }
);

export const uploadLogoAsync = createAsyncThunk(
  "storeSettings/uploadLogo",
  async (formData, { rejectWithValue }) => {
    try {
      const response = await storeSettingsService.uploadLogo(formData);
      toast.success("Store logo uploaded successfully!");
      return extractSettings(response);
    } catch (error) {
      const msg = error.response?.data?.message || "Failed to upload store logo";
      toast.error(msg);
      return rejectWithValue(msg);
    }
  }
);

export const uploadBannerAsync = createAsyncThunk(
  "storeSettings/uploadBanner",
  async (formData, { rejectWithValue }) => {
    try {
      const response = await storeSettingsService.uploadBanner(formData);
      toast.success("Store banner uploaded successfully!");
      return extractSettings(response);
    } catch (error) {
      const msg = error.response?.data?.message || "Failed to upload store banner";
      toast.error(msg);
      return rejectWithValue(msg);
    }
  }
);

export const uploadFaviconAsync = createAsyncThunk(
  "storeSettings/uploadFavicon",
  async (formData, { rejectWithValue }) => {
    try {
      const response = await storeSettingsService.uploadFavicon(formData);
      toast.success("Store favicon uploaded successfully!");
      return extractSettings(response);
    } catch (error) {
      const msg = error.response?.data?.message || "Failed to upload store favicon";
      toast.error(msg);
      return rejectWithValue(msg);
    }
  }
);

export const deleteLogoAsync = createAsyncThunk(
  "storeSettings/deleteLogo",
  async (_, { rejectWithValue }) => {
    try {
      const response = await storeSettingsService.deleteLogo();
      toast.success("Store logo removed!");
      return extractSettings(response);
    } catch (error) {
      const msg = error.response?.data?.message || "Failed to delete store logo";
      toast.error(msg);
      return rejectWithValue(msg);
    }
  }
);

export const deleteBannerAsync = createAsyncThunk(
  "storeSettings/deleteBanner",
  async (_, { rejectWithValue }) => {
    try {
      const response = await storeSettingsService.deleteBanner();
      toast.success("Store banner removed!");
      return extractSettings(response);
    } catch (error) {
      const msg = error.response?.data?.message || "Failed to delete store banner";
      toast.error(msg);
      return rejectWithValue(msg);
    }
  }
);

export const deleteFaviconAsync = createAsyncThunk(
  "storeSettings/deleteFavicon",
  async (_, { rejectWithValue }) => {
    try {
      const response = await storeSettingsService.deleteFavicon();
      toast.success("Store favicon removed!");
      return extractSettings(response);
    } catch (error) {
      const msg = error.response?.data?.message || "Failed to delete store favicon";
      toast.error(msg);
      return rejectWithValue(msg);
    }
  }
);

const loadSettingsFromStorage = () => {
  try {
    const cached = localStorage.getItem("store_settings");
    return cached ? JSON.parse(cached) : null;
  } catch (e) {
    return null;
  }
};

const saveSettingsToStorage = (settings, broadcastEvent = false) => {
  if (settings) {
    try {
      localStorage.setItem("store_settings", JSON.stringify(settings));
      if (broadcastEvent) {
        setTimeout(() => {
          window.dispatchEvent(new CustomEvent("store_settings_updated", { detail: settings }));
        }, 0);
      }
    } catch (e) {
      try {
        const cleanSettings = {
          ...settings,
          banner: settings.banner?.url?.length > 200000 ? { ...settings.banner, url: "" } : settings.banner,
        };
        localStorage.setItem("store_settings", JSON.stringify(cleanSettings));
        if (broadcastEvent) {
          setTimeout(() => {
            window.dispatchEvent(new CustomEvent("store_settings_updated", { detail: cleanSettings }));
          }, 0);
        }
      } catch (err) {}
    }
  }
};

const initialState = {
  settings: loadSettingsFromStorage(),
  loading: false,
  updating: false,
  uploadingLogo: false,
  uploadingBanner: false,
  uploadingFavicon: false,
  error: null,
};

const storeSettingsSlice = createSlice({
  name: "storeSettings",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      // fetchStoreSettings
      .addCase(fetchStoreSettings.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchStoreSettings.fulfilled, (state, action) => {
        state.loading = false;
        if (action.payload) {
          state.settings = action.payload;
          saveSettingsToStorage(action.payload, false);
        }
      })
      .addCase(fetchStoreSettings.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // updateStoreSettingsAsync
      .addCase(updateStoreSettingsAsync.pending, (state) => {
        state.updating = true;
      })
      .addCase(updateStoreSettingsAsync.fulfilled, (state, action) => {
        state.updating = false;
        if (action.payload) {
          state.settings = action.payload;
          saveSettingsToStorage(action.payload, true);
        }
      })
      .addCase(updateStoreSettingsAsync.rejected, (state) => {
        state.updating = false;
      })

      // Upload Logo
      .addCase(uploadLogoAsync.pending, (state) => {
        state.uploadingLogo = true;
      })
      .addCase(uploadLogoAsync.fulfilled, (state, action) => {
        state.uploadingLogo = false;
        if (action.payload) {
          state.settings = action.payload;
          saveSettingsToStorage(action.payload, true);
        }
      })
      .addCase(uploadLogoAsync.rejected, (state) => {
        state.uploadingLogo = false;
      })

      // Upload Banner
      .addCase(uploadBannerAsync.pending, (state) => {
        state.uploadingBanner = true;
      })
      .addCase(uploadBannerAsync.fulfilled, (state, action) => {
        state.uploadingBanner = false;
        if (action.payload) {
          state.settings = action.payload;
          saveSettingsToStorage(action.payload, true);
        }
      })
      .addCase(uploadBannerAsync.rejected, (state) => {
        state.uploadingBanner = false;
      })

      // Upload Favicon
      .addCase(uploadFaviconAsync.pending, (state) => {
        state.uploadingFavicon = true;
      })
      .addCase(uploadFaviconAsync.fulfilled, (state, action) => {
        state.uploadingFavicon = false;
        if (action.payload) {
          state.settings = action.payload;
          saveSettingsToStorage(action.payload, true);
        }
      })
      .addCase(uploadFaviconAsync.rejected, (state) => {
        state.uploadingFavicon = false;
      })

      // Delete Actions
      .addCase(deleteLogoAsync.fulfilled, (state, action) => {
        if (action.payload) {
          state.settings = action.payload;
          saveSettingsToStorage(action.payload);
        }
      })
      .addCase(deleteBannerAsync.fulfilled, (state, action) => {
        if (action.payload) {
          state.settings = action.payload;
          saveSettingsToStorage(action.payload);
        }
      })
      .addCase(deleteFaviconAsync.fulfilled, (state, action) => {
        if (action.payload) {
          state.settings = action.payload;
          saveSettingsToStorage(action.payload);
        }
      });
  },
});

export const selectStoreSettings = (state) => state.storeSettings?.settings;
export const selectStoreSettingsLoading = (state) => state.storeSettings?.loading;
export const selectStoreSettingsUpdating = (state) => state.storeSettings?.updating;
export const selectUploadingLogo = (state) => state.storeSettings?.uploadingLogo;
export const selectUploadingBanner = (state) => state.storeSettings?.uploadingBanner;
export const selectUploadingFavicon = (state) => state.storeSettings?.uploadingFavicon;

export default storeSettingsSlice.reducer;
