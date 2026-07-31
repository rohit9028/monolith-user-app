import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import api from "../../services/api";
import toast from "react-hot-toast";

export const fetchCustomers = createAsyncThunk(
  "customer/fetchAll",
  async (params, { rejectWithValue }) => {
    try {
      const res = await api.get("/customers", { params });
      return res.data.data;
    } catch (err) {
      return rejectWithValue(err.response?.data?.message || err.message);
    }
  }
);

export const fetchCustomerDetails = createAsyncThunk(
  "customer/fetchDetails",
  async (id, { rejectWithValue }) => {
    try {
      const res = await api.get(`/customers/${id}/details`);
      return res.data.data;
    } catch (err) {
      return rejectWithValue(err.response?.data?.message || err.message);
    }
  }
);

export const blockCustomerAsync = createAsyncThunk(
  "customer/block",
  async (id, { rejectWithValue }) => {
    try {
      const res = await api.put(`/customers/${id}/block`);
      toast.success("Customer blocked successfully.");
      return res.data.data.customer;
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to block customer.");
      return rejectWithValue(err.response?.data?.message || err.message);
    }
  }
);

export const unblockCustomerAsync = createAsyncThunk(
  "customer/unblock",
  async (id, { rejectWithValue }) => {
    try {
      const res = await api.put(`/customers/${id}/unblock`);
      toast.success("Customer unblocked successfully.");
      return res.data.data.customer;
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to unblock customer.");
      return rejectWithValue(err.response?.data?.message || err.message);
    }
  }
);

export const resetCustomerPasswordAsync = createAsyncThunk(
  "customer/resetPassword",
  async ({ id, password }, { rejectWithValue }) => {
    try {
      await api.put(`/customers/${id}/reset-password`, { password });
      toast.success("Password reset successfully.");
      return { id };
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to reset password.");
      return rejectWithValue(err.response?.data?.message || err.message);
    }
  }
);

const initialState = {
  customers: [],
  customerDetails: null,
  total: 0,
  page: 1,
  pages: 1,
  loading: false,
  detailsLoading: false,
  actionLoading: false,
  error: null,
};

const customerSlice = createSlice({
  name: "customer",
  initialState,
  reducers: {
    clearCustomerDetails: (state) => {
      state.customerDetails = null;
    },
  },
  extraReducers: (builder) => {
    builder
      // Fetch List
      .addCase(fetchCustomers.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchCustomers.fulfilled, (state, action) => {
        state.loading = false;
        state.customers = action.payload.customers;
        state.total = action.payload.total;
        state.page = action.payload.page;
        state.pages = action.payload.pages;
      })
      .addCase(fetchCustomers.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      // Fetch Details
      .addCase(fetchCustomerDetails.pending, (state) => {
        state.detailsLoading = true;
      })
      .addCase(fetchCustomerDetails.fulfilled, (state, action) => {
        state.detailsLoading = false;
        state.customerDetails = action.payload;
      })
      .addCase(fetchCustomerDetails.rejected, (state) => {
        state.detailsLoading = false;
      })
      // Block
      .addCase(blockCustomerAsync.pending, (state) => {
        state.actionLoading = true;
      })
      .addCase(blockCustomerAsync.fulfilled, (state, action) => {
        state.actionLoading = false;
        const index = state.customers.findIndex((c) => c._id === action.payload._id);
        if (index !== -1) {
          state.customers[index].isBlocked = true;
        }
        if (state.customerDetails?.customer?._id === action.payload._id) {
          state.customerDetails.customer.isBlocked = true;
        }
      })
      .addCase(blockCustomerAsync.rejected, (state) => {
        state.actionLoading = false;
      })
      // Unblock
      .addCase(unblockCustomerAsync.pending, (state) => {
        state.actionLoading = true;
      })
      .addCase(unblockCustomerAsync.fulfilled, (state, action) => {
        state.actionLoading = false;
        const index = state.customers.findIndex((c) => c._id === action.payload._id);
        if (index !== -1) {
          state.customers[index].isBlocked = false;
        }
        if (state.customerDetails?.customer?._id === action.payload._id) {
          state.customerDetails.customer.isBlocked = false;
        }
      })
      .addCase(unblockCustomerAsync.rejected, (state) => {
        state.actionLoading = false;
      });
  },
});

export const { clearCustomerDetails } = customerSlice.actions;

export const selectAllCustomers = (state) => state.customer.customers;
export const selectCustomerDetails = (state) => state.customer.customerDetails;
export const selectCustomerPagination = (state) => ({
  total: state.customer.total,
  page: state.customer.page,
  pages: state.customer.pages,
});
export const selectCustomerLoading = (state) => state.customer.loading;
export const selectCustomerDetailsLoading = (state) => state.customer.detailsLoading;
export const selectCustomerActionLoading = (state) => state.customer.actionLoading;

export default customerSlice.reducer;
