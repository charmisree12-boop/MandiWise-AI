import { useEffect, useRef } from 'react';
import {
  CategoryScale,
  Chart,
  Filler,
  Legend,
  LinearScale,
  LineController,
  LineElement,
  PointElement,
  Tooltip,
} from 'chart.js';
import type { CurrencyCode, MarketProfitResult } from '../types/market.ts';
import { convertFromInr, formatMoney } from '../utils/profitCalculator.ts';
import { CURRENCY_MAP } from '../data/catalog.ts';

Chart.register(
  LineController,
  LineElement,
  PointElement,
  CategoryScale,
  LinearScale,
  Filler,
  Tooltip,
  Legend
);

interface PriceTrendChartProps {
  bestMarket: MarketProfitResult;
  runnerUpMarket: MarketProfitResult;
  currency: CurrencyCode;
  title: string;
}

export function PriceTrendChart({
  bestMarket,
  runnerUpMarket,
  currency,
  title,
}: PriceTrendChartProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const chartRef = useRef<Chart<'line'> | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    if (chartRef.current) {
      chartRef.current.destroy();
    }

    const cur = CURRENCY_MAP[currency] ?? CURRENCY_MAP.INR;
    const labels = bestMarket.forecastSeries.map((pt) =>
      pt.dayOffset === 0 ? 'Today' : `+${pt.dayOffset}d`
    );
    const toVal = (inr: number) => Number(convertFromInr(inr, currency).toFixed(cur.decimals));

    chartRef.current = new Chart(canvas, {
      type: 'line',
      data: {
        labels,
        datasets: [
          {
            label: `${bestMarket.marketName} (High)`,
            data: bestMarket.forecastSeries.map((p) => toVal(p.highPriceInrPerKg)),
            borderColor: 'rgba(31, 110, 67, 0.25)',
            backgroundColor: 'rgba(31, 110, 67, 0.08)',
            borderDash: [4, 4],
            pointRadius: 0,
            tension: 0.3,
            fill: '+1',
          },
          {
            label: `${bestMarket.marketName} (Low)`,
            data: bestMarket.forecastSeries.map((p) => toVal(p.lowPriceInrPerKg)),
            borderColor: 'rgba(31, 110, 67, 0.25)',
            backgroundColor: 'rgba(31, 110, 67, 0.08)',
            borderDash: [4, 4],
            pointRadius: 0,
            tension: 0.3,
            fill: false,
          },
          {
            label: bestMarket.marketName,
            data: bestMarket.forecastSeries.map((p) => toVal(p.expectedPriceInrPerKg)),
            borderColor: '#1F6E43',
            backgroundColor: '#1F6E43',
            borderWidth: 2.5,
            pointRadius: 3.5,
            tension: 0.3,
            fill: false,
          },
          {
            label: runnerUpMarket.marketName,
            data: runnerUpMarket.forecastSeries.map((p) => toVal(p.expectedPriceInrPerKg)),
            borderColor: '#2C6E7F',
            backgroundColor: '#2C6E7F',
            borderWidth: 2,
            pointRadius: 3,
            tension: 0.3,
            fill: false,
          },
        ],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        interaction: { mode: 'index', intersect: false },
        plugins: {
          legend: {
            position: 'bottom',
            labels: {
              boxWidth: 12,
              font: { family: 'DM Sans, sans-serif', size: 11 },
              color: '#526056',
              filter: (item) => !item.text.includes('(High)') && !item.text.includes('(Low)'),
            },
          },
          tooltip: {
            backgroundColor: '#142318',
            titleFont: { family: 'Plus Jakarta Sans, sans-serif', size: 12 },
            bodyFont: { family: 'JetBrains Mono, monospace', size: 12 },
            padding: 10,
            callbacks: {
              label: (ctx) => {
                const idx = ctx.dataIndex;
                if (ctx.datasetIndex === 2) {
                  const pt = bestMarket.forecastSeries[idx];
                  return `${bestMarket.marketName}: ${formatMoney(pt.expectedPriceInrPerKg, currency)}/kg`;
                }
                if (ctx.datasetIndex === 3) {
                  const pt = runnerUpMarket.forecastSeries[idx];
                  return `${runnerUpMarket.marketName}: ${formatMoney(pt.expectedPriceInrPerKg, currency)}/kg`;
                }
                if (ctx.datasetIndex === 0) {
                  const pt = bestMarket.forecastSeries[idx];
                  return `Range: ${formatMoney(pt.lowPriceInrPerKg, currency)} – ${formatMoney(pt.highPriceInrPerKg, currency)}/kg`;
                }
                return '';
              },
            },
          },
        },
        scales: {
          x: {
            grid: { display: false },
            ticks: { color: '#526056', font: { family: 'JetBrains Mono, monospace', size: 11 } },
          },
          y: {
            grid: { color: '#E8ECE6' },
            ticks: {
              color: '#526056',
              font: { family: 'JetBrains Mono, monospace', size: 11 },
              callback: (val) => `${cur.symbol}${val}`,
            },
          },
        },
      },
    });

    return () => {
      if (chartRef.current) {
        chartRef.current.destroy();
        chartRef.current = null;
      }
    };
  }, [bestMarket, runnerUpMarket, currency]);

  return (
    <div className="rounded-xl border border-[#E2E6DE] bg-white p-5">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
        <h3 className="text-base font-semibold text-[#142318]">{title}</h3>
        <span className="text-xs text-[#526056] font-mono tabular-nums">
          {bestMarket.uncertaintyLevel} · ±{Math.round(bestMarket.uncertaintySpreadPct / 2)}%
        </span>
      </div>
      <div className="relative h-[260px] w-full" data-testid="price-chart-container">
        <canvas ref={canvasRef} aria-label={title} role="img" />
      </div>
    </div>
  );
}
