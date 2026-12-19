export type LanguageCode =
  | 'en'
  | 'te'
  | 'hi'
  | 'ta'
  | 'kn'
  | 'ml'
  | 'mr'
  | 'bn'
  | 'ur'
  | 'gu'
  | 'pa'
  | 'or'
  | 'as'
  | 'ks'
  | 'kok'
  | 'mai'
  | 'mni'
  | 'ne'
  | 'sa'
  | 'sat'
  | 'sd'
  | 'brx'
  | 'doi'
  | 'es'
  | 'fr'
  | 'ar'
  | 'pt'
  | 'de'
  | 'ru'
  | 'zh'
  | 'ja'
  | 'id'
  | 'th'
  | 'vi'
  | 'sw';

export type CurrencyCode =
  | 'INR'
  | 'USD'
  | 'EUR'
  | 'GBP'
  | 'AED'
  | 'SAR'
  | 'JPY'
  | 'CNY'
  | 'CAD'
  | 'AUD'
  | 'NZD'
  | 'SGD'
  | 'HKD'
  | 'CHF'
  | 'KRW'
  | 'THB'
  | 'MYR'
  | 'IDR'
  | 'PHP'
  | 'VND'
  | 'PKR'
  | 'BDT'
  | 'LKR'
  | 'NPR'
  | 'BTN'
  | 'MVR'
  | 'AFN'
  | 'QAR'
  | 'KWD'
  | 'OMR'
  | 'BHD'
  | 'EGP'
  | 'ZAR'
  | 'NGN'
  | 'KES'
  | 'GHS'
  | 'MAD'
  | 'TRY'
  | 'ILS'
  | 'RUB'
  | 'BRL'
  | 'MXN'
  | 'ARS'
  | 'CLP'
  | 'COP'
  | 'SEK'
  | 'NOK'
  | 'DKK'
  | 'PLN';

export type QualityGrade = 'A' | 'B' | 'C';

export type QuantityUnit = 'kg' | 'tonnes';

export type UncertaintyLevel = 'Low' | 'Medium' | 'High';

export type PriceSource = 'simulated' | 'farmer_override';

export interface LanguageOption {
  code: LanguageCode;
  nativeName: string;
  englishName: string;
  speechLocale: string;
  dir: 'ltr' | 'rtl';
}

export interface CurrencyOption {
  code: CurrencyCode;
  symbol: string;
  name: string;
  /** Number of target currency units per 1 INR (simulated reference FX rate). */
  ratePerInr: number;
  decimals: number;
}

export interface VegetableItem {
  id: string;
  name: string;
  /** Simulated reference wholesale price in INR per kg (Grade B baseline). */
  basePriceInrPerKg: number;
  /** Typical shelf life in days under basic farm storage. */
  defaultShelfLifeDays: number;
  /** Daily fractional spoilage rate during ambient storage/transit. */
  dailySpoilageRate: number;
  /** Price volatility multiplier (0.04 = low, 0.14 = high). */
  volatility: number;
  /** Typical handling benchmark in INR per 100 kg. */
  handlingInrPer100Kg: number;
  /** Simple 7-day baseline price drift factor (per day, e.g., +0.015 means mild upward trend). */
  trendPerDay: number;
}

export interface MarketTemplate {
  name: string;
  region: string;
  distanceKm: number;
  /** Relative price factor compared to vegetable baseline (e.g. 1.06 = +6%). */
  priceMultiplier: number;
  /** Extra local volatility offset. */
  volatilityOffset: number;
  marketType: 'wholesale' | 'terminal' | 'regional' | 'direct';
}

export interface FarmerInput {
  location: string;
  vegetableId: string;
  customVegetableName?: string;
  quantity: number;
  unit: QuantityUnit;
  grade: QualityGrade;
  harvestDate: string; // YYYY-MM-DD
  maxStorageDays: number;
  holdDays: number;
  transportCostPerKmInr: number;
  storageCostPerDayInr: number;
  handlingCostInr: number;
}

export interface DailyForecastPoint {
  dayOffset: number; // 0 = today, 1..7 = upcoming days
  expectedPriceInrPerKg: number;
  lowPriceInrPerKg: number;
  highPriceInrPerKg: number;
}

export interface MarketProfitResult {
  marketName: string;
  region: string;
  marketType: 'wholesale' | 'terminal' | 'regional' | 'direct';
  distanceKm: number;
  priceSource: PriceSource;
  todayBasePriceInrPerKg: number;
  effectivePriceInrPerKg: number;
  forecast3DayInrPerKg: number;
  forecast7DayInrPerKg: number;
  forecastSeries: DailyForecastPoint[];
  quantityKg: number;
  daysSinceHarvestAtSale: number;
  spoilageRate: number;
  sellingRevenueInr: number;
  transportCostInr: number;
  storageCostInr: number;
  handlingCostInr: number;
  spoilageCostInr: number;
  totalCostsInr: number;
  netProfitInr: number;
  profitPerKgInr: number;
  profitMarginPct: number;
  uncertaintyLevel: UncertaintyLevel;
  uncertaintySpreadPct: number;
  rank: number;
}

export interface TimingOption {
  holdDays: number;
  bestMarketName: string;
  bestNetProfitInr: number;
  spoilageRate: number;
  expectedPriceInrPerKg: number;
}

export interface MarketComparisonResponse {
  input: FarmerInput;
  vegetableLabel: string;
  dataSourceLabel: string;
  fxNotice: string;
  evaluatedAt: string;
  bestMarket: MarketProfitResult;
  runnerUpMarket: MarketProfitResult;
  markets: MarketProfitResult[];
  optimalTiming: TimingOption;
  timingOptions: TimingOption[];
  overallUncertainty: UncertaintyLevel;
}

export interface AiAdviceResult {
  headline: string;
  bestMarketReason: string;
  runnerUpReason: string;
  timingAdvice: string;
  uncertaintyExplanation: string;
  actionSteps: string[];
  language: LanguageCode;
  model: string;
  generatedAt: string;
}

export interface SavedPlan {
  id: number;
  createdAt: string;
  language: LanguageCode;
  currency: CurrencyCode;
  location: string;
  vegetableLabel: string;
  vegetableId: string;
  quantityKg: number;
  grade: QualityGrade;
  harvestDate: string;
  maxStorageDays: number;
  holdDays: number;
  transportCostPerKmInr: number;
  storageCostPerDayInr: number;
  handlingCostInr: number;
  bestMarketName: string;
  bestNetProfitInr: number;
  runnerUpMarketName: string;
  runnerUpNetProfitInr: number;
  uncertaintyLevel: UncertaintyLevel;
  aiSummary: AiAdviceResult | null;
  markets: MarketProfitResult[];
}

export interface TraderOfferInput {
  location: string;
  vegetableId: string;
  customVegetableName?: string;
  quantity: number;
  unit: QuantityUnit;
  grade: QualityGrade;
  waitDays: number;
  offeredPricePerKgInr: number;
  harvestDate: string;
  maxStorageDays: number;
  transportCostPerKmInr: number;
  storageCostPerDayInr: number;
  handlingCostInr: number;
}

export interface TraderOfferBreakdown {
  offeredPricePerKgInr: number;
  quantityKg: number;
  waitDays: number;
  spoilageRate: number;
  grossRevenueInr: number;
  transportCostInr: number;
  storageCostInr: number;
  handlingCostInr: number;
  spoilageCostInr: number;
  totalCostsInr: number;
  netProceedsInr: number;
  netPerKgInr: number;
}

export interface TraderOfferComparison {
  offer: TraderOfferBreakdown;
  marketComparison: MarketComparisonResponse;
  diffVsBestMarketInr: number; // positive = trader offer pays MORE than best market
  diffVsRunnerUpInr: number; // positive = trader offer pays MORE than runner-up
  verdict: 'offer_better' | 'offer_worse' | 'roughly_equal';
}

export interface OfferParseResult {
  vegetableId?: string;
  customVegetableName?: string;
  quantity?: number;
  unit?: QuantityUnit;
  grade?: QualityGrade;
  location?: string;
  waitDays?: number;
  offeredPricePerKg?: number;
  currencyHint?: CurrencyCode;
  clarityNote?: string;
}

export interface OfferExplanationResult {
  headline: string;
  spokenReply: string;
  comparisonSummary: string;
  costImpactNote: string;
  cautionNote: string;
  language: LanguageCode;
  model: string;
  generatedAt: string;
}
