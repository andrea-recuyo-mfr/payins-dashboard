import { useEffect, useRef } from 'react';
import { formatCurrency } from '../utils/paymentsUtils';

const METHOD_COLORS = {
  'Credit Card':    '#185FA5',
  'NPP':            '#1D9E75',
  'BPAY':           '#D85A30',
  'Direct Debit':   '#D4537E',
  'Wallet Transfer':'#BA7517',
  'Wire Transfer':  '#534AB7',
};

/**
 * VolumeChart
 * Bar chart showing total payin volume per payment method.
 * Uses Chart.js loaded via CDN (window.Chart).
 */
export function VolumeChart({ byMethod }) {
  const canvasRef = useRef(null);
  const chartRef  = useRef(null);

  useEffect(() => {
    if (!window.Chart || !canvasRef.current) return;

    const labels  = Object.keys(byMethod);
    const data    = labels.map((m) => Math.round(byMethod[m] / 100)); // cents → dollars
    const colors  = labels.map((m) => METHOD_COLORS[m] || '#888');

    if (chartRef.current) chartRef.current.destroy();

    chartRef.current = new window.Chart(canvasRef.current, {
      type: 'bar',
      data: {
        labels: labels.map((m) => m.split(' ')[0]),
        datasets: [{
          data,
          backgroundColor: colors,
          borderRadius: 4,
          borderWidth: 0,
        }],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: { display: false },
          tooltip: {
            callbacks: {
              label: (ctx) => formatCurrency(ctx.raw * 100),
            },
          },
        },
        scales: {
          x: {
            grid: { display: false },
            ticks: { font: { size: 10 }, color: '#888' },
          },
          y: {
            grid: { color: 'rgba(128,128,128,.1)' },
            ticks: {
              font: { size: 10 },
              color: '#888',
              callback: (v) => '$' + (v >= 1000 ? Math.round(v / 1000) + 'k' : v),
            },
          },
        },
      },
    });

    return () => chartRef.current?.destroy();
  }, [byMethod]);

  const methods = Object.keys(byMethod);

  return (
    <div className="chart-card">
      <div className="chart-card__header">
        <span className="chart-card__title">Payins — Volume</span>
        <select className="period-select" aria-label="Period for volume chart">
          <option>Q2 2020</option>
          <option>This month</option>
          <option>Today</option>
        </select>
      </div>

      <div style={{ position: 'relative', height: 130 }}>
        <canvas
          ref={canvasRef}
          role="img"
          aria-label="Bar chart of payin volume by payment method"
        >
          {methods.map((m) => `${m}: ${formatCurrency(byMethod[m])}`).join(', ')}
        </canvas>
      </div>

      <div className="chart-legend" aria-hidden="true">
        {methods.map((m) => (
          <span key={m} className="chart-legend__item">
            <span className="chart-legend__dot" style={{ background: METHOD_COLORS[m] }} />
            {m}
          </span>
        ))}
      </div>
    </div>
  );
}
