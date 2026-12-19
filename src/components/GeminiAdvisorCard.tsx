import { AlertTriangle, Sparkles } from 'lucide-react';
import { LANGUAGE_MAP } from '../data/catalog.ts';
import type { TranslationDict } from '../i18n/translations.ts';
import type { AiAdviceResult, LanguageCode } from '../types/market.ts';

interface GeminiAdvisorCardProps {
  advice: AiAdviceResult | null;
  loading: boolean;
  error: string | null;
  language: LanguageCode;
  t: TranslationDict;
  onRequestAi: () => void;
}

export function GeminiAdvisorCard({
  advice,
  loading,
  error,
  language,
  t,
  onRequestAi,
}: GeminiAdvisorCardProps) {
  const activeLang = LANGUAGE_MAP[language] ?? LANGUAGE_MAP.en;
  const adviceLangMismatch = advice && advice.language !== language;

  return (
    <section
      id="ai-advisor"
      className="rounded-xl border border-[#D4DDD6] bg-white p-5 sm:p-6"
    >
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3 border-b border-[#EEF1EC] pb-4">
        <div>
          <h2 className="text-lg font-semibold text-[#142318]">{t.aiSectionTitle}</h2>
          <p className="mt-0.5 text-xs text-[#526056]">
            {activeLang.nativeName} · Powered by Gemini
          </p>
        </div>
        <button
          type="button"
          onClick={onRequestAi}
          disabled={loading}
          className="inline-flex items-center gap-2 rounded-lg bg-[#1F6E43] px-4 py-2 text-sm font-semibold text-white hover:bg-[#185735] disabled:opacity-60 transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1F6E43] focus-visible:ring-offset-2"
        >
          <Sparkles className="h-4 w-4" aria-hidden="true" />
          {loading ? t.aiLoading : adviceLangMismatch ? `${t.askAiBtn} (${activeLang.nativeName})` : t.askAiBtn}
        </button>
      </div>

      {error && (
        <div
          role="alert"
          className="flex items-start gap-2.5 rounded-lg border border-[#FECACA] bg-[#FEF2F2] p-4 text-sm text-[#B91C1C]"
        >
          <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
          <div>{error}</div>
        </div>
      )}

      {loading && (
        <div className="space-y-3 py-2" aria-busy="true" aria-label={t.aiLoading}>
          <div className="h-5 w-2/3 animate-pulse rounded bg-[#E8ECE6]" />
          <div className="h-4 w-full animate-pulse rounded bg-[#EEF1EC]" />
          <div className="h-4 w-5/6 animate-pulse rounded bg-[#EEF1EC]" />
          <div className="grid grid-cols-1 gap-3 pt-2 md:grid-cols-2">
            <div className="h-24 animate-pulse rounded-lg bg-[#F3F6F3]" />
            <div className="h-24 animate-pulse rounded-lg bg-[#F3F6F3]" />
          </div>
        </div>
      )}

      {!loading && !error && !advice && (
        <div className="rounded-lg bg-[#F6F8F5] px-4 py-6 text-sm text-[#526056]">
          {t.aiEmptyPrompt}
        </div>
      )}

      {!loading && advice && (
        <div className="space-y-5">
          <div>
            <h3 className="text-xl font-bold text-[#142318] leading-snug">
              {advice.headline}
            </h3>
            {adviceLangMismatch && (
              <p className="mt-1 text-xs font-medium text-[#B45309]">
                Currently shown in {LANGUAGE_MAP[advice.language]?.nativeName ?? advice.language}. Click above to regenerate in {activeLang.nativeName}.
              </p>
            )}
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <div className="rounded-lg bg-[#F0F6F2] p-4">
              <h4 className="text-xs font-semibold text-[#1F6E43] mb-1.5">
                {t.aiBestReason}
              </h4>
              <p className="text-sm text-[#142318] leading-relaxed">
                {advice.bestMarketReason}
              </p>
            </div>

            <div className="rounded-lg bg-[#F4F7F8] p-4">
              <h4 className="text-xs font-semibold text-[#2C6E7F] mb-1.5">
                {t.aiRunnerUpReason}
              </h4>
              <p className="text-sm text-[#142318] leading-relaxed">
                {advice.runnerUpReason}
              </p>
            </div>

            <div className="rounded-lg border border-[#E8ECE6] p-4">
              <h4 className="text-xs font-semibold text-[#344439] mb-1.5">
                {t.aiTimingAdvice}
              </h4>
              <p className="text-sm text-[#142318] leading-relaxed">
                {advice.timingAdvice}
              </p>
            </div>

            <div className="rounded-lg border border-[#FDE68A] bg-[#FFFBEB] p-4">
              <h4 className="text-xs font-semibold text-[#B45309] mb-1.5">
                {t.aiUncertaintyNote}
              </h4>
              <p className="text-sm text-[#422006] leading-relaxed">
                {advice.uncertaintyExplanation}
              </p>
            </div>
          </div>

          {advice.actionSteps.length > 0 && (
            <div className="border-t border-[#EEF1EC] pt-4">
              <h4 className="text-xs font-semibold text-[#344439] mb-2.5">
                {t.aiActionSteps}
              </h4>
              <ol className="space-y-2 text-sm text-[#142318]">
                {advice.actionSteps.map((step, i) => (
                  <li key={`${i}-${step.slice(0, 12)}`} className="flex items-start gap-2.5">
                    <span className="font-mono text-xs font-semibold text-[#1F6E43] mt-0.5 tabular-nums">
                      {i + 1}.
                    </span>
                    <span className="leading-relaxed">{step}</span>
                  </li>
                ))}
              </ol>
            </div>
          )}
        </div>
      )}
    </section>
  );
}
