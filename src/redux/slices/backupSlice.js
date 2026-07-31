import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

export const fetchBackups = createAsyncThunk("backups/fetch", async (params = {}, { rejectWithValue }) => {
  try {
    const query = new URLSearchParams(params).toString();
    const { data } = await axios.get(`/super-admin/backups?${query}`);
    return data;
  } catch (err) { return rejectWithValue(err.response?.data?.message || err.message); }
});

export const fetchBackupStats = createAsyncThunk("backups/stats", async (_, { rejectWithValue }) => {
  try { const { data } = await axios.get("/super-admin/backups/stats"); return data.data; }
  catch (err) { return rejectWithValue(err.response?.data?.message || err.message); }
});

export const createBackup = createAsyncThunk("backups/create", async (payload, { rejectWithValue }) => {
  try { const { data } = await axios.post("/super-admin/backups", payload); return data.data; }
  catch (err) { return rejectWithValue(err.response?.data?.message || err.message); }
});

export const pollBackupStatus = createAsyncThunk("backups/pollStatus", async (id, { rejectWithValue }) => {
  try { const { data } = await axios.get(`/super-admin/backups/${id}`); return data.data; }
  catch (err) { return rejectWithValue(err.response?.data?.message || err.message); }
});

export const verifyBackup = createAsyncThunk("backups/verify", async (id, { rejectWithValue }) => {
  try { const { data } = await axios.post(`/super-admin/backups/${id}/verify`); return data.data; }
  catch (err) { return rejectWithValue(err.response?.data?.message || err.message); }
});

export const initiateRestore = createAsyncThunk("backups/restore", async ({ id, confirmPassword }, { rejectWithValue }) => {
  try { const { data } = await axios.post(`/super-admin/backups/${id}/restore`, { confirmPassword }); return { id, result: data }; }
  catch (err) { return rejectWithValue(err.response?.data?.message || err.message); }
});

const backupSlice = createSlice({
  name: "backups",
  initialState: { backups: [], pagination: null, stats: null, loading: false, creating: false, error: null },
  reducers: { clearError: (s) => { s.error = null; } },
  extraReducers: (b) => {
    b.addCase(fetchBackups.pending,   (s) => { s.loading = true; })
     .addCase(fetchBackups.fulfilled, (s, a) => { s.loading = false; s.backups = a.payload.data; s.pagination = a.payload.pagination; })
     .addCase(fetchBackups.rejected,  (s, a) => { s.loading = false; s.error = a.payload; })
     .addCase(fetchBackupStats.fulfilled, (s, a) => { s.stats = a.payload; })
     .addCase(createBackup.pending,   (s) => { s.creating = true; })
     .addCase(createBackup.fulfilled, (s, a) => { s.creating = false; s.backups.unshift(a.payload); })
     .addCase(createBackup.rejected,  (s, a) => { s.creating = false; s.error = a.payload; })
     .addCase(pollBackupStatus.fulfilled, (s, a) => {
       const idx = s.backups.findIndex((b) => b._id === a.payload._id);
       if (idx !== -1) s.backups[idx] = a.payload;
     })
     .addCase(verifyBackup.fulfilled, (s, a) => {
       const idx = s.backups.findIndex((b) => b._id === a.payload._id);
       if (idx !== -1) s.backups[idx] = a.payload;
     });
  },
});

export const { clearError } = backupSlice.actions;
export default backupSlice.reducer;
