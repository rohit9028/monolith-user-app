import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import userManagementService from "../../services/userManagement.service";
import toast from "react-hot-toast";

// Async Thunks
export const fetchUsers = createAsyncThunk(
  "userManagement/fetchUsers",
  async (params, { rejectWithValue }) => {
    try {
      const response = await userManagementService.getUsers(params);
      return response.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to fetch users"
      );
    }
  }
);

export const updateUserAsync = createAsyncThunk(
  "userManagement/updateUser",
  async ({ id, userData }, { rejectWithValue }) => {
    try {
      const response = await userManagementService.updateUser(id, userData);
      toast.success("User updated successfully!");
      return response.data.user;
    } catch (error) {
      const msg = error.response?.data?.message || "Failed to update user";
      toast.error(msg);
      return rejectWithValue(msg);
    }
  }
);

export const deleteUserAsync = createAsyncThunk(
  "userManagement/deleteUser",
  async (id, { rejectWithValue }) => {
    try {
      await userManagementService.deleteUser(id);
      toast.success("User removed!");
      return id;
    } catch (error) {
      const msg = error.response?.data?.message || "Failed to delete user";
      toast.error(msg);
      return rejectWithValue(msg);
    }
  }
);

export const toggleUserStatusAsync = createAsyncThunk(
  "userManagement/toggleUserStatus",
  async ({ id, statusData }, { rejectWithValue }) => {
    try {
      const response = await userManagementService.toggleUserStatus(id, statusData);
      toast.success(response.message || "User status updated");
      return response.data.user;
    } catch (error) {
      const msg = error.response?.data?.message || "Failed to update status";
      toast.error(msg);
      return rejectWithValue(msg);
    }
  }
);

export const fetchRoles = createAsyncThunk(
  "userManagement/fetchRoles",
  async (_, { rejectWithValue }) => {
    try {
      const response = await userManagementService.getRoles();
      return response.data.roles;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to fetch roles"
      );
    }
  }
);

export const createRoleAsync = createAsyncThunk(
  "userManagement/createRole",
  async (roleData, { rejectWithValue }) => {
    try {
      const response = await userManagementService.createRole(roleData);
      toast.success("Role created successfully!");
      return response.data.role;
    } catch (error) {
      const msg = error.response?.data?.message || "Failed to create role";
      toast.error(msg);
      return rejectWithValue(msg);
    }
  }
);

export const updateRoleAsync = createAsyncThunk(
  "userManagement/updateRole",
  async ({ id, roleData }, { rejectWithValue }) => {
    try {
      const response = await userManagementService.updateRole(id, roleData);
      toast.success("Role updated!");
      return response.data.role;
    } catch (error) {
      const msg = error.response?.data?.message || "Failed to update role";
      toast.error(msg);
      return rejectWithValue(msg);
    }
  }
);

export const deleteRoleAsync = createAsyncThunk(
  "userManagement/deleteRole",
  async (id, { rejectWithValue }) => {
    try {
      await userManagementService.deleteRole(id);
      toast.success("Custom role deleted!");
      return id;
    } catch (error) {
      const msg = error.response?.data?.message || "Failed to delete role";
      toast.error(msg);
      return rejectWithValue(msg);
    }
  }
);

export const fetchPermissions = createAsyncThunk(
  "userManagement/fetchPermissions",
  async (_, { rejectWithValue }) => {
    try {
      const response = await userManagementService.getPermissions();
      return response.data.modules;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to fetch permissions definition"
      );
    }
  }
);

export const updatePermissionsAsync = createAsyncThunk(
  "userManagement/updatePermissions",
  async ({ roleId, permissionsData }, { rejectWithValue }) => {
    try {
      const response = await userManagementService.updatePermissions(roleId, permissionsData);
      toast.success("Permissions matrix updated!");
      return response.data.role;
    } catch (error) {
      const msg = error.response?.data?.message || "Failed to update permissions";
      toast.error(msg);
      return rejectWithValue(msg);
    }
  }
);

export const fetchActivityLogs = createAsyncThunk(
  "userManagement/fetchActivityLogs",
  async (_, { rejectWithValue }) => {
    try {
      const response = await userManagementService.getActivityLogs();
      return response.data.logs;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to fetch activity logs"
      );
    }
  }
);

export const fetchSessions = createAsyncThunk(
  "userManagement/fetchSessions",
  async (_, { rejectWithValue }) => {
    try {
      const response = await userManagementService.getSessions();
      return response.data.sessions;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to fetch active sessions"
      );
    }
  }
);

export const logoutSessionAsync = createAsyncThunk(
  "userManagement/logoutSession",
  async (id, { rejectWithValue }) => {
    try {
      await userManagementService.logoutSession(id);
      toast.success("Active session terminated!");
      return id;
    } catch (error) {
      const msg = error.response?.data?.message || "Failed to terminate session";
      toast.error(msg);
      return rejectWithValue(msg);
    }
  }
);

const initialState = {
  users: [],
  roles: [],
  permissions: [],
  sessions: [],
  activityLogs: [],
  pagination: { total: 0, page: 1, pages: 1 },
  loading: false,
  updating: false,
  error: null,
};

const userManagementSlice = createSlice({
  name: "userManagement",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      // Users
      .addCase(fetchUsers.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchUsers.fulfilled, (state, action) => {
        state.loading = false;
        state.users = action.payload.users;
        state.pagination = action.payload.pagination;
      })
      .addCase(fetchUsers.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(updateUserAsync.fulfilled, (state, action) => {
        const index = state.users.findIndex((u) => u._id === action.payload._id);
        if (index !== -1) {
          state.users[index] = action.payload;
        }
      })
      .addCase(deleteUserAsync.fulfilled, (state, action) => {
        state.users = state.users.filter((u) => u._id !== action.payload);
      })
      .addCase(toggleUserStatusAsync.fulfilled, (state, action) => {
        const index = state.users.findIndex((u) => u._id === action.payload._id);
        if (index !== -1) {
          state.users[index] = action.payload;
        }
      })

      // Roles
      .addCase(fetchRoles.fulfilled, (state, action) => {
        state.roles = action.payload;
      })
      .addCase(createRoleAsync.fulfilled, (state, action) => {
        state.roles.push(action.payload);
      })
      .addCase(updateRoleAsync.fulfilled, (state, action) => {
        const index = state.roles.findIndex((r) => r._id === action.payload._id);
        if (index !== -1) {
          state.roles[index] = action.payload;
        }
      })
      .addCase(deleteRoleAsync.fulfilled, (state, action) => {
        state.roles = state.roles.filter((r) => r._id !== action.payload);
      })

      // Permissions
      .addCase(fetchPermissions.fulfilled, (state, action) => {
        state.permissions = action.payload;
      })
      .addCase(updatePermissionsAsync.fulfilled, (state, action) => {
        const index = state.roles.findIndex((r) => r._id === action.payload._id);
        if (index !== -1) {
          state.roles[index] = action.payload;
        }
      })

      // Activity Logs & Sessions
      .addCase(fetchActivityLogs.fulfilled, (state, action) => {
        state.activityLogs = action.payload;
      })
      .addCase(fetchSessions.fulfilled, (state, action) => {
        state.sessions = action.payload;
      })
      .addCase(logoutSessionAsync.fulfilled, (state, action) => {
        state.sessions = state.sessions.filter((s) => s.sessionId !== action.payload);
      });
  },
});

export const selectUsers = (state) => state.userManagement?.users;
export const selectUserPagination = (state) => state.userManagement?.pagination;
export const selectRoles = (state) => state.userManagement?.roles;
export const selectPermissions = (state) => state.userManagement?.permissions;
export const selectSessions = (state) => state.userManagement?.sessions;
export const selectActivityLogs = (state) => state.userManagement?.activityLogs;
export const selectUserManagementLoading = (state) => state.userManagement?.loading;

export default userManagementSlice.reducer;
