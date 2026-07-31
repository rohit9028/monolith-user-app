import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

export const fetchRoles = createAsyncThunk("roles/fetchRoles", async (_, { rejectWithValue }) => {
  try { const { data } = await axios.get("/super-admin/roles"); return data.data; }
  catch (err) { return rejectWithValue(err.response?.data?.message || err.message); }
});

export const createRole = createAsyncThunk("roles/createRole", async (payload, { rejectWithValue }) => {
  try { const { data } = await axios.post("/super-admin/roles", payload); return data.data; }
  catch (err) { return rejectWithValue(err.response?.data?.message || err.message); }
});

export const updateRolePermissions = createAsyncThunk("roles/updatePermissions", async ({ id, permissions }, { rejectWithValue }) => {
  try { const { data } = await axios.put(`/super-admin/roles/${id}/permissions`, { permissions }); return data.data; }
  catch (err) { return rejectWithValue(err.response?.data?.message || err.message); }
});

export const cloneRole = createAsyncThunk("roles/cloneRole", async (id, { rejectWithValue }) => {
  try { const { data } = await axios.post(`/super-admin/roles/${id}/clone`); return data.data; }
  catch (err) { return rejectWithValue(err.response?.data?.message || err.message); }
});

export const deleteRole = createAsyncThunk("roles/deleteRole", async (id, { rejectWithValue }) => {
  try { await axios.delete(`/super-admin/roles/${id}`); return id; }
  catch (err) { return rejectWithValue(err.response?.data?.message || err.message); }
});

export const fetchPermissionSchema = createAsyncThunk("roles/fetchSchema", async (_, { rejectWithValue }) => {
  try { const { data } = await axios.get("/super-admin/permissions/schema"); return data.data; }
  catch (err) { return rejectWithValue(err.response?.data?.message || err.message); }
});

const roleSlice = createSlice({
  name: "roles",
  initialState: { roles: [], schema: null, loading: false, updating: false, error: null },
  reducers: { clearError: (s) => { s.error = null; } },
  extraReducers: (b) => {
    b.addCase(fetchRoles.pending,  (s) => { s.loading = true; })
     .addCase(fetchRoles.fulfilled,(s, a) => { s.loading = false; s.roles = a.payload; })
     .addCase(fetchRoles.rejected, (s, a) => { s.loading = false; s.error = a.payload; })
     .addCase(createRole.fulfilled,(s, a) => { s.roles.push(a.payload); })
     .addCase(cloneRole.fulfilled, (s, a) => { s.roles.push(a.payload); })
     .addCase(deleteRole.fulfilled,(s, a) => { s.roles = s.roles.filter((r) => r._id !== a.payload); })
     .addCase(updateRolePermissions.fulfilled, (s, a) => {
       const idx = s.roles.findIndex((r) => r._id === a.payload._id);
       if (idx !== -1) s.roles[idx] = a.payload;
     })
     .addCase(fetchPermissionSchema.fulfilled, (s, a) => { s.schema = a.payload; });
  },
});

export const { clearError } = roleSlice.actions;
export default roleSlice.reducer;
