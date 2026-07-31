import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import toast from "react-hot-toast";
import * as addressService from "../../services/address.service";

// ─── Async Thunks ─────────────────────────────────────────────────────
export const fetchAddresses = createAsyncThunk("address/fetch", async (_, { rejectWithValue }) => {
  try {
    const res = await addressService.getAddresses();
    return res.data.data;
  } catch (err) {
    return rejectWithValue(err.message);
  }
});

export const addAddressAsync = createAsyncThunk("address/add", async (data, { rejectWithValue }) => {
  try {
    const res = await addressService.addAddress(data);
    return res.data.data;
  } catch (err) {
    return rejectWithValue(err.message);
  }
});

export const updateAddressAsync = createAsyncThunk("address/update", async ({ id, data }, { rejectWithValue }) => {
  try {
    const res = await addressService.updateAddress(id, data);
    return res.data.data;
  } catch (err) {
    return rejectWithValue(err.message);
  }
});

export const deleteAddressAsync = createAsyncThunk("address/delete", async (id, { rejectWithValue }) => {
  try {
    await addressService.deleteAddress(id);
    return { id };
  } catch (err) {
    return rejectWithValue(err.message);
  }
});

export const setDefaultAddressAsync = createAsyncThunk("address/setDefault", async (id, { rejectWithValue }) => {
  try {
    const res = await addressService.setDefault(id);
    return res.data.data;
  } catch (err) {
    return rejectWithValue(err.message);
  }
});

// ─── Slice ────────────────────────────────────────────────────────────
const addressSlice = createSlice({
  name: "address",
  initialState: {
    addresses: [],
    selectedAddressId: null,
    loading: false,
    actionLoading: false,
    error: null,
  },
  reducers: {
    selectAddress: (state, action) => {
      state.selectedAddressId = action.payload;
    },
    clearAddressState: (state) => {
      state.addresses = [];
      state.selectedAddressId = null;
    },
  },
  extraReducers: (builder) => {
    // Fetch
    builder.addCase(fetchAddresses.pending, (state) => { state.loading = true; state.error = null; });
    builder.addCase(fetchAddresses.fulfilled, (state, action) => {
      state.loading = false;
      state.addresses = action.payload.addresses || [];
      // Auto-select default
      const def = state.addresses.find((a) => a.isDefault);
      if (def && !state.selectedAddressId) state.selectedAddressId = def._id;
    });
    builder.addCase(fetchAddresses.rejected, (state, action) => {
      state.loading = false;
      state.error = action.payload;
    });

    // Add
    builder.addCase(addAddressAsync.pending, (state) => { state.actionLoading = true; });
    builder.addCase(addAddressAsync.fulfilled, (state, action) => {
      state.actionLoading = false;
      state.addresses.unshift(action.payload.address);
      toast.success("Address saved ✅");
    });
    builder.addCase(addAddressAsync.rejected, (state, action) => {
      state.actionLoading = false;
      toast.error(action.payload || "Failed to save address");
    });

    // Update
    builder.addCase(updateAddressAsync.pending, (state) => { state.actionLoading = true; });
    builder.addCase(updateAddressAsync.fulfilled, (state, action) => {
      state.actionLoading = false;
      const idx = state.addresses.findIndex((a) => a._id === action.payload.address._id);
      if (idx !== -1) state.addresses[idx] = action.payload.address;
      toast.success("Address updated ✅");
    });
    builder.addCase(updateAddressAsync.rejected, (state, action) => {
      state.actionLoading = false;
      toast.error(action.payload || "Failed to update address");
    });

    // Delete
    builder.addCase(deleteAddressAsync.pending, (state) => { state.actionLoading = true; });
    builder.addCase(deleteAddressAsync.fulfilled, (state, action) => {
      state.actionLoading = false;
      state.addresses = state.addresses.filter((a) => a._id !== action.payload.id);
      if (state.selectedAddressId === action.payload.id) {
        const def = state.addresses.find((a) => a.isDefault);
        state.selectedAddressId = def?._id || null;
      }
      toast("Address deleted", { icon: "🗑️" });
    });
    builder.addCase(deleteAddressAsync.rejected, (state, action) => {
      state.actionLoading = false;
      toast.error(action.payload || "Failed to delete address");
    });

    // Set default
    builder.addCase(setDefaultAddressAsync.fulfilled, (state, action) => {
      state.addresses = action.payload.addresses || [];
      const def = state.addresses.find((a) => a.isDefault);
      if (def) state.selectedAddressId = def._id;
      toast.success("Default address updated");
    });
  },
});

export const { selectAddress, clearAddressState } = addressSlice.actions;

// Selectors
export const selectAddresses = (state) => state.address.addresses;
export const selectDefaultAddress = (state) => state.address.addresses.find((a) => a.isDefault);
export const selectSelectedAddress = (state) =>
  state.address.addresses.find((a) => a._id === state.address.selectedAddressId);
export const selectAddressLoading = (state) => state.address.loading;
export const selectAddressActionLoading = (state) => state.address.actionLoading;

export default addressSlice.reducer;
