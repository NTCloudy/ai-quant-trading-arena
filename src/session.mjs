// US equities trade 23 hours a day since 2026-12-06 (Sunday 21:00 ET - Friday 20:00 ET; overnight session
// 21:00-04:00 ET is booked on the NEXT trade date). Yahoo's daily bar for a trade date can therefore exist (and keep
// changing) from 21:00 ET the evening before until the core session closes at 16:00 ET. The AIs decide on completed
// daily bars only, so the still-forming bar is dropped. Crypto (24/7, daily bar = UTC day) is left as before.

function etParts(now) {
  const f = new Intl.DateTimeFormat('en-CA', {
    timeZone: 'America/New_York', year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', hour12: false
  });
  const p = Object.fromEntries(f.formatToParts(now).map((x) => [x.type, x.value]));
  return { date: `${p.year}-${p.month}-${p.day}`, hour: Number(p.hour) % 24 };
}

function prevDay(dateStr) {
  const d = new Date(`${dateStr}T12:00:00Z`);
  d.setUTCDate(d.getUTCDate() - 1);
  return d.toISOString().slice(0, 10);
}

// Last trade date whose core session (09:30-16:00 ET) has closed.
export function lastCompletedTradeDate(now = new Date()) {
  const { date, hour } = etParts(now);
  return hour >= 16 ? date : prevDay(date);
}

export function isEquity(symbol, yahooSymbol = symbol) {
  return !String(symbol).includes('-USD') && !String(yahooSymbol).includes('=');
}

// bars: sorted by date ('YYYY-MM-DD' in bar.date or bar[0]).
export function completedBarsOnly(bars, symbol, yahooSymbol = symbol, now = new Date()) {
  if (!isEquity(symbol, yahooSymbol) || !bars.length) return bars;
  const last = lastCompletedTradeDate(now);
  const dateOf = (b) => (Array.isArray(b) ? b[0] : b.date);
  return bars.filter((b) => dateOf(b) <= last);
}
