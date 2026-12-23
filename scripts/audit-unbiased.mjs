// Reproducible unbiased 6-year audit (DECISIONS.md §2): ETF pool + 2021 Top-30 fixed list.
// Usage: node scripts/audit-unbiased.mjs <input_snapshot.json> [output.json]
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { runArenaSimulation } from '../src/simulator.mjs';
import { AI_TRADERS } from '../src/traders.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const inputPath = process.argv[2];
const outputPath = process.argv[3] || path.resolve(__dirname, '..', 'data', 'audit_2026-12-23.json');
if (!inputPath) {
  console.error('Usage: node scripts/audit-unbiased.mjs <input_snapshot.json> [output.json]');
  process.exit(1);
}

const data = JSON.parse(fs.readFileSync(inputPath, 'utf8'));
const sigmaMeta = AI_TRADERS.find((t) => t.id === 'sigma-reversion');
const SIGMA_ORIG = { ...sigmaMeta, id: 'sigma-reversion-orig', nameZh: 'Sigma 原版(無濾網)' };

function sliceToDate(snap, endDate) {
  const out = { ...snap, symbols: {} };
  for (const [k, v] of Object.entries(snap.symbols)) {
    out.symbols[k] = { ...v, bars: v.bars.filter((b) => b.date <= endDate) };
  }
  return out;
}

function equalWeightStats(snap, syms, startDate, endDate) {
  const curves = [];
  for (const s of syms) {
    const bars = (snap.symbols[s]?.bars || []).filter((b) => b.date >= startDate && b.date <= endDate);
    if (bars.length < 2) continue;
    const p0 = bars[0].close;
    curves.push(new Map(bars.map((b) => [b.date, b.close / p0])));
  }
  const dates = (snap.symbols.SPY.bars || []).filter((b) => b.date >= startDate && b.date <= endDate).map((b) => b.date);
  let pk = 1, dd = 0, last = 1;
  for (const d of dates) {
    let sum = 0, cnt = 0;
    for (const c of curves) {
      if (c.has(d)) { sum += c.get(d); cnt++; }
    }
    if (!cnt) continue;
    const val = sum / cnt;
    last = val;
    if (val > pk) pk = val;
    dd = Math.max(dd, ((pk - val) / pk) * 100);
  }
  return { returnPct: Number(((last - 1) * 100).toFixed(2)), maxDrawdownPct: Number(dd.toFixed(2)) };
}

function spyDD(snap, startDate, endDate) {
  const bars = snap.symbols.SPY.bars.filter((b) => b.date >= startDate && b.date <= endDate);
  let pk = bars[0].close, dd = 0;
  for (const b of bars) {
    if (b.close > pk) pk = b.close;
    dd = Math.max(dd, ((pk - b.close) / pk) * 100);
  }
  return Number(dd.toFixed(2));
}

function runSuite(name, syms) {
  const periods = [
    ['full_6y', '2021-01-04', '2026-12-21'],
    ['2021', '2021-01-04', '2021-12-31'],
    ['2022', '2022-01-03', '2022-12-30'],
    ['2023', '2023-01-03', '2023-12-29'],
    ['2024', '2024-01-02', '2024-12-31'],
    ['2025', '2025-01-02', '2025-12-31'],
    ['2026', '2026-01-02', '2026-12-21'],
  ];
  const results = {};
  const positiveYears = {};
  for (const [label, s, e] of periods) {
    const snap = sliceToDate(data, e);
    const r = runArenaSimulation(snap, {
      tradeFromDate: s,
      initialCapital: 100000,
      feeRate: 0.001,
      universeSymbols: syms,
      extraTraders: [SIGMA_ORIG],
    });
    const eq = equalWeightStats(snap, syms, r.config.startDate, r.config.endDate);
    const traders = {};
    for (const x of r.leaderboard) {
      const ret = Number(x.metrics.totalReturnPct.toFixed(2));
      traders[x.trader.id] = {
        returnPct: ret,
        maxDrawdownPct: Number(Math.abs(x.metrics.maxDrawdownPct).toFixed(2)),
        sharpeRatio: Number(x.metrics.sharpeRatio.toFixed(2)),
      };
      if (label !== 'full_6y') {
        positiveYears[x.trader.id] = (positiveYears[x.trader.id] || 0) + (ret > 0 ? 1 : 0);
      }
    }
    results[label] = {
      startDate: r.config.startDate,
      endDate: r.config.endDate,
      spy: { returnPct: Number(r.benchmark.finalReturnPct.toFixed(2)), maxDrawdownPct: spyDD(snap, r.config.startDate, r.config.endDate) },
      equalWeight: eq,
      traders,
    };
  }
  return { name, symbols: syms, positiveYears, periods: results };
}

const report = {
  generatedAt: new Date().toISOString(),
  decisionsRef: 'DECISIONS.md §2',
  suites: {
    etfPool: runSuite('ETF Pool (17)', data.etfList),
    top30_2021: runSuite('2021 Top-30 Fixed List (30)', data.top30List),
  },
};
fs.writeFileSync(outputPath, JSON.stringify(report, null, 2) + '\n', 'utf8');
console.log('Wrote:', outputPath);
