import { useEffect, useState, Fragment } from "react";
import { useReview } from "../../hooks/useReview";
import { useDebounce } from "../../hooks/useDebounce";
import { useAuth } from "../../hooks/useAuth";
import Rating from "../ui/Rating";
import Pagination from "../ui/Pagination";
import Badge from "../ui/Badge";
import Button from "../ui/Button";
import Input from "../ui/Input";
import { ReviewSkeleton } from "../ui/Skeletons";
import EmptyState from "../ui/EmptyState";
import { formatDate } from "../../utils/formatters";
import { FiMessageSquare, FiSearch, FiCheck, FiThumbsUp, FiAlertOctagon, FiCornerDownRight, FiCamera, FiX } from "react-icons/fi";
import { motion, AnimatePresence } from "framer-motion";
import toast from "react-hot-toast";

const SORT_OPTIONS = [
  { label: "Newest", value: "newest" },
  { label: "Oldest", value: "oldest" },
  { label: "Highest Rating", value: "highest" },
  { label: "Lowest Rating", value: "lowest" },
  { label: "Most Helpful", value: "helpful" },
];

const ReviewsSection = ({ product }) => {
  const { user, isAdmin } = useAuth();
  const {
    reviews,
    ratingDistribution,
    pagination,
    loading,
    actionLoading,
    getReviews,
    addReview,
    likeReview,
    reportReview,
    replyToReview,
  } = useReview();

  const [page, setPage] = useState(1);
  const [search, setSearch] = useState("");
  const [ratingFilter, setRatingFilter] = useState("");
  const [sortBy, setSortBy] = useState("newest");

  // Form states
  const [showForm, setShowForm] = useState(false);
  const [formRating, setFormRating] = useState(5);
  const [formTitle, setFormTitle] = useState("");
  const [formComment, setFormComment] = useState("");
  const [imageFiles, setImageFiles] = useState([]);
  const [imagePreviews, setImagePreviews] = useState([]);

  // Admin Reply states
  const [replyingToId, setReplyingToId] = useState(null);
  const [replyText, setReplyText] = useState("");

  const debouncedSearch = useDebounce(search, 500);

  // Reload reviews list on parameter changes
  useEffect(() => {
    if (product?._id) {
      getReviews(product._id, {
        page,
        limit: 5,
        search: debouncedSearch,
        rating: ratingFilter,
        sortBy,
      });
    }
  }, [product?._id, page, debouncedSearch, ratingFilter, sortBy, getReviews]);

  const handleFileChange = (e) => {
    const files = Array.from(e.target.files);
    
    // Validate file sizes and types
    const validFiles = files.filter(f => f.size <= 5 * 1024 * 1024);
    if (validFiles.length !== files.length) {
      toast.error("Some files exceed the 5MB size limit.");
    }

    setImageFiles((prev) => [...prev, ...validFiles]);

    // Create local object urls for visual previews
    const previews = validFiles.map((file) => URL.createObjectURL(file));
    setImagePreviews((prev) => [...prev, ...previews]);
  };

  const removeFile = (idx) => {
    setImageFiles((prev) => prev.filter((_, i) => i !== idx));
    URL.revokeObjectURL(imagePreviews[idx]);
    setImagePreviews((prev) => prev.filter((_, i) => i !== idx));
  };

  const handleReviewSubmit = async (e) => {
    e.preventDefault();
    if (!formTitle.trim() || formComment.trim().length < 10) {
      toast.error("Review comments must be at least 10 characters long");
      return;
    }

    const formData = new FormData();
    formData.append("product", product._id);
    formData.append("rating", formRating);
    formData.append("title", formTitle);
    formData.append("comment", formComment);
    imageFiles.forEach((file) => {
      formData.append("images", file);
    });

    const result = await addReview(formData);
    if (!result.error) {
      setShowForm(false);
      setFormTitle("");
      setFormComment("");
      setImageFiles([]);
      setImagePreviews([]);
      // Reload reviews
      setPage(1);
      getReviews(product._id, { page: 1, limit: 5 });
    }
  };

  const handleAdminReplySubmit = async (reviewId) => {
    if (!replyText.trim()) return;
    const result = await replyToReview(reviewId, replyText);
    if (!result.error) {
      setReplyingToId(null);
      setReplyText("");
      // Reload list
      getReviews(product._id, { page, limit: 5, search: debouncedSearch, rating: ratingFilter, sortBy });
    }
  };

  // Calculate percentage bar fills
  const totalReviewsCount = pagination.total || 0;
  const distributionBars = [5, 4, 3, 2, 1].map((star) => {
    const count = ratingDistribution[star] || 0;
    const percent = totalReviewsCount ? Math.round((count / totalReviewsCount) * 100) : 0;
    return { star, count, percent };
  });

  return (
    <section className="border-t border-line pt-12 mt-12 space-y-8">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-2xl font-bold font-display text-ink">Reviews & Feedback</h2>
          <p className="text-sm text-muted">Hear what other customers say about this product</p>
        </div>
        {user ? (
          !showForm && (
            <Button onClick={() => setShowForm(true)} size="sm">
              Write a Review
            </Button>
          )
        ) : (
          <p className="text-xs text-muted font-semibold uppercase tracking-wider">
            Please <a href="/login" className="text-accent underline">Login</a> to write a review.
          </p>
        )}
      </div>

      {/* Review Submission Form with Media Preview */}
      <AnimatePresence>
        {showForm && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="bg-slate-50 border border-line p-5 overflow-hidden"
          >
            <div className="flex justify-between items-center pb-3 border-b border-line mb-4">
              <h3 className="font-bold text-sm uppercase text-ink">Write Your Review</h3>
              <button onClick={() => setShowForm(false)} className="p-1 hover:bg-gray-100 text-muted hover:text-ink">
                <FiX className="h-5 w-5" />
              </button>
            </div>
            
            <form onSubmit={handleReviewSubmit} className="space-y-4">
              <div className="flex items-center gap-4">
                <span className="text-xs font-bold uppercase text-muted">Your Rating:</span>
                <div className="flex gap-1.5">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      key={star}
                      type="button"
                      onClick={() => setFormRating(star)}
                      className={`text-xl transition-transform active:scale-95 ${
                        star <= formRating ? "text-amber-400" : "text-slate-200"
                      }`}
                    >
                      ★
                    </button>
                  ))}
                </div>
              </div>

              <Input
                label="Review Title"
                placeholder="Summarize your experience (e.g. Excellent fit, High quality)"
                required
                value={formTitle}
                onChange={(e) => setFormTitle(e.target.value)}
              />

              <div className="space-y-1">
                <label className="label-caps">Review Details</label>
                <textarea
                  className="w-full px-3 py-2 bg-white border border-line text-sm focus:outline-none focus:border-ink h-28 resize-none"
                  placeholder="What did you like or dislike? Write your review comment here..."
                  required
                  value={formComment}
                  onChange={(e) => setFormComment(e.target.value)}
                />
              </div>

              {/* Upload Media Section */}
              <div className="space-y-2">
                <label className="label-caps flex items-center gap-1.5">
                  <FiCamera /> Review Images (Optional)
                </label>
                <input
                  type="file"
                  multiple
                  accept="image/*"
                  onChange={handleFileChange}
                  className="hidden"
                  id="review-image-file"
                />
                <div className="flex flex-wrap gap-3 items-center">
                  <label
                    htmlFor="review-image-file"
                    className="h-16 w-16 bg-white border border-line border-dashed flex flex-col items-center justify-center text-slate-400 hover:text-ink hover:border-ink cursor-pointer transition-colors"
                  >
                    <FiCamera size={18} />
                    <span className="text-[9px] mt-1 font-semibold uppercase">Add</span>
                  </label>
                  {imagePreviews.map((src, idx) => (
                    <div key={idx} className="relative h-16 w-16 border border-line bg-white">
                      <img src={src} alt="Upload preview" className="h-full w-full object-cover" />
                      <button
                        type="button"
                        onClick={() => removeFile(idx)}
                        className="absolute -top-1.5 -right-1.5 bg-rose-600 text-white rounded-full p-0.5 shadow-sm"
                      >
                        <FiX size={10} />
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex gap-2 justify-end pt-3 border-t border-line">
                <Button type="button" variant="outline" size="sm" onClick={() => setShowForm(false)}>
                  Cancel
                </Button>
                <Button type="submit" size="sm" isLoading={actionLoading}>
                  Publish Review
                </Button>
              </div>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="grid grid-cols-1 md:grid-cols-[280px_1fr] gap-10 items-start">
        {/* Sidebar scorecard */}
        <div className="bg-white border border-line p-5 space-y-6">
          <div>
            <div className="text-4xl font-extrabold font-display text-ink">
              {(product?.averageRating || 0).toFixed(1)}
            </div>
            <Rating value={product?.averageRating || 0} showCount={false} size={16} className="mt-1" />
            <p className="text-xs text-muted mt-2">Based on {totalReviewsCount} customer review(s)</p>
          </div>

          <div className="space-y-2.5 pt-4 border-t border-line">
            {distributionBars.map(({ star, count, percent }) => (
              <div
                key={star}
                className={`flex items-center gap-2 text-xs cursor-pointer transition-colors hover:text-ink ${
                  ratingFilter === String(star) ? "text-ink font-bold" : "text-muted"
                }`}
                onClick={() => setRatingFilter(ratingFilter === String(star) ? "" : String(star))}
              >
                <span className="w-8 shrink-0">{star} ★</span>
                <div className="flex-1 h-2 bg-slate-100 rounded-full overflow-hidden border border-line">
                  <div className="h-full bg-slate-900" style={{ width: `${percent}%` }} />
                </div>
                <span className="w-8 shrink-0 text-right text-[10px]">{count}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Content list block */}
        <div className="space-y-6">
          {/* Query Filter bar */}
          <div className="flex flex-col sm:flex-row gap-3 bg-slate-50 border border-line p-3">
            <div className="relative flex-1">
              <FiSearch className="absolute left-2.5 top-2 text-muted" />
              <input
                type="text"
                placeholder="Search reviews by keyword..."
                className="w-full pl-8 pr-3 py-1 bg-white border border-line text-xs focus:outline-none focus:border-ink"
                value={search}
                onChange={(e) => {
                  setSearch(e.target.value);
                  setPage(1);
                }}
              />
            </div>
            <div className="flex gap-2 shrink-0">
              <select
                className="px-2 py-1 bg-white border border-line text-xs focus:outline-none"
                value={sortBy}
                onChange={(e) => {
                  setSortBy(e.target.value);
                  setPage(1);
                }}
              >
                {SORT_OPTIONS.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* List content */}
          {loading ? (
            <div className="space-y-4">
              <ReviewSkeleton />
              <ReviewSkeleton />
            </div>
          ) : reviews.length === 0 ? (
            <EmptyState
              title="No customer reviews found"
              message="Adjust filters or search query to find matching reviews."
              icon={FiMessageSquare}
            />
          ) : (
            <div className="space-y-6 divide-y divide-line">
              {reviews.map((review) => (
                <div key={review._id} className="pt-6 first:pt-0 space-y-3">
                  <div className="flex justify-between items-start gap-4">
                    <div className="space-y-0.5">
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="font-bold text-sm text-ink">{review.user?.name}</span>
                        {review.isVerifiedPurchase && (
                          <span className="inline-flex items-center gap-0.5 px-2 py-0.5 rounded-full text-[9px] font-bold bg-emerald-50 text-emerald-700 border border-emerald-200">
                            <FiCheck size={10} /> Verified Purchase
                          </span>
                        )}
                      </div>
                      <Rating value={review.rating} showCount={false} className="mt-1" />
                    </div>
                    <span className="text-[10px] text-muted font-semibold">
                      {formatDate(review.createdAt)}
                    </span>
                  </div>

                  <div className="space-y-2">
                    <h4 className="font-bold text-sm text-ink">{review.title}</h4>
                    <p className="text-xs text-slate-700 leading-normal whitespace-pre-wrap">{review.comment}</p>
                  </div>

                  {/* Review images preview list */}
                  {review.images && review.images.length > 0 && (
                    <div className="flex gap-2 flex-wrap pt-1">
                      {review.images.map((img, imgIdx) => (
                        <a
                          key={imgIdx}
                          href={img.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="h-16 w-16 border border-line overflow-hidden hover:opacity-90 transition-opacity"
                        >
                          <img src={img.url} alt="Review attachment" className="h-full w-full object-cover" />
                        </a>
                      ))}
                    </div>
                  )}

                  {/* Helpful vote & Flagging buttons */}
                  <div className="flex items-center gap-4 text-xs font-semibold pt-1">
                    <button
                      className="flex items-center gap-1 hover:text-ink text-slate-500 transition-colors"
                      onClick={() => dispatch(likeReviewAsync(review._id))}
                    >
                      <FiThumbsUp /> Helpful ({review.likesCount || review.likes?.length || 0})
                    </button>
                    <button
                      className="flex items-center gap-1 hover:text-rose-600 text-slate-500 transition-colors"
                      onClick={() => dispatch(reportReviewAsync(review._id))}
                    >
                      <FiAlertOctagon /> Flag Review
                    </button>

                    {/* Admin Reply trigger */}
                    {isAdmin && (
                      <button
                        className="text-xs text-accent hover:underline uppercase font-bold ml-auto"
                        onClick={() => {
                          setReplyingToId(replyingToId === review._id ? null : review._id);
                          setReplyText("");
                        }}
                      >
                        Reply Response
                      </button>
                    )}
                  </div>

                  {/* Official Admin Responses list */}
                  {review.replies && review.replies.length > 0 && (
                    <div className="bg-slate-50 border-l-2 border-slate-900 p-3 ml-4 mt-3 space-y-2.5">
                      {review.replies.map((reply, repIdx) => (
                        <div key={repIdx} className="space-y-1 text-xs">
                          <div className="flex justify-between items-center text-[10px] text-muted">
                            <span className="font-bold flex items-center gap-1 text-ink">
                              <FiCornerDownRight /> Official Store Response
                            </span>
                            <span>{formatDate(reply.createdAt)}</span>
                          </div>
                          <p className="text-slate-700 leading-normal pl-3">{reply.text}</p>
                        </div>
                      ))}
                    </div>
                  )}

                  {/* Admin Reply Form */}
                  {isAdmin && replyingToId === review._id && (
                    <div className="bg-slate-50 border border-line p-3 ml-4 mt-3 space-y-3">
                      <h5 className="font-bold text-[10px] uppercase text-ink">Respond to review</h5>
                      <textarea
                        className="w-full px-2.5 py-1.5 bg-white border border-line text-xs focus:outline-none focus:border-ink h-16 resize-none"
                        placeholder="Write your official response here..."
                        value={replyText}
                        onChange={(e) => setReplyText(e.target.value)}
                      />
                      <div className="flex justify-end gap-2">
                        <Button type="button" variant="outline" size="xs" onClick={() => setReplyingToId(null)}>
                          Cancel
                        </Button>
                        <Button type="button" size="xs" onClick={() => handleAdminReplySubmit(review._id)} isLoading={actionLoading}>
                          Submit Response
                        </Button>
                      </div>
                    </div>
                  )}
                </div>
              ))}
              
              {pagination.pages > 1 && (
                <div className="pt-6">
                  <Pagination currentPage={page} totalPages={pagination.pages} onPageChange={setPage} />
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default ReviewsSection;
