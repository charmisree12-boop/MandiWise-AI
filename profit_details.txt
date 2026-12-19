import {
  CURRENCY_MAP,
  FX_SIMULATED_NOTICE,
  VEGETABLES,
  getMarketsForLocation,
  getVegetableById,
} from '../data/catalog.ts';
import type {
  CurrencyCode,
  DailyForecastPoint,
  FarmerInput,
  MarketComparisonResponse,
  MarketProfitResult,
  QualityGrade,
  TimingOption,
  TraderOfferComparison,
  TraderOfferInput,
  UncertaintyLevel,
} from '../types/market.ts';

export const QUALITY_MULTIPLIERS: Record<QualityGrade, number> = {
  A: 1.12,
  B: 1.0,
  C: 0.82,
};

export const GRADE_SPOILAGE_FACTOR: Record<QualityGrade, number> = {
  A: 0.85,
  B: 1.0,
  C: 1.35,
};

export function toQuantityKg(quantity: number, unit: 'kg' | 'tonnes'): number {
  const safe = Number.isFinite(quantity) && quantity > 0 ? quantity : 0;
  return unit === 'tonnes' ? safe * 1000 : safe;
}

export function convertFromInr(amountInr: number, currency: CurrencyCode): number {
  const info = CURRENCY_MAP[currency] ?? CURRENCY_MAP.INR;
  return amountInr * info.ratePerInr;
}

export function convertToInr(amountInCurrency: number, currency: CurrencyCode): number {
  const info = CURRENCY_MAP[currency] ?? CURRENCY_MAP.INR;
  return amountInCurrency / info.ratePerInr;
}

export function formatMoney(amountInr: number, currency: CurrencyCode): string {
  const info = CURRENCY_MAP[currency] ?? CURRENCY_MAP.INR;
  const converted = convertFromInr(amountInr, currency);
  const absFormatted = new Intl.NumberFormat('en-US', {
    minimumFractionDigits: info.decimals,
    maximumFractionDigits: info.decimals,
  }).format(Math.abs(converted));
  const sign = converted < 0 ? '-' : '';
  const spaced = info.symbol.length > 1 ? `${info.symbol} ` : info.symbol;
  return `${sign}${spaced}${absFormatted}`;
}

export function formatUnitPrice(amountInrPerKg: number, currency: CurrencyCode): string {
  const info = CURRENCY_MAP[currency] ?? CURRENCY_MAP.INR;
  const converted = convertFromInr(amountInrPerKg, currency);
  const absFormatted = new Intl.NumberFormat('en-US', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(Math.abs(converted));
  const sign = converted < 0 ? '-' : '';
  const spaced = info.symbol.length > 1 ? `${info.symbol} ` : info.symbol;
  return `${sign}${spaced}${absFormatted}`;
}

export function daysBetweenDates(startIso: string, endDate: Date): number {
  const parsed = Date.parse(startIso);
  if (Number.isNaN(parsed)) return 0;
  const startUtc = new Date(parsed);
  const s = Date.UTC(startUtc.getUTCFullYear(), startUtc.getUTCMonth(), startUtc.getUTCDate());
  const e = Date.UTC(endDate.getUTCFullYear(), endDate.getUTCMonth(), endDate.getUTCDate());
  const diffDays = Math.floor((e - s) / (1000 * 60 * 60 * 24));
  return Math.max(0, diffDays);
}

function deterministicWave(seed: number, day: number): number {
  const raw = Math.sin(seed * 1.7 + day * 1.15) * 0.6 + Math.cos(seed * 0.9 + day * 0.7) * 0.4;
  return raw;
}

function round2(n: number): number {
  return Math.round(n * 100) / 100;
}

function classifyUncertainty(spreadPct: number): UncertaintyLevel {
  if (spreadPct >= 22) return 'High';
  if (spreadPct >= 12) return 'Medium';
  return 'Low';
}

export interface PriceOverrideEntry {
  marketName: string;
  priceInrPerKg: number;
}

export function buildForecastSeries(
  todayBasePriceInrPerKg: number,
  dailyTrend: number,
  volatility: number,
  marketSeed: number,
  days = 7
): DailyForecastPoint[] {
  const points: DailyForecastPoint[] = [];
  for (let day = 0; day <= days; day++) {
    const drift = day === 0 ? 0 : dailyTrend * day + deterministicWave(marketSeed, day) * volatility * 0.28;
    const expected = Math.max(4, round2(todayBasePriceInrPerKg * (1 + drift)));
    const uncertaintyBand = day === 0 ? volatility * 0.35 : volatility * (0.45 + day * 0.16);
    const low = Math.max(3, round2(expected * (1 - uncertaintyBand)));
    const high = round2(expected * (1 + uncertaintyBand));
    points.push({
      dayOffset: day,
      expectedPriceInrPerKg: expected,
      lowPriceInrPerKg: low,
      highPriceInrPerKg: high,
    });
  }
  return points;
}

function computeMarketResult(
  input: FarmerInput,
  marketName: string,
  region: string,
  marketType: 'wholesale' | 'terminal' | 'regional' | 'direct',
  distanceKm: number,
  todayBasePriceInrPerKg: number,
  priceSource: 'simulated' | 'farmer_override',
  dailySpoilageRate: number,
  trendPerDay: number,
  volatility: number,
  holdDays: number,
  referenceDate: Date,
  marketIndex: number
): MarketProfitResult {
  const quantityKg = toQuantityKg(input.quantity, input.unit);
  const clampedHold = Math.max(0, Math.min(Math.max(0, input.maxStorageDays), Math.round(holdDays)));
  const ageAtToday = daysBetweenDates(input.harvestDate, referenceDate);
  const daysSinceHarvestAtSale = ageAtToday + clampedHold;

  const forecastSeries = buildForecastSeries(
    todayBasePriceInrPerKg,
    trendPerDay,
    volatility,
    marketIndex + 1 + distanceKm * 0.03,
    7
  );

  const chosenDayIdx = Math.min(clampedHold, forecastSeries.length - 1);
  const chosenPoint = forecastSeries[chosenDayIdx];

  const qualityMult = QUALITY_MULTIPLIERS[input.grade];
  const effectivePriceInrPerKg = round2(chosenPoint.expectedPriceInrPerKg * qualityMult);

  // Spoilage compounds gently with age, transit distance, and grade; capped at 85%
  const distanceFactor = 1 + distanceKm / 400;
  const shelfLifePenalty =
    input.maxStorageDays > 0 && daysSinceHarvestAtSale > input.maxStorageDays
      ? (daysSinceHarvestAtSale - input.maxStorageDays) * 0.14
      : 0;
  const rawSpoilage =
    dailySpoilageRate * GRADE_SPOILAGE_FACTOR[input.grade] * distanceFactor * Math.max(1, daysSinceHarvestAtSale) * 0.65 +
    shelfLifePenalty;
  const spoilageRate = round2(Math.min(0.85, Math.max(0.01, rawSpoilage)));

  const sellingRevenueInr = round2(quantityKg * effectivePriceInrPerKg);
  const transportCostInr = round2(Math.max(0, distanceKm * Math.max(0, input.transportCostPerKmInr)));
  const storageCostInr = round2(clampedHold * Math.max(0, input.storageCostPerDayInr));
  const handlingCostInr = round2(Math.max(0, input.handlingCostInr));
  const spoilageCostInr = round2(sellingRevenueInr * spoilageRate);

  const totalCostsInr = round2(transportCostInr + storageCostInr + handlingCostInr + spoilageCostInr);
  const netProfitInr = round2(sellingRevenueInr - totalCostsInr);
  const profitPerKgInr = quantityKg > 0 ? round2(netProfitInr / quantityKg) : 0;
  const profitMarginPct = sellingRevenueInr > 0 ? round2((netProfitInr / sellingRevenueInr) * 100) : 0;

  const spreadPct =
    chosenPoint.expectedPriceInrPerKg > 0
      ? round2(((chosenPoint.highPriceInrPerKg - chosenPoint.lowPriceInrPerKg) / chosenPoint.expectedPriceInrPerKg) * 100)
      : 0;

  return {
    marketName,
    region,
    marketType,
    distanceKm,
    priceSource,
    todayBasePriceInrPerKg: round2(todayBasePriceInrPerKg * qualityMult),
    effectivePriceInrPerKg,
    forecast3DayInrPerKg: round2(forecastSeries[3].expectedPriceInrPerKg * qualityMult),
    forecast7DayInrPerKg: round2(forecastSeries[7].expectedPriceInrPerKg * qualityMult),
    forecastSeries: forecastSeries.map((pt) => ({
      dayOffset: pt.dayOffset,
      expectedPriceInrPerKg: round2(pt.expectedPriceInrPerKg * qualityMult),
      lowPriceInrPerKg: round2(pt.lowPriceInrPerKg * qualityMult),
      highPriceInrPerKg: round2(pt.highPriceInrPerKg * qualityMult),
    })),
    quantityKg,
    daysSinceHarvestAtSale,
    spoilageRate,
    sellingRevenueInr,
    transportCostInr,
    storageCostInr,
    handlingCostInr,
    spoilageCostInr,
    totalCostsInr,
    netProfitInr,
    profitPerKgInr,
    profitMarginPct,
    uncertaintyLevel: classifyUncertainty(spreadPct),
    uncertaintySpreadPct: spreadPct,
    rank: 1,
  };
}

export function compareMarkets(
  input: FarmerInput,
  overrides: PriceOverrideEntry[] = [],
  referenceDate: Date = new Date()
): MarketComparisonResponse {
  const vegetable = getVegetableById(input.vegetableId);
  const vegetableLabel =
    input.vegetableId === 'other' && input.customVegetableName?.trim()
      ? input.customVegetableName.trim()
      : vegetable.name;

  const templates = getMarketsForLocation(input.location);
  const overrideMap = new Map<string, number>();
  for (const ov of overrides) {
    if (Number.isFinite(ov.priceInrPerKg) && ov.priceInrPerKg > 0) {
      overrideMap.set(ov.marketName.trim().toLowerCase(), ov.priceInrPerKg);
    }
  }

  // Compute results for user's selected holdDays
  const buildForHoldDay = (holdDay: number): MarketProfitResult[] => {
    const computed = templates.map((tpl, idx) => {
      const overridePrice = overrideMap.get(tpl.name.trim().toLowerCase());
      const basePrice =
        overridePrice !== undefined
          ? overridePrice
          : round2(vegetable.basePriceInrPerKg * tpl.priceMultiplier);
      const priceSource = overridePrice !== undefined ? 'farmer_override' : 'simulated';
      const volatility = Math.max(0.03, vegetable.volatility + tpl.volatilityOffset);

      return computeMarketResult(
        input,
        tpl.name,
        tpl.region,
        tpl.marketType,
        tpl.distanceKm,
        basePrice,
        priceSource,
        vegetable.dailySpoilageRate,
        vegetable.trendPerDay,
        volatility,
        holdDay,
        referenceDate,
        idx
      );
    });

    computed.sort((a, b) => b.netProfitInr - a.netProfitInr);
    return computed.map((item, idx) => ({ ...item, rank: idx + 1 }));
  };

  const selectedHold = Math.max(0, Math.min(Math.max(0, input.maxStorageDays), Math.round(input.holdDays)));
  const markets = buildForHoldDay(selectedHold);

  // Compare hold days 0..min(7, maxStorageDays) to suggest best selling day
  const maxCheckDay = Math.min(7, Math.max(0, Math.round(input.maxStorageDays)));
  const timingOptions: TimingOption[] = [];
  for (let d = 0; d <= maxCheckDay; d++) {
    const dayMarkets = buildForHoldDay(d);
    const top = dayMarkets[0];
    timingOptions.push({
      holdDays: d,
      bestMarketName: top.marketName,
      bestNetProfitInr: top.netProfitInr,
      spoilageRate: top.spoilageRate,
      expectedPriceInrPerKg: top.effectivePriceInrPerKg,
    });
  }

  const optimalTiming = timingOptions.reduce((best, cur) =>
    cur.bestNetProfitInr > best.bestNetProfitInr ? cur : best
  );

  const hasOverride = markets.some((m) => m.priceSource === 'farmer_override');
  const allOverride = markets.every((m) => m.priceSource === 'farmer_override');
  const dataSourceLabel = allOverride
    ? 'Farmer-entered market quotes'
    : hasOverride
      ? 'Mixed: Farmer-entered quotes + Simulated reference prices'
      : 'Simulated reference market prices (not live mandi feed)';

  const bestMarket = markets[0];
  const runnerUpMarket = markets[1] ?? markets[0];

  const avgSpread =
    markets.reduce((sum, m) => sum + m.uncertaintySpreadPct, 0) / Math.max(1, markets.length);

  return {
    input: {
      ...input,
      holdDays: selectedHold,
    },
    vegetableLabel,
    dataSourceLabel,
    fxNotice: FX_SIMULATED_NOTICE,
    evaluatedAt: referenceDate.toISOString(),
    bestMarket,
    runnerUpMarket,
    markets,
    optimalTiming,
    timingOptions,
    overallUncertainty: classifyUncertainty(avgSpread),
  };
}

export interface ParsedVoiceInput {
  vegetableId?: string;
  customVegetableName?: string;
  quantity?: number;
  unit?: 'kg' | 'tonnes';
  location?: string;
  grade?: QualityGrade;
  waitDays?: number;
  offeredPricePerKg?: number;
}

const VOICE_VEG_KEYWORDS: Record<string, string[]> = {
  tomato: ['tomato', 'tomatoes', 'tamatar', 'టమాటా', 'टमाटर', 'தக்காளி', 'ಟೊಮ್ಯಾಟೊ', 'തക്കാളി', 'टोमॅटो', 'টমেটো', 'ٹماٹر'],
  onion: ['onion', 'onions', 'pyaz', 'ఉల్లిపాయ', 'ప్యాజ్', 'प्याज', 'வெங்காயம்', 'ಈರುಳ್ಳಿ', 'സവാള', 'कांदा', 'পেঁয়াজ', 'پیاز'],
  potato: ['potato', 'potatoes', 'aloo', 'బంగాళదుంప', 'आलू', 'உருளைக்கிழங்கு', 'ಆಲೂಗಡ್ಡೆ', 'ഉരുളക്കിழങ്ങ്', 'बटाटा', 'আলু', 'آلو'],
  brinjal: ['brinjal', 'eggplant', 'baingan', 'వంకాయ', 'बैंगन', 'கத்திரிக்காய்', 'ಬದನೆಕಾಯಿ', 'വഴുതനങ്ങ', 'वांगी', 'বেগুন', 'بینگن'],
  carrot: ['carrot', 'gajar', 'క్యారెట్', 'गाजर', 'கேரட்', 'ಕ್ಯಾರೆಟ್', 'കാരറ്റ്', 'গাজর', 'گاجر'],
  cabbage: ['cabbage', 'gobhi', 'క్యాబేజీ', 'पत्ता गोभी', 'முட்டைக்கோஸ்', 'ಎಲೆಕೋಸು', 'കാബേജ്', 'कोबी', 'বাঁধাকপি', 'بند گوبھی'],
  cauliflower: ['cauliflower', 'phool gobhi', 'కాలీఫ్లవర్', 'फूलगोभी', 'காலிஃபிளவர்', 'ಹೂಕೋಸು', 'കോളിഫ്ലവർ', 'फ्लॉवर', 'ফুলকপি', 'پھول گوبھی'],
  chilli: ['chilli', 'chili', 'mirchi', 'మిర్చి', 'మిరప', 'मिर्च', 'மிளகாய்', 'ಮೆಣಸಿನಕಾಯಿ', 'മുളക്', 'मिरची', 'লঙ্কা', 'مرچ'],
  beans: ['beans', 'bean', 'బీన్స్', 'बीन्स', 'பீன்ஸ்', 'ಬೀನ್ಸ್', 'ബീൻസ്', 'শিম'],
  spinach: ['spinach', 'palak', 'పాలకూర', 'पालक', 'கீரை', 'ಪಾಲಕ್', 'ചീര', 'পালং'],
  cucumber: ['cucumber', 'kheera', 'దోసకాయ', 'खीरा', 'வெள்ளரி', 'ಸೌತೆಕಾಯಿ', 'വെള്ളരിക്ക', 'काकडी', 'শসা', 'کھیرا'],
  ladies_finger: ['ladies finger', 'okra', 'bhindi', 'బెండకాయ', 'भिंडी', 'வெண்டைக்காய்', 'ಬೆಂಡೆಕಾಯಿ', 'വെണ്ടയ്ക്ക', 'भेंडी', 'ঢেঁড়স', 'بھنڈی'],
  green_peas: ['green peas', 'peas', 'matar', 'బఠానీ', 'मटर', 'பட்டாணி', 'ಬಟಾಣಿ', 'പച്ചപ്പട്ടാണി', 'वाटाणा', 'মটরশুঁটি', 'مٹر'],
  beetroot: ['beetroot', 'beet', 'బీట్‌రూట్', 'चुकंदर', 'பீட்ரூட்', 'ಬೀಟ್‌ರೂಟ್', 'ബീറ്റ്റൂട്ട്', 'बीट', 'বিট', 'چقندر'],
};

const KNOWN_LOCATIONS = [
  'Guntur',
  'Hyderabad',
  'Bengaluru',
  'Bangalore',
  'Pune',
  'Chennai',
  'Kochi',
  'Kolkata',
  'Lucknow',
  'Vijayawada',
  'Nashik',
  'Warangal',
  'Jaipur',
  'Ahmedabad',
  'Surat',
  'Nagpur',
  'Indore',
  'Bhopal',
  'Patna',
  'Ludhiana',
  'Coimbatore',
  'Madurai',
  'Mysuru',
  'Visakhapatnam',
];

export function parseVoiceTranscript(raw: string): ParsedVoiceInput {
  const result: ParsedVoiceInput = {};
  const text = raw.trim();
  if (!text) return result;
  const lower = text.toLowerCase();

  // Quantity + unit extraction
  const qtyMatch = lower.match(/(\d+(?:\.\d+)?)\s*(kg|kgs|kilo|kilos|kilogram|kilograms|tonne|tonnes|ton|tons|క్వింటాల్|కిలో|किलो|டன்|টন)?/);
  if (qtyMatch) {
    const val = Number.parseFloat(qtyMatch[1]);
    if (Number.isFinite(val) && val > 0) {
      const unitToken = qtyMatch[2] ?? '';
      if (/ton|டன்/.test(unitToken)) {
        result.quantity = val;
        result.unit = 'tonnes';
      } else {
        result.quantity = val;
        result.unit = 'kg';
      }
    }
  }

  // Offered trader price per kg extraction
  const priceMatch = lower.match(
    /(?:offer(?:ed|ing)?|price|rate|trader|buyer|at|for|₹|rs\.?|inr|\$|usd)\s*(\d+(?:\.\d+)?)\s*(?:rupees?|rs\.?|inr|dollars?|usd|per\s*kg|\/kg)?/i
  );
  if (priceMatch) {
    const price = Number.parseFloat(priceMatch[1]);
    if (Number.isFinite(price) && price > 0 && price !== result.quantity) {
      result.offeredPricePerKg = price;
    }
  } else {
    const perKgMatch = lower.match(/(\d+(?:\.\d+)?)\s*(?:rupees?|rs\.?|₹|\/|\s*per)\s*(?:per\s*)?(?:kg|kilo)/i);
    if (perKgMatch) {
      const price = Number.parseFloat(perKgMatch[1]);
      if (Number.isFinite(price) && price > 0) {
        result.offeredPricePerKg = price;
      }
    }
  }

  // Waiting days extraction
  const waitMatch = lower.match(/(?:wait(?:ing)?|hold|store|after)\s*(\d+)\s*(?:day|days)/i);
  if (waitMatch) {
    const days = Number.parseInt(waitMatch[1], 10);
    if (Number.isFinite(days) && days >= 0 && days <= 180) {
      result.waitDays = days;
    }
  }

  // Vegetable detection across multilingual keywords
  for (const veg of VEGETABLES) {
    if (veg.id === 'other') continue;
    const keywords = VOICE_VEG_KEYWORDS[veg.id] ?? [veg.name.toLowerCase()];
    if (keywords.some((kw) => lower.includes(kw.toLowerCase()))) {
      result.vegetableId = veg.id;
      break;
    }
  }

  // Grade detection
  if (/grade\s*a|premium|first quality|best quality/.test(lower)) {
    result.grade = 'A';
  } else if (/grade\s*c|economy|low grade/.test(lower)) {
    result.grade = 'C';
  } else if (/grade\s*b|standard|medium/.test(lower)) {
    result.grade = 'B';
  }

  // Location detection from known cities or "in <City>" / "at <City>"
  for (const city of KNOWN_LOCATIONS) {
    if (lower.includes(city.toLowerCase())) {
      result.location = city === 'Bangalore' ? 'Bengaluru' : city;
      break;
    }
  }
  if (!result.location) {
    const locMatch = text.match(/(?:\bin\b|\bat\b|\bfrom\b|\bnear\b)\s+([A-Za-z][A-Za-z\s]{2,24})/i);
    if (locMatch) {
      result.location = locMatch[1].trim().replace(/[.,!?]+$/, '');
    }
  }

  return result;
}

/**
 * Compares a trader's confirmed farm-gate offer against the app's nearby market options
 * using the exact same net-proceeds formula (after storage, handling, and spoilage costs).
 * Farm-gate trader pickup assumes 0 km farmer transport cost.
 */
export function compareTraderOffer(
  offerInput: TraderOfferInput,
  overrides: PriceOverrideEntry[] = [],
  referenceDate: Date = new Date()
): TraderOfferComparison {
  const vegetable = getVegetableById(offerInput.vegetableId);
  const quantityKg = toQuantityKg(offerInput.quantity, offerInput.unit);
  const clampedWait = Math.max(0, Math.min(Math.max(0, offerInput.maxStorageDays), Math.round(offerInput.waitDays)));
  const ageAtToday = daysBetweenDates(offerInput.harvestDate, referenceDate);
  const daysSinceHarvestAtSale = ageAtToday + clampedWait;

  // Farm-gate trader offer spoilage uses 0 km transport distance factor (1.0)
  const shelfLifePenalty =
    offerInput.maxStorageDays > 0 && daysSinceHarvestAtSale > offerInput.maxStorageDays
      ? (daysSinceHarvestAtSale - offerInput.maxStorageDays) * 0.14
      : 0;
  const rawSpoilage =
    vegetable.dailySpoilageRate *
      GRADE_SPOILAGE_FACTOR[offerInput.grade] *
      Math.max(1, daysSinceHarvestAtSale) *
      0.65 +
    shelfLifePenalty;
  const spoilageRate = round2(Math.min(0.85, Math.max(0.01, rawSpoilage)));

  const offeredPrice = Math.max(0, offerInput.offeredPricePerKgInr);
  const grossRevenueInr = round2(quantityKg * offeredPrice);
  const transportCostInr = 0; // Trader buys at farm gate
  const storageCostInr = round2(clampedWait * Math.max(0, offerInput.storageCostPerDayInr));
  const handlingCostInr = round2(Math.max(0, offerInput.handlingCostInr));
  const spoilageCostInr = round2(grossRevenueInr * spoilageRate);
  const totalCostsInr = round2(transportCostInr + storageCostInr + handlingCostInr + spoilageCostInr);
  const netProceedsInr = round2(grossRevenueInr - totalCostsInr);
  const netPerKgInr = quantityKg > 0 ? round2(netProceedsInr / quantityKg) : 0;

  const marketComparison = compareMarkets(
    {
      location: offerInput.location,
      vegetableId: offerInput.vegetableId,
      customVegetableName: offerInput.customVegetableName,
      quantity: offerInput.quantity,
      unit: offerInput.unit,
      grade: offerInput.grade,
      harvestDate: offerInput.harvestDate,
      maxStorageDays: offerInput.maxStorageDays,
      holdDays: clampedWait,
      transportCostPerKmInr: offerInput.transportCostPerKmInr,
      storageCostPerDayInr: offerInput.storageCostPerDayInr,
      handlingCostInr: offerInput.handlingCostInr,
    },
    overrides,
    referenceDate
  );

  const diffVsBestMarketInr = round2(netProceedsInr - marketComparison.bestMarket.netProfitInr);
  const diffVsRunnerUpInr = round2(netProceedsInr - marketComparison.runnerUpMarket.netProfitInr);

  const threshold = Math.max(100, marketComparison.bestMarket.netProfitInr * 0.015);
  const verdict =
    diffVsBestMarketInr > threshold
      ? 'offer_better'
      : diffVsBestMarketInr < -threshold
        ? 'offer_worse'
        : 'roughly_equal';

  return {
    offer: {
      offeredPricePerKgInr: round2(offeredPrice),
      quantityKg,
      waitDays: clampedWait,
      spoilageRate,
      grossRevenueInr,
      transportCostInr,
      storageCostInr,
      handlingCostInr,
      spoilageCostInr,
      totalCostsInr,
      netProceedsInr,
      netPerKgInr,
    },
    marketComparison,
    diffVsBestMarketInr,
    diffVsRunnerUpInr,
    verdict,
  };
}
