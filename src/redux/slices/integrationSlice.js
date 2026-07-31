import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

export const fetchIntegrations = createAsyncThunk("integrations/fetch", async (_, { rejectWithValue }) => {
  try { const { data } = await axios.get("/super-admin/integrations"); return data.data; }
  catch (err) { return rejectWithValue(err.response?.data?.message || err.message); }
});

export const configureIntegration = createAsyncThunk("integrations/configure", async ({ provider, payload }, { rejectWithValue }) => {
  try { const { data } = await axios.put(`/super-admin/integrations/${provider}/configure`, payload); return data.data; }
  catch (err) { return rejectWithValue(err.response?.data?.message || err.message); }
});

export const testIntegration = createAsyncThunk("integrations/test", async (provider, { rejectWithValue }) => {
  try { const { data } = await axios.post(`/super-admin/integrations/${provider}/test`); return { provider, result: data.data }; }
  catch (err) { return rejectWithValue(err.response?.data?.message || err.message); }
});

export const toggleIntegration = createAsyncThunk("integrations/toggle", async (provider, { rejectWithValue }) => {
  try { const { data } = await axios.patch(`/super-admin/integrations/${provider}/toggle`); return { provider, status: data.data.status }; }
  catch (err) { return rejectWithValue(err.response?.data?.message || err.message); }
});

export const fetchApiKeys = createAsyncThunk("integrations/fetchApiKeys", async (_, { rejectWithValue }) => {
  try { const { data } = await axios.get("/super-admin/api-keys"); return data.data; }
  catch (err) { return rejectWithValue(err.response?.data?.message || err.message); }
});

export const generateApiKey = createAsyncThunk("integrations/generateApiKey", async (payload, { rejectWithValue }) => {
  try { const { data } = await axios.post("/super-admin/api-keys", payload); return data; }
  catch (err) { return rejectWithValue(err.response?.data?.message || err.message); }
});

export const revokeApiKey = createAsyncThunk("integrations/revokeApiKey", async (id, { rejectWithValue }) => {
  try { await axios.delete(`/super-admin/api-keys/${id}`); return id; }
  catch (err) { return rejectWithValue(err.response?.data?.message || err.message); }
});

const integrationSlice = createSlice({
  name: "integrations",
  initialState: {
    integrations: [], apiKeys: [],
    newKeySecret: null, // shown ONCE after generate
    loading: false, updating: false, error: null,
  },
  reducers: { clearNewKey: (s) => { s.newKeySecret = null; } },
  extraReducers: (b) => {
    b.addCase(fetchIntegrations.pending,   (s) => { s.loading = true; })
     .addCase(fetchIntegrations.fulfilled, (s, a) => { s.loading = false; s.integrations = a.payload; })
     .addCase(fetchIntegrations.rejected,  (s, a) => { s.loading = false; s.error = a.payload; })
     .addCase(toggleIntegration.fulfilled, (s, a) => {
       const idx = s.integrations.findIndex((i) => i.provider === a.payload.provider);
       if (idx !== -1) s.integrations[idx].status = a.payload.status;
     })
     .addCase(fetchApiKeys.fulfilled, (s, a) => { s.apiKeys = a.payload; })
     .addCase(generateApiKey.fulfilled, (s, a) => {
       s.apiKeys.unshift(a.payload.data);
       s.newKeySecret = a.payload.data.fullKey; // show once
     })
     .addCase(revokeApiKey.fulfilled, (s, a) => {
       const key = s.apiKeys.find((k) => k._id === a.payload);
       if (key) key.status = "revoked";
     });
  },
});

export const { clearNewKey } = integrationSlice.actions;
export default integrationSlice.reducer;
