import { useEffect, useState } from 'react';
import { Mic, MicOff, RefreshCw } from 'lucide-react';
import {
  CURRENCY_MAP,
  LANGUAGE_MAP,
  LOCATION_PRESETS,
  VEGETABLES,
  getVegetableById,
} from '../data/catalog.ts';
import {
  INDIA_STATES_AND_DISTRICTS,
  findDistrictInLocation,
  findStateForDistrict,
} from '../data/indiaLocations.ts';
import type { TranslationDict } from '../i18n/translations.ts';
import type {
  CurrencyCode,
  FarmerInput,
  LanguageCode,
  QualityGrade,
} from '../types/market.ts';
import {
  convertFromInr,
  convertToInr,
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

interface FarmerInputPanelProps {
  input: FarmerInput;
  language: LanguageCode;
  currency: CurrencyCode;
  t: TranslationDict;
  validationError: string | null;
  loading: boolean;
  onChange: (next: FarmerInput) => void;
  onSubmit: () => void;
  idPrefix?: string;
  layout?: 'grid' | 'sidebar';
}

export function FarmerInputPanel({
  input,
  language,
  currency,
  t,
  validationError,
  loading,
  onChange,
  onSubmit,
  idPrefix = '',
  layout = 'grid',
}: FarmerInputPanelProps) {
  const isSidebar = layout === 'sidebar';
  const [listening, setListening] = useState(false);
  const [voiceMessage, setVoiceMessage] = useState<string | null>(null);
  const [selectedState, setSelectedState] = useState<string>(() => findStateForDistrict(input.location));
  const [selectedDistrict, setSelectedDistrict] = useState<string>(() =>
    findDistrictInLocation(input.location, findStateForDistrict(input.location))
  );
  const curInfo = CURRENCY_MAP[currency] ?? CURRENCY_MAP.INR;
  const langInfo = LANGUAGE_MAP[language] ?? LANGUAGE_MAP.en;

  useEffect(() => {
    const matchedState = findStateForDistrict(input.location);
    if (matchedState) {
      setSelectedState(matchedState);
      setSelectedDistrict(findDistrictInLocation(input.location, matchedState));
    }
  }, [input.location]);

  const activeStateEntry = INDIA_STATES_AND_DISTRICTS.find((s) => s.name === selectedState);

  const handleStateChange = (stateName: string) => {
    setSelectedState(stateName);
    setSelectedDistrict('');
    if (stateName) {
      const entry = INDIA_STATES_AND_DISTRICTS.find((s) => s.name === stateName);
      if (entry && entry.districts.length === 1) {
        setSelectedDistrict(entry.districts[0]);
        onChange({ ...input, location: `${entry.districts[0]}, ${stateName}` });
      }
    }
  };

  const handleDistrictChange = (districtName: string) => {
    setSelectedDistrict(districtName);
    if (districtName && selectedState) {
      onChange({ ...input, location: `${districtName}, ${selectedState}` });
    } else if (districtName) {
      onChange({ ...input, location: districtName });
    }
  };

  const displayCost = (inr: number) => {
    const val = convertFromInr(inr, currency);
    return Number(val.toFixed(curInfo.decimals === 0 ? 0 : 2));
  };

  const handleVegetableChange = (vegetableId: string) => {
    const veg = getVegetableById(vegetableId);
    const qtyKg = input.unit === 'tonnes' ? input.quantity * 1000 : input.quantity;
    const suggestedHandlingInr = Math.round((qtyKg / 100) * veg.handlingInrPer100Kg);
    onChange({
      ...input,
      vegetableId,
      maxStorageDays: veg.defaultShelfLifeDays,
      holdDays: Math.min(input.holdDays, veg.defaultShelfLifeDays),
      handlingCostInr: suggestedHandlingInr,
    });
  };

  const handleVoiceInput = async () => {
    const win = window as unknown as {
      SpeechRecognition?: new () => SpeechRecognitionLike;
      webkitSpeechRecognition?: new () => SpeechRecognitionLike;
    };
    const SpeechRec = win.SpeechRecognition || win.webkitSpeechRecognition;
    if (!SpeechRec) {
      setVoiceMessage(t.voiceUnsupported);
      return;
    }

    setVoiceMessage(null);

    if (typeof navigator !== 'undefined' && navigator.mediaDevices?.getUserMedia) {
      try {
        const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
        stream.getTracks().forEach((track) => track.stop());
      } catch (permErr) {
        const name = (permErr as { name?: string })?.name;
        if (name === 'NotAllowedError' || name === 'PermissionDeniedError') {
          setVoiceMessage(
            'Microphone permission was denied. Allow microphone access in your browser site settings (or open in a new tab), or type details below.'
          );
          return;
        }
        if (name === 'NotFoundError' || name === 'DevicesNotFoundError') {
          setVoiceMessage(
            'No microphone was detected on this device. Please connect a microphone or type details below.'
          );
          return;
        }
      }
    }

    const recognition = new SpeechRec();
    recognition.lang = langInfo.speechLocale;
    recognition.interimResults = false;
    recognition.maxAlternatives = 1;

    setListening(true);

    recognition.onresult = (event) => {
      const transcript = event.results?.[0]?.[0]?.transcript?.trim() || '';
      if (!transcript) {
        setVoiceMessage(t.voiceHint);
        return;
      }
      const parsed = parseVoiceTranscript(transcript);
      const next: FarmerInput = { ...input };
      if (parsed.vegetableId) {
        const veg = getVegetableById(parsed.vegetableId);
        next.vegetableId = parsed.vegetableId;
        next.maxStorageDays = veg.defaultShelfLifeDays;
        next.holdDays = Math.min(next.holdDays, veg.defaultShelfLifeDays);
      }
      if (parsed.quantity) {
        next.quantity = parsed.quantity;
        if (parsed.unit) next.unit = parsed.unit;
      }
      if (parsed.grade) {
        next.grade = parsed.grade;
      }
      if (parsed.location) {
        next.location = parsed.location;
      }
      onChange(next);
      setVoiceMessage(`"${transcript}"`);
    };

    recognition.onerror = (event) => {
      setVoiceMessage(
        event.error === 'not-allowed' || event.error === 'service-not-allowed'
          ? 'Microphone permission was denied. Allow microphone access in your browser site settings (or open in a new tab), or type details below.'
          : t.voiceHint
      );
      setListening(false);
    };

    recognition.onend = () => {
      setListening(false);
    };

    try {
      recognition.start();
    } catch {
      setListening(false);
      setVoiceMessage(t.voiceUnsupported);
    }
  };

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        onSubmit();
      }}
      className={isSidebar ? 'p-4' : 'rounded-xl border border-[#E2E6DE] bg-white p-5 sm:p-6'}
    >
      <div className={isSidebar ? 'mb-4 flex flex-col gap-2.5' : 'mb-5 flex flex-wrap items-center justify-between gap-3'}>
        {!isSidebar && (
          <div>
            <h2 className="text-lg font-semibold text-[#142318]">{t.formTitle}</h2>
            <p className="text-xs text-[#526056] mt-0.5">{t.voiceHint}</p>
          </div>
        )}
        {isSidebar && <p className="text-xs text-[#526056]">{t.voiceHint}</p>}
        <button
          type="button"
          onClick={handleVoiceInput}
          className={`inline-flex items-center justify-center gap-2 rounded-lg border px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1F6E43] ${
            isSidebar ? 'w-full ' : ''
          }${
            listening
              ? 'border-[#B91C1C] bg-[#FEF2F2] text-[#B91C1C]'
              : 'border-[#D4DDD6] bg-[#F6F8F5] text-[#142318] hover:bg-[#EAF0EB]'
          }`}
        >
          {listening ? <MicOff className="h-4 w-4" aria-hidden="true" /> : <Mic className="h-4 w-4" aria-hidden="true" />}
          {listening ? t.voiceListening : t.voiceButton}
        </button>
      </div>

      {voiceMessage && (
        <div
          role="status"
          className="mb-4 rounded-lg border border-[#D9E2DC] bg-[#F3F6F3] px-3 py-2 text-xs text-[#142318]"
        >
          {voiceMessage}
        </div>
      )}

      {validationError && (
        <div
          role="alert"
          className="mb-4 rounded-lg border border-[#FECACA] bg-[#FEF2F2] px-3.5 py-2.5 text-sm font-medium text-[#B91C1C]"
        >
          {validationError}
        </div>
      )}

      <div className={isSidebar ? 'grid grid-cols-1 gap-3.5' : 'grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3'}>
        {/* Indian State / UT */}
        <div>
          <label htmlFor={`${idPrefix}state-select`} className="block text-xs font-semibold text-[#2E3F33] mb-1.5">
            State / Union Territory
          </label>
          <select
            id={`${idPrefix}state-select`}
            value={selectedState}
            onChange={(e) => handleStateChange(e.target.value)}
            className="w-full rounded-lg border border-[#D4DDD6] bg-white px-3 py-2.5 text-sm text-[#142318] focus:border-[#1F6E43] focus:outline-none focus:ring-2 focus:ring-[#1F6E43]/20"
          >
            <option value="">All States &amp; UTs (36)</option>
            {INDIA_STATES_AND_DISTRICTS.map((st) => (
              <option key={st.name} value={st.name}>
                {st.name}
              </option>
            ))}
          </select>
        </div>

        {/* District */}
        <div>
          <label htmlFor={`${idPrefix}district-select`} className="block text-xs font-semibold text-[#2E3F33] mb-1.5">
            District
          </label>
          <select
            id={`${idPrefix}district-select`}
            value={selectedDistrict}
            onChange={(e) => handleDistrictChange(e.target.value)}
            disabled={!activeStateEntry}
            className="w-full rounded-lg border border-[#D4DDD6] bg-white px-3 py-2.5 text-sm text-[#142318] disabled:bg-[#F3F6F3] disabled:text-[#7A887E] focus:border-[#1F6E43] focus:outline-none focus:ring-2 focus:ring-[#1F6E43]/20"
          >
            <option value="">
              {activeStateEntry
                ? `Select district (${activeStateEntry.districts.length})`
                : 'Choose a state first'}
            </option>
            {activeStateEntry?.districts.map((dist) => (
              <option key={dist} value={dist}>
                {dist}
              </option>
            ))}
          </select>
        </div>

        {/* Location */}
        <div>
          <label htmlFor={`${idPrefix}farmer-location`} className="block text-xs font-semibold text-[#2E3F33] mb-1.5">
            {t.locationLabel}
          </label>
          <input
            id={`${idPrefix}farmer-location`}
            list={`${idPrefix}location-presets`}
            type="text"
            value={input.location}
            onChange={(e) => onChange({ ...input, location: e.target.value })}
            placeholder={t.locationPlaceholder}
            className="w-full rounded-lg border border-[#D4DDD6] bg-white px-3 py-2.5 text-sm text-[#142318] focus:border-[#1F6E43] focus:outline-none focus:ring-2 focus:ring-[#1F6E43]/20"
            required
          />
          <datalist id={`${idPrefix}location-presets`}>
            {LOCATION_PRESETS.map((city) => (
              <option key={city} value={city} />
            ))}
          </datalist>
        </div>

        {/* Vegetable */}
        <div>
          <label htmlFor={`${idPrefix}vegetable-select`} className="block text-xs font-semibold text-[#2E3F33] mb-1.5">
            {t.vegetableLabel}
          </label>
          <select
            id={`${idPrefix}vegetable-select`}
            value={input.vegetableId}
            onChange={(e) => handleVegetableChange(e.target.value)}
            className="w-full rounded-lg border border-[#D4DDD6] bg-white px-3 py-2.5 text-sm text-[#142318] focus:border-[#1F6E43] focus:outline-none focus:ring-2 focus:ring-[#1F6E43]/20"
          >
            {VEGETABLES.map((veg) => (
              <option key={veg.id} value={veg.id}>
                {t.vegNames[veg.id] ?? veg.name}
              </option>
            ))}
          </select>
        </div>

        {/* Custom vegetable name */}
        {input.vegetableId === 'other' && (
          <div>
            <label htmlFor={`${idPrefix}custom-vegetable`} className="block text-xs font-semibold text-[#2E3F33] mb-1.5">
              {t.customVegetableLabel}
            </label>
            <input
              id={`${idPrefix}custom-vegetable`}
              type="text"
              value={input.customVegetableName ?? ''}
              onChange={(e) => onChange({ ...input, customVegetableName: e.target.value })}
              placeholder={t.customVegetablePlaceholder}
              className="w-full rounded-lg border border-[#D4DDD6] bg-white px-3 py-2.5 text-sm text-[#142318] focus:border-[#1F6E43] focus:outline-none focus:ring-2 focus:ring-[#1F6E43]/20"
              required
            />
          </div>
        )}

        {/* Quantity + unit segmented toggle */}
        <div>
          <label htmlFor={`${idPrefix}quantity-input`} className="block text-xs font-semibold text-[#2E3F33] mb-1.5">
            {t.quantityLabel}
          </label>
          <div className="flex items-stretch gap-2">
            <input
              id={`${idPrefix}quantity-input`}
              type="number"
              min="0.1"
              step="any"
              value={input.quantity}
              onChange={(e) => onChange({ ...input, quantity: Number(e.target.value) })}
              className="min-w-0 flex-1 rounded-lg border border-[#D4DDD6] bg-white px-3 py-2.5 text-sm font-mono tabular-nums text-[#142318] focus:border-[#1F6E43] focus:outline-none focus:ring-2 focus:ring-[#1F6E43]/20"
              required
            />
            <div className="inline-flex rounded-lg border border-[#D4DDD6] bg-[#F3F6F3] p-0.5 shrink-0">
              <button
                type="button"
                onClick={() => onChange({ ...input, unit: 'kg' })}
                className={`rounded-md px-2.5 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                  input.unit === 'kg'
                    ? 'bg-white text-[#142318] shadow-xs'
                    : 'text-[#526056] hover:text-[#142318]'
                }`}
              >
                {t.unitKg}
              </button>
              <button
                type="button"
                onClick={() => onChange({ ...input, unit: 'tonnes' })}
                className={`rounded-md px-2.5 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                  input.unit === 'tonnes'
                    ? 'bg-white text-[#142318] shadow-xs'
                    : 'text-[#526056] hover:text-[#142318]'
                }`}
              >
                {t.unitTonnes}
              </button>
            </div>
          </div>
        </div>

        {/* Quality / Grade */}
        <div>
          <label htmlFor={`${idPrefix}quality-grade`} className="block text-xs font-semibold text-[#2E3F33] mb-1.5">
            {t.gradeLabel}
          </label>
          <select
            id={`${idPrefix}quality-grade`}
            value={input.grade}
            onChange={(e) => onChange({ ...input, grade: e.target.value as QualityGrade })}
            className="w-full rounded-lg border border-[#D4DDD6] bg-white px-3 py-2.5 text-sm text-[#142318] focus:border-[#1F6E43] focus:outline-none focus:ring-2 focus:ring-[#1F6E43]/20"
          >
            <option value="A">{t.gradeA}</option>
            <option value="B">{t.gradeB}</option>
            <option value="C">{t.gradeC}</option>
          </select>
        </div>

        {/* Harvest date */}
        <div>
          <label htmlFor={`${idPrefix}harvest-date`} className="block text-xs font-semibold text-[#2E3F33] mb-1.5">
            {t.harvestDateLabel}
          </label>
          <input
            id={`${idPrefix}harvest-date`}
            type="date"
            value={input.harvestDate}
            onChange={(e) => onChange({ ...input, harvestDate: e.target.value })}
            className="w-full rounded-lg border border-[#D4DDD6] bg-white px-3 py-2.5 text-sm font-mono tabular-nums text-[#142318] focus:border-[#1F6E43] focus:outline-none focus:ring-2 focus:ring-[#1F6E43]/20"
          />
        </div>

        {/* Max storage life */}
        <div>
          <label htmlFor={`${idPrefix}max-storage`} className="block text-xs font-semibold text-[#2E3F33] mb-1.5">
            {t.storageDaysLabel}
          </label>
          <input
            id={`${idPrefix}max-storage`}
            type="number"
            min="0"
            max="180"
            value={input.maxStorageDays}
            onChange={(e) => {
              const nextMax = Math.max(0, Math.min(180, Number(e.target.value)));
              onChange({
                ...input,
                maxStorageDays: nextMax,
                holdDays: Math.min(input.holdDays, nextMax),
              });
            }}
            className="w-full rounded-lg border border-[#D4DDD6] bg-white px-3 py-2.5 text-sm font-mono tabular-nums text-[#142318] focus:border-[#1F6E43] focus:outline-none focus:ring-2 focus:ring-[#1F6E43]/20"
          />
        </div>

        {/* Transport cost per km */}
        <div>
          <label htmlFor={`${idPrefix}transport-cost`} className="block text-xs font-semibold text-[#2E3F33] mb-1.5">
            {t.transportPerKmLabel} ({curInfo.symbol})
          </label>
          <input
            id={`${idPrefix}transport-cost`}
            type="number"
            min="0"
            step="any"
            value={displayCost(input.transportCostPerKmInr)}
            onChange={(e) =>
              onChange({
                ...input,
                transportCostPerKmInr: Math.max(0, convertToInr(Number(e.target.value), currency)),
              })
            }
            className="w-full rounded-lg border border-[#D4DDD6] bg-white px-3 py-2.5 text-sm font-mono tabular-nums text-[#142318] focus:border-[#1F6E43] focus:outline-none focus:ring-2 focus:ring-[#1F6E43]/20"
          />
        </div>

        {/* Storage cost per day */}
        <div>
          <label htmlFor={`${idPrefix}storage-cost`} className="block text-xs font-semibold text-[#2E3F33] mb-1.5">
            {t.storagePerDayLabel} ({curInfo.symbol})
          </label>
          <input
            id={`${idPrefix}storage-cost`}
            type="number"
            min="0"
            step="any"
            value={displayCost(input.storageCostPerDayInr)}
            onChange={(e) =>
              onChange({
                ...input,
                storageCostPerDayInr: Math.max(0, convertToInr(Number(e.target.value), currency)),
              })
            }
            className="w-full rounded-lg border border-[#D4DDD6] bg-white px-3 py-2.5 text-sm font-mono tabular-nums text-[#142318] focus:border-[#1F6E43] focus:outline-none focus:ring-2 focus:ring-[#1F6E43]/20"
          />
        </div>

        {/* Handling cost total */}
        <div>
          <label htmlFor={`${idPrefix}handling-cost`} className="block text-xs font-semibold text-[#2E3F33] mb-1.5">
            {t.handlingCostLabel} ({curInfo.symbol})
          </label>
          <input
            id={`${idPrefix}handling-cost`}
            type="number"
            min="0"
            step="any"
            value={displayCost(input.handlingCostInr)}
            onChange={(e) =>
              onChange({
                ...input,
                handlingCostInr: Math.max(0, convertToInr(Number(e.target.value), currency)),
              })
            }
            className="w-full rounded-lg border border-[#D4DDD6] bg-white px-3 py-2.5 text-sm font-mono tabular-nums text-[#142318] focus:border-[#1F6E43] focus:outline-none focus:ring-2 focus:ring-[#1F6E43]/20"
          />
        </div>
      </div>

      {/* Hold days slider + submit */}
      <div
        className={
          isSidebar
            ? 'mt-4 flex flex-col gap-3.5 border-t border-[#E8ECE6] pt-4'
            : 'mt-5 flex flex-col gap-4 border-t border-[#E8ECE6] pt-5 sm:flex-row sm:items-end sm:justify-between'
        }
      >
        <div className={isSidebar ? 'w-full' : 'flex-1 max-w-md'}>
          <div className="flex items-center justify-between text-xs font-semibold text-[#2E3F33] mb-1.5">
            <label htmlFor={`${idPrefix}hold-days-slider`}>{t.holdDaysLabel}</label>
            <span className="font-mono tabular-nums text-[#1F6E43]">
              {input.holdDays === 0 ? t.sellToday : `+${input.holdDays} ${t.daysLabel}`}
            </span>
          </div>
          <input
            id={`${idPrefix}hold-days-slider`}
            type="range"
            min="0"
            max={Math.max(0, Math.min(7, input.maxStorageDays))}
            value={Math.min(input.holdDays, Math.min(7, input.maxStorageDays))}
            onChange={(e) => onChange({ ...input, holdDays: Number(e.target.value) })}
            className="w-full accent-[#1F6E43] cursor-pointer"
          />
        </div>

        <button
          type="submit"
          disabled={loading}
          className={`inline-flex items-center justify-center gap-2 rounded-lg bg-[#142318] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#1F3425] disabled:opacity-60 transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1F6E43] focus-visible:ring-offset-2 ${
            isSidebar ? 'w-full' : ''
          }`}
        >
          <RefreshCw className={`h-4 w-4 ${loading ? 'animate-spin' : ''}`} aria-hidden="true" />
          {t.recalculateBtn}
        </button>
      </div>
    </form>
  );
}
