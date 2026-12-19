import { useEffect } from 'react';
import { PanelLeftClose, PanelLeftOpen, PanelRightClose, PanelRightOpen } from 'lucide-react';
import type { TranslationDict } from '../i18n/translations.ts';
import type {
  CurrencyCode,
  FarmerInput,
  LanguageCode,
  MarketComparisonResponse,
} from '../types/market.ts';
import { formatMoney, formatUnitPrice } from '../utils/profitCalculator.ts';
import { FarmerInputPanel } from './FarmerInputPanel.tsx';

interface CropInputsSidebarProps {
  open: boolean;
  onToggle: () => void;
  onClose: () => void;
  dir: 'ltr' | 'rtl';
  input: FarmerInput;
  comparison: MarketComparisonResponse;
  language: LanguageCode;
  currency: CurrencyCode;
  t: TranslationDict;
  validationError: string | null;
  loading: boolean;
  onChange: (next: FarmerInput) => void;
  onSubmit: () => void;
}

export function CropInputsSidebar({
  open,
  onToggle,
  onClose,
  dir,
  input,
  comparison,
  language,
  currency,
  t,
  validationError,
  loading,
  onChange,
  onSubmit,
}: CropInputsSidebarProps) {
  const isRtl = dir === 'rtl';

  // Close on Escape key
  useEffect(() => {
    if (!open) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [open, onClose]);

  // Lock background scroll while drawer is open
  useEffect(() => {
    if (!open) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [open]);

  const OpenIcon = isRtl ? PanelRightOpen : PanelLeftOpen;
  const CloseIcon = isRtl ? PanelRightClose : PanelLeftClose;
  const vegDisplay = t.vegNames[input.vegetableId] ?? comparison.vegetableLabel;

  return (
    <>
      {/* Persistent toggle button anchored cleanly in the side edge margin on all viewports */}
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={open}
        aria-controls="crop-inputs-sidebar"
        aria-label={open ? 'Close crop inputs sidebar' : 'Open crop inputs sidebar'}
        className={`fixed top-1/2 -translate-y-1/2 z-40 inline-flex flex-col items-center gap-1.5 rounded-lg border border-[#185735] bg-[#1F6E43] px-1.5 py-2.5 text-[11px] font-semibold text-white shadow-lg transition-all hover:bg-[#185735] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1F6E43] focus-visible:ring-offset-2 cursor-pointer md:gap-2 md:px-2 md:py-3.5 md:text-xs ${
          isRtl
            ? 'right-0 rounded-r-none border-r-0'
            : 'left-0 rounded-l-none border-l-0'
        } ${open ? 'pointer-events-none opacity-0' : 'opacity-100'}`}
      >
        <OpenIcon className="h-3.5 w-3.5 md:h-4 md:w-4 shrink-0" aria-hidden="true" />
        <span className={`whitespace-nowrap [writing-mode:vertical-rl] ${isRtl ? '' : 'rotate-180'}`}>
          Crop Inputs
        </span>
      </button>

      {/* Backdrop overlay when open */}
      <div
        aria-hidden="true"
        onClick={onClose}
        className={`fixed inset-0 z-40 bg-[#142318]/30 transition-opacity duration-200 ${
          open ? 'opacity-100' : 'pointer-events-none opacity-0'
        }`}
      />

      {/* Slide-over sidebar containing all farmer inputs for the whole crop */}
      <aside
        id="crop-inputs-sidebar"
        role="dialog"
        aria-modal="true"
        aria-label={t.formTitle}
        aria-hidden={!open}
        inert={!open}
        className={`fixed inset-y-0 z-50 flex w-[400px] max-w-[92vw] flex-col border-[#E2E6DE] bg-white shadow-2xl transition-transform duration-200 ease-out ${
          isRtl
            ? `right-0 border-l ${open ? 'translate-x-0' : 'translate-x-full'}`
            : `left-0 border-r ${open ? 'translate-x-0' : '-translate-x-full'}`
        }`}
      >
        {/* Sticky Sidebar Header */}
        <div className="flex items-center justify-between gap-3 border-b border-[#E2E6DE] bg-white px-4 py-3.5 shrink-0">
          <div className="min-w-0">
            <h2 className="truncate font-display text-base font-bold text-[#142318]">
              {t.formTitle}
            </h2>
            <p className="truncate text-xs text-[#526056]">
              {vegDisplay} · {comparison.bestMarket.quantityKg} kg · Grade {input.grade}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close crop inputs sidebar"
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#D4DDD6] bg-[#F6F8F5] text-[#142318] transition-colors hover:bg-[#EAF0EB] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1F6E43] cursor-pointer"
          >
            <CloseIcon className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        {/* Live whole-crop net profit snapshot */}
        <div className="border-b border-[#E2E6DE] bg-[#F2F8F4] px-4 py-3 shrink-0">
          <div className="flex items-baseline justify-between gap-2">
            <span className="truncate text-xs font-semibold text-[#1F6E43]">
              {t.bestMarketTitle}: {comparison.bestMarket.marketName}
            </span>
            <span className="shrink-0 font-mono text-sm font-bold tabular-nums text-[#1F6E43]">
              {formatMoney(comparison.bestMarket.netProfitInr, currency)}
            </span>
          </div>
          <div className="mt-0.5 flex items-center justify-between gap-2 text-[11px] text-[#3D5244] font-mono tabular-nums">
            <span className="truncate">{input.location || '—'}</span>
            <span className="shrink-0">
              {formatUnitPrice(comparison.bestMarket.profitPerKgInr, currency)}/kg · {comparison.bestMarket.distanceKm} km
            </span>
          </div>
        </div>

        {/* Scrollable farmer inputs for the whole crop */}
        <div className="flex-1 overflow-y-auto bg-[#F8FAF7]">
          <FarmerInputPanel
            idPrefix="sidebar-"
            layout="sidebar"
            input={input}
            language={language}
            currency={currency}
            t={t}
            validationError={validationError}
            loading={loading}
            onChange={onChange}
            onSubmit={onSubmit}
          />
        </div>
      </aside>
    </>
  );
}
