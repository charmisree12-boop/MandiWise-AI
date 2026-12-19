import { useState } from 'react';
import { CURRENCY_MAP } from '../data/catalog.ts';
import type { TranslationDict } from '../i18n/translations.ts';
import type { CurrencyCode, MarketProfitResult } from '../types/market.ts';
import { convertFromInr, convertToInr, formatMoney, formatUnitPrice } from '../utils/profitCalculator.ts';

interface MarketTableProps {
  markets: MarketProfitResult[];
  currency: CurrencyCode;
  t: TranslationDict;
  selectedMarketName: string;
  onSelectMarket: (name: string) => void;
  onSaveOverride: (marketName: string, priceInrPerKg: number) => Promise<void>;
  onResetOverride: (marketName: string) => Promise<void>;
}

export function MarketTable({
  markets,
  currency,
  t,
  selectedMarketName,
  onSelectMarket,
  onSaveOverride,
  onResetOverride,
}: MarketTableProps) {
  const [editingMarket, setEditingMarket] = useState<string | null>(null);
  const [draftPrice, setDraftPrice] = useState('');
  const [saving, setSaving] = useState(false);

  const cur = CURRENCY_MAP[currency] ?? CURRENCY_MAP.INR;

  const startEdit = (m: MarketProfitResult) => {
    setEditingMarket(m.marketName);
    const converted = convertFromInr(m.todayBasePriceInrPerKg, currency);
    setDraftPrice(converted.toFixed(cur.decimals === 0 ? 1 : 2));
  };

  const commitEdit = async (marketName: string) => {
    const val = Number.parseFloat(draftPrice);
    if (!Number.isFinite(val) || val <= 0) return;
    setSaving(true);
    try {
      const priceInr = convertToInr(val, currency);
      await onSaveOverride(marketName, priceInr);
      setEditingMarket(null);
    } finally {
      setSaving(false);
    }
  };

  return (
    <section id="markets" className="rounded-xl border border-[#E2E6DE] bg-white overflow-hidden">
      <div className="border-b border-[#E8ECE6] px-5 py-4 sm:px-6">
        <h2 className="text-lg font-semibold text-[#142318]">{t.marketTableTitle}</h2>
        <p className="mt-1 text-xs text-[#526056]">{t.marketTableHint}</p>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-[#E8ECE6] bg-[#F8FAF7] text-xs font-semibold text-[#526056]">
              <th className="px-4 py-3 text-left whitespace-nowrap">{t.colMarket}</th>
              <th className="px-4 py-3 text-right whitespace-nowrap">{t.colDistance}</th>
              <th className="px-4 py-3 text-right whitespace-nowrap">{t.colTodayPrice}</th>
              <th className="px-4 py-3 text-right whitespace-nowrap">{t.col3DayPrice}</th>
              <th className="px-4 py-3 text-right whitespace-nowrap">{t.col7DayPrice}</th>
              <th className="px-4 py-3 text-right whitespace-nowrap">{t.colCosts}</th>
              <th className="px-4 py-3 text-right whitespace-nowrap">{t.colSpoilage}</th>
              <th className="px-4 py-3 text-right whitespace-nowrap">{t.colNetProfit}</th>
              <th className="px-4 py-3 text-left whitespace-nowrap">{t.colSource}</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#EEF1EC]">
            {markets.map((m) => {
              const isSelected = m.marketName === selectedMarketName;
              const isEditing = editingMarket === m.marketName;
              const rankText =
                m.rank === 1 ? '#1' : m.rank === 2 ? '#2' : `#${m.rank}`;

              return (
                <tr
                  key={m.marketName}
                  onClick={() => onSelectMarket(m.marketName)}
                  className={`transition-colors cursor-pointer ${
                    isSelected ? 'bg-[#F0F6F2]' : 'hover:bg-[#F8FAF7]'
                  }`}
                >
                  <td className="px-4 py-3.5 align-middle">
                    <div className="flex items-center gap-2">
                      <span
                        className={`font-mono text-xs font-semibold tabular-nums ${
                          m.rank === 1
                            ? 'text-[#1F6E43]'
                            : m.rank === 2
                              ? 'text-[#2C6E7F]'
                              : 'text-[#6B786E]'
                        }`}
                      >
                        {rankText}
                      </span>
                      <div>
                        <div className="font-semibold text-[#142318] whitespace-nowrap">
                          {m.marketName}
                        </div>
                        <div className="text-xs text-[#526056]">
                          {m.region} · {m.uncertaintyLevel} risk
                        </div>
                      </div>
                    </div>
                  </td>

                  <td className="px-4 py-3.5 text-right font-mono tabular-nums text-[#344439] whitespace-nowrap">
                    {m.distanceKm} km
                  </td>

                  <td
                    className="px-4 py-3.5 text-right font-mono tabular-nums text-[#142318] whitespace-nowrap"
                    onClick={(e) => e.stopPropagation()}
                  >
                    {isEditing ? (
                      <div className="inline-flex items-center gap-1.5">
                        <input
                          type="number"
                          step="any"
                          min="0.1"
                          aria-label={`Local quote price for ${m.marketName}`}
                          value={draftPrice}
                          onChange={(e) => setDraftPrice(e.target.value)}
                          className="w-20 rounded border border-[#1F6E43] px-2 py-1 text-right text-xs font-mono text-[#142318] focus:outline-none"
                          autoFocus
                        />
                        <button
                          type="button"
                          disabled={saving}
                          onClick={() => void commitEdit(m.marketName)}
                          className="rounded bg-[#1F6E43] px-2 py-1 text-xs font-semibold text-white hover:bg-[#185735] cursor-pointer"
                        >
                          {t.saveQuoteBtn}
                        </button>
                        <button
                          type="button"
                          onClick={() => setEditingMarket(null)}
                          className="rounded border border-[#D4DDD6] px-2 py-1 text-xs text-[#526056] hover:text-[#142318] cursor-pointer"
                        >
                          {t.cancelBtn}
                        </button>
                      </div>
                    ) : (
                      <span>{formatUnitPrice(m.todayBasePriceInrPerKg, currency)}/kg</span>
                    )}
                  </td>

                  <td className="px-4 py-3.5 text-right font-mono tabular-nums text-[#526056] whitespace-nowrap">
                    {formatUnitPrice(m.forecast3DayInrPerKg, currency)}/kg
                  </td>

                  <td className="px-4 py-3.5 text-right font-mono tabular-nums text-[#526056] whitespace-nowrap">
                    {formatUnitPrice(m.forecast7DayInrPerKg, currency)}/kg
                  </td>

                  <td className="px-4 py-3.5 text-right font-mono tabular-nums text-[#526056] whitespace-nowrap">
                    {formatMoney(m.totalCostsInr, currency)}
                  </td>

                  <td className="px-4 py-3.5 text-right font-mono tabular-nums whitespace-nowrap">
                    <span className={m.spoilageRate >= 0.25 ? 'text-[#B91C1C]' : 'text-[#526056]'}>
                      {(m.spoilageRate * 100).toFixed(1)}%
                    </span>
                  </td>

                  <td className="px-4 py-3.5 text-right font-mono font-semibold tabular-nums whitespace-nowrap">
                    <span className={m.netProfitInr < 0 ? 'text-[#B91C1C]' : m.rank === 1 ? 'text-[#1F6E43]' : 'text-[#142318]'}>
                      {formatMoney(m.netProfitInr, currency)}
                    </span>
                  </td>

                  <td
                    className="px-4 py-3.5 whitespace-nowrap"
                    onClick={(e) => e.stopPropagation()}
                  >
                    <div className="flex items-center gap-2 text-xs">
                      <span
                        className={
                          m.priceSource === 'farmer_override'
                            ? 'font-semibold text-[#1F6E43]'
                            : 'text-[#526056]'
                        }
                      >
                        {m.priceSource === 'farmer_override' ? t.sourceFarmer : t.sourceSimulated}
                      </span>
                      <span aria-hidden="true" className="text-[#CBD4CD]">·</span>
                      {!isEditing && (
                        <button
                          type="button"
                          onClick={() => startEdit(m)}
                          className="font-medium text-[#1F6E43] hover:underline cursor-pointer"
                        >
                          {t.editPriceBtn}
                        </button>
                      )}
                      {m.priceSource === 'farmer_override' && !isEditing && (
                        <button
                          type="button"
                          onClick={() => void onResetOverride(m.marketName)}
                          className="text-[#526056] hover:text-[#B91C1C] hover:underline cursor-pointer"
                        >
                          {t.resetPriceBtn}
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </section>
  );
}
