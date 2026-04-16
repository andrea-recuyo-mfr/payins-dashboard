import React from 'react';

const STATUS_CLASSES = {
  completed: 'badge--completed',
  pending:   'badge--pending',
  refunded:  'badge--refunded',
  failed:    'badge--failed',
};

const STATUS_LABELS = {
  completed: 'Completed',
  pending:   'Pending',
  refunded:  'Refunded',
  failed:    'Failed',
};

export function StatusBadge({ status }) {
  const cls = STATUS_CLASSES[status] || 'badge--failed';
  return (
    <span className={`badge ${cls}`} aria-label={`Status: ${STATUS_LABELS[status] || status}`}>
      {STATUS_LABELS[status] || status}
    </span>
  );
}
