import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import profileService from "../../services/profile.service";
import toast from "react-hot-toast";
import { updateAuthUser } from "./authSlice";

// Async Thunks
export const fetchProfile = createAsyncThunk(
  "profile/fetchProfile",
  async (_, { rejectWithValue }) => {
    try {
      const response = await profileService.getProfile();
      return response.data.user;
    } catch (error) {
      const message = error.response?.data?.message || error.message || "Failed to fetch profile";
      return rejectWithValue(message);
    }
  }
);

export const updateProfile = createAsyncThunk(
  "profile/updateProfile",
  async (profileData, { dispatch, rejectWithValue }) => {
    try {
      const response = await profileService.updateProfile(profileData);
      const updatedUser = response.data.user;
      // Sync with auth slice
      dispatch(updateAuthUser(updatedUser));
      toast.success("Profile updated successfully!");
      return updatedUser;
    } catch (error) {
      const message = error.response?.data?.message || error.message || "Failed to update profile";
      toast.error(message);
      return rejectWithValue(message);
    }
  }
);

export const uploadAvatar = createAsyncThunk(
  "profile/uploadAvatar",
  async (formData, { dispatch, rejectWithValue }) => {
    try {
      const response = await profileService.uploadAvatar(formData);
      const updatedUser = response.data.user;
      dispatch(updateAuthUser(updatedUser));
      toast.success("Profile picture updated!");
      return updatedUser;
    } catch (error) {
      const message = error.response?.data?.message || error.message || "Failed to upload avatar";
      toast.error(message);
      return rejectWithValue(message);
    }
  }
);

export const deleteAvatar = createAsyncThunk(
  "profile/deleteAvatar",
  async (_, { dispatch, rejectWithValue }) => {
    try {
      const response = await profileService.deleteAvatar();
      const updatedUser = response.data.user;
      dispatch(updateAuthUser(updatedUser));
      toast.success("Profile picture removed!");
      return updatedUser;
    } catch (error) {
      const message = error.response?.data?.message || error.message || "Failed to remove avatar";
      toast.error(message);
      return rejectWithValue(message);
    }
  }
);

const initialState = {
  profile: null,
  loading: false,
  updating: false,
  avatarUploading: false,
  avatarDeleting: false,
  error: null,
};

const profileSlice = createSlice({
  name: "profile",
  initialState,
  reducers: {
    clearProfileError: (state) => {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      // Fetch Profile
      .addCase(fetchProfile.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchProfile.fulfilled, (state, action) => {
        state.loading = false;
        state.profile = action.payload;
      })
      .addCase(fetchProfile.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // Update Profile
      .addCase(updateProfile.pending, (state) => {
        state.updating = true;
        state.error = null;
      })
      .addCase(updateProfile.fulfilled, (state, action) => {
        state.updating = false;
        state.profile = action.payload;
      })
      .addCase(updateProfile.rejected, (state, action) => {
        state.updating = false;
        state.error = action.payload;
      })

      // Upload Avatar
      .addCase(uploadAvatar.pending, (state) => {
        state.avatarUploading = true;
      })
      .addCase(uploadAvatar.fulfilled, (state, action) => {
        state.avatarUploading = false;
        state.profile = action.payload;
      })
      .addCase(uploadAvatar.rejected, (state) => {
        state.avatarUploading = false;
      })

      // Delete Avatar
      .addCase(deleteAvatar.pending, (state) => {
        state.avatarDeleting = true;
      })
      .addCase(deleteAvatar.fulfilled, (state, action) => {
        state.avatarDeleting = false;
        state.profile = action.payload;
      })
      .addCase(deleteAvatar.rejected, (state) => {
        state.avatarDeleting = false;
      });
  },
});

export const { clearProfileError } = profileSlice.actions;

// Selectors
export const selectProfile = (state) => state.profile.profile;
export const selectProfileLoading = (state) => state.profile.loading;
export const selectProfileUpdating = (state) => state.profile.updating;
export const selectAvatarUploading = (state) => state.profile.avatarUploading;
export const selectAvatarDeleting = (state) => state.profile.avatarDeleting;

export default profileSlice.reducer;
