import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import api from "../../services/api";

export const fetchAuditLogs = createAsyncThunk(
  "auditLog/fetch",
  async (params = {}, { rejectWithValue }) => {
    try {
      const { data } = await api.get("/super-admin/audit-logs", { params });
      return data;
    } catch (err) {
      return rejectWithValue(err.response?.data?.message || err.message);
    }
  },
);

export const fetchAuditLogStats = createAsyncThunk(
  "auditLog/stats",
  async (_, { rejectWithValue }) => {
    try {
      const { data } = await api.get("/super-admin/audit-logs/stats");
      return data.data;
    } catch (err) {
      return rejectWithValue(err.response?.data?.message || err.message);
    }
  },
);

const auditLogSlice = createSlice({
  name: "auditLog",
  initialState: {
    logs: [],
    pagination: null,
    stats: null,
    loading: false,
    error: null,
  },
  reducers: {},
  extraReducers: (b) => {
    b.addCase(fetchAuditLogs.pending, (s) => {
      s.loading = true;
    })
      .addCase(fetchAuditLogs.fulfilled, (s, a) => {
        s.loading = false;
        s.logs = a.payload.data;
        s.pagination = a.payload.pagination;
      })
      .addCase(fetchAuditLogs.rejected, (s, a) => {
        s.loading = false;
        s.error = a.payload;
      })
      .addCase(fetchAuditLogStats.fulfilled, (s, a) => {
        s.stats = a.payload;
      });
  },
});

export default auditLogSlice.reducer;
