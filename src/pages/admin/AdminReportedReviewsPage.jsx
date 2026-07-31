import { useEffect, useState } from "react";
import { useReview } from "../../hooks/useReview";
import Loader from "../../components/ui/Loader";
import EmptyState from "../../components/ui/EmptyState";
import Pagination from "../../components/ui/Pagination";
import SEO from "../../components/common/SEO";
import {
  FiAlertOctagon,
  FiCornerDownRight,
  FiTrash2,
  FiMessageSquare,
  FiAlertTriangle,
  FiCheckCircle,
} from "react-icons/fi";
import { formatDate } from "../../utils/formatters";
import Button from "../../components/ui/Button";
import Rating from "../../components/ui/Rating";

const AdminReportedReviewsPage = () => {
  const {
    reportedReviews: reviews,
    reportedPagination: pagination,
    reportedLoading: loading,
    actionLoading,
    getReported,
    deleteReview,
    replyToReview,
  } = useReview();

  const [page, setPage] = useState(1);
  const [replyTextMap, setReplyTextMap] = useState({});
  const [replyingId, setReplyingId] = useState(null);

  useEffect(() => {
    getReported({ page, limit: 10 });
  }, [page, getReported]);

  const handleDelete = async (id) => {
    if (
      window.confirm(
        "Are you sure you want to delete this reported review? This action cannot be undone."
      )
    ) {
      const result = await deleteReview(id);
      if (!result.error) {
        getReported({ page, limit: 10 });
      }
    }
  };

  const handleReplySubmit = async (reviewId) => {
    const text = replyTextMap[reviewId] || "";
    if (!text.trim()) return;

    const result = await replyToReview(reviewId, text);
    if (!result.error) {
      setReplyingId(null);
      setReplyTextMap((prev) => ({ ...prev, [reviewId]: "" }));
      getReported({ page, limit: 10 });
    }
  };

  return (
    <div className="space-y-6 text-slate-100">
      <SEO title="Reported Reviews Moderation" />

      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-800 pb-5">
        <div>
          <h1 className="text-2xl font-bold font-display text-white flex items-center gap-2.5">
            <FiAlertOctagon className="text-amber-400" /> Flagged Reviews Moderation
          </h1>
          <p className="text-xs text-slate-400 mt-1">
            Review, reply, or remove customer feedback flagged as inappropriate
          </p>
        </div>
      </div>

      {loading ? (
        <div className="py-20 flex justify-center">
          <Loader />
        </div>
      ) : reviews.length === 0 ? (
        <EmptyState
          title="No reported reviews"
          message="Excellent! There are currently no comments flagged by the community."
          icon={FiCheckCircle}
        />
      ) : (
        <div className="space-y-5">
          <div className="rounded-2xl border border-slate-800 bg-slate-900/70 overflow-hidden divide-y divide-slate-800/80 shadow-2xl">
            {reviews.map((review) => (
              <div key={review._id} className="p-6 space-y-4 hover:bg-slate-800/40 transition-colors">
                <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-3 border-b border-slate-800/80 pb-3">
                  <div>
                    <span className="text-xs text-slate-400 font-medium">
                      Product SKU: <span className="font-bold font-mono text-purple-300">{review.product?.sku || "N/A"}</span>
                    </span>
                    <h3 className="font-bold text-base text-white leading-tight mt-0.5">
                      {review.product?.name || "Deleted Product"}
                    </h3>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="text-xs font-black uppercase tracking-wider text-rose-300 bg-rose-950/80 border border-rose-500/40 px-3 py-1 rounded-full shadow-sm flex items-center gap-1.5">
                      <FiAlertTriangle /> Flagged {review.reports?.length || 1} times
                    </span>
                    <button
                      onClick={() => handleDelete(review._id)}
                      className="p-2.5 bg-rose-950/40 hover:bg-rose-600 text-rose-400 hover:text-white rounded-xl border border-rose-500/30 transition-colors shadow-sm"
                      title="Delete Review"
                    >
                      <FiTrash2 size={16} />
                    </button>
                  </div>
                </div>

                {/* Flagged Review detail block */}
                <div className="bg-slate-950 border border-slate-800 p-4 rounded-xl space-y-2.5">
                  <div className="flex justify-between items-center text-xs">
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-white text-sm">{review.user?.name || "Anonymous User"}</span>
                      <span className="text-slate-400 font-mono text-xs">({review.user?.email || "N/A"})</span>
                    </div>
                    <span className="text-xs text-slate-400 font-mono">{formatDate(review.createdAt)}</span>
                  </div>

                  <Rating value={review.rating} showCount={false} className="mt-1" />
                  <h4 className="font-bold text-sm text-purple-300">{review.title}</h4>
                  <p className="text-xs text-slate-300 leading-relaxed whitespace-pre-wrap">{review.comment}</p>

                  {/* Review attachments */}
                  {review.images && review.images.length > 0 && (
                    <div className="flex gap-2 flex-wrap pt-2 border-t border-slate-800/80 mt-2">
                      {review.images.map((img, imgIdx) => (
                        <a
                          key={imgIdx}
                          href={img.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="h-14 w-14 border border-slate-700 rounded-lg overflow-hidden bg-slate-900 hover:opacity-90 transition-opacity"
                        >
                          <img src={img.url} alt="Review attachment" className="h-full w-full object-cover" />
                        </a>
                      ))}
                    </div>
                  )}
                </div>

                {/* Official Store Replies */}
                {review.replies && review.replies.length > 0 && (
                  <div className="pl-4 border-l-2 border-purple-500 space-y-2 pt-1">
                    {review.replies.map((reply, idx) => (
                      <div key={idx} className="bg-purple-950/30 border border-purple-500/20 p-3 rounded-xl text-xs space-y-1">
                        <div className="flex justify-between text-[11px] text-purple-300 font-bold">
                          <span className="flex items-center gap-1.5 text-white">
                            <FiCornerDownRight className="text-purple-400" /> Official Store Response
                          </span>
                          <span className="font-mono text-slate-400">{formatDate(reply.createdAt)}</span>
                        </div>
                        <p className="text-slate-200 leading-relaxed pl-4">{reply.text}</p>
                      </div>
                    ))}
                  </div>
                )}

                {/* Reply Form */}
                <div className="pt-2">
                  {replyingId === review._id ? (
                    <div className="space-y-3 max-w-xl bg-slate-950 border border-purple-500/30 p-4 rounded-xl">
                      <textarea
                        className="w-full bg-[#1c182b] border border-purple-500/30 text-white rounded-lg p-3 text-xs focus:outline-none focus:border-purple-500 h-20 resize-none placeholder-slate-500"
                        placeholder="Write your official response reply here..."
                        value={replyTextMap[review._id] || ""}
                        onChange={(e) =>
                          setReplyTextMap((prev) => ({ ...prev, [review._id]: e.target.value }))
                        }
                      />
                      <div className="flex gap-2 justify-end">
                        <button
                          type="button"
                          onClick={() => setReplyingId(null)}
                          className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-slate-300 font-semibold rounded-lg text-xs transition"
                        >
                          Cancel
                        </button>
                        <button
                          type="button"
                          onClick={() => handleReplySubmit(review._id)}
                          disabled={actionLoading}
                          className="px-4 py-2 bg-purple-600 hover:bg-purple-500 text-white font-bold rounded-lg text-xs transition shadow-lg shadow-purple-600/30"
                        >
                          {actionLoading ? "Sending..." : "Send Official Reply"}
                        </button>
                      </div>
                    </div>
                  ) : (
                    <button
                      onClick={() => setReplyingId(review._id)}
                      className="text-xs text-purple-400 hover:text-purple-300 flex items-center gap-1.5 font-bold uppercase tracking-wider transition"
                    >
                      <FiMessageSquare /> Add Official Store Response
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>

          {pagination.pages > 1 && (
            <div className="pt-4 flex justify-center">
              <Pagination currentPage={page} totalPages={pagination.pages} onPageChange={setPage} />
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default AdminReportedReviewsPage;
