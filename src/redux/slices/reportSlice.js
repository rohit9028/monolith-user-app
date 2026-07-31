import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import api from "../../services/api";
import toast from "react-hot-toast";

export const fetchReportData = createAsyncThunk(
  "report/fetchData",
  async ({ type, params }, { rejectWithValue }) => {
    try {
      const res = await api.get(`/reports/${type}`, { params });
      return { type, data: res.data.data };
    } catch (err) {
      return rejectWithValue(err.response?.data?.message || err.message);
    }
  }
);

export const exportReportFile = createAsyncThunk(
  "report/exportFile",
  async ({ type, format, params }, { rejectWithValue }) => {
    try {
      const res = await api.get("/reports/export", {
        params: { type, format, ...params },
        responseType: "blob",
      });

      const blob = new Blob([res.data], {
        type: format === "pdf" ? "application/pdf" : "text/csv",
      });

      const url = window.URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = `${type}_report_${Date.now()}.${format === "pdf" ? "pdf" : "csv"}`;
      document.body.appendChild(link);
      link.click();
      link.remove();
      window.URL.revokeObjectURL(url);

      toast.success("Report downloaded successfully.");
      return { success: true };
    } catch (err) {
      toast.error("Failed to download report.");
      return rejectWithValue(err.message);
    }
  }
);

const initialState = {
  salesReport: null,
  productReport: null,
  customerReport: null,
  orderReport: null,
  revenueReport: null,
  loading: false,
  exportLoading: false,
  error: null,
};

const reportSlice = createSlice({
  name: "report",
  initialState,
  reducers: {
    clearReports: () => initialState,
  },
  extraReducers: (builder) => {
    builder
      // Fetch report data
      .addCase(fetchReportData.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchReportData.fulfilled, (state, action) => {
        state.loading = false;
        const { type, data } = action.payload;
        if (type === "sales") state.salesReport = data;
        if (type === "products") state.productReport = data;
        if (type === "customers") state.customerReport = data;
        if (type === "orders") state.orderReport = data;
        if (type === "revenue") state.revenueReport = data;
      })
      .addCase(fetchReportData.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      // Export report file
      .addCase(exportReportFile.pending, (state) => {
        state.exportLoading = true;
      })
      .addCase(exportReportFile.fulfilled, (state) => {
        state.exportLoading = false;
      })
      .addCase(exportReportFile.rejected, (state) => {
        state.exportLoading = false;
      });
  },
});

export const { clearReports } = reportSlice.actions;

export const selectSalesReport = (state) => state.report.salesReport;
export const selectProductReport = (state) => state.report.productReport;
export const selectCustomerReport = (state) => state.report.customerReport;
export const selectOrderReport = (state) => state.report.orderReport;
export const selectRevenueReport = (state) => state.report.revenueReport;
export const selectReportLoading = (state) => state.report.loading;
export const selectExportLoading = (state) => state.report.exportLoading;

export default reportSlice.reducer;
