import test from 'node:test';
import assert from 'node:assert/strict';
import {
  compareMarkets,
  compareTraderOffer,
  convertFromInr,
  formatMoney,
  formatUnitPrice,
  parseVoiceTranscript,
  toQuantityKg,
} from './profitCalculator';
import type { FarmerInput } from '../types/market';

const baseInput: FarmerInput = {
  location: 'Guntur',
  vegetableId: 'tomato',
  quantity: 1000,
  unit: 'kg',
  grade: 'A',
  harvestDate: '2026-12-18',
  maxStorageDays: 5,
  holdDays: 0,
  transportCostPerKmInr: 18,
  storageCostPerDayInr: 250,
  handlingCostInr: 650,
};

test('toQuantityKg converts tonnes and kg accurately', () => {
  assert.equal(toQuantityKg(2.5, 'tonnes'), 2500);
  assert.equal(toQuantityKg(450, 'kg'), 450);
  assert.equal(toQuantityKg(-10, 'kg'), 0);
});

test('net profit obeys exact subtraction formula for every market', () => {
  const res = compareMarkets(baseInput, [], new Date('2026-12-18T12:00:00Z'));
  assert.equal(res.markets.length, 5);
  for (const m of res.markets) {
    const expected =
      Math.round(
        (m.sellingRevenueInr -
          m.transportCostInr -
          m.storageCostInr -
          m.handlingCostInr -
          m.spoilageCostInr) *
          100
      ) / 100;
    assert.equal(m.netProfitInr, expected);
  }
  assert.ok(res.bestMarket.netProfitInr >= res.runnerUpMarket.netProfitInr);
  assert.equal(res.bestMarket.rank, 1);
  assert.equal(res.runnerUpMarket.rank, 2);
});

test('farmer price override marks source honestly and recalculates profit', () => {
  const res = compareMarkets(
    baseInput,
    [{ marketName: 'Guntur Rythu Bazar', priceInrPerKg: 50 }],
    new Date('2026-12-18T12:00:00Z')
  );
  const guntur = res.markets.find((m) => m.marketName === 'Guntur Rythu Bazar');
  assert.ok(guntur);
  assert.equal(guntur.priceSource, 'farmer_override');
  assert.equal(res.bestMarket.marketName, 'Guntur Rythu Bazar');
  assert.match(res.dataSourceLabel, /Mixed/i);
});

test('holding days increase storage cost and spoilage for perishable crops', () => {
  const todayRes = compareMarkets({ ...baseInput, holdDays: 0 }, [], new Date('2026-12-18T12:00:00Z'));
  const laterRes = compareMarkets({ ...baseInput, holdDays: 4 }, [], new Date('2026-12-18T12:00:00Z'));
  const t0 = todayRes.markets.find((m) => m.marketName === 'Guntur Rythu Bazar')!;
  const t4 = laterRes.markets.find((m) => m.marketName === 'Guntur Rythu Bazar')!;
  assert.equal(t0.storageCostInr, 0);
  assert.equal(t4.storageCostInr, 1000);
  assert.ok(t4.spoilageRate > t0.spoilageRate);
});

test('currency conversion and formatting handle all requested currencies', () => {
  assert.equal(convertFromInr(1000, 'INR'), 1000);
  assert.ok(convertFromInr(1000, 'USD') > 10 && convertFromInr(1000, 'USD') < 15);
  assert.match(formatMoney(12500, 'INR'), /₹12,500/);
  assert.match(formatMoney(1000, 'USD'), /\$\d+\.\d{2}/);
  assert.match(formatMoney(1000, 'JPY'), /¥[\d,]+/);
  assert.equal(formatUnitPrice(33.2, 'INR'), '₹33.20');
  assert.match(formatUnitPrice(33.2, 'USD'), /\$\d+\.\d{2}/);
});

test('parseVoiceTranscript handles English and Telugu crop keywords', () => {
  const enParsed = parseVoiceTranscript('500 kg tomato in Guntur Grade A');
  assert.equal(enParsed.quantity, 500);
  assert.equal(enParsed.unit, 'kg');
  assert.equal(enParsed.vegetableId, 'tomato');
  assert.equal(enParsed.location, 'Guntur');
  assert.equal(enParsed.grade, 'A');

  const teParsed = parseVoiceTranscript('2 tonnes టమాటా in Hyderabad');
  assert.equal(teParsed.quantity, 2);
  assert.equal(teParsed.unit, 'tonnes');
  assert.equal(teParsed.vegetableId, 'tomato');
  assert.equal(teParsed.location, 'Hyderabad');

  const offerParsed = parseVoiceTranscript('500 kg onion in Pune Grade B wait 2 days trader offered 28 rupees per kg');
  assert.equal(offerParsed.vegetableId, 'onion');
  assert.equal(offerParsed.quantity, 500);
  assert.equal(offerParsed.location, 'Pune');
  assert.equal(offerParsed.grade, 'B');
  assert.equal(offerParsed.waitDays, 2);
  assert.equal(offerParsed.offeredPricePerKg, 28);
});

test('compareTraderOffer computes exact net proceeds and verdicts against best market', () => {
  const lowOffer = compareTraderOffer(
    {
      ...baseInput,
      waitDays: 0,
      offeredPricePerKgInr: 20,
    },
    [],
    new Date('2026-12-18T12:00:00Z')
  );
  assert.equal(lowOffer.offer.transportCostInr, 0);
  assert.equal(
    lowOffer.offer.netProceedsInr,
    Math.round(
      (lowOffer.offer.grossRevenueInr -
        lowOffer.offer.storageCostInr -
        lowOffer.offer.handlingCostInr -
        lowOffer.offer.spoilageCostInr) *
        100
    ) / 100
  );
  assert.equal(lowOffer.verdict, 'offer_worse');
  assert.ok(lowOffer.diffVsBestMarketInr < 0);

  const highOffer = compareTraderOffer(
    {
      ...baseInput,
      waitDays: 0,
      offeredPricePerKgInr: 45,
    },
    [],
    new Date('2026-12-18T12:00:00Z')
  );
  assert.equal(highOffer.verdict, 'offer_better');
  assert.ok(highOffer.diffVsBestMarketInr > 0);
});
