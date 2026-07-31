import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

export const fetchSystemLogs = createAsyncThunk("systemLog/fetch", async (params = {}, { rejectWithValue }) => {
  try {
    const query = new URLSearchParams(params).toString();
    const { data } = await axios.get(`/super-admin/system-logs?${query}`);
    return data;
  } catch (err) { return rejectWithValue(err.response?.data?.message || err.message); }
});

export const fetchSystemHealth = createAsyncThunk("systemLog/health", async (_, { rejectWithValue }) => {
  try { const { data } = await axios.get("/super-admin/system-health"); return data.data; }
  catch (err) { return rejectWithValue(err.response?.data?.message || err.message); }
});

export const fetchLogStats = createAsyncThunk("systemLog/stats", async (_, { rejectWithValue }) => {
  try { const { data } = await axios.get("/super-admin/system-logs/stats"); return data.data; }
  catch (err) { return rejectWithValue(err.response?.data?.message || err.message); }
});

const systemLogSlice = createSlice({
  name: "systemLog",
  initialState: { logs: [], pagination: null, health: null, stats: null, loading: false, error: null },
  reducers: {},
  extraReducers: (b) => {
    b.addCase(fetchSystemLogs.pending,   (s) => { s.loading = true; })
     .addCase(fetchSystemLogs.fulfilled, (s, a) => { s.loading = false; s.logs = a.payload.data; s.pagination = a.payload.pagination; })
     .addCase(fetchSystemLogs.rejected,  (s, a) => { s.loading = false; s.error = a.payload; })
     .addCase(fetchSystemHealth.fulfilled, (s, a) => { s.health = a.payload; })
     .addCase(fetchLogStats.fulfilled,   (s, a) => { s.stats = a.payload; });
  },
});

export default systemLogSlice.reducer;
