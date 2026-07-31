import { FiChevronLeft, FiChevronRight } from "react-icons/fi";
import { usePagination } from "../../hooks/usePagination";

const Pagination = ({ currentPage, totalPages, onPageChange }) => {
  const pages = usePagination(currentPage, totalPages);

  if (totalPages <= 1) return null;

  const btnBase = {
    height: "40px",
    width: "40px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    borderRadius: "10px",
    border: "1px solid rgba(255,255,255,0.1)",
    background: "rgba(255,255,255,0.04)",
    color: "rgba(255,255,255,0.65)",
    transition: "all 0.2s",
    fontSize: "14px",
    fontWeight: 500,
    cursor: "pointer",
  };

  const btnActive = {
    ...btnBase,
    background: "linear-gradient(135deg, #8b5cf6, #6d28d9)",
    border: "1px solid rgba(139,92,246,0.5)",
    color: "#fff",
    boxShadow: "0 0 16px rgba(139,92,246,0.35)",
  };

  return (
    <nav aria-label="Pagination" className="flex items-center justify-center gap-2 mt-10">
      <button
        onClick={() => onPageChange(currentPage - 1)}
        disabled={currentPage === 1}
        aria-label="Previous page"
        style={{ ...btnBase, opacity: currentPage === 1 ? 0.3 : 1, cursor: currentPage === 1 ? "not-allowed" : "pointer" }}
        onMouseEnter={(e) => { if (currentPage !== 1) { e.currentTarget.style.border = "1px solid rgba(139,92,246,0.4)"; e.currentTarget.style.color = "#a78bfa"; } }}
        onMouseLeave={(e) => { e.currentTarget.style.border = "1px solid rgba(255,255,255,0.1)"; e.currentTarget.style.color = "rgba(255,255,255,0.65)"; }}
      >
        <FiChevronLeft size={16} />
      </button>

      {pages.map((page, idx) =>
        page === "..." ? (
          <span key={`dots-${idx}`} className="px-2" style={{ color: "rgba(255,255,255,0.3)" }}>
            …
          </span>
        ) : (
          <button
            key={page}
            onClick={() => onPageChange(page)}
            aria-current={page === currentPage ? "page" : undefined}
            style={page === currentPage ? btnActive : btnBase}
            onMouseEnter={(e) => { if (page !== currentPage) { e.currentTarget.style.border = "1px solid rgba(139,92,246,0.4)"; e.currentTarget.style.color = "#a78bfa"; } }}
            onMouseLeave={(e) => { if (page !== currentPage) { e.currentTarget.style.border = "1px solid rgba(255,255,255,0.1)"; e.currentTarget.style.color = "rgba(255,255,255,0.65)"; } }}
          >
            {page}
          </button>
        )
      )}

      <button
        onClick={() => onPageChange(currentPage + 1)}
        disabled={currentPage === totalPages}
        aria-label="Next page"
        style={{ ...btnBase, opacity: currentPage === totalPages ? 0.3 : 1, cursor: currentPage === totalPages ? "not-allowed" : "pointer" }}
        onMouseEnter={(e) => { if (currentPage !== totalPages) { e.currentTarget.style.border = "1px solid rgba(139,92,246,0.4)"; e.currentTarget.style.color = "#a78bfa"; } }}
        onMouseLeave={(e) => { e.currentTarget.style.border = "1px solid rgba(255,255,255,0.1)"; e.currentTarget.style.color = "rgba(255,255,255,0.65)"; }}
      >
        <FiChevronRight size={16} />
      </button>
    </nav>
  );
};

export default Pagination;
