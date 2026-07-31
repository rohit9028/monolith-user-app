import { createSlice, createAsyncThunk, createSelector } from "@reduxjs/toolkit";
import notificationService from "../../services/notification.service";
import toast from "react-hot-toast";

// Async Thunks for Settings & Preferences
export const fetchNotificationSettings = createAsyncThunk(
  "notification/fetchSettings",
  async (_, { rejectWithValue }) => {
    try {
      const response = await notificationService.getSettings();
      return response.data.settings;
    } catch (err) {
      const message = err.response?.data?.message || err.message || "Failed to fetch notification settings";
      return rejectWithValue(message);
    }
  }
);

export const updateNotificationSettings = createAsyncThunk(
  "notification/updateSettings",
  async (settingsData, { rejectWithValue }) => {
    try {
      const response = await notificationService.updateSettings(settingsData);
      toast.success("Notification preferences saved! 🔔");
      return response.data.settings;
    } catch (err) {
      const message = err.response?.data?.message || err.message || "Failed to save settings";
      toast.error(message);
      return rejectWithValue(message);
    }
  }
);

// Async Thunks for Notification History
export const fetchNotifications = createAsyncThunk(
  "notification/fetchAll",
  async (params = {}, { rejectWithValue }) => {
    try {
      const response = await notificationService.getNotifications(params);
      return response.data;
    } catch (err) {
      return rejectWithValue(err.response?.data?.message || err.message);
    }
  }
);

export const markNotificationRead = createAsyncThunk(
  "notification/markRead",
  async (id, { rejectWithValue }) => {
    try {
      const response = await notificationService.markAsRead(id);
      return response.data.notification;
    } catch (err) {
      return rejectWithValue(err.response?.data?.message || err.message);
    }
  }
);

export const markAllNotificationsRead = createAsyncThunk(
  "notification/markAllRead",
  async (_, { rejectWithValue }) => {
    try {
      await notificationService.markAllRead();
      toast.success("All notifications marked as read.");
      return null;
    } catch (err) {
      return rejectWithValue(err.response?.data?.message || err.message);
    }
  }
);

export const deleteNotificationAsync = createAsyncThunk(
  "notification/delete",
  async (id, { rejectWithValue }) => {
    try {
      await notificationService.deleteNotification(id);
      return id;
    } catch (err) {
      return rejectWithValue(err.response?.data?.message || err.message);
    }
  }
);

export const clearAllNotificationsAsync = createAsyncThunk(
  "notification/clearAll",
  async (_, { rejectWithValue }) => {
    try {
      await notificationService.clearAllNotifications();
      toast.success("Notification history cleared.");
      return null;
    } catch (err) {
      return rejectWithValue(err.response?.data?.message || err.message);
    }
  }
);

const initialState = {
  settings: null,
  notifications: [],
  unreadCount: 0,
  total: 0,
  loading: false,
  updatingSettings: false,
  error: null,
};

const notificationSlice = createSlice({
  name: "notification",
  initialState,
  reducers: {
    addNotification: (state, action) => {
      const exists = state.notifications.some((n) => n._id === action.payload._id);
      if (!exists) {
        state.notifications.unshift(action.payload);
        state.unreadCount += 1;
        state.total += 1;
      }
    },
    markSingleReadOptimistic: (state, action) => {
      const notification = state.notifications.find((n) => n._id === action.payload.id);
      if (notification && !notification.isRead) {
        notification.isRead = true;
        state.unreadCount = Math.max(0, state.unreadCount - 1);
      }
    },
    markAllReadOptimistic: (state) => {
      state.notifications.forEach((n) => {
        n.isRead = true;
      });
      state.unreadCount = 0;
    },
    deleteNotificationOptimistic: (state, action) => {
      state.notifications = state.notifications.filter((n) => n._id !== action.payload.id);
      state.total = Math.max(0, state.total - 1);
    },
    clearNotifications: (state) => {
      state.notifications = [];
      state.unreadCount = 0;
      state.total = 0;
    },
  },
  extraReducers: (builder) => {
    builder
      // Fetch Settings
      .addCase(fetchNotificationSettings.fulfilled, (state, action) => {
        state.settings = action.payload;
      })

      // Update Settings
      .addCase(updateNotificationSettings.pending, (state) => {
        state.updatingSettings = true;
      })
      .addCase(updateNotificationSettings.fulfilled, (state, action) => {
        state.updatingSettings = false;
        state.settings = action.payload;
      })
      .addCase(updateNotificationSettings.rejected, (state) => {
        state.updatingSettings = false;
      })

      // Fetch Notifications
      .addCase(fetchNotifications.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchNotifications.fulfilled, (state, action) => {
        state.loading = false;
        state.notifications = action.payload.notifications || [];
        state.unreadCount = action.payload.unreadCount || 0;
        state.total = action.payload.count || action.payload.notifications?.length || 0;
      })
      .addCase(fetchNotifications.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // Mark Read
      .addCase(markNotificationRead.fulfilled, (state, action) => {
        const index = state.notifications.findIndex((n) => n._id === action.payload?._id);
        if (index !== -1) {
          if (!state.notifications[index].isRead) {
            state.notifications[index].isRead = true;
            state.unreadCount = Math.max(0, state.unreadCount - 1);
          }
        }
      })

      // Mark All Read
      .addCase(markAllNotificationsRead.fulfilled, (state) => {
        state.notifications.forEach((n) => {
          n.isRead = true;
        });
        state.unreadCount = 0;
      })

      // Delete
      .addCase(deleteNotificationAsync.fulfilled, (state, action) => {
        const deleted = state.notifications.find((n) => n._id === action.payload);
        if (deleted && !deleted.isRead) {
          state.unreadCount = Math.max(0, state.unreadCount - 1);
        }
        state.notifications = state.notifications.filter((n) => n._id !== action.payload);
        state.total = Math.max(0, state.total - 1);
      })

      // Clear All
      .addCase(clearAllNotificationsAsync.fulfilled, (state) => {
        state.notifications = [];
        state.unreadCount = 0;
        state.total = 0;
      });
  },
});

export const {
  addNotification,
  markSingleReadOptimistic,
  markAllReadOptimistic,
  deleteNotificationOptimistic,
  clearNotifications,
} = notificationSlice.actions;

export const selectNotificationSettings = (state) => state.notification.settings;
export const selectNotifications = (state) => state.notification.notifications;
export const selectUnreadNotificationsCount = (state) => state.notification.unreadCount;
export const selectNotificationPagination = createSelector(
  [(state) => state.notification.total, (state) => state.notification.page, (state) => state.notification.pages],
  (total, page, pages) => ({
    total,
    page: page || 1,
    pages: pages || 1,
  })
);
export const selectNotificationLoading = (state) => state.notification.loading;
export const selectUpdatingSettings = (state) => state.notification.updatingSettings;

export default notificationSlice.reducer;
