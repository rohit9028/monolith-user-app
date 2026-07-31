import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

export const fetchFeatureFlags = createAsyncThunk("featureFlags/fetch", async (_, { rejectWithValue }) => {
  try { const { data } = await axios.get("/super-admin/feature-flags"); return data.data; }
  catch (err) { return rejectWithValue(err.response?.data?.message || err.message); }
});

export const toggleFeatureFlag = createAsyncThunk("featureFlags/toggle", async (key, { rejectWithValue }) => {
  try { const { data } = await axios.patch(`/super-admin/feature-flags/${key}/toggle`); return data.data; }
  catch (err) { return rejectWithValue(err.response?.data?.message || err.message); }
});

export const updateFeatureFlag = createAsyncThunk("featureFlags/update", async ({ key, payload }, { rejectWithValue }) => {
  try { const { data } = await axios.put(`/super-admin/feature-flags/${key}`, payload); return data.data; }
  catch (err) { return rejectWithValue(err.response?.data?.message || err.message); }
});

const featureFlagSlice = createSlice({
  name: "featureFlags",
  initialState: { flags: [], loading: false, updating: null, error: null },
  reducers: {},
  extraReducers: (b) => {
    b.addCase(fetchFeatureFlags.pending,   (s) => { s.loading = true; })
     .addCase(fetchFeatureFlags.fulfilled, (s, a) => { s.loading = false; s.flags = a.payload; })
     .addCase(fetchFeatureFlags.rejected,  (s, a) => { s.loading = false; s.error = a.payload; })
     .addCase(toggleFeatureFlag.pending,  (s, a) => { s.updating = a.meta.arg; })
     .addCase(toggleFeatureFlag.fulfilled,(s, a) => {
       s.updating = null;
       const idx = s.flags.findIndex((f) => f.key === a.payload.key);
       if (idx !== -1) s.flags[idx] = a.payload;
     })
     .addCase(toggleFeatureFlag.rejected, (s) => { s.updating = null; })
     .addCase(updateFeatureFlag.fulfilled,(s, a) => {
       const idx = s.flags.findIndex((f) => f.key === a.payload.key);
       if (idx !== -1) s.flags[idx] = a.payload;
     });
  },
});

export default featureFlagSlice.reducer;
