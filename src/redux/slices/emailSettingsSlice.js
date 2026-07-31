import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import emailSettingsService from "../../services/emailSettings.service";
import toast from "react-hot-toast";

// Async Thunks
export const fetchSMTPSettings = createAsyncThunk(
  "emailSettings/fetchSMTP",
  async (_, { rejectWithValue }) => {
    try {
      const response = await emailSettingsService.getSMTPSettings();
      return response.data.settings;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to fetch SMTP settings"
      );
    }
  }
);

export const updateSMTPSettingsAsync = createAsyncThunk(
  "emailSettings/updateSMTP",
  async (smtpData, { rejectWithValue }) => {
    try {
      const response = await emailSettingsService.updateSMTPSettings(smtpData);
      toast.success("SMTP settings updated successfully!");
      return response.data.settings;
    } catch (error) {
      const msg = error.response?.data?.message || "Failed to update SMTP settings";
      toast.error(msg);
      return rejectWithValue(msg);
    }
  }
);

export const testSMTPConnectionAsync = createAsyncThunk(
  "emailSettings/testSMTP",
  async (payload, { rejectWithValue }) => {
    try {
      const response = await emailSettingsService.testSMTPConnection(payload);
      toast.success(response.message || "SMTP connection verified and test email sent!");
      return response.data;
    } catch (error) {
      const msg = error.response?.data?.message || "SMTP test failed";
      toast.error(msg);
      return rejectWithValue(msg);
    }
  }
);

export const fetchEmailTemplates = createAsyncThunk(
  "emailSettings/fetchTemplates",
  async (_, { rejectWithValue }) => {
    try {
      const response = await emailSettingsService.getEmailTemplates();
      return response.data.templates;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to fetch email templates"
      );
    }
  }
);

export const updateEmailTemplateAsync = createAsyncThunk(
  "emailSettings/updateTemplate",
  async ({ id, templateData }, { rejectWithValue }) => {
    try {
      const response = await emailSettingsService.updateEmailTemplate(id, templateData);
      toast.success("Email template updated successfully!");
      return response.data.template;
    } catch (error) {
      const msg = error.response?.data?.message || "Failed to update email template";
      toast.error(msg);
      return rejectWithValue(msg);
    }
  }
);

export const fetchNotificationSettingsAdmin = createAsyncThunk(
  "emailSettings/fetchNotificationSettings",
  async (_, { rejectWithValue }) => {
    try {
      const response = await emailSettingsService.getNotificationSettingsAdmin();
      return response.data.notificationSettings;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to fetch notification settings"
      );
    }
  }
);

export const updateNotificationSettingsAdminAsync = createAsyncThunk(
  "emailSettings/updateNotificationSettings",
  async (notificationData, { rejectWithValue }) => {
    try {
      const response = await emailSettingsService.updateNotificationSettingsAdmin(notificationData);
      toast.success("Notification settings updated successfully!");
      return response.data.notificationSettings;
    } catch (error) {
      const msg = error.response?.data?.message || "Failed to update notification settings";
      toast.error(msg);
      return rejectWithValue(msg);
    }
  }
);

export const sendBroadcastAsync = createAsyncThunk(
  "emailSettings/sendBroadcast",
  async (broadcastData, { rejectWithValue }) => {
    try {
      const response = await emailSettingsService.sendBroadcast(broadcastData);
      toast.success(response.message || "Broadcast notification sent!");
      return response.data;
    } catch (error) {
      const msg = error.response?.data?.message || "Failed to send broadcast";
      toast.error(msg);
      return rejectWithValue(msg);
    }
  }
);

const initialState = {
  smtpSettings: null,
  emailTemplates: [],
  notificationSettings: null,
  loading: false,
  updating: false,
  testingSmtp: false,
  broadcasting: false,
  error: null,
};

const emailSettingsSlice = createSlice({
  name: "emailSettings",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      // SMTP
      .addCase(fetchSMTPSettings.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchSMTPSettings.fulfilled, (state, action) => {
        state.loading = false;
        state.smtpSettings = action.payload;
      })
      .addCase(fetchSMTPSettings.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(updateSMTPSettingsAsync.fulfilled, (state, action) => {
        state.smtpSettings = action.payload;
      })
      .addCase(testSMTPConnectionAsync.pending, (state) => {
        state.testingSmtp = true;
      })
      .addCase(testSMTPConnectionAsync.fulfilled, (state) => {
        state.testingSmtp = false;
      })
      .addCase(testSMTPConnectionAsync.rejected, (state) => {
        state.testingSmtp = false;
      })

      // Templates
      .addCase(fetchEmailTemplates.fulfilled, (state, action) => {
        state.emailTemplates = action.payload;
      })
      .addCase(updateEmailTemplateAsync.fulfilled, (state, action) => {
        const index = state.emailTemplates.findIndex((t) => t._id === action.payload._id);
        if (index !== -1) {
          state.emailTemplates[index] = action.payload;
        }
      })

      // Notification settings
      .addCase(fetchNotificationSettingsAdmin.fulfilled, (state, action) => {
        state.notificationSettings = action.payload;
      })
      .addCase(updateNotificationSettingsAdminAsync.fulfilled, (state, action) => {
        state.notificationSettings = action.payload;
      })

      // Broadcast
      .addCase(sendBroadcastAsync.pending, (state) => {
        state.broadcasting = true;
      })
      .addCase(sendBroadcastAsync.fulfilled, (state) => {
        state.broadcasting = false;
      })
      .addCase(sendBroadcastAsync.rejected, (state) => {
        state.broadcasting = false;
      });
  },
});

export const selectSMTPSettings = (state) => state.emailSettings?.smtpSettings;
export const selectEmailTemplates = (state) => state.emailSettings?.emailTemplates;
export const selectNotificationSettingsAdmin = (state) => state.emailSettings?.notificationSettings;
export const selectEmailSettingsLoading = (state) => state.emailSettings?.loading;
export const selectTestingSmtp = (state) => state.emailSettings?.testingSmtp;
export const selectBroadcasting = (state) => state.emailSettings?.broadcasting;

export default emailSettingsSlice.reducer;
