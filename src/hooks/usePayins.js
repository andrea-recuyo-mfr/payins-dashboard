/**
 * hooks/usePayins.js
 *
 * Encapsulates all filter/sort/paginate state for the Payins table.
 * Keeps the component thin — all business logic lives here and is testable
 * without rendering.
 */
import { useState, useMemo, useCallback } from 'react';
import { filterPayments, sortPayments, paginate, computeMetrics } from '../utils/paymentsUtils';

const PER_PAGE = 10;

export function usePayins(allPayments) {
  const [method, setMethod] = useState('All');
  const [search, setSearch] = useState('');
  const [sortCol, setSortCol] = useState('date');
  const [sortDir, setSortDir] = useState('desc');
  const [page, setPage] = useState(1);

  const metrics = useMemo(() => computeMetrics(allPayments), [allPayments]);

  const filtered = useMemo(
    () => filterPayments(allPayments, method, search),
    [allPayments, method, search]
  );

  const sorted = useMemo(
    () => sortPayments(filtered, sortCol, sortDir),
    [filtered, sortCol, sortDir]
  );

  const paged = useMemo(
    () => paginate(sorted, page, PER_PAGE),
    [sorted, page]
  );

  const handleMethodChange = useCallback((m) => {
    setMethod(m);
    setPage(1);
  }, []);

  const handleSearch = useCallback((s) => {
    setSearch(s);
    setPage(1);
  }, []);

  const handleSort = useCallback((col) => {
    setSortCol((prev) => {
      if (prev === col) {
        setSortDir((d) => (d === 'asc' ? 'desc' : 'asc'));
        return col;
      }
      setSortDir('desc');
      return col;
    });
    setPage(1);
  }, []);

  return {
    // state
    method,
    search,
    sortCol,
    sortDir,
    // derived
    metrics,
    paged,
    // actions
    handleMethodChange,
    handleSearch,
    handleSort,
    setPage,
  };
}
