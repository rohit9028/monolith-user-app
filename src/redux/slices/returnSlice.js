import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "../../services/api";

export const createReturnRequest = createAsyncThunk(
  "return/create",
  async (payload, { rejectWithValue }) => {
    try {
      const response = await axios.post("/returns", payload);
      return response.data.data;
    } catch (err) {
      return rejectWithValue(err.response?.data?.message || "Failed to submit return request");
    }
  }
);

export const fetchUserReturns = createAsyncThunk(
  "return/fetchUserReturns",
  async (_, { rejectWithValue }) => {
    try {
      const response = await axios.get("/returns");
      return response.data.data;
    } catch (err) {
      return rejectWithValue(err.response?.data?.message || "Failed to load returns");
    }
  }
);

const returnSlice = createSlice({
  name: "return",
  initialState: {
    returnsList: [],
    currentReturn: null,
    loading: false,
    submitting: false,
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchUserReturns.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchUserReturns.fulfilled, (state, action) => {
        state.loading = false;
        state.returnsList = action.payload;
      })
      .addCase(fetchUserReturns.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(createReturnRequest.pending, (state) => {
        state.submitting = true;
      })
      .addCase(createReturnRequest.fulfilled, (state, action) => {
        state.submitting = false;
        state.returnsList.unshift(action.payload);
      })
      .addCase(createReturnRequest.rejected, (state, action) => {
        state.submitting = false;
        state.error = action.payload;
      });
  },
});

export default returnSlice.reducer;
