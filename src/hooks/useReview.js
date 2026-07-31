import { useCallback } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  fetchProductReviews,
  createProductReview,
  likeReviewAsync,
  reportReviewAsync,
  deleteReviewAsync,
  submitAdminReply,
  fetchReportedReviews,
  selectReviews,
  selectRatingDistribution,
  selectReviewPagination,
  selectReviewLoading,
  selectReviewActionLoading,
  selectReportedReviews,
  selectReportedPagination,
  selectReportedLoading,
} from "../redux/slices/reviewSlice";

export const useReview = () => {
  const dispatch = useDispatch();

  const reviews = useSelector(selectReviews);
  const ratingDistribution = useSelector(selectRatingDistribution);
  const pagination = useSelector(selectReviewPagination);
  const loading = useSelector(selectReviewLoading);
  const actionLoading = useSelector(selectReviewActionLoading);

  const reportedReviews = useSelector(selectReportedReviews);
  const reportedPagination = useSelector(selectReportedPagination);
  const reportedLoading = useSelector(selectReportedLoading);

  const getReviews = useCallback(
    (productId, params = {}) => {
      return dispatch(fetchProductReviews({ productId, ...params }));
    },
    [dispatch]
  );

  const addReview = useCallback(
    (formData) => {
      return dispatch(createProductReview(formData));
    },
    [dispatch]
  );

  const likeReview = useCallback(
    (reviewId) => {
      return dispatch(likeReviewAsync(reviewId));
    },
    [dispatch]
  );

  const reportReview = useCallback(
    (reviewId) => {
      return dispatch(reportReviewAsync(reviewId));
    },
    [dispatch]
  );

  const deleteReview = useCallback(
    (reviewId) => {
      return dispatch(deleteReviewAsync(reviewId));
    },
    [dispatch]
  );

  const replyToReview = useCallback(
    (reviewId, text) => {
      return dispatch(submitAdminReply({ reviewId, text }));
    },
    [dispatch]
  );

  const getReported = useCallback(
    (params = {}) => {
      return dispatch(fetchReportedReviews(params));
    },
    [dispatch]
  );

  return {
    reviews,
    ratingDistribution,
    pagination,
    loading,
    actionLoading,
    reportedReviews,
    reportedPagination,
    reportedLoading,
    getReviews,
    addReview,
    likeReview,
    reportReview,
    deleteReview,
    replyToReview,
    getReported,
  };
};

export default useReview;
