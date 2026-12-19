import { useCallback, useEffect, useMemo, useState } from 'react';
import { BookmarkPlus, Globe, Coins } from 'lucide-react';
import {
  CURRENCIES,
  LANGUAGES,
  LANGUAGE_MAP,
  getVegetableById,
} from './data/catalog.ts';
import {
  TRANSLATIONS,
  detectBrowserLanguage,
} from './i18n/translations.ts';
import { getOfferTranslation } from './i18n/offerTranslations.ts';
import type {
  AiAdviceResult,
  CurrencyCode,
  FarmerInput,
  LanguageCode,
  MarketComparisonResponse,
  SavedPlan,
  UncertaintyLevel,
} from './types/market.ts';
import {
  compareMarkets,
  formatMoney,
  formatUnitPrice,
  type PriceOverrideEntry,
} from './utils/profitCalculator.ts';
import { Header } from './components/Header.tsx';
import { FarmerInputPanel } from './components/FarmerInputPanel.tsx';
import { ProfitChart } from './components/ProfitChart.tsx';
import { PriceTrendChart } from './components/PriceTrendChart.tsx';
import { MarketTable } from './components/MarketTable.tsx';
import { GeminiAdvisorCard } from './components/GeminiAdvisorCard.tsx';
import { SavedPlansSection } from './components/SavedPlansSection.tsx';
import { MandiOfferChecker } from './components/MandiOfferChecker.tsx';
import { CropInputsSidebar } from './components/CropInputsSidebar.tsx';

const HERO_IMAGE_PATH = '/src/assets/images/mandi_harvest_banner_1797664113635.jpg';

function getTodayIso(): string {
  return new Date().toISOString().slice(0, 10);
}

const DEFAULT_INPUT: FarmerInput = {
  location: 'Guntur',
  vegetableId: 'tomato',
  quantity: 1000,
  unit: 'kg',
  grade: 'A',
  harvestDate: getTodayIso(),
  maxStorageDays: 5,
  holdDays: 0,
  transportCostPerKmInr: 18,
  storageCostPerDayInr: 250,
  handlingCostInr: 650,
};

function getUncertaintyStyle(level: UncertaintyLevel): string {
  if (level === 'High') return 'text-[#B91C1C]';
  if (level === 'Medium') return 'text-[#B45309]';
  return 'text-[#1F6E43]';
}

export default function App() {
  const [language, setLanguage] = useState<LanguageCode>(() => {
    const saved = typeof window !== 'undefined' ? window.localStorage.getItem('mandiwise_lang') : null;
    if (saved && LANGUAGES.some((l) => l.code === saved)) return saved as LanguageCode;
    return detectBrowserLanguage();
  });

  const [currency, setCurrency] = useState<CurrencyCode>(() => {
    const saved = typeof window !== 'undefined' ? window.localStorage.getItem('mandiwise_currency') : null;
    if (saved && CURRENCIES.some((c) => c.code === saved)) return saved as CurrencyCode;
    return 'INR';
  });

  const [input, setInput] = useState<FarmerInput>(DEFAULT_INPUT);
  const [overrides, setOverrides] = useState<PriceOverrideEntry[]>([]);
  const [comparison, setComparison] = useState<MarketComparisonResponse>(() =>
    compareMarkets(DEFAULT_INPUT, [])
  );
  const [selectedMarketName, setSelectedMarketName] = useState<string>(() => comparison.bestMarket.marketName);
  const [validationError, setValidationError] = useState<string | null>(null);
  const [comparing, setComparing] = useState(false);

  const [aiAdvice, setAiAdvice] = useState<AiAdviceResult | null>(null);
  const [aiLoading, setAiLoading] = useState(false);
  const [aiError, setAiError] = useState<string | null>(null);

  const [savedPlans, setSavedPlans] = useState<SavedPlan[]>([]);
  const [saveNotice, setSaveNotice] = useState<string | null>(null);
  const [heroImgError, setHeroImgError] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const t = TRANSLATIONS[language] ?? TRANSLATIONS.en;
  const langDir = LANGUAGE_MAP[language]?.dir ?? 'ltr';

  useEffect(() => {
    document.documentElement.lang = language;
    document.documentElement.dir = langDir;
    window.localStorage.setItem('mandiwise_lang', language);
  }, [language, langDir]);

  useEffect(() => {
    window.localStorage.setItem('mandiwise_currency', currency);
  }, [currency]);

  // Fetch initial saved plans
  const fetchSavedPlans = useCallback(async () => {
    try {
      const res = await fetch('/api/plans');
      if (!res.ok) return;
      const data = (await res.json()) as { plans?: SavedPlan[] };
      setSavedPlans(data.plans ?? []);
    } catch {
      // ignore transient network fetch on initial mount
    }
  }, []);

  useEffect(() => {
    void fetchSavedPlans();
  }, [fetchSavedPlans]);

  // Live local recalculation whenever inputs or overrides change (instant feedback)
  useEffect(() => {
    if (
      input.location.trim() &&
      input.quantity > 0 &&
      (input.vegetableId !== 'other' || Boolean(input.customVegetableName?.trim()))
    ) {
      const next = compareMarkets(input, overrides);
      setComparison(next);
      setSelectedMarketName((prev) =>
        next.markets.some((m) => m.marketName === prev) ? prev : next.bestMarket.marketName
      );
    }
  }, [input, overrides]);

  // Load persisted farmer overrides from SQLite whenever location or vegetable changes
  useEffect(() => {
    const loc = input.location.trim();
    if (!loc) return;
    let active = true;
    const loadOverrides = async () => {
      try {
        const res = await fetch(
          `/api/overrides?location=${encodeURIComponent(loc)}&vegetableId=${encodeURIComponent(input.vegetableId)}`
        );
        if (!res.ok) return;
        const data = (await res.json()) as { overrides?: PriceOverrideEntry[] };
        if (active) {
          setOverrides(data.overrides ?? []);
        }
      } catch {
        // leave current overrides intact
      }
    };
    void loadOverrides();
    return () => {
      active = false;
    };
  }, [input.location, input.vegetableId]);

  const validateInput = useCallback(
    (candidate: FarmerInput): string | null => {
      if (!candidate.location.trim()) return t.validationLocation;
      if (candidate.vegetableId === 'other' && !candidate.customVegetableName?.trim()) {
        return t.validationVegetable;
      }
      if (!Number.isFinite(candidate.quantity) || candidate.quantity <= 0) {
        return t.validationQuantity;
      }
      if (
        candidate.transportCostPerKmInr < 0 ||
        candidate.storageCostPerDayInr < 0 ||
        candidate.handlingCostInr < 0
      ) {
        return t.validationCosts;
      }
      return null;
    },
    [t]
  );

  const handleCompareSubmit = async () => {
    const err = validateInput(input);
    setValidationError(err);
    if (err) return;

    setComparing(true);
    try {
      const res = await fetch('/api/markets/compare', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(input),
      });
      const data = await res.json();
      if (!res.ok) {
        setValidationError(data.error || 'Unable to compare markets.');
        return;
      }
      const nextComparison = data as MarketComparisonResponse;
      setComparison(nextComparison);
      setSelectedMarketName(nextComparison.bestMarket.marketName);
      setSaveNotice(null);
    } catch {
      setValidationError('Network error while contacting server.');
    } finally {
      setComparing(false);
    }
  };

  const handleRequestAi = async () => {
    const err = validateInput(input);
    setValidationError(err);
    if (err) return;

    setAiLoading(true);
    setAiError(null);
    const el = document.getElementById('ai-advisor');
    el?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });

    try {
      const res = await fetch('/api/ai/advise', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ input, language, currency }),
      });
      const data = await res.json();
      if (!res.ok) {
        setAiError(data.error || 'Unable to generate AI recommendation.');
        return;
      }
      setAiAdvice(data.advice as AiAdviceResult);
      if (data.comparison) {
        setComparison(data.comparison as MarketComparisonResponse);
      }
    } catch {
      setAiError('Unable to reach the server for AI analysis.');
    } finally {
      setAiLoading(false);
    }
  };

  const handleSaveOverride = async (marketName: string, priceInrPerKg: number) => {
    const res = await fetch('/api/overrides', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        location: input.location,
        vegetableId: input.vegetableId,
        marketName,
        priceInrPerKg,
      }),
    });
    if (res.ok) {
      const data = (await res.json()) as { overrides: PriceOverrideEntry[] };
      setOverrides(data.overrides ?? []);
    }
  };

  const handleResetOverride = async (marketName: string) => {
    const res = await fetch('/api/overrides', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        location: input.location,
        vegetableId: input.vegetableId,
        marketName,
        clear: true,
      }),
    });
    if (res.ok) {
      const data = (await res.json()) as { overrides: PriceOverrideEntry[] };
      setOverrides(data.overrides ?? []);
    }
  };

  const handleSavePlan = async () => {
    const err = validateInput(input);
    setValidationError(err);
    if (err) return;

    const res = await fetch('/api/plans', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        input,
        language,
        currency,
        aiSummary: aiAdvice,
      }),
    });
    if (res.ok) {
      const data = (await res.json()) as { plan: SavedPlan };
      setSavedPlans((prev) => [data.plan, ...prev]);
      setSaveNotice(t.savedConfirm);
      setTimeout(() => setSaveNotice(null), 3500);
    }
  };

  const handleDeletePlan = async (id: number) => {
    const res = await fetch(`/api/plans/${id}`, { method: 'DELETE' });
    if (res.ok) {
      setSavedPlans((prev) => prev.filter((p) => p.id !== id));
    }
  };

  const handleLoadPlan = (plan: SavedPlan) => {
    const veg = getVegetableById(plan.vegetableId);
    setInput({
      location: plan.location,
      vegetableId: plan.vegetableId,
      customVegetableName: plan.vegetableId === 'other' ? plan.vegetableLabel : undefined,
      quantity: plan.quantityKg,
      unit: 'kg',
      grade: plan.grade,
      harvestDate: plan.harvestDate,
      maxStorageDays: plan.maxStorageDays || veg.defaultShelfLifeDays,
      holdDays: plan.holdDays,
      transportCostPerKmInr: plan.transportCostPerKmInr,
      storageCostPerDayInr: plan.storageCostPerDayInr,
      handlingCostInr: plan.handlingCostInr,
    });
    setCurrency(plan.currency);
    if (plan.aiSummary) setAiAdvice(plan.aiSummary);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const selectedMarket = useMemo(
    () =>
      comparison.markets.find((m) => m.marketName === selectedMarketName) ??
      comparison.bestMarket,
    [comparison, selectedMarketName]
  );

  const uncertaintyText =
    comparison.overallUncertainty === 'High'
      ? t.uncertaintyHigh
      : comparison.overallUncertainty === 'Medium'
        ? t.uncertaintyMedium
        : t.uncertaintyLow;

  const profitGapInr = comparison.bestMarket.netProfitInr - comparison.runnerUpMarket.netProfitInr;

  return (
    <div dir={langDir} className="min-h-screen bg-[#F6F8F5] text-[#142318]">
      <Header
        t={t}
        offerNavLabel={getOfferTranslation(language).navLabel}
        onRequestAi={() => void handleRequestAi()}
        aiLoading={aiLoading}
      />

      <CropInputsSidebar
        open={sidebarOpen}
        onToggle={() => setSidebarOpen((prev) => !prev)}
        onClose={() => setSidebarOpen(false)}
        dir={langDir}
        input={input}
        comparison={comparison}
        language={language}
        currency={currency}
        t={t}
        validationError={validationError}
        loading={comparing}
        onChange={setInput}
        onSubmit={() => void handleCompareSubmit()}
      />

      <main className="mx-auto max-w-[1280px] space-y-6 px-4 py-6 sm:px-6 lg:px-8">
        {/* Workspace Toolbar: Language + Currency + Data Source Honesty Note */}
        <div className="flex flex-col gap-3 rounded-xl border border-[#E2E6DE] bg-white px-4 py-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="text-xs text-[#526056]">
            <span className="font-semibold text-[#142318]">{t.tagline}</span>
            <span aria-hidden="true" className="mx-2 text-[#CBD4CD]">·</span>
            <span>{comparison.dataSourceLabel}</span>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <label className="inline-flex items-center gap-1.5 text-xs font-medium text-[#526056]">
              <Globe className="h-3.5 w-3.5 text-[#1F6E43]" aria-hidden="true" />
              <span className="sr-only">{t.languageLabel}</span>
              <select
                aria-label={t.languageLabel}
                value={language}
                onChange={(e) => setLanguage(e.target.value as LanguageCode)}
                className="rounded-lg border border-[#D4DDD6] bg-[#F8FAF7] px-2.5 py-1.5 text-xs font-semibold text-[#142318] focus:border-[#1F6E43] focus:outline-none cursor-pointer"
              >
                {LANGUAGES.map((lang) => (
                  <option key={lang.code} value={lang.code}>
                    {lang.nativeName} ({lang.englishName})
                  </option>
                ))}
              </select>
            </label>

            <label className="inline-flex items-center gap-1.5 text-xs font-medium text-[#526056]">
              <Coins className="h-3.5 w-3.5 text-[#1F6E43]" aria-hidden="true" />
              <span className="sr-only">{t.currencyLabel}</span>
              <select
                aria-label={t.currencyLabel}
                value={currency}
                onChange={(e) => setCurrency(e.target.value as CurrencyCode)}
                className="rounded-lg border border-[#D4DDD6] bg-[#F8FAF7] px-2.5 py-1.5 text-xs font-semibold font-mono text-[#142318] focus:border-[#1F6E43] focus:outline-none cursor-pointer"
              >
                {CURRENCIES.map((cur) => (
                  <option key={cur.code} value={cur.code}>
                    {cur.code} ({cur.symbol})
                  </option>
                ))}
              </select>
            </label>
          </div>
        </div>

        {/* Hero Split */}
        <section id="advisor" className="grid grid-cols-1 gap-6 lg:grid-cols-12 items-stretch">
          <div className="lg:col-span-7 flex flex-col justify-between rounded-xl border border-[#E2E6DE] bg-white p-6 sm:p-7">
            <div>
              <h1
                className="font-display font-bold tracking-tight text-[#142318] leading-[1.15]"
                style={{ fontSize: 'clamp(1.75rem, 3vw, 2.5rem)', textWrap: 'balance' }}
              >
                {t.heroHeading}
              </h1>
              <p className="mt-3 max-w-2xl text-sm sm:text-base text-[#526056] leading-relaxed">
                {t.heroSubheading}
              </p>
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-[#EEF1EC] pt-4">
              <div className="text-xs text-[#526056]">
                <span className="font-semibold text-[#B45309]">{t.fxNoticeLabel}</span>
                <span aria-hidden="true" className="mx-1.5 text-[#CBD4CD]">·</span>
                <span>Dec 2026</span>
              </div>
              <div className="flex items-center gap-2.5">
                <button
                  type="button"
                  onClick={() => void handleSavePlan()}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-[#D4DDD6] bg-white px-3.5 py-2 text-xs font-semibold text-[#142318] hover:bg-[#F0F6F2] transition-colors whitespace-nowrap cursor-pointer"
                >
                  <BookmarkPlus className="h-4 w-4 text-[#1F6E43]" aria-hidden="true" />
                  {t.savePlanBtn}
                </button>
                {saveNotice && (
                  <span role="status" className="text-xs font-medium text-[#1F6E43]">
                    {saveNotice}
                  </span>
                )}
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 overflow-hidden rounded-xl border border-[#E2E6DE] bg-[#E8ECE6] min-h-[210px] relative">
            {!heroImgError ? (
              <img
                src={HERO_IMAGE_PATH}
                alt="Organized fresh vegetable market crates at sunrise"
                referrerPolicy="no-referrer"
                onError={() => setHeroImgError(true)}
                className="h-full w-full object-cover"
              />
            ) : (
              <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-[#1F6E43]/15 to-[#2C6E7F]/15 p-6 text-center text-sm font-medium text-[#142318]">
                {t.brand} — {t.tagline}
              </div>
            )}
            <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 via-black/35 to-transparent p-4 text-white">
              <div className="text-xs font-medium text-white/90">
                {t.vegNames[input.vegetableId] ?? comparison.vegetableLabel} · {comparison.bestMarket.quantityKg} kg · Grade {input.grade}
              </div>
              <div className="mt-0.5 text-sm font-semibold">
                {comparison.input.location} → {comparison.bestMarket.marketName}
              </div>
            </div>
          </div>
        </section>

        {/* Recommendation Strip: Best Market, Runner-Up, Timing, Uncertainty */}
        <section
          aria-label="Market recommendation summary"
          className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4"
        >
          {/* #1 Best Market */}
          <div className="flex flex-col justify-between rounded-xl border border-[#B9D4C2] bg-[#F2F8F4] p-5">
            <div>
              <div className="text-xs font-semibold text-[#1F6E43]">{t.bestMarketTitle}</div>
              <div className="mt-1.5 text-base font-bold text-[#142318] leading-snug">
                {comparison.bestMarket.marketName}
              </div>
            </div>
            <div className="mt-3">
              <div className="font-mono text-2xl font-semibold tabular-nums text-[#1F6E43]">
                {formatMoney(comparison.bestMarket.netProfitInr, currency)}
              </div>
              <div className="mt-1 text-xs text-[#3D5244] font-mono tabular-nums">
                {formatUnitPrice(comparison.bestMarket.profitPerKgInr, currency)}/kg · {comparison.bestMarket.distanceKm} km
              </div>
            </div>
          </div>

          {/* #2 Runner-Up */}
          <div className="flex flex-col justify-between rounded-xl border border-[#E2E6DE] bg-white p-5">
            <div>
              <div className="text-xs font-semibold text-[#2C6E7F]">{t.runnerUpTitle}</div>
              <div className="mt-1.5 text-base font-bold text-[#142318] leading-snug">
                {comparison.runnerUpMarket.marketName}
              </div>
            </div>
            <div className="mt-3">
              <div className="font-mono text-2xl font-semibold tabular-nums text-[#142318]">
                {formatMoney(comparison.runnerUpMarket.netProfitInr, currency)}
              </div>
              <div className="mt-1 text-xs text-[#526056] font-mono tabular-nums">
                −{formatMoney(Math.abs(profitGapInr), currency)} vs #1 · {comparison.runnerUpMarket.distanceKm} km
              </div>
            </div>
          </div>

          {/* Optimal Timing */}
          <div className="flex flex-col justify-between rounded-xl border border-[#E2E6DE] bg-white p-5">
            <div>
              <div className="text-xs font-semibold text-[#526056]">{t.timingTitle}</div>
              <div className="mt-1.5 text-base font-bold text-[#142318] leading-snug">
                {comparison.optimalTiming.holdDays === 0
                  ? t.sellToday
                  : `+${comparison.optimalTiming.holdDays} ${
                      language === 'en' && comparison.optimalTiming.holdDays === 1 ? 'day' : t.daysLabel
                    }`}
              </div>
            </div>
            <div className="mt-3">
              <div className="font-mono text-2xl font-semibold tabular-nums text-[#142318]">
                {formatMoney(comparison.optimalTiming.bestNetProfitInr, currency)}
              </div>
              <div className="mt-1 text-xs text-[#526056] font-mono tabular-nums">
                {t.spoilageLabel}: {(comparison.optimalTiming.spoilageRate * 100).toFixed(1)}%
              </div>
            </div>
          </div>

          {/* Price Uncertainty Indicator */}
          <div className="flex flex-col justify-between rounded-xl border border-[#E2E6DE] bg-white p-5">
            <div>
              <div className="text-xs font-semibold text-[#526056]">{t.uncertaintyLabel}</div>
              <div className={`mt-1.5 text-base font-bold leading-snug ${getUncertaintyStyle(comparison.overallUncertainty)}`}>
                {uncertaintyText}
              </div>
            </div>
            <div className="mt-3">
              <div className="font-mono text-2xl font-semibold tabular-nums text-[#142318]">
                ±{Math.round(comparison.bestMarket.uncertaintySpreadPct / 2)}%
              </div>
              <div className="mt-1 text-xs text-[#526056]">
                {comparison.bestMarket.priceSource === 'farmer_override' ? t.sourceFarmer : t.sourceSimulated}
              </div>
            </div>
          </div>
        </section>

        {/* Farmer Input Form */}
        <FarmerInputPanel
          input={input}
          language={language}
          currency={currency}
          t={t}
          validationError={validationError}
          loading={comparing}
          onChange={setInput}
          onSubmit={() => void handleCompareSubmit()}
        />

        {/* Voice-Assisted Feature: Check This Mandi Offer */}
        <MandiOfferChecker
          baseInput={input}
          language={language}
          currency={currency}
          t={t}
        />

        {/* Gemini AI Advisor Section */}
        <GeminiAdvisorCard
          advice={aiAdvice}
          loading={aiLoading}
          error={aiError}
          language={language}
          t={t}
          onRequestAi={() => void handleRequestAi()}
        />

        {/* Chart.js Visual Comparison Grid */}
        <section className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          <ProfitChart
            markets={comparison.markets}
            currency={currency}
            title={t.profitChartTitle}
            bestLabel={t.bestMarketTitle}
            runnerUpLabel={t.runnerUpTitle}
            netProfitLabel={t.netProfitLabel}
          />
          <PriceTrendChart
            bestMarket={comparison.bestMarket}
            runnerUpMarket={comparison.runnerUpMarket}
            currency={currency}
            title={t.priceChartTitle}
          />
        </section>

        {/* Market Comparison Table */}
        <MarketTable
          markets={comparison.markets}
          currency={currency}
          t={t}
          selectedMarketName={selectedMarket.marketName}
          onSelectMarket={setSelectedMarketName}
          onSaveOverride={handleSaveOverride}
          onResetOverride={handleResetOverride}
        />

        {/* Profit Breakdown Calculator Ledger */}
        <section id="calculator" className="rounded-xl border border-[#E2E6DE] bg-white p-5 sm:p-6">
          <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-[#EEF1EC] pb-4">
            <div>
              <h2 className="text-lg font-semibold text-[#142318]">{t.calcTitle}</h2>
              <p className="mt-1 text-xs text-[#526056]">{t.calcFormula}</p>
            </div>
            <div className="text-xs font-semibold text-[#1F6E43]">
              {selectedMarket.marketName} · {selectedMarket.distanceKm} km · {selectedMarket.quantityKg} kg
            </div>
          </div>

          <dl className="mt-4 divide-y divide-[#EEF1EC] text-sm">
            <div className="flex items-center justify-between py-2.5">
              <dt className="text-[#344439]">
                {t.calcRevenue}{' '}
                <span className="text-xs text-[#526056] font-mono tabular-nums">
                  ({selectedMarket.quantityKg} kg × {formatUnitPrice(selectedMarket.effectivePriceInrPerKg, currency)}/kg)
                </span>
              </dt>
              <dd className="font-mono font-semibold tabular-nums text-[#142318]">
                {formatMoney(selectedMarket.sellingRevenueInr, currency)}
              </dd>
            </div>
            <div className="flex items-center justify-between py-2.5">
              <dt className="text-[#526056]">
                − {t.calcTransport}{' '}
                <span className="text-xs font-mono tabular-nums">
                  ({selectedMarket.distanceKm} km × {formatMoney(input.transportCostPerKmInr, currency)})
                </span>
              </dt>
              <dd className="font-mono tabular-nums text-[#B91C1C]">
                −{formatMoney(selectedMarket.transportCostInr, currency)}
              </dd>
            </div>
            <div className="flex items-center justify-between py-2.5">
              <dt className="text-[#526056]">
                − {t.calcStorage}{' '}
                <span className="text-xs font-mono tabular-nums">
                  ({input.holdDays} {t.daysLabel} × {formatMoney(input.storageCostPerDayInr, currency)})
                </span>
              </dt>
              <dd className="font-mono tabular-nums text-[#B91C1C]">
                −{formatMoney(selectedMarket.storageCostInr, currency)}
              </dd>
            </div>
            <div className="flex items-center justify-between py-2.5">
              <dt className="text-[#526056]">− {t.calcHandling}</dt>
              <dd className="font-mono tabular-nums text-[#B91C1C]">
                −{formatMoney(selectedMarket.handlingCostInr, currency)}
              </dd>
            </div>
            <div className="flex items-center justify-between py-2.5">
              <dt className="text-[#526056]">
                − {t.calcSpoilage}{' '}
                <span className="text-xs font-mono tabular-nums">
                  ({(selectedMarket.spoilageRate * 100).toFixed(1)}% · {selectedMarket.daysSinceHarvestAtSale}d age)
                </span>
              </dt>
              <dd className="font-mono tabular-nums text-[#B91C1C]">
                −{formatMoney(selectedMarket.spoilageCostInr, currency)}
              </dd>
            </div>
            <div className="flex items-center justify-between pt-3.5 text-base font-bold">
              <dt className="text-[#142318]">{t.calcNetProfit}</dt>
              <dd
                className={`font-mono tabular-nums ${
                  selectedMarket.netProfitInr < 0 ? 'text-[#B91C1C]' : 'text-[#1F6E43]'
                }`}
              >
                {formatMoney(selectedMarket.netProfitInr, currency)} ({selectedMarket.profitMarginPct.toFixed(1)}%)
              </dd>
            </div>
          </dl>
        </section>

        {/* SQLite Saved Plans */}
        <SavedPlansSection
          plans={savedPlans}
          currency={currency}
          t={t}
          onLoad={handleLoadPlan}
          onDelete={handleDeletePlan}
        />

        <footer className="border-t border-[#E2E6DE] py-5 text-center text-xs text-[#526056]">
          {t.footerNote}
        </footer>
      </main>
    </div>
  );
}
