import { useState } from 'react';

/**
 * MetricCard
 * Displays a single KPI: label, period selector, formatted value, and subtitle.
 */
export function MetricCard({ label, value, subtitle, periods = ['Q2 2020', 'Today', 'This week', 'This month'] }) {
  const [period, setPeriod] = useState(periods[0]);

  return (
    <div className="metric-card" role="region" aria-label={label}>
      <div className="metric-card__header">
        <span className="metric-card__label">{label}</span>
        <select
          className="period-select"
          value={period}
          onChange={(e) => setPeriod(e.target.value)}
          aria-label={`Period for ${label}`}
        >
          {periods.map((p) => (
            <option key={p} value={p}>{p}</option>
          ))}
        </select>
      </div>
      {subtitle && <div className="metric-card__sub">{subtitle}</div>}
      <div className="metric-card__value" aria-live="polite">{value}</div>
    </div>
  );
}
