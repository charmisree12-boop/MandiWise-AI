import { Trash2 } from 'lucide-react';
import type { TranslationDict } from '../i18n/translations.ts';
import type { CurrencyCode, SavedPlan } from '../types/market.ts';
import { formatMoney } from '../utils/profitCalculator.ts';

interface SavedPlansSectionProps {
  plans: SavedPlan[];
  currency: CurrencyCode;
  t: TranslationDict;
  onLoad: (plan: SavedPlan) => void;
  onDelete: (id: number) => Promise<void>;
}

export function SavedPlansSection({
  plans,
  currency,
  t,
  onLoad,
  onDelete,
}: SavedPlansSectionProps) {
  return (
    <section id="saved" className="rounded-xl border border-[#E2E6DE] bg-white overflow-hidden">
      <div className="border-b border-[#E8ECE6] px-5 py-4 sm:px-6">
        <h2 className="text-lg font-semibold text-[#142318]">{t.savedPlansTitle}</h2>
      </div>

      {plans.length === 0 ? (
        <div className="px-5 py-8 text-sm text-[#526056] sm:px-6">
          {t.savedEmpty}
        </div>
      ) : (
        <ul className="divide-y divide-[#EEF1EC]">
          {plans.map((plan) => (
            <li
              key={plan.id}
              className="flex flex-col gap-3 px-5 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-6 hover:bg-[#F8FAF7] transition-colors"
            >
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-sm font-semibold text-[#142318]">
                  <span>{plan.vegetableLabel}</span>
                  <span aria-hidden="true" className="text-[#CBD4CD]">·</span>
                  <span>{plan.location}</span>
                  <span aria-hidden="true" className="text-[#CBD4CD]">·</span>
                  <span className="font-mono tabular-nums font-medium text-[#526056]">
                    {plan.quantityKg} kg
                  </span>
                  <span aria-hidden="true" className="text-[#CBD4CD]">·</span>
                  <span className="font-normal text-[#526056]">Grade {plan.grade}</span>
                </div>
                <div className="mt-1 text-xs text-[#526056]">
                  {t.bestMarketTitle}: <span className="font-medium text-[#1F6E43]">{plan.bestMarketName}</span>{' '}
                  <span className="font-mono tabular-nums">({formatMoney(plan.bestNetProfitInr, currency)})</span>
                  <span aria-hidden="true" className="mx-1.5 text-[#CBD4CD]">·</span>
                  <span>{plan.runnerUpMarketName}</span>
                  <span aria-hidden="true" className="mx-1.5 text-[#CBD4CD]">·</span>
                  <span>{new Date(plan.createdAt).toLocaleDateString()}</span>
                </div>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => onLoad(plan)}
                  className="rounded-lg border border-[#D4DDD6] bg-white px-3 py-1.5 text-xs font-semibold text-[#142318] hover:bg-[#F0F6F2] transition-colors cursor-pointer whitespace-nowrap"
                >
                  {t.loadBtn}
                </button>
                <button
                  type="button"
                  onClick={() => void onDelete(plan.id)}
                  aria-label={`${t.deleteBtn} ${plan.vegetableLabel} ${plan.location}`}
                  className="inline-flex items-center justify-center rounded-lg border border-[#E8ECE6] p-1.5 text-[#526056] hover:border-[#FECACA] hover:bg-[#FEF2F2] hover:text-[#B91C1C] transition-colors cursor-pointer"
                >
                  <Trash2 className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
