import React from 'react';
import { StatusBadge } from './StatusBadge';
import { Pagination } from './Pagination';
import { formatCurrency, formatDate, METHOD_LABELS, ALL_METHODS } from '../utils/paymentsUtils';

const COLUMNS = [
  { key: 'date',   label: 'Date' },
  { key: 'sender', label: 'Sender' },
  { key: 'amount', label: 'Amount' },
  { key: 'method', label: 'Method' },
  { key: 'item',   label: 'Item' },
  { key: 'status', label: 'Status' },
];

/**
 * PayinsTable
 * Filterable, searchable, sortable, paginated table of payin transactions.
 * Fully keyboard accessible: Tab to navigate filter buttons, Enter/Space to activate,
 * Arrow keys on table headers to sort, Tab through rows.
 */
export function PayinsTable({
  method, search, sortCol, sortDir,
  paged,
  onMethodChange, onSearch, onSort, onPageChange,
}) {
  function SortIcon({ col }) {
    if (sortCol !== col) return <span className="sort-icon" aria-hidden="true">↕</span>;
    return (
      <span className="sort-icon sort-icon--active" aria-hidden="true">
        {sortDir === 'asc' ? '↑' : '↓'}
      </span>
    );
  }

  return (
    <section className="table-card" aria-labelledby="payins-table-title">
      <div className="table-card__header">
        <h2 className="table-card__title" id="payins-table-title">Latest payins</h2>
      </div>

      {/* Method filter tabs */}
      <div
        className="filter-row"
        role="group"
        aria-label="Filter by payment method"
      >
        {ALL_METHODS.map((m) => (
          <button
            key={m}
            className={`filter-btn${method === m ? ' filter-btn--active' : ''}`}
            onClick={() => onMethodChange(m)}
            aria-pressed={method === m}
          >
            {METHOD_LABELS[m]}
          </button>
        ))}

        <div className="filter-actions">
          <label htmlFor="payin-search" className="sr-only">Search transactions</label>
          <input
            id="payin-search"
            type="search"
            className="search-input"
            placeholder="Search sender, item…"
            value={search}
            onChange={(e) => onSearch(e.target.value)}
            aria-label="Search transactions"
          />
        </div>
      </div>

      {/* Table */}
      <div style={{ overflowX: 'auto' }} tabIndex={-1}>
        <table aria-label="Payin transactions" aria-rowcount={paged.total}>
          <thead>
            <tr>
              {COLUMNS.map(({ key, label }) => (
                <th
                  key={key}
                  onClick={() => onSort(key)}
                  onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && onSort(key)}
                  tabIndex={0}
                  role="columnheader"
                  aria-sort={
                    sortCol === key
                      ? sortDir === 'asc' ? 'ascending' : 'descending'
                      : 'none'
                  }
                  style={{ textAlign: key === 'amount' ? 'right' : 'left' }}
                >
                  {label} <SortIcon col={key} />
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {paged.items.length === 0 ? (
              <tr>
                <td colSpan={6} className="table-empty">
                  No transactions found
                </td>
              </tr>
            ) : (
              paged.items.map((p, rowIdx) => (
                <tr
                  key={p.id}
                  tabIndex={0}
                  aria-rowindex={paged.start + rowIdx}
                >
                  <td className="td--date">{formatDate(p.created_at)}</td>
                  <td className="td--sender">{p.sender_name}</td>
                  <td className="td--amount">{formatCurrency(p.amount, p.currency)}</td>
                  <td className="td--method">{p.payment_method}</td>
                  <td className="td--item">{p.item_name}</td>
                  <td><StatusBadge status={p.status} /></td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      <Pagination
        page={paged.page}
        totalPages={paged.totalPages}
        onPageChange={onPageChange}
        start={paged.start}
        end={paged.end}
        total={paged.total}
      />
    </section>
  );
}
