import 'dotenv/config';
import express from 'express';
import path from 'node:path';
import fs from 'node:fs';
import {
  CURRENCIES,
  FX_SIMULATED_NOTICE,
  LANGUAGES,
  LOCATION_PRESETS,
  VEGETABLES,
} from './src/data/catalog.ts';
import type {
  CurrencyCode,
  FarmerInput,
  LanguageCode,
  QualityGrade,
  QuantityUnit,
} from './src/types/market.ts';
import { compareMarkets, compareTraderOffer } from './src/utils/profitCalculator.ts';
import {
  deleteOverride,
  deleteSavedPlan,
  getOverrides,
  insertSavedPlan,
  listSavedPlans,
  upsertOverride,
} from './server/db.ts';
import {
  explainTraderOfferComparison,
  generateMarketAdvice,
  parseSpokenOffer,
} from './server/gemini.ts';

const PORT = Number(process.env.PORT || 3000);
const isProduction = process.env.NODE_ENV === 'production';

const VALID_GRADES = new Set<QualityGrade>(['A', 'B', 'C']);
const VALID_UNITS = new Set<QuantityUnit>(['kg', 'tonnes']);
const VALID_LANGUAGES = new Set<LanguageCode>(LANGUAGES.map((l) => l.code));
const VALID_CURRENCIES = new Set<CurrencyCode>(CURRENCIES.map((c) => c.code));

function sanitizeFarmerInput(body: unknown): { ok: true; data: FarmerInput } | { ok: false; error: string } {
  if (!body || typeof body !== 'object') {
    return { ok: false, error: 'Request body must be a JSON object.' };
  }
  const b = body as Record<string, unknown>;
  const location = typeof b.location === 'string' ? b.location.trim().slice(0, 80) : '';
  if (!location) {
    return { ok: false, error: 'Farmer location is required.' };
  }

  const vegetableId = typeof b.vegetableId === 'string' ? b.vegetableId.trim().slice(0, 40) : 'tomato';
  const customVegetableName =
    typeof b.customVegetableName === 'string' ? b.customVegetableName.trim().slice(0, 60) : undefined;
  if (vegetableId === 'other' && !customVegetableName) {
    return { ok: false, error: 'Custom vegetable name is required when "Other" is selected.' };
  }

  const quantity = Number(b.quantity);
  if (!Number.isFinite(quantity) || quantity <= 0 || quantity > 100000) {
    return { ok: false, error: 'Quantity must be a positive number.' };
  }

  const unit = (typeof b.unit === 'string' && VALID_UNITS.has(b.unit as QuantityUnit)
    ? b.unit
    : 'kg') as QuantityUnit;

  const grade = (typeof b.grade === 'string' && VALID_GRADES.has(b.grade as QualityGrade)
    ? b.grade
    : 'B') as QualityGrade;

  const todayStr = new Date().toISOString().slice(0, 10);
  const harvestDate =
    typeof b.harvestDate === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(b.harvestDate)
      ? b.harvestDate
      : todayStr;

  const maxStorageDays = Number(b.maxStorageDays);
  const holdDays = Number(b.holdDays);
  const transportCostPerKmInr = Number(b.transportCostPerKmInr);
  const storageCostPerDayInr = Number(b.storageCostPerDayInr);
  const handlingCostInr = Number(b.handlingCostInr);

  if (
    !Number.isFinite(maxStorageDays) ||
    maxStorageDays < 0 ||
    maxStorageDays > 180 ||
    !Number.isFinite(holdDays) ||
    holdDays < 0 ||
    holdDays > 180
  ) {
    return { ok: false, error: 'Storage and hold days must be valid non-negative numbers.' };
  }

  if (
    !Number.isFinite(transportCostPerKmInr) ||
    transportCostPerKmInr < 0 ||
    !Number.isFinite(storageCostPerDayInr) ||
    storageCostPerDayInr < 0 ||
    !Number.isFinite(handlingCostInr) ||
    handlingCostInr < 0
  ) {
    return { ok: false, error: 'Transport, storage, and handling costs cannot be negative.' };
  }

  return {
    ok: true,
    data: {
      location,
      vegetableId,
      customVegetableName,
      quantity,
      unit,
      grade,
      harvestDate,
      maxStorageDays: Math.round(maxStorageDays),
      holdDays: Math.round(holdDays),
      transportCostPerKmInr,
      storageCostPerDayInr,
      handlingCostInr,
    },
  };
}

async function startServer(): Promise<void> {
  const app = express();
  app.use(express.json({ limit: '1mb' }));

  app.get('/api/health', (_req, res) => {
    res.json({ ok: true, database: 'sqlite', geminiConfigured: Boolean(process.env.GEMINI_API_KEY?.trim()) });
  });

  app.get('/api/reference', (_req, res) => {
    res.json({
      vegetables: VEGETABLES,
      currencies: CURRENCIES,
      languages: LANGUAGES,
      locationPresets: LOCATION_PRESETS,
      fxNotice: FX_SIMULATED_NOTICE,
    });
  });

  app.get('/api/overrides', (req, res) => {
    const location = typeof req.query.location === 'string' ? req.query.location : '';
    const vegetableId = typeof req.query.vegetableId === 'string' ? req.query.vegetableId : '';
    if (!location.trim() || !vegetableId.trim()) {
      res.status(400).json({ error: 'location and vegetableId query parameters are required.' });
      return;
    }
    res.json({ overrides: getOverrides(location, vegetableId) });
  });

  app.post('/api/overrides', (req, res) => {
    const body = req.body as Record<string, unknown> | undefined;
    const location = typeof body?.location === 'string' ? body.location.trim().slice(0, 80) : '';
    const vegetableId = typeof body?.vegetableId === 'string' ? body.vegetableId.trim().slice(0, 40) : '';
    const marketName = typeof body?.marketName === 'string' ? body.marketName.trim().slice(0, 100) : '';
    const priceInrPerKg = Number(body?.priceInrPerKg);

    if (!location || !vegetableId || !marketName) {
      res.status(400).json({ error: 'location, vegetableId, and marketName are required.' });
      return;
    }

    if (body?.priceInrPerKg === null || body?.clear === true) {
      deleteOverride(location, vegetableId, marketName);
      res.json({ ok: true, overrides: getOverrides(location, vegetableId) });
      return;
    }

    if (!Number.isFinite(priceInrPerKg) || priceInrPerKg <= 0 || priceInrPerKg > 5000) {
      res.status(400).json({ error: 'priceInrPerKg must be between 0.01 and 5000.' });
      return;
    }

    upsertOverride(location, vegetableId, marketName, priceInrPerKg);
    res.json({ ok: true, overrides: getOverrides(location, vegetableId) });
  });

  app.post('/api/markets/compare', (req, res) => {
    const validated = sanitizeFarmerInput(req.body);
    if (!validated.ok) {
      res.status(400).json({ error: validated.error });
      return;
    }
    const overrides = getOverrides(validated.data.location, validated.data.vegetableId);
    const comparison = compareMarkets(validated.data, overrides);
    res.json(comparison);
  });

  app.post('/api/ai/advise', async (req, res) => {
    const body = req.body as Record<string, unknown> | undefined;
    const validated = sanitizeFarmerInput(body?.input ?? body);
    if (!validated.ok) {
      res.status(400).json({ error: validated.error });
      return;
    }
    const language = (
      typeof body?.language === 'string' && VALID_LANGUAGES.has(body.language as LanguageCode)
        ? body.language
        : 'en'
    ) as LanguageCode;
    const currency = (
      typeof body?.currency === 'string' && VALID_CURRENCIES.has(body.currency as CurrencyCode)
        ? body.currency
        : 'INR'
    ) as CurrencyCode;

    const overrides = getOverrides(validated.data.location, validated.data.vegetableId);
    const comparison = compareMarkets(validated.data, overrides);

    try {
      const advice = await generateMarketAdvice(comparison, language, currency);
      res.json({ advice, comparison });
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Unknown error';
      if (message === 'GEMINI_API_KEY_MISSING') {
        res.status(503).json({
          error:
            'Gemini API key is not configured on the server. Please verify GEMINI_API_KEY in Settings > Secrets.',
        });
        return;
      }
      if (message.includes('API_KEY_INVALID') || message.includes('PERMISSION_DENIED') || message.includes('403')) {
        res.status(502).json({
          error:
            'The Gemini API rejected the key. Please check your GEMINI_API_KEY in Settings > Secrets.',
        });
        return;
      }
      if (message.includes('RESOURCE_EXHAUSTED') || message.includes('429')) {
        res.status(429).json({
          error: 'Gemini API rate limit reached. Please try again in a few moments.',
        });
        return;
      }
      console.error('Gemini advisor error:', err);
      res.status(502).json({
        error: 'Unable to reach Gemini advisor right now. Please try again.',
      });
    }
  });

  app.post('/api/offer/parse', async (req, res) => {
    const body = req.body as Record<string, unknown> | undefined;
    const transcript = typeof body?.transcript === 'string' ? body.transcript.trim().slice(0, 500) : '';
    if (!transcript) {
      res.status(400).json({ error: 'Please speak or type the trader offer details first.' });
      return;
    }
    const language = (
      typeof body?.language === 'string' && VALID_LANGUAGES.has(body.language as LanguageCode)
        ? body.language
        : 'en'
    ) as LanguageCode;
    const currency = (
      typeof body?.currency === 'string' && VALID_CURRENCIES.has(body.currency as CurrencyCode)
        ? body.currency
        : 'INR'
    ) as CurrencyCode;

    try {
      const parsed = await parseSpokenOffer(transcript, language, currency);
      res.json({ parsed });
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Unknown error';
      if (message === 'GEMINI_API_KEY_MISSING') {
        res.status(503).json({
          error: 'Gemini API key is not configured on the server. Please verify GEMINI_API_KEY in Settings > Secrets.',
        });
        return;
      }
      if (message.includes('RESOURCE_EXHAUSTED') || message.includes('429')) {
        res.status(429).json({
          error: 'Gemini API rate limit reached. You can edit the fields manually below and compare.',
        });
        return;
      }
      console.error('Offer parse error:', err);
      res.status(502).json({
        error: 'Could not interpret the spoken text with Gemini. Please review or edit the fields directly below.',
      });
    }
  });

  app.post('/api/offer/compare', async (req, res) => {
    const body = req.body as Record<string, unknown> | undefined;
    const offerRaw = (body?.offer ?? body) as Record<string, unknown> | undefined;
    const normalizedOffer = offerRaw
      ? { ...offerRaw, holdDays: offerRaw.holdDays ?? offerRaw.waitDays ?? 0 }
      : undefined;
    const validated = sanitizeFarmerInput(normalizedOffer);
    if (!validated.ok) {
      res.status(400).json({ error: validated.error });
      return;
    }
    const offeredPricePerKgInr = Number(offerRaw?.offeredPricePerKgInr);
    if (!Number.isFinite(offeredPricePerKgInr) || offeredPricePerKgInr <= 0 || offeredPricePerKgInr > 5000) {
      res.status(400).json({ error: 'Please enter a valid positive trader offered price per kg.' });
      return;
    }
    const waitDaysRaw = Number(offerRaw?.waitDays ?? validated.data.holdDays);
    const waitDays = Number.isFinite(waitDaysRaw) && waitDaysRaw >= 0 && waitDaysRaw <= 180
      ? Math.round(waitDaysRaw)
      : validated.data.holdDays;

    const language = (
      typeof body?.language === 'string' && VALID_LANGUAGES.has(body.language as LanguageCode)
        ? body.language
        : 'en'
    ) as LanguageCode;
    const currency = (
      typeof body?.currency === 'string' && VALID_CURRENCIES.has(body.currency as CurrencyCode)
        ? body.currency
        : 'INR'
    ) as CurrencyCode;

    const overrides = getOverrides(validated.data.location, validated.data.vegetableId);
    const comparison = compareTraderOffer(
      {
        location: validated.data.location,
        vegetableId: validated.data.vegetableId,
        customVegetableName: validated.data.customVegetableName,
        quantity: validated.data.quantity,
        unit: validated.data.unit,
        grade: validated.data.grade,
        waitDays,
        offeredPricePerKgInr,
        harvestDate: validated.data.harvestDate,
        maxStorageDays: validated.data.maxStorageDays,
        transportCostPerKmInr: validated.data.transportCostPerKmInr,
        storageCostPerDayInr: validated.data.storageCostPerDayInr,
        handlingCostInr: validated.data.handlingCostInr,
      },
      overrides
    );

    const includeAi = body?.includeAi !== false;
    if (!includeAi) {
      res.json({ comparison, explanation: null, aiError: null });
      return;
    }

    try {
      const explanation = await explainTraderOfferComparison(comparison, language, currency);
      res.json({ comparison, explanation, aiError: null });
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Unknown error';
      console.error('Offer explain error:', err);
      const aiError =
        message === 'GEMINI_API_KEY_MISSING'
          ? 'Gemini API key is not configured on the server; code comparison is shown above.'
          : 'Unable to generate Gemini explanation right now; exact code-calculated numbers are shown above.';
      res.json({ comparison, explanation: null, aiError });
    }
  });

  app.get('/api/plans', (_req, res) => {
    try {
      const plans = listSavedPlans(30);
      res.json({ plans });
    } catch (err) {
      console.error('Failed to list plans:', err);
      res.status(500).json({ error: 'Database error while loading saved plans.' });
    }
  });

  app.post('/api/plans', (req, res) => {
    const body = req.body as Record<string, unknown> | undefined;
    const validated = sanitizeFarmerInput(body?.input);
    if (!validated.ok) {
      res.status(400).json({ error: validated.error });
      return;
    }

    const language = (
      typeof body?.language === 'string' && VALID_LANGUAGES.has(body.language as LanguageCode)
        ? body.language
        : 'en'
    ) as LanguageCode;
    const currency = (
      typeof body?.currency === 'string' && VALID_CURRENCIES.has(body.currency as CurrencyCode)
        ? body.currency
        : 'INR'
    ) as CurrencyCode;

    const overrides = getOverrides(validated.data.location, validated.data.vegetableId);
    const comparison = compareMarkets(validated.data, overrides);

    const rawAi = body?.aiSummary;
    const aiSummary =
      rawAi && typeof rawAi === 'object' && typeof (rawAi as Record<string, unknown>).headline === 'string'
        ? (rawAi as Parameters<typeof insertSavedPlan>[0]['aiSummary'])
        : null;

    try {
      const saved = insertSavedPlan({
        language,
        currency,
        location: comparison.input.location,
        vegetableLabel: comparison.vegetableLabel,
        vegetableId: comparison.input.vegetableId,
        quantityKg: comparison.bestMarket.quantityKg,
        grade: comparison.input.grade,
        harvestDate: comparison.input.harvestDate,
        maxStorageDays: comparison.input.maxStorageDays,
        holdDays: comparison.input.holdDays,
        transportCostPerKmInr: comparison.input.transportCostPerKmInr,
        storageCostPerDayInr: comparison.input.storageCostPerDayInr,
        handlingCostInr: comparison.input.handlingCostInr,
        bestMarketName: comparison.bestMarket.marketName,
        bestNetProfitInr: comparison.bestMarket.netProfitInr,
        runnerUpMarketName: comparison.runnerUpMarket.marketName,
        runnerUpNetProfitInr: comparison.runnerUpMarket.netProfitInr,
        uncertaintyLevel: comparison.overallUncertainty,
        aiSummary,
        markets: comparison.markets,
      });
      res.status(201).json({ plan: saved });
    } catch (err) {
      console.error('Failed to save plan:', err);
      res.status(500).json({ error: 'Database error while saving plan.' });
    }
  });

  app.delete('/api/plans/:id', (req, res) => {
    const id = Number.parseInt(req.params.id, 10);
    if (!Number.isFinite(id) || id <= 0) {
      res.status(400).json({ error: 'Invalid plan id.' });
      return;
    }
    try {
      const removed = deleteSavedPlan(id);
      if (!removed) {
        res.status(404).json({ error: 'Plan not found.' });
        return;
      }
      res.json({ ok: true });
    } catch (err) {
      console.error('Failed to delete plan:', err);
      res.status(500).json({ error: 'Database error while deleting plan.' });
    }
  });

  // Frontend mounting
  if (!isProduction) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(process.cwd(), 'dist');
    const assetsDir = path.join(distDir, 'src', 'assets');
    if (fs.existsSync(assetsDir)) {
      app.use('/src/assets', express.static(assetsDir));
    }
    app.use(express.static(distDir));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`MandiWise server running on http://localhost:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Server failed to start:', err);
  process.exit(1);
});
