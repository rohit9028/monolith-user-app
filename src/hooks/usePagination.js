import { useMemo } from "react";

export const usePagination = (currentPage = 1, totalPages = 1, siblingCount = 1) => {
  return useMemo(() => {
    const totalPageNumbers = siblingCount * 2 + 5;

    if (totalPages <= totalPageNumbers) {
      return Array.from({ length: totalPages }, (_, i) => i + 1);
    }

    const leftSibling = Math.max(currentPage - siblingCount, 1);
    const rightSibling = Math.min(currentPage + siblingCount, totalPages);

    const showLeftDots = leftSibling > 2;
    const showRightDots = rightSibling < totalPages - 1;

    const pages = [1];
    if (showLeftDots) pages.push("...");

    for (let i = leftSibling === 1 ? 2 : leftSibling; i <= (rightSibling === totalPages ? totalPages - 1 : rightSibling); i++) {
      pages.push(i);
    }

    if (showRightDots) pages.push("...");
    if (totalPages > 1) pages.push(totalPages);

    return [...new Set(pages)];
  }, [currentPage, totalPages, siblingCount]);
};
