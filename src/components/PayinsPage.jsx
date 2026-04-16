import React from 'react';
import { Sidebar } from './Sidebar';
import { MetricCard } from './MetricCard';
import { VolumeChart } from './VolumeChart';
import { PayinsTable } from './PayinsTable';
import { usePayins } from '../hooks/usePayins';
import { formatCurrency } from '../utils/paymentsUtils';
import { PAYMENTS } from '../data/payments';

export function PayinsPage() {
  const {
    method, search, sortCol, sortDir,
    metrics, paged,
    handleMethodChange, handleSearch, handleSort, setPage,
  } = usePayins(PAYMENTS);

  return (
    <div className="app-shell">
      <Sidebar />

      <main className="main-content" id="main-content" tabIndex={-1}>
        <h1 className="page-title">Dashboard</h1>

        {/* Metrics */}
        <div className="metrics-grid">
          <MetricCard
            label="Payins — $Value"
            value={formatCurrency(metrics.total)}
            subtitle={"PAYINS TOTAL"}
          />
        </div>

        {/*  Metrics and Chart   */}
        <div className="charts-grid">
          <VolumeChart byMethod={metrics.byMethod} />
          <MetricCard
            label="Payins — Pending $"
            value={formatCurrency(metrics.pendingTotal)}
            periods={['Q2 2020', 'Today', 'This week']}
          />
        </div>

        {/*  Table   */}
        <PayinsTable
          method={method}
          search={search}
          sortCol={sortCol}
          sortDir={sortDir}
          paged={paged}
          onMethodChange={handleMethodChange}
          onSearch={handleSearch}
          onSort={handleSort}
          onPageChange={setPage}
        />
      </main>
    </div>
  );
}
