import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import api from "../../services/api";

export const fetchAdmins = createAsyncThunk(
  "superAdmin/fetchAdmins",
  async (params = {}, { rejectWithValue }) => {
    try {
      const { data } = await api.get("/super-admin/admins", { params });
      return data;
    } catch (err) {
      return rejectWithValue(err.response?.data?.message || err.message);
    }
  },
);

export const fetchAdminStats = createAsyncThunk(
  "superAdmin/fetchAdminStats",
  async (_, { rejectWithValue }) => {
    try {
      const { data } = await api.get("/super-admin/admins/stats");
      return data.data;
    } catch (err) {
      return rejectWithValue(err.response?.data?.message || err.message);
    }
  },
);

export const createAdmin = createAsyncThunk(
  "superAdmin/createAdmin",
  async (payload, { rejectWithValue }) => {
    try {
      const { data } = await api.post("/super-admin/admins", payload);
      return data.data;
    } catch (err) {
      return rejectWithValue(err.response?.data?.message || err.message);
    }
  },
);

export const updateAdminStatus = createAsyncThunk(
  "superAdmin/updateAdminStatus",
  async ({ id, status }, { rejectWithValue }) => {
    try {
      await api.patch(`/super-admin/admins/${id}/status`, { status });
      return { id, status };
    } catch (err) {
      return rejectWithValue(err.response?.data?.message || err.message);
    }
  },
);

export const updateAdminRole = createAsyncThunk(
  "superAdmin/updateAdminRole",
  async ({ id, role }, { rejectWithValue }) => {
    try {
      await api.patch(`/super-admin/admins/${id}/role`, { role });
      return { id, role };
    } catch (err) {
      return rejectWithValue(err.response?.data?.message || err.message);
    }
  },
);

export const forceLogoutAdmin = createAsyncThunk(
  "superAdmin/forceLogout",
  async (id, { rejectWithValue }) => {
    try {
      await api.post(`/super-admin/admins/${id}/force-logout`);
      return id;
    } catch (err) {
      return rejectWithValue(err.response?.data?.message || err.message);
    }
  },
);

export const resetAdminPassword = createAsyncThunk(
  "superAdmin/resetPassword",
  async ({ id, newPassword }, { rejectWithValue }) => {
    try {
      await api.post(`/super-admin/admins/${id}/reset-password`, {
        newPassword,
      });
      return id;
    } catch (err) {
      return rejectWithValue(err.response?.data?.message || err.message);
    }
  },
);

export const deleteAdmin = createAsyncThunk(
  "superAdmin/deleteAdmin",
  async (id, { rejectWithValue }) => {
    try {
      await api.delete(`/super-admin/admins/${id}`);
      return id;
    } catch (err) {
      return rejectWithValue(err.response?.data?.message || err.message);
    }
  },
);

const superAdminSlice = createSlice({
  name: "superAdmin",
  initialState: {
    admins: [],
    pagination: null,
    stats: null,
    loading: false,
    updating: false,
    error: null,
  },
  reducers: {
    clearError: (s) => {
      s.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchAdmins.pending, (s) => {
        s.loading = true;
        s.error = null;
      })
      .addCase(fetchAdmins.fulfilled, (s, a) => {
        s.loading = false;
        s.admins = a.payload.data;
        s.pagination = a.payload.pagination;
      })
      .addCase(fetchAdmins.rejected, (s, a) => {
        s.loading = false;
        s.error = a.payload;
      })

      .addCase(fetchAdminStats.fulfilled, (s, a) => {
        s.stats = a.payload;
      })

      .addCase(createAdmin.pending, (s) => {
        s.updating = true;
      })
      .addCase(createAdmin.fulfilled, (s, a) => {
        s.updating = false;
        s.admins.unshift(a.payload);
      })
      .addCase(createAdmin.rejected, (s, a) => {
        s.updating = false;
        s.error = a.payload;
      })

      .addCase(deleteAdmin.fulfilled, (s, a) => {
        s.admins = s.admins.filter((adm) => adm._id !== a.payload);
      })
      .addCase(updateAdminStatus.fulfilled, (s, a) => {
        const adm = s.admins.find((x) => x._id === a.payload.id);
        if (adm) adm.isBlocked = a.payload.status === "suspended";
      })
      .addCase(updateAdminRole.fulfilled, (s, a) => {
        const adm = s.admins.find((x) => x._id === a.payload.id);
        if (adm) adm.role = a.payload.role;
      });
  },
});

export const { clearError } = superAdminSlice.actions;
export default superAdminSlice.reducer;
