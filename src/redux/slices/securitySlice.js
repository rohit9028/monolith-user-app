import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import securityService from "../../services/security.service";
import toast from "react-hot-toast";

// Async Thunks
export const fetchSecurityStatus = createAsyncThunk(
  "security/fetchStatus",
  async (_, { rejectWithValue }) => {
    try {
      const response = await securityService.getSecurityStatus();
      return response.data.securityStatus;
    } catch (error) {
      const message = error.response?.data?.message || error.message || "Failed to fetch security status";
      return rejectWithValue(message);
    }
  }
);

export const changePassword = createAsyncThunk(
  "security/changePassword",
  async (passwordData, { rejectWithValue }) => {
    try {
      const response = await securityService.changePassword(passwordData);
      toast.success(response.message || "Password changed successfully! Please log in again.");
      return response.data;
    } catch (error) {
      const message = error.response?.data?.message || error.message || "Failed to change password";
      toast.error(message);
      return rejectWithValue(message);
    }
  }
);

export const sendVerification = createAsyncThunk(
  "security/sendVerification",
  async (_, { rejectWithValue }) => {
    try {
      const response = await securityService.sendVerification();
      toast.success(response.message || "Verification code sent to your email!");
      return response.data;
    } catch (error) {
      const message = error.response?.data?.message || error.message || "Failed to send verification email";
      toast.error(message);
      return rejectWithValue(message);
    }
  }
);

export const verifyEmail = createAsyncThunk(
  "security/verifyEmail",
  async (otpData, { rejectWithValue }) => {
    try {
      const response = await securityService.verifyEmail(otpData);
      toast.success("Email verified successfully!");
      return response.data;
    } catch (error) {
      const message = error.response?.data?.message || error.message || "Invalid or expired OTP code";
      toast.error(message);
      return rejectWithValue(message);
    }
  }
);

export const fetchLoginHistory = createAsyncThunk(
  "security/fetchLoginHistory",
  async (_, { rejectWithValue }) => {
    try {
      const response = await securityService.getLoginHistory();
      return response.data.loginHistory;
    } catch (error) {
      const message = error.response?.data?.message || error.message || "Failed to fetch login history";
      return rejectWithValue(message);
    }
  }
);

export const fetchActiveSessions = createAsyncThunk(
  "security/fetchActiveSessions",
  async (_, { rejectWithValue }) => {
    try {
      const response = await securityService.getActiveSessions();
      return response.data.activeSessions;
    } catch (error) {
      const message = error.response?.data?.message || error.message || "Failed to fetch active sessions";
      return rejectWithValue(message);
    }
  }
);

export const logoutAllDevices = createAsyncThunk(
  "security/logoutAllDevices",
  async (_, { rejectWithValue }) => {
    try {
      const response = await securityService.logoutAllDevices();
      toast.success("Logged out from all devices successfully.");
      return response.data;
    } catch (error) {
      const message = error.response?.data?.message || error.message || "Failed to logout all devices";
      toast.error(message);
      return rejectWithValue(message);
    }
  }
);

export const deactivateAccount = createAsyncThunk(
  "security/deactivateAccount",
  async (_, { rejectWithValue }) => {
    try {
      const response = await securityService.deactivateAccount();
      toast.success("Account deactivated.");
      return response.data;
    } catch (error) {
      const message = error.response?.data?.message || error.message || "Failed to deactivate account";
      toast.error(message);
      return rejectWithValue(message);
    }
  }
);

export const deleteAccount = createAsyncThunk(
  "security/deleteAccount",
  async (passwordData, { rejectWithValue }) => {
    try {
      const response = await securityService.deleteAccount(passwordData);
      toast.success("Account permanently deleted.");
      return response.data;
    } catch (error) {
      const message = error.response?.data?.message || error.message || "Failed to delete account";
      toast.error(message);
      return rejectWithValue(message);
    }
  }
);

const initialState = {
  securityStatus: null,
  loginHistory: [],
  activeSessions: [],
  loading: false,
  updating: false,
  error: null,
};

const securitySlice = createSlice({
  name: "security",
  initialState,
  reducers: {
    clearSecurityError: (state) => {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      // Fetch Security Status
      .addCase(fetchSecurityStatus.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchSecurityStatus.fulfilled, (state, action) => {
        state.loading = false;
        state.securityStatus = action.payload;
      })
      .addCase(fetchSecurityStatus.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // Change Password
      .addCase(changePassword.pending, (state) => {
        state.updating = true;
      })
      .addCase(changePassword.fulfilled, (state) => {
        state.updating = false;
      })
      .addCase(changePassword.rejected, (state, action) => {
        state.updating = false;
        state.error = action.payload;
      })

      // Verify Email
      .addCase(verifyEmail.fulfilled, (state) => {
        if (state.securityStatus) {
          state.securityStatus.isEmailVerified = true;
        }
      })

      // Fetch Login History
      .addCase(fetchLoginHistory.fulfilled, (state, action) => {
        state.loginHistory = action.payload;
      })

      // Fetch Active Sessions
      .addCase(fetchActiveSessions.fulfilled, (state, action) => {
        state.activeSessions = action.payload;
      })

      // Logout All Devices
      .addCase(logoutAllDevices.fulfilled, (state) => {
        state.activeSessions = [];
      });
  },
});

export const { clearSecurityError } = securitySlice.actions;

export const selectSecurityStatus = (state) => state.security.securityStatus;
export const selectLoginHistory = (state) => state.security.loginHistory;
export const selectActiveSessions = (state) => state.security.activeSessions;
export const selectSecurityLoading = (state) => state.security.loading;
export const selectSecurityUpdating = (state) => state.security.updating;

export default securitySlice.reducer;
