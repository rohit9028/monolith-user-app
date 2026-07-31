import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { authService } from "../../services/auth.service";
import { LOCAL_STORAGE_KEYS } from "../../constants";

const storedUser = (() => {
  try {
    const raw = localStorage.getItem(LOCAL_STORAGE_KEYS.USER);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
})();

const initialState = {
  user: storedUser,
  token: localStorage.getItem(LOCAL_STORAGE_KEYS.TOKEN) || null,
  isAuthenticated: Boolean(localStorage.getItem(LOCAL_STORAGE_KEYS.TOKEN)),
  requires2FA: false,
  pending2FAEmail: null,
  status: "idle", // idle | loading | succeeded | failed
  error: null,
};

const persist = (user, token) => {
  if (token) localStorage.setItem(LOCAL_STORAGE_KEYS.TOKEN, token);
  if (user) localStorage.setItem(LOCAL_STORAGE_KEYS.USER, JSON.stringify(user));
};

const clearPersisted = () => {
  localStorage.removeItem(LOCAL_STORAGE_KEYS.TOKEN);
  localStorage.removeItem(LOCAL_STORAGE_KEYS.USER);
};

export const loginUser = createAsyncThunk("auth/login", async (payload, { rejectWithValue }) => {
  try {
    const res = await authService.login(payload);
    return res?.data || res;
  } catch (err) {
    return rejectWithValue(err.message || "Login failed");
  }
});

export const verifyOTPUser = createAsyncThunk("auth/verifyOTP", async (payload, { rejectWithValue }) => {
  try {
    const res = await authService.verifyOTP(payload);
    return res?.data || res;
  } catch (err) {
    return rejectWithValue(err.message || "OTP verification failed");
  }
});

export const resendOTPUser = createAsyncThunk("auth/resendOTP", async (payload, { rejectWithValue }) => {
  try {
    const res = await authService.resendOTP(payload);
    return res?.data || res;
  } catch (err) {
    return rejectWithValue(err.message || "Failed to resend OTP");
  }
});

export const googleLoginUser = createAsyncThunk("auth/googleLogin", async (payload, { rejectWithValue }) => {
  try {
    const res = await authService.googleLogin(payload);
    return res?.data || res;
  } catch (err) {
    return rejectWithValue(err.message || "Google login failed");
  }
});

export const registerUser = createAsyncThunk("auth/register", async (payload, { rejectWithValue }) => {
  try {
    const res = await authService.register(payload);
    return res?.data || res;
  } catch (err) {
    return rejectWithValue(err.message || "Registration failed");
  }
});

export const fetchProfile = createAsyncThunk("auth/fetchProfile", async (_, { rejectWithValue }) => {
  try {
    const res = await authService.getProfile();
    return res?.data || res;
  } catch (err) {
    return rejectWithValue(err.message || "Failed to fetch profile");
  }
});

export const updateProfile = createAsyncThunk("auth/updateProfile", async (payload, { rejectWithValue }) => {
  try {
    const res = await authService.updateProfile(payload);
    return res?.data || res;
  } catch (err) {
    return rejectWithValue(err.message || "Failed to update profile");
  }
});

export const logoutUser = createAsyncThunk("auth/logout", async () => {
  try {
    await authService.logout();
  } catch {
    // ignore network errors on logout
  }
  return true;
});

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    logoutLocal: (state) => {
      state.user = null;
      state.token = null;
      state.isAuthenticated = false;
      state.requires2FA = false;
      state.pending2FAEmail = null;
      clearPersisted();
    },
    clearAuthError: (state) => {
      state.error = null;
    },
    reset2FAState: (state) => {
      state.requires2FA = false;
      state.pending2FAEmail = null;
      state.error = null;
    },
    updateAuthUser: (state, action) => {
      state.user = action.payload;
      persist(action.payload, null);
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(loginUser.pending, (state) => {
        state.status = "loading";
        state.error = null;
      })
      .addCase(loginUser.fulfilled, (state, action) => {
        state.status = "succeeded";
        const payload = action.payload?.data || action.payload;
        if (payload?.requires2FA || !payload?.token) {
          state.requires2FA = true;
          state.pending2FAEmail = payload?.email || action.meta?.arg?.email;
          state.isAuthenticated = false;
        } else {
          state.user = payload.user;
          state.token = payload.token;
          state.isAuthenticated = true;
          state.requires2FA = false;
          state.pending2FAEmail = null;
          persist(payload.user, payload.token);
        }
      })
      .addCase(loginUser.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.payload;
      })
      .addCase(verifyOTPUser.pending, (state) => {
        state.status = "loading";
        state.error = null;
      })
      .addCase(verifyOTPUser.fulfilled, (state, action) => {
        state.status = "succeeded";
        const payload = action.payload?.data || action.payload;
        state.user = payload.user;
        state.token = payload.token;
        state.isAuthenticated = true;
        state.requires2FA = false;
        state.pending2FAEmail = null;
        persist(payload.user, payload.token);
      })
      .addCase(verifyOTPUser.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.payload;
      })
      .addCase(googleLoginUser.pending, (state) => {
        state.status = "loading";
        state.error = null;
      })
      .addCase(googleLoginUser.fulfilled, (state, action) => {
        state.status = "succeeded";
        const payload = action.payload?.data || action.payload;
        state.user = payload.user;
        state.token = payload.token;
        state.isAuthenticated = true;
        state.requires2FA = false;
        state.pending2FAEmail = null;
        persist(payload.user, payload.token);
      })
      .addCase(googleLoginUser.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.payload;
      })
      .addCase(registerUser.pending, (state) => {
        state.status = "loading";
        state.error = null;
      })
      .addCase(registerUser.fulfilled, (state, action) => {
        state.status = "succeeded";
        const payload = action.payload?.data || action.payload;
        if (payload?.requires2FA || !payload?.token) {
          state.requires2FA = true;
          state.pending2FAEmail = payload?.email || action.meta?.arg?.email;
          state.isAuthenticated = false;
          state.user = null;
          state.token = null;
        } else {
          state.user = payload.user;
          state.token = payload.token;
          state.isAuthenticated = true;
          state.requires2FA = false;
          state.pending2FAEmail = null;
          persist(payload.user, payload.token);
        }
      })
      .addCase(registerUser.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.payload;
      })
      .addCase(fetchProfile.fulfilled, (state, action) => {
        const payload = action.payload?.data || action.payload;
        if (payload?.user) {
          state.user = payload.user;
          persist(payload.user, null);
        }
      })
      .addCase(updateProfile.fulfilled, (state, action) => {
        const payload = action.payload?.data || action.payload;
        if (payload?.user) {
          state.user = payload.user;
          persist(payload.user, null);
        }
      })
      .addCase(logoutUser.fulfilled, (state) => {
        state.user = null;
        state.token = null;
        state.isAuthenticated = false;
        state.requires2FA = false;
        state.pending2FAEmail = null;
        clearPersisted();
      });
  },
});

export const { logoutLocal, clearAuthError, reset2FAState, updateAuthUser } = authSlice.actions;
export default authSlice.reducer;
