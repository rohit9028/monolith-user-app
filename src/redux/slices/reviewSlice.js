import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import api from "../../services/api";
import toast from "react-hot-toast";

export const fetchProductReviews = createAsyncThunk(
  "review/fetchProductReviews",
  async ({ productId, ...params }, { rejectWithValue }) => {
    try {
      const res = await api.get(`/reviews/product/${productId}`, { params });
      return res.data.data;
    } catch (err) {
      return rejectWithValue(err.response?.data?.message || err.message);
    }
  }
);

export const createProductReview = createAsyncThunk(
  "review/create",
  async (formData, { rejectWithValue }) => {
    try {
      const res = await api.post("/reviews", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      toast.success("Review posted successfully.");
      return res.data.data.review;
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to post review.");
      return rejectWithValue(err.response?.data?.message || err.message);
    }
  }
);

export const likeReviewAsync = createAsyncThunk(
  "review/like",
  async (id, { rejectWithValue }) => {
    try {
      const res = await api.post(`/reviews/${id}/like`);
      return { id, ...res.data.data };
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to submit helpful vote.");
      return rejectWithValue(err.response?.data?.message || err.message);
    }
  }
);

export const reportReviewAsync = createAsyncThunk(
  "review/report",
  async (id, { rejectWithValue }) => {
    try {
      await api.post(`/reviews/${id}/report`);
      toast.success("Review flagged for moderation.");
      return { id };
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to flag review.");
      return rejectWithValue(err.response?.data?.message || err.message);
    }
  }
);

export const deleteReviewAsync = createAsyncThunk(
  "review/delete",
  async (id, { rejectWithValue }) => {
    try {
      await api.delete(`/reviews/${id}`);
      toast.success("Review deleted successfully.");
      return { id };
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to delete review.");
      return rejectWithValue(err.response?.data?.message || err.message);
    }
  }
);

export const submitAdminReply = createAsyncThunk(
  "review/reply",
  async ({ reviewId, text }, { rejectWithValue }) => {
    try {
      const res = await api.post(`/reviews/${reviewId}/reply`, { text });
      toast.success("Reply posted successfully.");
      return res.data.data.review;
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to post reply.");
      return rejectWithValue(err.response?.data?.message || err.message);
    }
  }
);

export const fetchReportedReviews = createAsyncThunk(
  "review/fetchReported",
  async (params = {}, { rejectWithValue }) => {
    try {
      const res = await api.get("/reviews/admin/reported", { params });
      return res.data.data;
    } catch (err) {
      return rejectWithValue(err.response?.data?.message || err.message);
    }
  }
);

const initialState = {
  reviews: [],
  ratingDistribution: { 5: 0, 4: 0, 3: 0, 2: 0, 1: 0 },
  total: 0,
  page: 1,
  pages: 1,
  loading: false,
  actionLoading: false,
  reportedReviews: [],
  reportedTotal: 0,
  reportedPage: 1,
  reportedPages: 1,
  reportedLoading: false,
  error: null,
};

const reviewSlice = createSlice({
  name: "review",
  initialState,
  reducers: {
    clearReviewState: () => initialState,
  },
  extraReducers: (builder) => {
    builder
      // Fetch Product Reviews
      .addCase(fetchProductReviews.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchProductReviews.fulfilled, (state, action) => {
        state.loading = false;
        state.reviews = action.payload.reviews;
        state.ratingDistribution = action.payload.ratingDistribution;
        state.total = action.payload.total;
        state.page = action.payload.page;
        state.pages = action.payload.pages;
      })
      .addCase(fetchProductReviews.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      // Create Review
      .addCase(createProductReview.pending, (state) => {
        state.actionLoading = true;
      })
      .addCase(createProductReview.fulfilled, (state, action) => {
        state.actionLoading = false;
        state.reviews.unshift(action.payload);
        state.total += 1;
      })
      .addCase(createProductReview.rejected, (state) => {
        state.actionLoading = false;
      })
      // Like / Helpful Vote
      .addCase(likeReviewAsync.fulfilled, (state, action) => {
        const review = state.reviews.find((r) => r._id === action.payload.id);
        if (review) {
          review.likesCount = action.payload.likesCount;
          // Optimistically update lists
        }
      })
      // Delete Review
      .addCase(deleteReviewAsync.fulfilled, (state, action) => {
        state.reviews = state.reviews.filter((r) => r._id !== action.payload.id);
        state.reportedReviews = state.reportedReviews.filter((r) => r._id !== action.payload.id);
        state.total = Math.max(0, state.total - 1);
      })
      // Admin Reply
      .addCase(submitAdminReply.fulfilled, (state, action) => {
        const reviewIndex = state.reviews.findIndex((r) => r._id === action.payload._id);
        if (reviewIndex !== -1) {
          state.reviews[reviewIndex].replies = action.payload.replies;
        }
        const repIndex = state.reportedReviews.findIndex((r) => r._id === action.payload._id);
        if (repIndex !== -1) {
          state.reportedReviews[repIndex].replies = action.payload.replies;
        }
      })
      // Fetch Reported Reviews
      .addCase(fetchReportedReviews.pending, (state) => {
        state.reportedLoading = true;
      })
      .addCase(fetchReportedReviews.fulfilled, (state, action) => {
        state.reportedLoading = false;
        state.reportedReviews = action.payload.reviews;
        state.reportedTotal = action.payload.total;
        state.reportedPage = action.payload.page;
        state.reportedPages = action.payload.pages;
      })
      .addCase(fetchReportedReviews.rejected, (state) => {
        state.reportedLoading = false;
      });
  },
});

export const { clearReviewState } = reviewSlice.actions;

export const selectReviews = (state) => state.review.reviews;
export const selectRatingDistribution = (state) => state.review.ratingDistribution;
export const selectReviewPagination = (state) => ({
  total: state.review.total,
  page: state.review.page,
  pages: state.review.pages,
});
export const selectReviewLoading = (state) => state.review.loading;
export const selectReviewActionLoading = (state) => state.review.actionLoading;

export const selectReportedReviews = (state) => state.review.reportedReviews;
export const selectReportedPagination = (state) => ({
  total: state.review.reportedTotal,
  page: state.review.reportedPage,
  pages: state.review.reportedPages,
});
export const selectReportedLoading = (state) => state.review.reportedLoading;

export default reviewSlice.reducer;
