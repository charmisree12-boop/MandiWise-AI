import type { TranslationDict } from '../i18n/translations.ts';

interface HeaderProps {
  t: TranslationDict;
  offerNavLabel?: string;
  onRequestAi: () => void;
  aiLoading: boolean;
}

export function Header({ t, offerNavLabel = 'Offer Check', onRequestAi, aiLoading }: HeaderProps) {
  return (
    <header className="sticky top-0 z-30 border-b border-[#E2E6DE] bg-[#FFFFFF]/95 backdrop-blur">
      <div className="mx-auto flex max-w-[1280px] items-center justify-between gap-8 px-4 py-3.5 sm:px-6 lg:px-8">
        {/* Zone 1: Single text element brand wordmark */}
        <a
          href="#advisor"
          className="font-display text-xl font-bold tracking-tight text-[#142318] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1F6E43] rounded-sm"
        >
          {t.brand}
        </a>

        {/* Zone 2: 4 clean single-line text nav links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-6 text-sm font-medium text-[#526056]"
        >
          <a
            href="#advisor"
            className="whitespace-nowrap shrink-0 py-1 hover:text-[#142318] hover:underline underline-offset-4 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1F6E43] rounded-sm"
          >
            {t.navAdvisor}
          </a>
          <a
            href="#offer-check"
            className="whitespace-nowrap shrink-0 py-1 hover:text-[#142318] hover:underline underline-offset-4 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1F6E43] rounded-sm"
          >
            {offerNavLabel}
          </a>
          <a
            href="#markets"
            className="whitespace-nowrap shrink-0 py-1 hover:text-[#142318] hover:underline underline-offset-4 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1F6E43] rounded-sm"
          >
            {t.navMarkets}
          </a>
          <a
            href="#calculator"
            className="whitespace-nowrap shrink-0 py-1 hover:text-[#142318] hover:underline underline-offset-4 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1F6E43] rounded-sm"
          >
            {t.navCalculator}
          </a>
          <a
            href="#saved"
            className="whitespace-nowrap shrink-0 py-1 hover:text-[#142318] hover:underline underline-offset-4 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1F6E43] rounded-sm"
          >
            {t.navSaved}
          </a>
        </nav>

        {/* Zone 3: 1 primary action button */}
        <div className="flex items-center shrink-0">
          <button
            type="button"
            onClick={onRequestAi}
            disabled={aiLoading}
            className="px-4 py-2 text-sm font-semibold text-white bg-[#1F6E43] rounded-lg hover:bg-[#185735] disabled:opacity-60 transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1F6E43] focus-visible:ring-offset-2"
          >
            {aiLoading ? t.aiLoading : t.ctaAnalyze}
          </button>
        </div>
      </div>
    </header>
  );
}
