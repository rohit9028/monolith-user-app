import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import toast from "react-hot-toast";
import * as orderService from "../../services/order.service";

// ── User Thunks ──────────────────────────────────────────────────────
export const fetchMyOrders = createAsyncThunk(
  "order/fetchMy",
  async (params, { rejectWithValue }) => {
    try {
      const res = await orderService.getMyOrders(params);
      return res.data.data;
    } catch (err) {
      return rejectWithValue(err.message);
    }
  }
);

export const fetchOrderById = createAsyncThunk(
  "order/fetchById",
  async (id, { rejectWithValue }) => {
    try {
      const res = await orderService.getOrderById(id);
      return res.data.data;
    } catch (err) {
      return rejectWithValue(err.message);
    }
  }
);

export const cancelOrderAsync = createAsyncThunk(
  "order/cancel",
  async ({ id, reason }, { rejectWithValue }) => {
    try {
      const res = await orderService.cancelOrder(id, reason);
      return res.data.data;
    } catch (err) {
      return rejectWithValue(err.message);
    }
  }
);

export const downloadInvoiceAsync = createAsyncThunk(
  "order/downloadInvoice",
  async (id, { rejectWithValue }) => {
    try {
      const res = await orderService.downloadInvoice(id);
      // Create blob download
      const blob = new Blob([res.data], { type: "application/pdf" });
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = `invoice-${id}.pdf`;
      document.body.appendChild(link);
      link.click();
      link.remove();
      window.URL.revokeObjectURL(url);
      return { success: true };
    } catch (err) {
      if (err.response && err.response.data instanceof Blob) {
        try {
          const text = await err.response.data.text();
          const parsed = JSON.parse(text);
          return rejectWithValue(parsed.message || "Failed to download invoice");
        } catch {
          return rejectWithValue("Failed to download invoice");
        }
      }
      return rejectWithValue(err.response?.data?.message || err.message || "Failed to download invoice");
    }
  }
);

// ── Admin Thunks ─────────────────────────────────────────────────────
export const fetchAllOrders = createAsyncThunk(
  "order/fetchAll",
  async (params, { rejectWithValue }) => {
    try {
      const res = await orderService.getAllOrders(params);
      return res.data.data;
    } catch (err) {
      return rejectWithValue(err.message);
    }
  }
);

export const updateOrderStatusAsync = createAsyncThunk(
  "order/updateStatus",
  async ({ id, data }, { rejectWithValue }) => {
    try {
      const res = await orderService.updateOrderStatus(id, data);
      return res.data.data;
    } catch (err) {
      return rejectWithValue(err.message);
    }
  }
);

export const processRefundAsync = createAsyncThunk(
  "order/refund",
  async ({ id, data }, { rejectWithValue }) => {
    try {
      const res = await orderService.processRefund(id, data);
      return res.data.data;
    } catch (err) {
      return rejectWithValue(err.message);
    }
  }
);

// ── Slice ────────────────────────────────────────────────────────────
const orderSlice = createSlice({
  name: "order",
  initialState: {
    orders: [],
    selectedOrder: null,
    pagination: null,
    // Admin
    adminOrders: [],
    adminPagination: null,
    // State
    loading: false,
    detailLoading: false,
    actionLoading: false,
    invoiceLoading: false,
    error: null,
  },
  reducers: {
    clearSelectedOrder: (state) => {
      state.selectedOrder = null;
    },
    clearOrderState: (state) => {
      state.orders = [];
      state.selectedOrder = null;
      state.pagination = null;
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    // Fetch my orders
    builder.addCase(fetchMyOrders.pending, (state) => {
      state.loading = true;
      state.error = null;
    });
    builder.addCase(fetchMyOrders.fulfilled, (state, action) => {
      state.loading = false;
      state.orders = action.payload.orders || [];
      state.pagination = action.payload.pagination || null;
    });
    builder.addCase(fetchMyOrders.rejected, (state, action) => {
      state.loading = false;
      state.error = action.payload;
    });

    // Fetch order by ID
    builder.addCase(fetchOrderById.pending, (state) => {
      state.detailLoading = true;
      state.error = null;
    });
    builder.addCase(fetchOrderById.fulfilled, (state, action) => {
      state.detailLoading = false;
      state.selectedOrder = action.payload.order || action.payload;
    });
    builder.addCase(fetchOrderById.rejected, (state, action) => {
      state.detailLoading = false;
      state.error = action.payload;
    });

    // Cancel order
    builder.addCase(cancelOrderAsync.pending, (state) => { state.actionLoading = true; });
    builder.addCase(cancelOrderAsync.fulfilled, (state, action) => {
      state.actionLoading = false;
      const cancelled = action.payload.order || action.payload;
      const idx = state.orders.findIndex((o) => o._id === cancelled._id);
      if (idx !== -1) state.orders[idx] = cancelled;
      if (state.selectedOrder?._id === cancelled._id) state.selectedOrder = cancelled;
      toast.success("Order cancelled successfully");
    });
    builder.addCase(cancelOrderAsync.rejected, (state, action) => {
      state.actionLoading = false;
      toast.error(action.payload || "Failed to cancel order");
    });

    // Download invoice
    builder.addCase(downloadInvoiceAsync.pending, (state) => { state.invoiceLoading = true; });
    builder.addCase(downloadInvoiceAsync.fulfilled, (state) => {
      state.invoiceLoading = false;
      toast.success("Invoice downloaded");
    });
    builder.addCase(downloadInvoiceAsync.rejected, (state, action) => {
      state.invoiceLoading = false;
      toast.error(action.payload || "Failed to download invoice");
    });

    // Admin: fetch all orders
    builder.addCase(fetchAllOrders.pending, (state) => {
      state.loading = true;
      state.error = null;
    });
    builder.addCase(fetchAllOrders.fulfilled, (state, action) => {
      state.loading = false;
      state.adminOrders = action.payload.orders || [];
      state.adminPagination = action.payload.pagination || null;
    });
    builder.addCase(fetchAllOrders.rejected, (state, action) => {
      state.loading = false;
      state.error = action.payload;
    });

    // Admin: update status
    builder.addCase(updateOrderStatusAsync.pending, (state) => { state.actionLoading = true; });
    builder.addCase(updateOrderStatusAsync.fulfilled, (state, action) => {
      state.actionLoading = false;
      const updated = action.payload.order || action.payload;
      const idx = state.adminOrders.findIndex((o) => o._id === updated._id);
      if (idx !== -1) state.adminOrders[idx] = updated;
      if (state.selectedOrder?._id === updated._id) state.selectedOrder = updated;
      toast.success("Order status updated");
    });
    builder.addCase(updateOrderStatusAsync.rejected, (state, action) => {
      state.actionLoading = false;
      toast.error(action.payload || "Failed to update status");
    });

    // Admin: refund
    builder.addCase(processRefundAsync.pending, (state) => { state.actionLoading = true; });
    builder.addCase(processRefundAsync.fulfilled, (state, action) => {
      state.actionLoading = false;
      const refunded = action.payload.order || action.payload;
      const idx = state.adminOrders.findIndex((o) => o._id === refunded._id);
      if (idx !== -1) state.adminOrders[idx] = refunded;
      if (state.selectedOrder?._id === refunded._id) state.selectedOrder = refunded;
      toast.success("Refund processed successfully");
    });
    builder.addCase(processRefundAsync.rejected, (state, action) => {
      state.actionLoading = false;
      toast.error(action.payload || "Refund failed");
    });
  },
});

export const { clearSelectedOrder, clearOrderState } = orderSlice.actions;

// Selectors
export const selectOrders = (state) => state.order.orders;
export const selectSelectedOrder = (state) => state.order.selectedOrder;
export const selectOrderPagination = (state) => state.order.pagination;
export const selectOrderLoading = (state) => state.order.loading;
export const selectOrderDetailLoading = (state) => state.order.detailLoading;
export const selectOrderActionLoading = (state) => state.order.actionLoading;
export const selectInvoiceLoading = (state) => state.order.invoiceLoading;
export const selectOrderError = (state) => state.order.error;
// Admin
export const selectAdminOrders = (state) => state.order.adminOrders;
export const selectAdminOrderPagination = (state) => state.order.adminPagination;

export default orderSlice.reducer;
