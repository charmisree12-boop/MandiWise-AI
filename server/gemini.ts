import { GoogleGenAI } from '@google/genai';
import { CURRENCY_MAP, LANGUAGE_MAP } from '../src/data/catalog.ts';
import type {
  AiAdviceResult,
  CurrencyCode,
  LanguageCode,
  MarketComparisonResponse,
} from '../src/types/market.ts';
import { convertFromInr } from '../src/utils/profitCalculator.ts';

const GEMINI_MODEL = 'gemini-helium';

let cachedClient: GoogleGenAI | null = null;
let cachedKey = '';

function getGeminiClient(): GoogleGenAI {
  const apiKey = process.env.GEMINI_API_KEY?.trim() || '';
  if (!apiKey) {
    throw new Error('GEMINI_API_KEY_MISSING');
  }
  if (!cachedClient || cachedKey !== apiKey) {
    cachedClient = new GoogleGenAI({
      apiKey,
      httpOptions: { headers: { 'User-Agent': 'aistudio-build' } },
    });
    cachedKey = apiKey;
  }
  return cachedClient;
}

export async function generateMarketAdvice(
  comparison: MarketComparisonResponse,
  language: LanguageCode,
  currency: CurrencyCode
): Promise<AiAdviceResult> {
  const ai = getGeminiClient();
  const langInfo = LANGUAGE_MAP[language] ?? LANGUAGE_MAP.en;
  const curInfo = CURRENCY_MAP[currency] ?? CURRENCY_MAP.INR;

  const formatCur = (inr: number) => {
    const val = convertFromInr(inr, currency);
    return `${curInfo.symbol}${val.toFixed(curInfo.decimals)}`;
  };

  const marketLines = comparison.markets
    .map((m) => {
      const sourceText = m.priceSource === 'farmer_override' ? 'Farmer-entered local quote' : 'Simulated reference baseline';
      return [
        `#${m.rank} ${m.marketName} (${m.distanceKm} km, ${sourceText})`,
        `Today Price: ${formatCur(m.todayBasePriceInrPerKg)}/kg`,
        `Selected Day (${comparison.input.holdDays}d) Price: ${formatCur(m.effectivePriceInrPerKg)}/kg`,
        `3-Day Est: ${formatCur(m.forecast3DayInrPerKg)}/kg`,
        `7-Day Est: ${formatCur(m.forecast7DayInrPerKg)}/kg`,
        `Revenue: ${formatCur(m.sellingRevenueInr)}`,
        `Transport: ${formatCur(m.transportCostInr)}`,
        `Storage: ${formatCur(m.storageCostInr)}`,
        `Handling: ${formatCur(m.handlingCostInr)}`,
        `Spoilage (${(m.spoilageRate * 100).toFixed(1)}%): ${formatCur(m.spoilageCostInr)}`,
        `Net Profit: ${formatCur(m.netProfitInr)}`,
        `Uncertainty: ${m.uncertaintyLevel} (band spread ~${m.uncertaintySpreadPct.toFixed(1)}%)`,
      ].join(' | ');
    })
    .join('\n');

  const timingLines = comparison.timingOptions
    .map(
      (t) =>
        `Day +${t.holdDays}: Best ${t.bestMarketName}, Net Profit ${formatCur(t.bestNetProfitInr)}, Spoilage ${(t.spoilageRate * 100).toFixed(1)}%`
    )
    .join('\n');

  const prompt = [
    `Analyze this farmer's vegetable selling situation under the principle "Sell Smart, Not Fast".`,
    `Preferred Output Language: ${langInfo.englishName} (${langInfo.nativeName}). Write EVERY single field strictly in ${langInfo.englishName} script/language so a local farmer can read it effortlessly. Keep numbers, currency symbols (${curInfo.code} / ${curInfo.symbol}), and market proper names clear.`,
    `Data Transparency: ${comparison.dataSourceLabel}. If any price is marked "Simulated reference baseline", explicitly remind the farmer briefly to confirm live mandi quotes before dispatch.`,
    `Farmer Input:`,
    `- Location: ${comparison.input.location}`,
    `- Vegetable: ${comparison.vegetableLabel}`,
    `- Quantity: ${comparison.bestMarket.quantityKg} kg`,
    `- Quality Grade: Grade ${comparison.input.grade}`,
    `- Harvest Date: ${comparison.input.harvestDate}`,
    `- Max Storage Life: ${comparison.input.maxStorageDays} days`,
    `- Selected Sell Day Offset: +${comparison.input.holdDays} days`,
    `- Optimal Timing Option by Math: +${comparison.optimalTiming.holdDays} days at ${comparison.optimalTiming.bestMarketName} (${formatCur(comparison.optimalTiming.bestNetProfitInr)})`,
    ``,
    `Ranked Markets:`,
    marketLines,
    ``,
    `Day-by-Day Best Timing Options:`,
    timingLines,
  ].join('\n');

  const interaction = await ai.interactions.create({
    model: GEMINI_MODEL,
    input: prompt,
    system_instruction:
      'You are an experienced, practical agricultural market economist helping smallholder farmers maximize net profit after transport, storage, handling, and spoilage. Be concise, honest, warm, and concrete. Explain clearly why the #1 market beats the others using exact numbers from the input. Explain the runner-up market as a practical backup (e.g., shorter distance or lower spoilage). Explain price uncertainty plainly without jargon. Do NOT invent fake live mandi statistics not provided. Always respond strictly in the requested JSON schema and requested language.',
    store: false,
    response_format: {
      type: 'text',
      mime_type: 'application/json',
      schema: {
        type: 'object',
        properties: {
          headline: {
            type: 'string',
            description: 'One concise recommendation headline (max 14 words) in the requested language.',
          },
          bestMarketReason: {
            type: 'string',
            description: '2-3 clear sentences explaining why the #1 market earns the highest net profit using provided numbers.',
          },
          runnerUpReason: {
            type: 'string',
            description: '2 clear sentences explaining the #2 runner-up market and when a farmer might choose it.',
          },
          timingAdvice: {
            type: 'string',
            description: '2 clear sentences comparing selling today vs waiting based on spoilage and storage cost.',
          },
          uncertaintyExplanation: {
            type: 'string',
            description: '2 plain-language sentences explaining the price uncertainty level and reminding about simulated vs farmer-entered quotes.',
          },
          actionSteps: {
            type: 'array',
            items: { type: 'string' },
            description: 'Exactly 3 short, practical action steps the farmer can take right now.',
          },
        },
        required: [
          'headline',
          'bestMarketReason',
          'runnerUpReason',
          'timingAdvice',
          'uncertaintyExplanation',
          'actionSteps',
        ],
      },
    },
  });

  const rawText = interaction.output_text?.trim();
  if (!rawText) {
    throw new Error('GEMINI_EMPTY_RESPONSE');
  }

  let parsed: {
    headline?: string;
    bestMarketReason?: string;
    runnerUpReason?: string;
    timingAdvice?: string;
    uncertaintyExplanation?: string;
    actionSteps?: string[];
  };

  try {
    parsed = JSON.parse(rawText);
  } catch {
    throw new Error('GEMINI_INVALID_JSON');
  }

  return {
    headline: String(parsed.headline || ''),
    bestMarketReason: String(parsed.bestMarketReason || ''),
    runnerUpReason: String(parsed.runnerUpReason || ''),
    timingAdvice: String(parsed.timingAdvice || ''),
    uncertaintyExplanation: String(parsed.uncertaintyExplanation || ''),
    actionSteps: Array.isArray(parsed.actionSteps)
      ? parsed.actionSteps.slice(0, 4).map((s) => String(s))
      : [],
    language,
    model: GEMINI_MODEL,
    generatedAt: new Date().toISOString(),
  };
}

export async function parseSpokenOffer(
  transcript: string,
  language: LanguageCode,
  currency: CurrencyCode
): Promise<import('../src/types/market.ts').OfferParseResult> {
  const ai = getGeminiClient();
  const langInfo = LANGUAGE_MAP[language] ?? LANGUAGE_MAP.en;
  const curInfo = CURRENCY_MAP[currency] ?? CURRENCY_MAP.INR;

  const interaction = await ai.interactions.create({
    model: GEMINI_MODEL,
    input: [
      `Extract structured farming offer details from the farmer's spoken/typed sentence.`,
      `Farmer language context: ${langInfo.englishName} (${langInfo.nativeName}).`,
      `Active currency context: ${curInfo.code} (${curInfo.symbol}).`,
      `Allowed vegetableId values: tomato, onion, potato, brinjal, carrot, cabbage, cauliflower, chilli, beans, spinach, cucumber, ladies_finger, green_peas, beetroot, other.`,
      `Allowed unit values: kg, tonnes.`,
      `Allowed grade values: A, B, C.`,
      `Transcript: "${transcript}"`,
      `If any field is not mentioned in the transcript, omit it (do NOT invent values). Put a brief note in clarityNote if anything is missing or ambiguous, written in ${langInfo.englishName}.`,
    ].join('\n'),
    system_instruction:
      'You accurately extract spoken/typed farmer produce sale details into strict JSON. Never guess or invent missing numbers or prices. Map local vegetable names (Telugu, Hindi, Tamil, Kannada, Malayalam, Marathi, Bengali, Urdu, Gujarati, Punjabi, etc.) to the exact vegetableId.',
    store: false,
    response_format: {
      type: 'text',
      mime_type: 'application/json',
      schema: {
        type: 'object',
        properties: {
          vegetableId: { type: 'string' },
          customVegetableName: { type: 'string' },
          quantity: { type: 'number' },
          unit: { type: 'string' },
          grade: { type: 'string' },
          location: { type: 'string' },
          waitDays: { type: 'integer' },
          offeredPricePerKg: { type: 'number' },
          clarityNote: { type: 'string' },
        },
        required: ['clarityNote'],
      },
    },
  });

  const rawText = interaction.output_text?.trim();
  if (!rawText) {
    throw new Error('GEMINI_EMPTY_RESPONSE');
  }
  const parsed = JSON.parse(rawText) as Record<string, unknown>;
  const validVegIds = new Set([
    'tomato', 'onion', 'potato', 'brinjal', 'carrot', 'cabbage', 'cauliflower',
    'chilli', 'beans', 'spinach', 'cucumber', 'ladies_finger', 'green_peas', 'beetroot', 'other',
  ]);
  const gradeVal = typeof parsed.grade === 'string' ? parsed.grade.trim().toUpperCase() : '';
  const unitVal = typeof parsed.unit === 'string' ? parsed.unit.trim().toLowerCase() : '';

  return {
    vegetableId:
      typeof parsed.vegetableId === 'string' && validVegIds.has(parsed.vegetableId)
        ? parsed.vegetableId
        : undefined,
    customVegetableName:
      typeof parsed.customVegetableName === 'string' && parsed.customVegetableName.trim()
        ? parsed.customVegetableName.trim().slice(0, 60)
        : undefined,
    quantity:
      typeof parsed.quantity === 'number' && Number.isFinite(parsed.quantity) && parsed.quantity > 0
        ? parsed.quantity
        : undefined,
    unit: unitVal === 'tonnes' || unitVal === 'tonne' || unitVal === 'ton' ? 'tonnes' : unitVal === 'kg' ? 'kg' : undefined,
    grade: gradeVal === 'A' || gradeVal === 'B' || gradeVal === 'C' ? gradeVal : undefined,
    location:
      typeof parsed.location === 'string' && parsed.location.trim()
        ? parsed.location.trim().slice(0, 80)
        : undefined,
    waitDays:
      typeof parsed.waitDays === 'number' && Number.isFinite(parsed.waitDays) && parsed.waitDays >= 0
        ? Math.min(180, Math.round(parsed.waitDays))
        : undefined,
    offeredPricePerKg:
      typeof parsed.offeredPricePerKg === 'number' &&
      Number.isFinite(parsed.offeredPricePerKg) &&
      parsed.offeredPricePerKg > 0
        ? parsed.offeredPricePerKg
        : undefined,
    clarityNote: typeof parsed.clarityNote === 'string' ? parsed.clarityNote.trim() : '',
  };
}

export async function explainTraderOfferComparison(
  result: import('../src/types/market.ts').TraderOfferComparison,
  language: LanguageCode,
  currency: CurrencyCode
): Promise<import('../src/types/market.ts').OfferExplanationResult> {
  const ai = getGeminiClient();
  const langInfo = LANGUAGE_MAP[language] ?? LANGUAGE_MAP.en;
  const curInfo = CURRENCY_MAP[currency] ?? CURRENCY_MAP.INR;
  const fmt = (inr: number) => `${curInfo.symbol}${convertFromInr(inr, currency).toFixed(curInfo.decimals)}`;
  const fmtUnit = (inr: number) => `${curInfo.symbol}${convertFromInr(inr, currency).toFixed(2)}`;

  const { offer, marketComparison, diffVsBestMarketInr, diffVsRunnerUpInr, verdict } = result;
  const best = marketComparison.bestMarket;
  const runner = marketComparison.runnerUpMarket;

  const prompt = [
    `Explain this farmer's trader-offer comparison strictly in ${langInfo.englishName} (${langInfo.nativeName}).`,
    `Write EVERY field (headline, spokenReply, comparisonSummary, costImpactNote, cautionNote) strictly in ${langInfo.englishName} (${langInfo.nativeName}) script/language. Keep only numbers, currency symbols (${curInfo.code} / ${curInfo.symbol}), and market proper names unchanged.`,
    `DO NOT recalculate any numbers and DO NOT guarantee higher live prices. Use ONLY the exact code-calculated figures below.`,
    `Produce: ${marketComparison.vegetableLabel}, ${offer.quantityKg} kg, Grade ${marketComparison.input.grade}, Location: ${marketComparison.input.location}, Wait: ${offer.waitDays} days.`,
    `Trader Offer (farm-gate, 0 km transport): ${fmtUnit(offer.offeredPricePerKgInr)}/kg`,
    `- Gross revenue: ${fmt(offer.grossRevenueInr)}`,
    `- Storage cost: ${fmt(offer.storageCostInr)} | Handling: ${fmt(offer.handlingCostInr)} | Spoilage (${(offer.spoilageRate * 100).toFixed(1)}%): ${fmt(offer.spoilageCostInr)}`,
    `- Net proceeds from Trader Offer: ${fmt(offer.netProceedsInr)} (${fmtUnit(offer.netPerKgInr)}/kg)`,
    `Best Market Option (#1 ${best.marketName}, ${best.distanceKm} km, ${best.priceSource === 'farmer_override' ? 'Farmer quote' : 'Simulated reference'}):`,
    `- Price: ${fmtUnit(best.effectivePriceInrPerKg)}/kg | Transport: ${fmt(best.transportCostInr)} | Storage: ${fmt(best.storageCostInr)} | Handling: ${fmt(best.handlingCostInr)} | Spoilage (${(best.spoilageRate * 100).toFixed(1)}%): ${fmt(best.spoilageCostInr)}`,
    `- Net proceeds: ${fmt(best.netProfitInr)}`,
    `Runner-Up (#2 ${runner.marketName}, ${runner.distanceKm} km): Net proceeds ${fmt(runner.netProfitInr)}`,
    `Difference (Offer minus Best Market): ${diffVsBestMarketInr >= 0 ? '+' : ''}${fmt(diffVsBestMarketInr)}`,
    `Difference (Offer minus Runner-Up): ${diffVsRunnerUpInr >= 0 ? '+' : ''}${fmt(diffVsRunnerUpInr)}`,
    `Code Verdict: ${verdict}`,
    `Data source transparency: ${marketComparison.dataSourceLabel}.`,
    `Create a warm, concise spokenReply (2-3 natural sentences suitable for reading aloud to a farmer in ${langInfo.englishName}).`,
  ].join('\n');

  const interaction = await ai.interactions.create({
    model: GEMINI_MODEL,
    input: prompt,
    system_instruction:
      `You are a trustworthy multilingual agricultural advisor explaining pre-computed math to a farmer. Always write every JSON text field strictly in ${langInfo.englishName} (${langInfo.nativeName}). Keep numbers verbatim, never invent market data, never guarantee future prices, and clearly remind the farmer when reference prices are simulated.`,
    store: false,
    response_format: {
      type: 'text',
      mime_type: 'application/json',
      schema: {
        type: 'object',
        properties: {
          headline: { type: 'string' },
          spokenReply: { type: 'string', description: '2-3 natural sentences meant to be read aloud clearly.' },
          comparisonSummary: { type: 'string' },
          costImpactNote: { type: 'string' },
          cautionNote: { type: 'string' },
        },
        required: ['headline', 'spokenReply', 'comparisonSummary', 'costImpactNote', 'cautionNote'],
      },
    },
  });

  const rawText = interaction.output_text?.trim();
  if (!rawText) {
    throw new Error('GEMINI_EMPTY_RESPONSE');
  }
  const parsed = JSON.parse(rawText) as Record<string, unknown>;

  return {
    headline: String(parsed.headline || ''),
    spokenReply: String(parsed.spokenReply || ''),
    comparisonSummary: String(parsed.comparisonSummary || ''),
    costImpactNote: String(parsed.costImpactNote || ''),
    cautionNote: String(parsed.cautionNote || ''),
    language,
    model: GEMINI_MODEL,
    generatedAt: new Date().toISOString(),
  };
}
