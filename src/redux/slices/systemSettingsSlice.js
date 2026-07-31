import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";
import toast from "react-hot-toast";
import api from "../../services/api";
import { LOCAL_STORAGE_KEYS } from "../../constants";

const API_URL = import.meta.env.VITE_API_BASE_URL || import.meta.env.VITE_API_URL || "http://localhost:5000/api";

const getAuthConfig = () => {
  const token = localStorage.getItem(LOCAL_STORAGE_KEYS.TOKEN) || localStorage.getItem("token");
  return {
    headers: {
      Authorization: token ? `Bearer ${token}` : "",
      "Content-Type": "application/json",
    },
    withCredentials: true,
  };
};

/**
 * Fetch complete System Settings
 */
export const fetchSystemSettings = createAsyncThunk(
  "systemSettings/fetchSystemSettings",
  async (_, { rejectWithValue }) => {
    try {
      const response = await api.get("/admin/system-settings");
      return response.data.data.settings;
    } catch (error) {
      const message = error.response?.data?.message || error.message || "Failed to fetch system settings";
      return rejectWithValue(message);
    }
  }
);

/**
 * Update System Settings
 */
export const updateSystemSettings = createAsyncThunk(
  "systemSettings/updateSystemSettings",
  async (payload, { rejectWithValue }) => {
    try {
      const response = await api.put("/admin/system-settings", payload);
      toast.success("System & Security settings updated successfully!");
      return response.data.data.settings;
    } catch (error) {
      const message = error.response?.data?.message || error.message || "Failed to update system settings";
      toast.error(message);
      return rejectWithValue(message);
    }
  }
);

/**
 * Clear System Cache
 */
export const clearCache = createAsyncThunk(
  "systemSettings/clearCache",
  async (cacheType = "all", { rejectWithValue }) => {
    try {
      const response = await api.post("/admin/system-settings/clear-cache", { cacheType });
      toast.success(response.data.message || `System cache (${cacheType}) cleared!`);
      return response.data.data;
    } catch (error) {
      const message = error.response?.data?.message || error.message || "Failed to clear cache";
      toast.error(message);
      return rejectWithValue(message);
    }
  }
);

/**
 * Create Manual Backup
 */
export const createBackup = createAsyncThunk(
  "systemSettings/createBackup",
  async (type = "database", { rejectWithValue }) => {
    try {
      const response = await api.post("/admin/system-settings/backup", { type });
      toast.success(response.data.message || "Manual backup created!");
      return response.data.data.backup;
    } catch (error) {
      const message = error.response?.data?.message || error.message || "Failed to create backup";
      toast.error(message);
      return rejectWithValue(message);
    }
  }
);

/**
 * Restore System Backup
 */
export const restoreBackup = createAsyncThunk(
  "systemSettings/restoreBackup",
  async (backupId, { rejectWithValue }) => {
    try {
      const response = await api.post("/admin/system-settings/restore", { backupId });
      toast.success(response.data.message || "System restored successfully!");
      return response.data.data.restoredBackup;
    } catch (error) {
      const message = error.response?.data?.message || error.message || "Failed to restore backup";
      toast.error(message);
      return rejectWithValue(message);
    }
  }
);

/**
 * Fetch System Logs
 */
export const fetchLogs = createAsyncThunk(
  "systemSettings/fetchLogs",
  async ({ category = "all", level = "all" } = {}, { rejectWithValue }) => {
    try {
      const response = await api.get(`/admin/system-settings/logs?category=${category}&level=${level}`);
      return response.data.data.logs;
    } catch (error) {
      const message = error.response?.data?.message || error.message || "Failed to fetch system logs";
      return rejectWithValue(message);
    }
  }
);

/**
 * Clear System Logs
 */
export const clearLogs = createAsyncThunk(
  "systemSettings/clearLogs",
  async (category = "all", { rejectWithValue }) => {
    try {
      await api.delete(`/admin/system-settings/logs?category=${category}`);
      toast.success("System logs cleared!");
      return category;
    } catch (error) {
      const message = error.response?.data?.message || error.message || "Failed to clear logs";
      toast.error(message);
      return rejectWithValue(message);
    }
  }
);

/**
 * Retry Failed Queue Jobs
 */
export const retryFailedJobs = createAsyncThunk(
  "systemSettings/retryFailedJobs",
  async (_, { rejectWithValue }) => {
    try {
      const response = await api.post("/admin/system-settings/queue/retry", {});
      toast.success(response.data.message || "Failed queue jobs retried!");
      return response.data.data;
    } catch (error) {
      const message = error.response?.data?.message || error.message || "Failed to retry queue jobs";
      toast.error(message);
      return rejectWithValue(message);
    }
  }
);

const initialState = {
  settings: null,
  logs: [],
  backups: [],
  queueStatus: {
    activeJobsCount: 3,
    completedJobsCount: 1420,
    failedJobsCount: 2,
  },
  loading: false,
  updating: false,
  logsLoading: false,
  error: null,
};

const systemSettingsSlice = createSlice({
  name: "systemSettings",
  initialState,
  reducers: {
    resetSystemSettingsStatus: (state) => {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      // Fetch System Settings
      .addCase(fetchSystemSettings.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchSystemSettings.fulfilled, (state, action) => {
        state.loading = false;
        state.settings = action.payload;
        if (action.payload?.backupSettings?.backupHistory) {
          state.backups = action.payload.backupSettings.backupHistory;
        }
        if (action.payload?.queueSettings) {
          state.queueStatus = action.payload.queueSettings;
        }
      })
      .addCase(fetchSystemSettings.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // Update System Settings
      .addCase(updateSystemSettings.pending, (state) => {
        state.updating = true;
      })
      .addCase(updateSystemSettings.fulfilled, (state, action) => {
        state.updating = false;
        state.settings = action.payload;
      })
      .addCase(updateSystemSettings.rejected, (state) => {
        state.updating = false;
      })

      // Clear Cache
      .addCase(clearCache.fulfilled, (state, action) => {
        if (state.settings?.cacheSettings) {
          state.settings.cacheSettings.lastClearedAt = action.payload.clearedAt;
        }
      })

      // Create Backup
      .addCase(createBackup.fulfilled, (state, action) => {
        state.backups.unshift(action.payload);
      })

      // Fetch Logs
      .addCase(fetchLogs.pending, (state) => {
        state.logsLoading = true;
      })
      .addCase(fetchLogs.fulfilled, (state, action) => {
        state.logsLoading = false;
        state.logs = action.payload;
      })
      .addCase(fetchLogs.rejected, (state) => {
        state.logsLoading = false;
      })

      // Clear Logs
      .addCase(clearLogs.fulfilled, (state, action) => {
        if (action.payload === "all") {
          state.logs = [];
        } else {
          state.logs = state.logs.filter((l) => l.category !== action.payload);
        }
      })

      // Retry Queue Jobs
      .addCase(retryFailedJobs.fulfilled, (state, action) => {
        state.queueStatus.failedJobsCount = 0;
        state.queueStatus.completedJobsCount += action.payload?.retriedCount || 2;
      });
  },
});

export const { resetSystemSettingsStatus } = systemSettingsSlice.actions;

export default systemSettingsSlice.reducer;
