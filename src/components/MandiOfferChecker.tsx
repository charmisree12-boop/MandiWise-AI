import { useEffect, useState } from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  Mic,
  MicOff,
  Square,
  Volume2,
  VolumeX,
} from 'lucide-react';
import {
  CURRENCY_MAP,
  LANGUAGE_MAP,
  VEGETABLES,
} from '../data/catalog.ts';
import type { TranslationDict } from '../i18n/translations.ts';
import {
  formatOfferTemplate,
  getOfferTranslation,
} from '../i18n/offerTranslations.ts';
import type {
  CurrencyCode,
  FarmerInput,
  LanguageCode,
  OfferExplanationResult,
  OfferParseResult,
  QualityGrade,
  QuantityUnit,
  TraderOfferComparison,
} from '../types/market.ts';
import {
  convertFromInr,
  convertToInr,
  formatMoney,
  formatUnitPrice,
  parseVoiceTranscript,
} from '../utils/profitCalculator.ts';

interface SpeechRecognitionAlternativeLike {
  transcript: string;
}

interface SpeechRecognitionResultLike {
  0: SpeechRecognitionAlternativeLike;
}

interface SpeechRecognitionEventLike {
  results: ArrayLike<SpeechRecognitionResultLike>;
}

interface SpeechRecognitionLike {
  lang: string;
  interimResults: boolean;
  maxAlternatives: number;
  start: () => void;
  stop: () => void;
  onresult: ((event: SpeechRecognitionEventLike) => void) | null;
  onerror: ((event: { error?: string }) => void) | null;
  onend: (() => void) | null;
}

interface MandiOfferCheckerProps {
  baseInput: FarmerInput;
  language: LanguageCode;
  currency: CurrencyCode;
  t: TranslationDict;
}

interface DraftOfferFields {
  vegetableId: string;
  customVegetableName: string;
  quantity: string;
  unit: QuantityUnit;
  grade: QualityGrade;
  location: string;
  waitDays: string;
  offeredPricePerKg: string;
}

export function MandiOfferChecker({
  baseInput,
  language,
  currency,
  t,
}: MandiOfferCheckerProps) {
  const langInfo = LANGUAGE_MAP[language] ?? LANGUAGE_MAP.en;
  const curInfo = CURRENCY_MAP[currency] ?? CURRENCY_MAP.INR;
  const ot = getOfferTranslation(language);

  const [transcript, setTranscript] = useState('');
  const [listening, setListening] = useState(false);
  const [voiceStatus, setVoiceStatus] = useState<string | null>(null);

  const [interpreting, setInterpreting] = useState(false);
  const [parseNote, setParseNote] = useState<string | null>(null);
  const [showConfirmForm, setShowConfirmForm] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const [draft, setDraft] = useState<DraftOfferFields>(() => ({
    vegetableId: baseInput.vegetableId,
    customVegetableName: baseInput.customVegetableName ?? '',
    quantity: String(baseInput.quantity),
    unit: baseInput.unit,
    grade: baseInput.grade,
    location: baseInput.location,
    waitDays: String(baseInput.holdDays),
    offeredPricePerKg: '',
  }));

  const [comparing, setComparing] = useState(false);
  const [result, setResult] = useState<TraderOfferComparison | null>(null);
  const [explanation, setExplanation] = useState<OfferExplanationResult | null>(null);
  const [aiError, setAiError] = useState<string | null>(null);

  const [autoSpeak, setAutoSpeak] = useState(true);
  const [speaking, setSpeaking] = useState(false);
  const [ttsNotice, setTtsNotice] = useState<string | null>(null);

  // Stop any active speech synthesis when unmounting
  useEffect(() => {
    return () => {
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  const stopSpeaking = () => {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    setSpeaking(false);
  };

  const speakText = (text: string) => {
    setTtsNotice(null);
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
      setTtsNotice(ot.ttsUnsupported);
      return;
    }
    try {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = langInfo.speechLocale;
      const voices = window.speechSynthesis.getVoices();
      const langPrefix = language.toLowerCase();
      const matchedVoice =
        voices.find((v) => v.lang.toLowerCase() === langInfo.speechLocale.toLowerCase()) ??
        voices.find((v) => v.lang.toLowerCase().startsWith(langPrefix));
      if (matchedVoice) {
        utterance.voice = matchedVoice;
      } else {
        setTtsNotice(formatOfferTemplate(ot.ttsDefaultVoice, { lang: langInfo.nativeName }));
      }
      utterance.onstart = () => setSpeaking(true);
      utterance.onend = () => setSpeaking(false);
      utterance.onerror = () => {
        setSpeaking(false);
        setTtsNotice(ot.ttsError);
      };
      window.speechSynthesis.speak(utterance);
    } catch {
      setSpeaking(false);
      setTtsNotice(ot.ttsError);
    }
  };

  const applyParsedFields = (parsed: OfferParseResult) => {
    setDraft((prev) => ({
      vegetableId: parsed.vegetableId ?? prev.vegetableId,
      customVegetableName: parsed.customVegetableName ?? prev.customVegetableName,
      quantity: parsed.quantity ? String(parsed.quantity) : prev.quantity,
      unit: parsed.unit ?? prev.unit,
      grade: parsed.grade ?? prev.grade,
      location: parsed.location ?? (prev.location || baseInput.location),
      waitDays: parsed.waitDays !== undefined ? String(parsed.waitDays) : prev.waitDays,
      offeredPricePerKg:
        parsed.offeredPricePerKg !== undefined
          ? String(parsed.offeredPricePerKg)
          : prev.offeredPricePerKg,
    }));
  };

  const handleSpeakOffer = async () => {
    setError(null);
    setVoiceStatus(null);
    const win = window as unknown as {
      SpeechRecognition?: new () => SpeechRecognitionLike;
      webkitSpeechRecognition?: new () => SpeechRecognitionLike;
    };
    const SpeechRec = win.SpeechRecognition || win.webkitSpeechRecognition;
    if (!SpeechRec) {
      setVoiceStatus(ot.micUnsupported);
      return;
    }

    // Request microphone access explicitly first so browsers/iframes show the native permission prompt
    if (typeof navigator !== 'undefined' && navigator.mediaDevices?.getUserMedia) {
      try {
        const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
        stream.getTracks().forEach((track) => track.stop());
      } catch (permErr) {
        const name = (permErr as { name?: string })?.name;
        if (name === 'NotAllowedError' || name === 'PermissionDeniedError') {
          setVoiceStatus(ot.micDenied);
          return;
        }
        if (name === 'NotFoundError' || name === 'DevicesNotFoundError') {
          setVoiceStatus(ot.micNotFound);
          return;
        }
        // For other non-permission errors, fall through and try SpeechRecognition
      }
    }

    const recognition = new SpeechRec();
    recognition.lang = langInfo.speechLocale;
    recognition.interimResults = false;
    recognition.maxAlternatives = 1;
    setListening(true);

    recognition.onresult = (event) => {
      const spoken = event.results?.[0]?.[0]?.transcript?.trim() || '';
      if (!spoken) {
        setVoiceStatus(ot.micUnclear);
        return;
      }
      setTranscript(spoken);
      setVoiceStatus(ot.speechCaptured);
      // Quick client-side pre-fill so fields are ready immediately too
      const quick = parseVoiceTranscript(spoken);
      applyParsedFields(quick);
      setShowConfirmForm(true);
    };

    recognition.onerror = (event) => {
      setListening(false);
      if (event.error === 'not-allowed' || event.error === 'service-not-allowed') {
        setVoiceStatus(ot.micDenied);
      } else if (event.error === 'audio-capture') {
        setVoiceStatus(ot.micNotFound);
      } else if (event.error === 'no-speech') {
        setVoiceStatus(ot.micNoSpeech);
      } else {
        setVoiceStatus(ot.micUnclear);
      }
    };

    recognition.onend = () => {
      setListening(false);
    };

    try {
      recognition.start();
    } catch {
      setListening(false);
      setVoiceStatus(ot.micStartFailed);
    }
  };

  const handleInterpretWithGemini = async () => {
    const clean = transcript.trim();
    if (!clean) {
      setError(ot.errMissingTranscript);
      return;
    }
    setError(null);
    setParseNote(null);
    setInterpreting(true);
    setShowConfirmForm(true);

    // Local quick parse so user never loses fields even if Gemini is unavailable
    applyParsedFields(parseVoiceTranscript(clean));

    try {
      const res = await fetch('/api/offer/parse', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ transcript: clean, language, currency }),
      });
      const data = (await res.json()) as { parsed?: OfferParseResult; error?: string };
      if (!res.ok) {
        setParseNote(data.error || ot.errParseFallback);
        return;
      }
      if (data.parsed) {
        applyParsedFields(data.parsed);
        setParseNote(data.parsed.clarityNote || ot.defaultParseNote);
      }
    } catch {
      setParseNote(ot.errParseFallback);
    } finally {
      setInterpreting(false);
    }
  };

  const runComparison = async () => {
    setError(null);
    setAiError(null);
    stopSpeaking();

    const quantityNum = Number.parseFloat(draft.quantity);
    const offeredInCur = Number.parseFloat(draft.offeredPricePerKg);
    const waitDaysNum = Number.parseInt(draft.waitDays || '0', 10);

    if (!draft.location.trim()) {
      setError(ot.errMissingLocation);
      return;
    }
    if (draft.vegetableId === 'other' && !draft.customVegetableName.trim()) {
      setError(ot.errMissingCustomVeg);
      return;
    }
    if (!Number.isFinite(quantityNum) || quantityNum <= 0) {
      setError(ot.errInvalidQty);
      return;
    }
    if (!Number.isFinite(offeredInCur) || offeredInCur <= 0) {
      setError(formatOfferTemplate(ot.errInvalidPrice, { cur: curInfo.code }));
      return;
    }
    if (!Number.isFinite(waitDaysNum) || waitDaysNum < 0) {
      setError(ot.errNegativeWait);
      return;
    }

    const offeredPricePerKgInr = convertToInr(offeredInCur, currency);

    setComparing(true);
    try {
      const res = await fetch('/api/offer/compare', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          language,
          currency,
          includeAi: true,
          offer: {
            location: draft.location.trim(),
            vegetableId: draft.vegetableId,
            customVegetableName:
              draft.vegetableId === 'other' ? draft.customVegetableName.trim() : undefined,
            quantity: quantityNum,
            unit: draft.unit,
            grade: draft.grade,
            holdDays: waitDaysNum,
            waitDays: waitDaysNum,
            offeredPricePerKgInr,
            harvestDate: baseInput.harvestDate,
            maxStorageDays: Math.max(baseInput.maxStorageDays, waitDaysNum),
            transportCostPerKmInr: baseInput.transportCostPerKmInr,
            storageCostPerDayInr: baseInput.storageCostPerDayInr,
            handlingCostInr: baseInput.handlingCostInr,
          },
        }),
      });
      const data = (await res.json()) as {
        comparison?: TraderOfferComparison;
        explanation?: OfferExplanationResult | null;
        aiError?: string | null;
        error?: string;
      };
      if (!res.ok) {
        setError(data.error || ot.errCompareFailed);
        return;
      }
      if (data.comparison) {
        setResult(data.comparison);
      }
      if (data.explanation) {
        setExplanation(data.explanation);
        if (autoSpeak && data.explanation.spokenReply) {
          speakText(data.explanation.spokenReply);
        }
      } else {
        setExplanation(null);
        if (data.aiError) setAiError(data.aiError);
        if (autoSpeak && data.comparison) {
          const diff = data.comparison.diffVsBestMarketInr;
          const fallbackLine =
            data.comparison.verdict === 'offer_better'
              ? formatOfferTemplate(ot.verdictBetter, { amount: formatMoney(Math.abs(diff), currency) })
              : data.comparison.verdict === 'offer_worse'
                ? formatOfferTemplate(ot.verdictWorse, { amount: formatMoney(Math.abs(diff), currency) })
                : ot.verdictEqual;
          speakText(fallbackLine);
        }
      }
    } catch {
      setError(ot.errNetwork);
    } finally {
      setComparing(false);
    }
  };

  const handleConfirmAndCompare = async (e: React.FormEvent) => {
    e.preventDefault();
    await runComparison();
  };

  const verdictText = result
    ? result.verdict === 'offer_better'
      ? formatOfferTemplate(ot.verdictBetter, {
          amount: formatMoney(Math.abs(result.diffVsBestMarketInr), currency),
        })
      : result.verdict === 'offer_worse'
        ? formatOfferTemplate(ot.verdictWorse, {
            amount: formatMoney(Math.abs(result.diffVsBestMarketInr), currency),
          })
        : ot.verdictEqual
    : '';

  const verdictClasses = result
    ? result.verdict === 'offer_better'
      ? 'border-[#B9D4C2] bg-[#F2F8F4] text-[#1F6E43]'
      : result.verdict === 'offer_worse'
        ? 'border-[#FDE68A] bg-[#FFFBEB] text-[#92400E]'
        : 'border-[#D4DDD6] bg-[#F6F8F5] text-[#142318]'
    : '';

  return (
    <section
      id="offer-check"
      className="rounded-xl border border-[#C6D5CA] bg-white p-5 sm:p-6"
    >
      <div className="mb-4 flex flex-wrap items-start justify-between gap-3 border-b border-[#EEF1EC] pb-4">
        <div>
          <h2 className="text-lg font-semibold text-[#142318]">
            {ot.title}
          </h2>
          <p className="mt-0.5 text-xs text-[#526056]">
            {ot.subtitlePrefix} ({curInfo.code}).
          </p>
        </div>

        <label className="inline-flex items-center gap-2 text-xs font-medium text-[#526056] cursor-pointer whitespace-nowrap shrink-0">
          <input
            type="checkbox"
            checked={autoSpeak}
            onChange={(e) => setAutoSpeak(e.target.checked)}
            className="h-4 w-4 accent-[#1F6E43] rounded"
          />
          {autoSpeak ? (
            <Volume2 className="h-3.5 w-3.5 text-[#1F6E43]" aria-hidden="true" />
          ) : (
            <VolumeX className="h-3.5 w-3.5 text-[#7A887E]" aria-hidden="true" />
          )}
          {ot.autoSpeak}
        </label>
      </div>

      {/* Step 1: Voice Capture or Typed Transcript */}
      <div className="space-y-3">
        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={() => void handleSpeakOffer()}
            className={`inline-flex items-center gap-2 rounded-lg px-4 py-2.5 text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1F6E43] focus-visible:ring-offset-2 ${
              listening
                ? 'bg-[#B91C1C] text-white hover:bg-[#991B1B]'
                : 'bg-[#1F6E43] text-white hover:bg-[#185735]'
            }`}
          >
            {listening ? (
              <MicOff className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Mic className="h-4 w-4" aria-hidden="true" />
            )}
            {listening ? `${ot.listeningLabel} (${langInfo.nativeName})...` : ot.speakBtn}
          </button>

          <button
            type="button"
            onClick={() => void handleInterpretWithGemini()}
            disabled={interpreting || !transcript.trim()}
            className="rounded-lg border border-[#D4DDD6] bg-[#F8FAF7] px-4 py-2.5 text-sm font-semibold text-[#142318] hover:bg-[#EAF0EB] disabled:opacity-50 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            {interpreting ? ot.interpretingBtn : ot.interpretBtn}
          </button>

          <button
            type="button"
            onClick={() => {
              setShowConfirmForm(true);
              setParseNote(ot.manualNote);
            }}
            className="text-xs font-semibold text-[#1F6E43] hover:underline cursor-pointer whitespace-nowrap"
          >
            {ot.manualLink}
          </button>
        </div>

        <div>
          <label
            htmlFor="offer-transcript"
            className="block text-xs font-semibold text-[#2E3F33] mb-1.5"
          >
            {ot.transcriptLabel}
          </label>
          <textarea
            id="offer-transcript"
            rows={2}
            value={transcript}
            onChange={(e) => setTranscript(e.target.value)}
            placeholder={formatOfferTemplate(ot.transcriptPlaceholder, {
              price: convertFromInr(28, currency).toFixed(curInfo.decimals === 0 ? 0 : 2),
              cur: curInfo.code,
            })}
            className="w-full rounded-lg border border-[#D4DDD6] bg-white px-3 py-2 text-sm text-[#142318] focus:border-[#1F6E43] focus:outline-none focus:ring-2 focus:ring-[#1F6E43]/20"
          />
        </div>

        {voiceStatus && (
          <div
            role="status"
            className="rounded-lg border border-[#D9E2DC] bg-[#F6F8F5] px-3 py-2 text-xs text-[#344439]"
          >
            {voiceStatus}
          </div>
        )}

        {error && (
          <div
            role="alert"
            className="flex items-start gap-2 rounded-lg border border-[#FECACA] bg-[#FEF2F2] px-3.5 py-2.5 text-sm text-[#B91C1C]"
          >
            <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
            <span>{error}</span>
          </div>
        )}
      </div>

      {/* Step 2: Confirm / Edit Extracted Details BEFORE Comparing */}
      {showConfirmForm && (
        <form
          onSubmit={(e) => void handleConfirmAndCompare(e)}
          className="mt-5 rounded-xl border border-[#DCE4DE] bg-[#F9FBF9] p-4 sm:p-5"
        >
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
            <h3 className="text-sm font-semibold text-[#142318]">
              {ot.confirmTitle}
            </h3>
            {parseNote && <span className="text-xs text-[#526056]">{parseNote}</span>}
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
            <div>
              <label htmlFor="offer-veg" className="block text-xs font-semibold text-[#2E3F33] mb-1">
                {ot.cropLabel}
              </label>
              <select
                id="offer-veg"
                value={draft.vegetableId}
                onChange={(e) => setDraft({ ...draft, vegetableId: e.target.value })}
                className="w-full rounded-lg border border-[#D4DDD6] bg-white px-2.5 py-2 text-sm text-[#142318] focus:border-[#1F6E43] focus:outline-none"
              >
                {VEGETABLES.map((veg) => (
                  <option key={veg.id} value={veg.id}>
                    {t.vegNames[veg.id] ?? veg.name}
                  </option>
                ))}
              </select>
            </div>

            {draft.vegetableId === 'other' && (
              <div>
                <label htmlFor="offer-custom-veg" className="block text-xs font-semibold text-[#2E3F33] mb-1">
                  {ot.customCropLabel}
                </label>
                <input
                  id="offer-custom-veg"
                  type="text"
                  value={draft.customVegetableName}
                  onChange={(e) => setDraft({ ...draft, customVegetableName: e.target.value })}
                  className="w-full rounded-lg border border-[#D4DDD6] bg-white px-2.5 py-2 text-sm text-[#142318] focus:border-[#1F6E43] focus:outline-none"
                />
              </div>
            )}

            <div>
              <label htmlFor="offer-qty" className="block text-xs font-semibold text-[#2E3F33] mb-1">
                {ot.quantityLabel}
              </label>
              <div className="flex gap-1.5">
                <input
                  id="offer-qty"
                  type="number"
                  min="0.1"
                  step="any"
                  value={draft.quantity}
                  onChange={(e) => setDraft({ ...draft, quantity: e.target.value })}
                  className="min-w-0 flex-1 rounded-lg border border-[#D4DDD6] bg-white px-2.5 py-2 text-sm font-mono tabular-nums text-[#142318] focus:border-[#1F6E43] focus:outline-none"
                  required
                />
                <select
                  aria-label="Offer quantity unit"
                  value={draft.unit}
                  onChange={(e) => setDraft({ ...draft, unit: e.target.value as QuantityUnit })}
                  className="rounded-lg border border-[#D4DDD6] bg-white px-2 py-2 text-xs font-semibold text-[#142318]"
                >
                  <option value="kg">{t.unitKg}</option>
                  <option value="tonnes">{t.unitTonnes}</option>
                </select>
              </div>
            </div>

            <div>
              <label htmlFor="offer-grade" className="block text-xs font-semibold text-[#2E3F33] mb-1">
                {ot.gradeLabel}
              </label>
              <select
                id="offer-grade"
                value={draft.grade}
                onChange={(e) => setDraft({ ...draft, grade: e.target.value as QualityGrade })}
                className="w-full rounded-lg border border-[#D4DDD6] bg-white px-2.5 py-2 text-sm text-[#142318] focus:border-[#1F6E43] focus:outline-none"
              >
                <option value="A">{t.gradeA}</option>
                <option value="B">{t.gradeB}</option>
                <option value="C">{t.gradeC}</option>
              </select>
            </div>

            <div>
              <label htmlFor="offer-location" className="block text-xs font-semibold text-[#2E3F33] mb-1">
                {ot.locationLabel}
              </label>
              <input
                id="offer-location"
                type="text"
                value={draft.location}
                onChange={(e) => setDraft({ ...draft, location: e.target.value })}
                className="w-full rounded-lg border border-[#D4DDD6] bg-white px-2.5 py-2 text-sm text-[#142318] focus:border-[#1F6E43] focus:outline-none"
                required
              />
            </div>

            <div>
              <label htmlFor="offer-wait" className="block text-xs font-semibold text-[#2E3F33] mb-1">
                {ot.waitDaysLabel}
              </label>
              <input
                id="offer-wait"
                type="number"
                min="0"
                max="180"
                value={draft.waitDays}
                onChange={(e) => setDraft({ ...draft, waitDays: e.target.value })}
                className="w-full rounded-lg border border-[#D4DDD6] bg-white px-2.5 py-2 text-sm font-mono tabular-nums text-[#142318] focus:border-[#1F6E43] focus:outline-none"
              />
            </div>

            <div>
              <label htmlFor="offer-price" className="block text-xs font-semibold text-[#2E3F33] mb-1">
                {ot.offeredPriceLabel} ({curInfo.symbol}/{t.unitKg})
              </label>
              <input
                id="offer-price"
                type="number"
                step="any"
                min="0.01"
                value={draft.offeredPricePerKg}
                onChange={(e) => setDraft({ ...draft, offeredPricePerKg: e.target.value })}
                placeholder={`${convertFromInr(28, currency).toFixed(curInfo.decimals === 0 ? 0 : 2)}`}
                className="w-full rounded-lg border border-[#1F6E43] bg-white px-2.5 py-2 text-sm font-mono font-semibold tabular-nums text-[#142318] focus:outline-none focus:ring-2 focus:ring-[#1F6E43]/20"
                required
              />
            </div>
          </div>

          <div className="mt-4 flex flex-wrap items-center justify-end gap-3">
            <button
              type="button"
              onClick={() => setShowConfirmForm(false)}
              className="rounded-lg border border-[#D4DDD6] bg-white px-3.5 py-2 text-xs font-semibold text-[#526056] hover:text-[#142318] cursor-pointer"
            >
              {ot.hideBtn}
            </button>
            <button
              type="submit"
              disabled={comparing}
              className="inline-flex items-center gap-2 rounded-lg bg-[#142318] px-4 py-2 text-sm font-semibold text-white hover:bg-[#1F3425] disabled:opacity-60 transition-colors cursor-pointer whitespace-nowrap"
            >
              <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
              {comparing ? ot.comparingBtn : ot.compareBtn}
            </button>
          </div>
        </form>
      )}

      {/* Step 3: Code-Calculated Comparison + Gemini Explanation + Read Aloud */}
      {result && (
        <div className="mt-5 space-y-4">
          <div className={`rounded-xl border p-4 ${verdictClasses}`}>
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <div className="text-xs font-semibold opacity-90">
                  {t.vegNames[result.marketComparison.input.vegetableId] ?? result.marketComparison.vegetableLabel} · {result.offer.quantityKg} {t.unitKg} · {ot.waitShort} {result.offer.waitDays}d
                </div>
                <div className="mt-0.5 text-base font-bold">{verdictText}</div>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                {speaking ? (
                  <button
                    type="button"
                    onClick={stopSpeaking}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-current/25 bg-white/80 px-3 py-1.5 text-xs font-semibold cursor-pointer"
                  >
                    <Square className="h-3.5 w-3.5" aria-hidden="true" />
                    {ot.stopReadingBtn}
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={() =>
                      speakText(
                        explanation?.language === language && explanation?.spokenReply
                          ? explanation.spokenReply
                          : `${verdictText}. ${ot.traderCardTitle}: ${formatMoney(result.offer.netProceedsInr, currency)} — ${result.marketComparison.bestMarket.marketName}: ${formatMoney(result.marketComparison.bestMarket.netProfitInr, currency)}.`
                      )
                    }
                    className="inline-flex items-center gap-1.5 rounded-lg border border-current/25 bg-white/80 px-3 py-1.5 text-xs font-semibold cursor-pointer"
                  >
                    <Volume2 className="h-3.5 w-3.5" aria-hidden="true" />
                    {ot.readAloudBtn}
                  </button>
                )}
              </div>
            </div>
            {ttsNotice && <p className="mt-2 text-xs opacity-90">{ttsNotice}</p>}
          </div>

          {/* 3-Column Code-Calculated Net Proceeds Comparison */}
          <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
            <div className="rounded-lg border border-[#D4DDD6] bg-white p-4">
              <div className="text-xs font-semibold text-[#526056]">{ot.traderCardTitle}</div>
              <div className="mt-1 font-mono text-xl font-bold tabular-nums text-[#142318]">
                {formatMoney(result.offer.netProceedsInr, currency)}
              </div>
              <div className="mt-2 space-y-1 text-xs text-[#526056] font-mono tabular-nums">
                <div>{ot.grossLabel}: {formatMoney(result.offer.grossRevenueInr, currency)} ({formatUnitPrice(result.offer.offeredPricePerKgInr, currency)}/{t.unitKg})</div>
                <div>{ot.transportLabel}: {formatMoney(0, currency)} (0 km)</div>
                <div>{ot.storageHandlingLabel}: {formatMoney(result.offer.storageCostInr + result.offer.handlingCostInr, currency)}</div>
                <div>{ot.spoilageLabel} ({(result.offer.spoilageRate * 100).toFixed(1)}%): {formatMoney(result.offer.spoilageCostInr, currency)}</div>
              </div>
            </div>

            <div className="rounded-lg border border-[#B9D4C2] bg-[#F2F8F4] p-4">
              <div className="text-xs font-semibold text-[#1F6E43]">
                #1 {result.marketComparison.bestMarket.marketName}
              </div>
              <div className="mt-1 font-mono text-xl font-bold tabular-nums text-[#1F6E43]">
                {formatMoney(result.marketComparison.bestMarket.netProfitInr, currency)}
              </div>
              <div className="mt-2 space-y-1 text-xs text-[#3D5244] font-mono tabular-nums">
                <div>{ot.grossLabel}: {formatMoney(result.marketComparison.bestMarket.sellingRevenueInr, currency)} ({formatUnitPrice(result.marketComparison.bestMarket.effectivePriceInrPerKg, currency)}/{t.unitKg})</div>
                <div>{ot.transportLabel}: {formatMoney(result.marketComparison.bestMarket.transportCostInr, currency)} ({result.marketComparison.bestMarket.distanceKm} km)</div>
                <div>{ot.storageHandlingLabel}: {formatMoney(result.marketComparison.bestMarket.storageCostInr + result.marketComparison.bestMarket.handlingCostInr, currency)}</div>
                <div>{ot.spoilageLabel} ({(result.marketComparison.bestMarket.spoilageRate * 100).toFixed(1)}%): {formatMoney(result.marketComparison.bestMarket.spoilageCostInr, currency)}</div>
              </div>
            </div>

            <div className="rounded-lg border border-[#E2E6DE] bg-white p-4">
              <div className="text-xs font-semibold text-[#2C6E7F]">
                #2 {result.marketComparison.runnerUpMarket.marketName}
              </div>
              <div className="mt-1 font-mono text-xl font-bold tabular-nums text-[#142318]">
                {formatMoney(result.marketComparison.runnerUpMarket.netProfitInr, currency)}
              </div>
              <div className="mt-2 space-y-1 text-xs text-[#526056] font-mono tabular-nums">
                <div>
                  {ot.offerVsRunnerLabel}: {result.diffVsRunnerUpInr >= 0 ? '+' : ''}
                  {formatMoney(result.diffVsRunnerUpInr, currency)}
                </div>
                <div>{ot.distanceLabel}: {result.marketComparison.runnerUpMarket.distanceKm} km</div>
                <div>{ot.transportLabel}: {formatMoney(result.marketComparison.runnerUpMarket.transportCostInr, currency)}</div>
                <div>{ot.sourceLabel}: {result.marketComparison.runnerUpMarket.priceSource === 'farmer_override' ? t.sourceFarmer : t.sourceSimulated}</div>
              </div>
            </div>
          </div>

          {aiError && (
            <div className="rounded-lg border border-[#FDE68A] bg-[#FFFBEB] px-3.5 py-2.5 text-xs text-[#92400E]">
              {aiError}
            </div>
          )}

          {explanation && (
            <div className="rounded-xl border border-[#E2E6DE] bg-[#F8FAF7] p-4 space-y-2">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h4 className="text-sm font-bold text-[#142318]">{explanation.headline}</h4>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-xs text-[#526056]">
                    {LANGUAGE_MAP[explanation.language]?.nativeName ?? explanation.language} · {ot.aiCaption}
                  </span>
                  {explanation.language !== language && (
                    <button
                      type="button"
                      disabled={comparing}
                      onClick={() => void runComparison()}
                      className="rounded-md border border-[#1F6E43] bg-white px-2.5 py-1 text-xs font-semibold text-[#1F6E43] hover:bg-[#F2F8F4] disabled:opacity-50 cursor-pointer"
                    >
                      {comparing
                        ? ot.comparingBtn
                        : formatOfferTemplate(ot.refreshAiLangBtn, { lang: langInfo.nativeName })}
                    </button>
                  )}
                </div>
              </div>
              <p className="text-sm text-[#142318] leading-relaxed">{explanation.comparisonSummary}</p>
              <p className="text-xs text-[#526056] leading-relaxed">{explanation.costImpactNote}</p>
              <p className="text-xs font-medium text-[#B45309]">{explanation.cautionNote}</p>
            </div>
          )}
        </div>
      )}
    </section>
  );
}
