import { useEffect, useRef } from 'react';
import {
  BarController,
  BarElement,
  CategoryScale,
  Chart,
  LinearScale,
  Tooltip,
} from 'chart.js';
import type { CurrencyCode, MarketProfitResult } from '../types/market.ts';
import { convertFromInr, formatMoney } from '../utils/profitCalculator.ts';
import { CURRENCY_MAP } from '../data/catalog.ts';

Chart.register(BarController, BarElement, CategoryScale, LinearScale, Tooltip);

interface ProfitChartProps {
  markets: MarketProfitResult[];
  currency: CurrencyCode;
  title: string;
  bestLabel: string;
  runnerUpLabel: string;
  netProfitLabel: string;
}

export function ProfitChart({
  markets,
  currency,
  title,
  bestLabel,
  runnerUpLabel,
  netProfitLabel,
}: ProfitChartProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const chartRef = useRef<Chart<'bar'> | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    if (chartRef.current) {
      chartRef.current.destroy();
    }

    const cur = CURRENCY_MAP[currency] ?? CURRENCY_MAP.INR;
    const labels = markets.map((m) =>
      m.marketName
        .replace(/\s*(Wholesale|Market|Terminal|Agricultural|Direct)\s*/gi, ' ')
        .replace(/\s+/g, ' ')
        .trim()
    );
    const data = markets.map((m) => Number(convertFromInr(m.netProfitInr, currency).toFixed(cur.decimals)));
    const colors = markets.map((m) => {
      if (m.netProfitInr < 0) return '#B91C1C';
      if (m.rank === 1) return '#1F6E43';
      if (m.rank === 2) return '#2C6E7F';
      return '#95A399';
    });

    chartRef.current = new Chart(canvas, {
      type: 'bar',
      data: {
        labels,
        datasets: [
          {
            label: netProfitLabel,
            data,
            backgroundColor: colors,
            borderRadius: 6,
            maxBarThickness: 56,
          },
        ],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: { display: false },
          tooltip: {
            backgroundColor: '#142318',
            titleFont: { family: 'Plus Jakarta Sans, sans-serif', size: 12, weight: 'bold' },
            bodyFont: { family: 'JetBrains Mono, monospace', size: 12 },
            padding: 10,
            callbacks: {
              title: (items) => {
                const idx = items[0]?.dataIndex ?? 0;
                const m = markets[idx];
                if (!m) return '';
                const rankTag = m.rank === 1 ? ` · ${bestLabel}` : m.rank === 2 ? ` · ${runnerUpLabel}` : '';
                return `${m.marketName}${rankTag}`;
              },
              label: (item) => {
                const m = markets[item.dataIndex];
                if (!m) return '';
                return `${netProfitLabel}: ${formatMoney(m.netProfitInr, currency)}`;
              },
              afterLabel: (item) => {
                const m = markets[item.dataIndex];
                if (!m) return '';
                return [
                  `Distance: ${m.distanceKm} km`,
                  `Costs: ${formatMoney(m.totalCostsInr, currency)}`,
                  `Spoilage: ${(m.spoilageRate * 100).toFixed(1)}%`,
                ];
              },
            },
          },
        },
        scales: {
          x: {
            grid: { display: false },
            ticks: {
              color: '#526056',
              font: { family: 'DM Sans, sans-serif', size: 11 },
            },
          },
          y: {
            grid: { color: '#E8ECE6' },
            ticks: {
              color: '#526056',
              font: { family: 'JetBrains Mono, monospace', size: 11 },
              callback: (val) => `${cur.symbol}${Number(val).toLocaleString('en-US')}`,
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
  }, [markets, currency, bestLabel, runnerUpLabel, netProfitLabel]);

  return (
    <div className="rounded-xl border border-[#E2E6DE] bg-white p-5">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
        <h3 className="text-base font-semibold text-[#142318]">{title}</h3>
        <div className="flex items-center gap-3 text-xs text-[#526056]">
          <span className="inline-flex items-center gap-1.5">
            <span className="inline-block h-2.5 w-2.5 rounded-sm bg-[#1F6E43]" aria-hidden="true" />
            {bestLabel}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="inline-block h-2.5 w-2.5 rounded-sm bg-[#2C6E7F]" aria-hidden="true" />
            {runnerUpLabel}
          </span>
        </div>
      </div>
      <div className="relative h-[260px] w-full" data-testid="profit-chart-container">
        <canvas ref={canvasRef} aria-label={title} role="img" />
      </div>
    </div>
  );
}
