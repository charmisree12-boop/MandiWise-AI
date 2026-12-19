import fs from 'node:fs';
import path from 'node:path';
import { DatabaseSync } from 'node:sqlite';
import type {
  AiAdviceResult,
  CurrencyCode,
  LanguageCode,
  MarketProfitResult,
  QualityGrade,
  SavedPlan,
  UncertaintyLevel,
} from '../src/types/market.ts';

const DATA_DIR = path.resolve(process.cwd(), 'data');
fs.mkdirSync(DATA_DIR, { recursive: true });
const DB_PATH = path.join(DATA_DIR, 'mandiwise.sqlite');

const db = new DatabaseSync(DB_PATH);

db.exec(`
  CREATE TABLE IF NOT EXISTS saved_plans (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    created_at TEXT NOT NULL,
    language TEXT NOT NULL,
    currency TEXT NOT NULL,
    location TEXT NOT NULL,
    vegetable_label TEXT NOT NULL,
    vegetable_id TEXT NOT NULL,
    quantity_kg REAL NOT NULL,
    grade TEXT NOT NULL,
    harvest_date TEXT NOT NULL,
    max_storage_days INTEGER NOT NULL,
    hold_days INTEGER NOT NULL,
    transport_cost_per_km_inr REAL NOT NULL,
    storage_cost_per_day_inr REAL NOT NULL,
    handling_cost_inr REAL NOT NULL,
    best_market_name TEXT NOT NULL,
    best_net_profit_inr REAL NOT NULL,
    runner_up_market_name TEXT NOT NULL,
    runner_up_net_profit_inr REAL NOT NULL,
    uncertainty_level TEXT NOT NULL,
    ai_summary_json TEXT,
    markets_json TEXT NOT NULL
  );

  CREATE TABLE IF NOT EXISTS market_price_overrides (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    location_key TEXT NOT NULL,
    vegetable_id TEXT NOT NULL,
    market_name TEXT NOT NULL,
    price_inr_per_kg REAL NOT NULL,
    updated_at TEXT NOT NULL,
    UNIQUE(location_key, vegetable_id, market_name)
  );
`);

function normalizeKey(value: string): string {
  return value.trim().toLowerCase();
}

export function getOverrides(
  location: string,
  vegetableId: string
): Array<{ marketName: string; priceInrPerKg: number; updatedAt: string }> {
  const stmt = db.prepare(`
    SELECT market_name, price_inr_per_kg, updated_at
    FROM market_price_overrides
    WHERE location_key = ? AND vegetable_id = ?
  `);
  const rows = stmt.all(normalizeKey(location), normalizeKey(vegetableId)) as Array<{
    market_name: string;
    price_inr_per_kg: number;
    updated_at: string;
  }>;
  return rows.map((row) => ({
    marketName: row.market_name,
    priceInrPerKg: Number(row.price_inr_per_kg),
    updatedAt: row.updated_at,
  }));
}

export function upsertOverride(
  location: string,
  vegetableId: string,
  marketName: string,
  priceInrPerKg: number
): void {
  const stmt = db.prepare(`
    INSERT INTO market_price_overrides (location_key, vegetable_id, market_name, price_inr_per_kg, updated_at)
    VALUES (?, ?, ?, ?, ?)
    ON CONFLICT(location_key, vegetable_id, market_name)
    DO UPDATE SET price_inr_per_kg = excluded.price_inr_per_kg, updated_at = excluded.updated_at
  `);
  stmt.run(
    normalizeKey(location),
    normalizeKey(vegetableId),
    marketName.trim(),
    priceInrPerKg,
    new Date().toISOString()
  );
}

export function deleteOverride(
  location: string,
  vegetableId: string,
  marketName: string
): void {
  const stmt = db.prepare(`
    DELETE FROM market_price_overrides
    WHERE location_key = ? AND vegetable_id = ? AND LOWER(market_name) = ?
  `);
  stmt.run(normalizeKey(location), normalizeKey(vegetableId), normalizeKey(marketName));
}

export interface SavePlanPayload {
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

interface SavedPlanRow {
  id: number;
  created_at: string;
  language: string;
  currency: string;
  location: string;
  vegetable_label: string;
  vegetable_id: string;
  quantity_kg: number;
  grade: string;
  harvest_date: string;
  max_storage_days: number;
  hold_days: number;
  transport_cost_per_km_inr: number;
  storage_cost_per_day_inr: number;
  handling_cost_inr: number;
  best_market_name: string;
  best_net_profit_inr: number;
  runner_up_market_name: string;
  runner_up_net_profit_inr: number;
  uncertainty_level: string;
  ai_summary_json: string | null;
  markets_json: string;
}

function mapPlanRow(row: SavedPlanRow): SavedPlan {
  let aiSummary: AiAdviceResult | null = null;
  if (row.ai_summary_json) {
    try {
      aiSummary = JSON.parse(row.ai_summary_json) as AiAdviceResult;
    } catch {
      aiSummary = null;
    }
  }
  let markets: MarketProfitResult[] = [];
  try {
    markets = JSON.parse(row.markets_json) as MarketProfitResult[];
  } catch {
    markets = [];
  }
  return {
    id: Number(row.id),
    createdAt: row.created_at,
    language: row.language as LanguageCode,
    currency: row.currency as CurrencyCode,
    location: row.location,
    vegetableLabel: row.vegetable_label,
    vegetableId: row.vegetable_id,
    quantityKg: Number(row.quantity_kg),
    grade: row.grade as QualityGrade,
    harvestDate: row.harvest_date,
    maxStorageDays: Number(row.max_storage_days),
    holdDays: Number(row.hold_days),
    transportCostPerKmInr: Number(row.transport_cost_per_km_inr),
    storageCostPerDayInr: Number(row.storage_cost_per_day_inr),
    handlingCostInr: Number(row.handling_cost_inr),
    bestMarketName: row.best_market_name,
    bestNetProfitInr: Number(row.best_net_profit_inr),
    runnerUpMarketName: row.runner_up_market_name,
    runnerUpNetProfitInr: Number(row.runner_up_net_profit_inr),
    uncertaintyLevel: row.uncertainty_level as UncertaintyLevel,
    aiSummary,
    markets,
  };
}

export function listSavedPlans(limit = 30): SavedPlan[] {
  const safeLimit = Math.max(1, Math.min(100, Math.round(limit)));
  const stmt = db.prepare(`
    SELECT * FROM saved_plans ORDER BY id DESC LIMIT ?
  `);
  const rows = stmt.all(safeLimit) as unknown as SavedPlanRow[];
  return rows.map(mapPlanRow);
}

export function insertSavedPlan(payload: SavePlanPayload): SavedPlan {
  const now = new Date().toISOString();
  const stmt = db.prepare(`
    INSERT INTO saved_plans (
      created_at, language, currency, location, vegetable_label, vegetable_id,
      quantity_kg, grade, harvest_date, max_storage_days, hold_days,
      transport_cost_per_km_inr, storage_cost_per_day_inr, handling_cost_inr,
      best_market_name, best_net_profit_inr, runner_up_market_name, runner_up_net_profit_inr,
      uncertainty_level, ai_summary_json, markets_json
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `);
  const info = stmt.run(
    now,
    payload.language,
    payload.currency,
    payload.location,
    payload.vegetableLabel,
    payload.vegetableId,
    payload.quantityKg,
    payload.grade,
    payload.harvestDate,
    payload.maxStorageDays,
    payload.holdDays,
    payload.transportCostPerKmInr,
    payload.storageCostPerDayInr,
    payload.handlingCostInr,
    payload.bestMarketName,
    payload.bestNetProfitInr,
    payload.runnerUpMarketName,
    payload.runnerUpNetProfitInr,
    payload.uncertaintyLevel,
    payload.aiSummary ? JSON.stringify(payload.aiSummary) : null,
    JSON.stringify(payload.markets)
  );
  const selectStmt = db.prepare(`SELECT * FROM saved_plans WHERE id = ?`);
  const inserted = selectStmt.get(Number(info.lastInsertRowid)) as unknown as SavedPlanRow;
  return mapPlanRow(inserted);
}

export function deleteSavedPlan(id: number): boolean {
  const stmt = db.prepare(`DELETE FROM saved_plans WHERE id = ?`);
  const info = stmt.run(id);
  return info.changes > 0;
}
