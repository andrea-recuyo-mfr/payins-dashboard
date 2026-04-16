import React from 'react';

/**
 * Pagination
 * Fully keyboard-accessible pagination control.
 * Renders smart ellipsis for large page counts.
 */
export function Pagination({ page, totalPages, onPageChange, start, end, total }) {
  function buildPageList() {
    if (totalPages <= 7) {
      return Array.from({ length: totalPages }, (_, i) => i + 1);
    }
    const pages = [1];
    if (page > 3) pages.push('…');
    for (let i = Math.max(2, page - 1); i <= Math.min(totalPages - 1, page + 1); i++) {
      pages.push(i);
    }
    if (page < totalPages - 2) pages.push('…');
    pages.push(totalPages);
    return pages;
  }

  return (
    <div className="pagination" role="navigation" aria-label="Table pagination">
      <span className="pagination__info" aria-live="polite" aria-atomic="true">
        Showing {start}–{end} of {total}
      </span>
      <div className="pagination__controls">
        <button
          className="page-btn"
          onClick={() => onPageChange(1)}
          disabled={page === 1}
          aria-label="First page"
        >«</button>
        <button
          className="page-btn"
          onClick={() => onPageChange(page - 1)}
          disabled={page === 1}
          aria-label="Previous page"
        >‹</button>

        {buildPageList().map((p, i) =>
          p === '…' ? (
            <span key={`ellipsis-${i}`} className="page-ellipsis" aria-hidden="true">…</span>
          ) : (
            <button
              key={p}
              className={`page-btn${p === page ? ' page-btn--active' : ''}`}
              onClick={() => onPageChange(p)}
              aria-label={`Page ${p}`}
              aria-current={p === page ? 'page' : undefined}
            >{p}</button>
          )
        )}

        <button
          className="page-btn"
          onClick={() => onPageChange(page + 1)}
          disabled={page === totalPages}
          aria-label="Next page"
        >›</button>
        <button
          className="page-btn"
          onClick={() => onPageChange(totalPages)}
          disabled={page === totalPages}
          aria-label="Last page"
        >»</button>
      </div>
    </div>
  );
}
