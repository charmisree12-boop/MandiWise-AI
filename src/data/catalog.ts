import type {
  CurrencyCode,
  CurrencyOption,
  LanguageCode,
  LanguageOption,
  MarketTemplate,
  VegetableItem,
} from '../types/market.ts';

export const LANGUAGES: LanguageOption[] = [
  // Primary Indian Languages (all 22 Eighth Schedule + English)
  { code: 'en', nativeName: 'English', englishName: 'English', speechLocale: 'en-IN', dir: 'ltr' },
  { code: 'te', nativeName: 'తెలుగు', englishName: 'Telugu', speechLocale: 'te-IN', dir: 'ltr' },
  { code: 'hi', nativeName: 'हिन्दी', englishName: 'Hindi', speechLocale: 'hi-IN', dir: 'ltr' },
  { code: 'ta', nativeName: 'தமிழ்', englishName: 'Tamil', speechLocale: 'ta-IN', dir: 'ltr' },
  { code: 'kn', nativeName: 'ಕನ್ನಡ', englishName: 'Kannada', speechLocale: 'kn-IN', dir: 'ltr' },
  { code: 'ml', nativeName: 'മലയാളം', englishName: 'Malayalam', speechLocale: 'ml-IN', dir: 'ltr' },
  { code: 'mr', nativeName: 'मराठी', englishName: 'Marathi', speechLocale: 'mr-IN', dir: 'ltr' },
  { code: 'bn', nativeName: 'বাংলা', englishName: 'Bengali', speechLocale: 'bn-IN', dir: 'ltr' },
  { code: 'gu', nativeName: 'ગુજરાતી', englishName: 'Gujarati', speechLocale: 'gu-IN', dir: 'ltr' },
  { code: 'pa', nativeName: 'ਪੰਜਾਬੀ', englishName: 'Punjabi', speechLocale: 'pa-IN', dir: 'ltr' },
  { code: 'or', nativeName: 'ଓଡ଼ିଆ', englishName: 'Odia', speechLocale: 'or-IN', dir: 'ltr' },
  { code: 'as', nativeName: 'অসমীয়া', englishName: 'Assamese', speechLocale: 'as-IN', dir: 'ltr' },
  { code: 'ur', nativeName: 'اردو', englishName: 'Urdu', speechLocale: 'ur-IN', dir: 'rtl' },
  { code: 'ks', nativeName: 'کٲشُر', englishName: 'Kashmiri', speechLocale: 'ks-IN', dir: 'rtl' },
  { code: 'kok', nativeName: 'कोंकणी', englishName: 'Konkani', speechLocale: 'kok-IN', dir: 'ltr' },
  { code: 'mai', nativeName: 'मैथिली', englishName: 'Maithili', speechLocale: 'mai-IN', dir: 'ltr' },
  { code: 'mni', nativeName: 'মৈতৈলোন্', englishName: 'Manipuri', speechLocale: 'mni-IN', dir: 'ltr' },
  { code: 'ne', nativeName: 'नेपाली', englishName: 'Nepali', speechLocale: 'ne-NP', dir: 'ltr' },
  { code: 'sa', nativeName: 'संस्कृतम्', englishName: 'Sanskrit', speechLocale: 'sa-IN', dir: 'ltr' },
  { code: 'sat', nativeName: 'ᱥᱟᱱᱛᱟᱲᱤ', englishName: 'Santali', speechLocale: 'sat-IN', dir: 'ltr' },
  { code: 'sd', nativeName: 'سنڌي', englishName: 'Sindhi', speechLocale: 'sd-IN', dir: 'rtl' },
  { code: 'brx', nativeName: 'बड़ो', englishName: 'Bodo', speechLocale: 'brx-IN', dir: 'ltr' },
  { code: 'doi', nativeName: 'डोगरी', englishName: 'Dogri', speechLocale: 'doi-IN', dir: 'ltr' },
  // Global Languages
  { code: 'es', nativeName: 'Español', englishName: 'Spanish', speechLocale: 'es-ES', dir: 'ltr' },
  { code: 'fr', nativeName: 'Français', englishName: 'French', speechLocale: 'fr-FR', dir: 'ltr' },
  { code: 'ar', nativeName: 'العربية', englishName: 'Arabic', speechLocale: 'ar-SA', dir: 'rtl' },
  { code: 'pt', nativeName: 'Português', englishName: 'Portuguese', speechLocale: 'pt-BR', dir: 'ltr' },
  { code: 'de', nativeName: 'Deutsch', englishName: 'German', speechLocale: 'de-DE', dir: 'ltr' },
  { code: 'ru', nativeName: 'Русский', englishName: 'Russian', speechLocale: 'ru-RU', dir: 'ltr' },
  { code: 'zh', nativeName: '中文', englishName: 'Chinese', speechLocale: 'zh-CN', dir: 'ltr' },
  { code: 'ja', nativeName: '日本語', englishName: 'Japanese', speechLocale: 'ja-JP', dir: 'ltr' },
  { code: 'id', nativeName: 'Bahasa Indonesia', englishName: 'Indonesian', speechLocale: 'id-ID', dir: 'ltr' },
  { code: 'th', nativeName: 'ไทย', englishName: 'Thai', speechLocale: 'th-TH', dir: 'ltr' },
  { code: 'vi', nativeName: 'Tiếng Việt', englishName: 'Vietnamese', speechLocale: 'vi-VN', dir: 'ltr' },
  { code: 'sw', nativeName: 'Kiswahili', englishName: 'Swahili', speechLocale: 'sw-KE', dir: 'ltr' },
];

export const CURRENCIES: CurrencyOption[] = [
  { code: 'INR', symbol: '₹', name: 'Indian Rupee', ratePerInr: 1, decimals: 0 },
  { code: 'USD', symbol: '$', name: 'US Dollar', ratePerInr: 0.0119, decimals: 2 },
  { code: 'EUR', symbol: '€', name: 'Euro', ratePerInr: 0.011, decimals: 2 },
  { code: 'GBP', symbol: '£', name: 'British Pound', ratePerInr: 0.0094, decimals: 2 },
  { code: 'AED', symbol: 'AED', name: 'UAE Dirham', ratePerInr: 0.0437, decimals: 2 },
  { code: 'SAR', symbol: 'SAR', name: 'Saudi Riyal', ratePerInr: 0.0446, decimals: 2 },
  { code: 'JPY', symbol: '¥', name: 'Japanese Yen', ratePerInr: 1.82, decimals: 0 },
  { code: 'CNY', symbol: '¥', name: 'Chinese Yuan', ratePerInr: 0.086, decimals: 2 },
  { code: 'CAD', symbol: 'CA$', name: 'Canadian Dollar', ratePerInr: 0.0165, decimals: 2 },
  { code: 'AUD', symbol: 'A$', name: 'Australian Dollar', ratePerInr: 0.0182, decimals: 2 },
  { code: 'NZD', symbol: 'NZ$', name: 'New Zealand Dollar', ratePerInr: 0.0199, decimals: 2 },
  { code: 'SGD', symbol: 'S$', name: 'Singapore Dollar', ratePerInr: 0.016, decimals: 2 },
  { code: 'HKD', symbol: 'HK$', name: 'Hong Kong Dollar', ratePerInr: 0.0926, decimals: 2 },
  { code: 'CHF', symbol: 'CHF', name: 'Swiss Franc', ratePerInr: 0.0105, decimals: 2 },
  { code: 'KRW', symbol: '₩', name: 'South Korean Won', ratePerInr: 16.4, decimals: 0 },
  { code: 'THB', symbol: '฿', name: 'Thai Baht', ratePerInr: 0.41, decimals: 2 },
  { code: 'MYR', symbol: 'RM', name: 'Malaysian Ringgit', ratePerInr: 0.0525, decimals: 2 },
  { code: 'IDR', symbol: 'Rp', name: 'Indonesian Rupiah', ratePerInr: 188, decimals: 0 },
  { code: 'PHP', symbol: '₱', name: 'Philippine Peso', ratePerInr: 0.69, decimals: 2 },
  { code: 'VND', symbol: '₫', name: 'Vietnamese Dong', ratePerInr: 301, decimals: 0 },
  { code: 'PKR', symbol: '₨', name: 'Pakistani Rupee', ratePerInr: 3.31, decimals: 0 },
  { code: 'BDT', symbol: '৳', name: 'Bangladeshi Taka', ratePerInr: 1.42, decimals: 0 },
  { code: 'LKR', symbol: 'Rs', name: 'Sri Lankan Rupee', ratePerInr: 3.55, decimals: 0 },
  { code: 'NPR', symbol: 'रु', name: 'Nepalese Rupee', ratePerInr: 1.6, decimals: 0 },
  { code: 'BTN', symbol: 'Nu', name: 'Bhutanese Ngultrum', ratePerInr: 1.0, decimals: 0 },
  { code: 'MVR', symbol: 'Rf', name: 'Maldivian Rufiyaa', ratePerInr: 0.184, decimals: 2 },
  { code: 'AFN', symbol: '؋', name: 'Afghan Afghani', ratePerInr: 0.83, decimals: 0 },
  { code: 'QAR', symbol: 'QAR', name: 'Qatari Riyal', ratePerInr: 0.0433, decimals: 2 },
  { code: 'KWD', symbol: 'KWD', name: 'Kuwaiti Dinar', ratePerInr: 0.00365, decimals: 3 },
  { code: 'OMR', symbol: 'OMR', name: 'Omani Rial', ratePerInr: 0.00458, decimals: 3 },
  { code: 'BHD', symbol: 'BHD', name: 'Bahraini Dinar', ratePerInr: 0.00449, decimals: 3 },
  { code: 'EGP', symbol: 'E£', name: 'Egyptian Pound', ratePerInr: 0.585, decimals: 2 },
  { code: 'ZAR', symbol: 'R', name: 'South African Rand', ratePerInr: 0.214, decimals: 2 },
  { code: 'NGN', symbol: '₦', name: 'Nigerian Naira', ratePerInr: 19.2, decimals: 0 },
  { code: 'KES', symbol: 'KSh', name: 'Kenyan Shilling', ratePerInr: 1.54, decimals: 0 },
  { code: 'GHS', symbol: 'GH₵', name: 'Ghanaian Cedi', ratePerInr: 0.185, decimals: 2 },
  { code: 'MAD', symbol: 'MAD', name: 'Moroccan Dirham', ratePerInr: 0.118, decimals: 2 },
  { code: 'TRY', symbol: '₺', name: 'Turkish Lira', ratePerInr: 0.41, decimals: 2 },
  { code: 'ILS', symbol: '₪', name: 'Israeli Shekel', ratePerInr: 0.044, decimals: 2 },
  { code: 'RUB', symbol: '₽', name: 'Russian Ruble', ratePerInr: 1.18, decimals: 0 },
  { code: 'BRL', symbol: 'R$', name: 'Brazilian Real', ratePerInr: 0.068, decimals: 2 },
  { code: 'MXN', symbol: 'MX$', name: 'Mexican Peso', ratePerInr: 0.238, decimals: 2 },
  { code: 'ARS', symbol: 'AR$', name: 'Argentine Peso', ratePerInr: 12.1, decimals: 0 },
  { code: 'CLP', symbol: 'CL$', name: 'Chilean Peso', ratePerInr: 11.4, decimals: 0 },
  { code: 'COP', symbol: 'CO$', name: 'Colombian Peso', ratePerInr: 51.8, decimals: 0 },
  { code: 'SEK', symbol: 'kr', name: 'Swedish Krona', ratePerInr: 0.129, decimals: 2 },
  { code: 'NOK', symbol: 'kr', name: 'Norwegian Krone', ratePerInr: 0.131, decimals: 2 },
  { code: 'DKK', symbol: 'kr', name: 'Danish Krone', ratePerInr: 0.082, decimals: 2 },
  { code: 'PLN', symbol: 'zł', name: 'Polish Zloty', ratePerInr: 0.048, decimals: 2 },
];

export const CURRENCY_MAP: Record<CurrencyCode, CurrencyOption> = CURRENCIES.reduce(
  (acc, cur) => {
    acc[cur.code] = cur;
    return acc;
  },
  {} as Record<CurrencyCode, CurrencyOption>
);

export const LANGUAGE_MAP: Record<LanguageCode, LanguageOption> = LANGUAGES.reduce(
  (acc, lang) => {
    acc[lang.code] = lang;
    return acc;
  },
  {} as Record<LanguageCode, LanguageOption>
);

/**
 * Simulated reference exchange rate note. Never presented as live banking FX rates.
 */
export const FX_SIMULATED_NOTICE = 'Simulated reference exchange rates (baseline: Dec 2026)';

export const VEGETABLES: VegetableItem[] = [
  {
    id: 'tomato',
    name: 'Tomato',
    basePriceInrPerKg: 26,
    defaultShelfLifeDays: 5,
    dailySpoilageRate: 0.048,
    volatility: 0.14,
    handlingInrPer100Kg: 65,
    trendPerDay: 0.022,
  },
  {
    id: 'onion',
    name: 'Onion',
    basePriceInrPerKg: 34,
    defaultShelfLifeDays: 21,
    dailySpoilageRate: 0.011,
    volatility: 0.11,
    handlingInrPer100Kg: 50,
    trendPerDay: 0.018,
  },
  {
    id: 'potato',
    name: 'Potato',
    basePriceInrPerKg: 22,
    defaultShelfLifeDays: 30,
    dailySpoilageRate: 0.008,
    volatility: 0.06,
    handlingInrPer100Kg: 48,
    trendPerDay: 0.007,
  },
  {
    id: 'brinjal',
    name: 'Brinjal',
    basePriceInrPerKg: 32,
    defaultShelfLifeDays: 4,
    dailySpoilageRate: 0.052,
    volatility: 0.1,
    handlingInrPer100Kg: 62,
    trendPerDay: 0.012,
  },
  {
    id: 'carrot',
    name: 'Carrot',
    basePriceInrPerKg: 44,
    defaultShelfLifeDays: 10,
    dailySpoilageRate: 0.02,
    volatility: 0.08,
    handlingInrPer100Kg: 60,
    trendPerDay: 0.01,
  },
  {
    id: 'cabbage',
    name: 'Cabbage',
    basePriceInrPerKg: 19,
    defaultShelfLifeDays: 8,
    dailySpoilageRate: 0.026,
    volatility: 0.09,
    handlingInrPer100Kg: 45,
    trendPerDay: 0.008,
  },
  {
    id: 'cauliflower',
    name: 'Cauliflower',
    basePriceInrPerKg: 28,
    defaultShelfLifeDays: 5,
    dailySpoilageRate: 0.045,
    volatility: 0.12,
    handlingInrPer100Kg: 58,
    trendPerDay: 0.015,
  },
  {
    id: 'chilli',
    name: 'Chilli',
    basePriceInrPerKg: 68,
    defaultShelfLifeDays: 7,
    dailySpoilageRate: 0.028,
    volatility: 0.13,
    handlingInrPer100Kg: 75,
    trendPerDay: 0.016,
  },
  {
    id: 'beans',
    name: 'Beans',
    basePriceInrPerKg: 54,
    defaultShelfLifeDays: 4,
    dailySpoilageRate: 0.05,
    volatility: 0.11,
    handlingInrPer100Kg: 70,
    trendPerDay: 0.014,
  },
  {
    id: 'spinach',
    name: 'Spinach',
    basePriceInrPerKg: 24,
    defaultShelfLifeDays: 2,
    dailySpoilageRate: 0.095,
    volatility: 0.12,
    handlingInrPer100Kg: 72,
    trendPerDay: -0.005,
  },
  {
    id: 'cucumber',
    name: 'Cucumber',
    basePriceInrPerKg: 25,
    defaultShelfLifeDays: 5,
    dailySpoilageRate: 0.042,
    volatility: 0.09,
    handlingInrPer100Kg: 55,
    trendPerDay: 0.009,
  },
  {
    id: 'ladies_finger',
    name: 'Ladies Finger',
    basePriceInrPerKg: 42,
    defaultShelfLifeDays: 3,
    dailySpoilageRate: 0.068,
    volatility: 0.11,
    handlingInrPer100Kg: 68,
    trendPerDay: 0.013,
  },
  {
    id: 'green_peas',
    name: 'Green Peas',
    basePriceInrPerKg: 62,
    defaultShelfLifeDays: 4,
    dailySpoilageRate: 0.055,
    volatility: 0.13,
    handlingInrPer100Kg: 74,
    trendPerDay: 0.019,
  },
  {
    id: 'beetroot',
    name: 'Beetroot',
    basePriceInrPerKg: 35,
    defaultShelfLifeDays: 14,
    dailySpoilageRate: 0.015,
    volatility: 0.07,
    handlingInrPer100Kg: 52,
    trendPerDay: 0.006,
  },
  {
    id: 'other',
    name: 'Other (Custom)',
    basePriceInrPerKg: 36,
    defaultShelfLifeDays: 6,
    dailySpoilageRate: 0.035,
    volatility: 0.1,
    handlingInrPer100Kg: 60,
    trendPerDay: 0.01,
  },
];

export const LOCATION_PRESETS = [
  'Guntur',
  'Hyderabad',
  'Bengaluru',
  'Pune',
  'Chennai',
  'Kochi',
  'Kolkata',
  'Lucknow',
];

const REGIONAL_MARKETS: Record<string, MarketTemplate[]> = {
  guntur: [
    { name: 'Guntur Rythu Bazar', region: 'Guntur, AP', distanceKm: 6, priceMultiplier: 0.96, volatilityOffset: -0.01, marketType: 'direct' },
    { name: 'Tenali Wholesale Yard', region: 'Guntur, AP', distanceKm: 28, priceMultiplier: 1.03, volatilityOffset: 0.0, marketType: 'regional' },
    { name: 'Vijayawada Gollapudi Mandi', region: 'NTR, AP', distanceKm: 42, priceMultiplier: 1.14, volatilityOffset: 0.02, marketType: 'terminal' },
    { name: 'Narasaraopet Market Yard', region: 'Palnadu, AP', distanceKm: 51, priceMultiplier: 1.07, volatilityOffset: 0.01, marketType: 'wholesale' },
    { name: 'Hyderabad Bowenpally Terminal', region: 'Telangana', distanceKm: 268, priceMultiplier: 1.24, volatilityOffset: 0.04, marketType: 'terminal' },
  ],
  hyderabad: [
    { name: 'Gudimalkapur Vegetable Market', region: 'Hyderabad, TS', distanceKm: 10, priceMultiplier: 1.01, volatilityOffset: 0.01, marketType: 'wholesale' },
    { name: 'Bowenpally Terminal Mandi', region: 'Secunderabad, TS', distanceKm: 16, priceMultiplier: 1.09, volatilityOffset: 0.01, marketType: 'terminal' },
    { name: 'Mehdipatnam Rythu Bazar', region: 'Hyderabad, TS', distanceKm: 12, priceMultiplier: 0.98, volatilityOffset: -0.01, marketType: 'direct' },
    { name: 'Shadnagar Agricultural Yard', region: 'Ranga Reddy, TS', distanceKm: 54, priceMultiplier: 0.95, volatilityOffset: -0.02, marketType: 'regional' },
    { name: 'Warangal Enumamula Mandi', region: 'Warangal, TS', distanceKm: 146, priceMultiplier: 1.16, volatilityOffset: 0.03, marketType: 'terminal' },
  ],
  bengaluru: [
    { name: 'KR Market (City Market)', region: 'Bengaluru, KA', distanceKm: 11, priceMultiplier: 1.04, volatilityOffset: 0.02, marketType: 'wholesale' },
    { name: 'Yeshwanthpur APMC Yard', region: 'Bengaluru, KA', distanceKm: 18, priceMultiplier: 1.12, volatilityOffset: 0.01, marketType: 'terminal' },
    { name: 'Kolar APMC Mandi', region: 'Kolar, KA', distanceKm: 68, priceMultiplier: 1.06, volatilityOffset: 0.02, marketType: 'regional' },
    { name: 'Chikkaballapur Market Yard', region: 'KA', distanceKm: 59, priceMultiplier: 0.99, volatilityOffset: 0.0, marketType: 'regional' },
    { name: 'Hosur Uzhavar Sandhai', region: 'Tamil Nadu', distanceKm: 43, priceMultiplier: 1.08, volatilityOffset: 0.01, marketType: 'direct' },
  ],
  pune: [
    { name: 'Gultekdi Market Yard (APMC)', region: 'Pune, MH', distanceKm: 12, priceMultiplier: 1.08, volatilityOffset: 0.01, marketType: 'terminal' },
    { name: 'Chakan Wholesale Mandi', region: 'Pune, MH', distanceKm: 34, priceMultiplier: 1.02, volatilityOffset: 0.0, marketType: 'regional' },
    { name: 'Manchar Agricultural Yard', region: 'Pune, MH', distanceKm: 62, priceMultiplier: 0.97, volatilityOffset: -0.01, marketType: 'wholesale' },
    { name: 'Pimpri Vegetable Market', region: 'PCMC, MH', distanceKm: 20, priceMultiplier: 1.05, volatilityOffset: 0.01, marketType: 'direct' },
    { name: 'Mumbai Vashi APMC Terminal', region: 'Navi Mumbai, MH', distanceKm: 138, priceMultiplier: 1.25, volatilityOffset: 0.04, marketType: 'terminal' },
  ],
  chennai: [
    { name: 'Koyambedu Wholesale Market', region: 'Chennai, TN', distanceKm: 14, priceMultiplier: 1.11, volatilityOffset: 0.02, marketType: 'terminal' },
    { name: 'Thirumazhisai Regional Yard', region: 'Thiruvallur, TN', distanceKm: 26, priceMultiplier: 1.02, volatilityOffset: 0.0, marketType: 'regional' },
    { name: 'Mylapore Uzhavar Sandhai', region: 'Chennai, TN', distanceKm: 10, priceMultiplier: 0.99, volatilityOffset: -0.01, marketType: 'direct' },
    { name: 'Kanchipuram Mandi', region: 'Kanchipuram, TN', distanceKm: 72, priceMultiplier: 1.06, volatilityOffset: 0.01, marketType: 'wholesale' },
    { name: 'Vellore Nethaji Market', region: 'Vellore, TN', distanceKm: 136, priceMultiplier: 1.17, volatilityOffset: 0.03, marketType: 'terminal' },
  ],
  kochi: [
    { name: 'Ernakulam Market', region: 'Kochi, KL', distanceKm: 9, priceMultiplier: 1.05, volatilityOffset: 0.01, marketType: 'wholesale' },
    { name: 'Maradu Wholesale Yard', region: 'Ernakulam, KL', distanceKm: 14, priceMultiplier: 1.12, volatilityOffset: 0.02, marketType: 'terminal' },
    { name: 'Aluva Market', region: 'Ernakulam, KL', distanceKm: 24, priceMultiplier: 1.01, volatilityOffset: 0.0, marketType: 'regional' },
    { name: 'Thrissur Sakthan Market', region: 'Thrissur, KL', distanceKm: 74, priceMultiplier: 1.14, volatilityOffset: 0.02, marketType: 'terminal' },
    { name: 'Muvattupuzha Farmers Yard', region: 'Ernakulam, KL', distanceKm: 41, priceMultiplier: 0.98, volatilityOffset: -0.01, marketType: 'direct' },
  ],
  kolkata: [
    { name: 'Koley Market (Sealdah)', region: 'Kolkata, WB', distanceKm: 11, priceMultiplier: 1.09, volatilityOffset: 0.02, marketType: 'terminal' },
    { name: 'Mechua Fruit & Veg Hub', region: 'Kolkata, WB', distanceKm: 9, priceMultiplier: 1.03, volatilityOffset: 0.01, marketType: 'wholesale' },
    { name: 'Barasat Wholesale Yard', region: 'North 24 Parganas, WB', distanceKm: 28, priceMultiplier: 0.97, volatilityOffset: -0.01, marketType: 'regional' },
    { name: 'Sheoraphuli Haat', region: 'Hooghly, WB', distanceKm: 32, priceMultiplier: 1.05, volatilityOffset: 0.01, marketType: 'regional' },
    { name: 'Burdwan Krishi Mandi', region: 'Purba Bardhaman, WB', distanceKm: 102, priceMultiplier: 1.16, volatilityOffset: 0.03, marketType: 'terminal' },
  ],
  lucknow: [
    { name: 'Dubagga Mandi', region: 'Lucknow, UP', distanceKm: 12, priceMultiplier: 1.04, volatilityOffset: 0.01, marketType: 'wholesale' },
    { name: 'Sitapur Road Naveen Mandi', region: 'Lucknow, UP', distanceKm: 18, priceMultiplier: 1.1, volatilityOffset: 0.02, marketType: 'terminal' },
    { name: 'Barabanki Mandi Yard', region: 'Barabanki, UP', distanceKm: 31, priceMultiplier: 0.98, volatilityOffset: -0.01, marketType: 'regional' },
    { name: 'Unnao Agricultural Market', region: 'Unnao, UP', distanceKm: 64, priceMultiplier: 1.06, volatilityOffset: 0.01, marketType: 'regional' },
    { name: 'Kanpur Chakeri Terminal', region: 'Kanpur, UP', distanceKm: 88, priceMultiplier: 1.18, volatilityOffset: 0.03, marketType: 'terminal' },
  ],
};

function hashLocation(input: string): number {
  let hash = 0;
  for (let i = 0; i < input.length; i++) {
    hash = (hash * 31 + input.charCodeAt(i)) % 100000;
  }
  return Math.abs(hash);
}

/**
 * Returns 5 realistic nearby wholesale markets (simulated reference templates).
 */
export function getMarketsForLocation(location: string): MarketTemplate[] {
  const normalized = location.trim().toLowerCase();
  for (const key of Object.keys(REGIONAL_MARKETS)) {
    if (normalized.includes(key)) {
      return REGIONAL_MARKETS[key];
    }
  }

  const label = location.trim() || 'Local Area';
  const seed = hashLocation(normalized || 'local');
  const distOffset = seed % 7;
  const priceJitter = ((seed % 5) - 2) * 0.01;

  return [
    {
      name: `${label} Farmers Direct Market`,
      region: label,
      distanceKm: 6 + (distOffset % 5),
      priceMultiplier: 0.96 + priceJitter,
      volatilityOffset: -0.01,
      marketType: 'direct',
    },
    {
      name: `${label} Town Wholesale Yard`,
      region: label,
      distanceKm: 18 + distOffset,
      priceMultiplier: 1.03 + priceJitter,
      volatilityOffset: 0.0,
      marketType: 'wholesale',
    },
    {
      name: `District APMC Mandi`,
      region: `${label} Region`,
      distanceKm: 36 + distOffset * 2,
      priceMultiplier: 1.12 + priceJitter,
      volatilityOffset: 0.015,
      marketType: 'terminal',
    },
    {
      name: `North Highway Produce Hub`,
      region: `${label} Region`,
      distanceKm: 58 + distOffset * 2,
      priceMultiplier: 1.08 + priceJitter,
      volatilityOffset: 0.02,
      marketType: 'regional',
    },
    {
      name: `Metro Terminal Mandi`,
      region: `Regional Corridor`,
      distanceKm: 112 + distOffset * 5,
      priceMultiplier: 1.22 + priceJitter,
      volatilityOffset: 0.035,
      marketType: 'terminal',
    },
  ];
}

export function getVegetableById(id: string): VegetableItem {
  return VEGETABLES.find((v) => v.id === id) ?? VEGETABLES[VEGETABLES.length - 1];
}
