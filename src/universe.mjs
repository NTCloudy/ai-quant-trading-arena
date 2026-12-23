/**
 * Real-World Asset Universe (US Equities, Semiconductors/DRAM, ETFs, Gold XAUUSD & Crypto)
 * All symbols map to Yahoo Finance tickers for real OHLCV market data.
 */
export const ASSET_UNIVERSE = [
  {
    symbol: 'NVDA',
    yahooSymbol: 'NVDA',
    name: 'NVIDIA Corp.',
    nameZh: '輝達 (NVIDIA)',
    category: 'us-stock',
    subSector: 'semi',
    sector: 'AI GPU Leader',
    sectorZh: 'AI 算力晶片龍頭',
    color: '#76b900',
    lotStep: 1
  },
  {
    symbol: 'AMD',
    yahooSymbol: 'AMD',
    name: 'Advanced Micro Devices',
    nameZh: '超微半導體 (AMD)',
    category: 'us-stock',
    subSector: 'semi',
    sector: 'AI Accelerators & CPU',
    sectorZh: 'AI 晶片與伺服器處理器',
    color: '#ed1c24',
    lotStep: 1
  },
  {
    symbol: 'MU',
    yahooSymbol: 'MU',
    displayTicker: 'MU (DRAM)',
    name: 'Micron Technology (DRAM/HBM)',
    nameZh: '美光 DRAM 記憶體 (MU)',
    category: 'us-stock',
    subSector: 'semi',
    sector: 'DRAM & HBM3e Memory',
    sectorZh: 'DRAM 與 HBM 高頻寬記憶體',
    color: '#00b4d8',
    lotStep: 1
  },
  {
    symbol: 'TSLA',
    yahooSymbol: 'TSLA',
    name: 'Tesla Inc.',
    nameZh: '特斯拉 (Tesla)',
    category: 'us-stock',
    subSector: 'mag7',
    sector: 'EV & Robotics',
    sectorZh: '電動車與自駕機器人',
    color: '#e82127',
    lotStep: 1
  },
  {
    symbol: 'AAPL',
    yahooSymbol: 'AAPL',
    name: 'Apple Inc.',
    nameZh: '蘋果 (Apple)',
    category: 'us-stock',
    subSector: 'mag7',
    sector: 'Consumer Tech',
    sectorZh: '消費性科技巨頭',
    color: '#a2aaad',
    lotStep: 1
  },
  {
    symbol: 'MSFT',
    yahooSymbol: 'MSFT',
    name: 'Microsoft Corp.',
    nameZh: '微軟 (Microsoft)',
    category: 'us-stock',
    subSector: 'mag7',
    sector: 'Cloud & Enterprise AI',
    sectorZh: '雲端與企業 AI',
    color: '#00a4ef',
    lotStep: 1
  },
  {
    symbol: 'META',
    yahooSymbol: 'META',
    name: 'Meta Platforms Inc.',
    nameZh: 'Meta (臉書母公司)',
    category: 'us-stock',
    subSector: 'mag7',
    sector: 'Social & AI Ads',
    sectorZh: '社群與 AI 廣告巨頭',
    color: '#0668e1',
    lotStep: 1
  },
  {
    symbol: 'AMZN',
    yahooSymbol: 'AMZN',
    name: 'Amazon.com Inc.',
    nameZh: '亞馬遜 (Amazon)',
    category: 'us-stock',
    subSector: 'mag7',
    sector: 'Cloud & E-Commerce',
    sectorZh: 'AWS 雲端與電商',
    color: '#ff9900',
    lotStep: 1
  },
  {
    symbol: 'GOOGL',
    yahooSymbol: 'GOOGL',
    name: 'Alphabet Inc.',
    nameZh: 'Google (Alphabet)',
    category: 'us-stock',
    subSector: 'mag7',
    sector: 'Search & Cloud AI',
    sectorZh: '搜尋引擎與 Gemini AI',
    color: '#4285f4',
    lotStep: 1
  },
  {
    symbol: 'QQQ',
    yahooSymbol: 'QQQ',
    name: 'Invesco QQQ Trust',
    nameZh: '那斯達克 100 ETF (QQQ)',
    category: 'us-etf',
    subSector: 'etf',
    sector: 'Nasdaq-100 Index',
    sectorZh: '美股科技指數 ETF',
    color: '#00d2ff',
    lotStep: 1
  },
  {
    symbol: 'SPY',
    yahooSymbol: 'SPY',
    name: 'SPDR S&P 500 ETF',
    nameZh: '標普 500 大盤 ETF (SPY)',
    category: 'us-etf',
    subSector: 'etf',
    sector: 'S&P 500 Benchmark',
    sectorZh: '美股大盤基準 ETF',
    color: '#f59e0b',
    lotStep: 1,
    isBenchmark: true
  },
  {
    symbol: 'XAUUSD',
    yahooSymbol: 'GC=F',
    displayTicker: 'XAUUSD (Gold)',
    name: 'Gold Spot / Futures (XAU/USD)',
    nameZh: '黃金現貨 XAU/USD (Gold)',
    category: 'commodity',
    subSector: 'macro',
    sector: 'Precious Metal Safe Haven',
    sectorZh: '國際黃金避險資產',
    color: '#fbbf24',
    lotStep: 0.1
  },
  {
    symbol: 'BTC-USD',
    yahooSymbol: 'BTC-USD',
    name: 'Bitcoin / USD',
    nameZh: '比特幣 (Bitcoin)',
    category: 'crypto',
    subSector: 'macro',
    sector: 'Digital Gold (Crypto)',
    sectorZh: '加密貨幣龍頭',
    color: '#f7931a',
    lotStep: 0.001
  },
  {
    symbol: 'ETH-USD',
    yahooSymbol: 'ETH-USD',
    name: 'Ethereum / USD',
    nameZh: '以太幣 (Ethereum)',
    category: 'crypto',
    subSector: 'macro',
    sector: 'Smart Contracts (Crypto)',
    sectorZh: '智慧合約公鏈',
    color: '#627eea',
    lotStep: 0.01
  }
];

/**
 * External US Stock Discovery Pool (清單外潛力美股探索池)
 * Strictly separate from ASSET_UNIVERSE so the AI can scan real US stocks NOT in the active watchlist
 * and forecast the Top 5 Most Promising External US Stocks for the next 30 days.
 */
export const DISCOVERY_CANDIDATE_UNIVERSE = [
  {
    symbol: 'PLTR',
    yahooSymbol: 'PLTR',
    displayTicker: 'PLTR',
    name: 'Palantir Technologies Inc.',
    nameZh: '帕蘭泰爾 (Palantir AI)',
    category: 'us-stock',
    subSector: 'discovery',
    sector: 'Enterprise & Defense AI Software',
    sectorZh: 'AI 國防與企業決策軟體龍頭',
    thesisZh: 'AIP 生成式 AI 決策平台商業化加速，美國政府與企業大單帶動獲利爆發',
    color: '#38bdf8',
    lotStep: 1,
    isExternalDiscovery: true
  },
  {
    symbol: 'TSM',
    yahooSymbol: 'TSM',
    displayTicker: 'TSM (台積電ADR)',
    name: 'Taiwan Semiconductor ADR',
    nameZh: '台積電美股 ADR (TSMC)',
    category: 'us-stock',
    subSector: 'discovery',
    sector: 'Foundry & CoWoS Packaging Leader',
    sectorZh: '全球先進製程與 CoWoS 獨佔晶圓代工',
    thesisZh: '全球 AI 晶片 2nm/3nm 與 CoWoS 先進封裝唯一核心樞紐，定價權極強',
    color: '#ef4444',
    lotStep: 1,
    isExternalDiscovery: true
  },
  {
    symbol: 'AVGO',
    yahooSymbol: 'AVGO',
    displayTicker: 'AVGO',
    name: 'Broadcom Inc.',
    nameZh: '博通 (Broadcom ASIC)',
    category: 'us-stock',
    subSector: 'discovery',
    sector: 'Custom AI ASIC & Networking',
    sectorZh: '雲端客製化 AI ASIC 與高速網通晶片',
    thesisZh: 'CSP 雲端巨頭自研 AI ASIC (XPU) 與乙太網路交換晶片最大受惠霸主',
    color: '#dc2626',
    lotStep: 1,
    isExternalDiscovery: true
  },
  {
    symbol: 'CRWD',
    yahooSymbol: 'CRWD',
    displayTicker: 'CRWD',
    name: 'CrowdStrike Holdings Inc.',
    nameZh: 'CrowdStrike (AI 雲端資安)',
    category: 'us-stock',
    subSector: 'discovery',
    sector: 'AI Cybersecurity Platform',
    sectorZh: '全球 AI 端點資安與雲端防禦龍頭',
    thesisZh: 'Falcon 平台整合 Charlotte AI 自動化資安防禦，大型企業訂閱續約率領先全產業',
    color: '#f43f5e',
    lotStep: 1,
    isExternalDiscovery: true
  },
  {
    symbol: 'ARM',
    yahooSymbol: 'ARM',
    displayTicker: 'ARM',
    name: 'Arm Holdings plc',
    nameZh: '安謀 (Arm 矽智財霸主)',
    category: 'us-stock',
    subSector: 'discovery',
    sector: 'Semiconductor IP & Edge AI',
    sectorZh: '全球 CPU 架構矽智財與邊緣 AI 核心',
    thesisZh: 'Armv9 架構權利金費率翻倍，並快速滲透雲端資料中心伺服器與邊緣 AI 手機',
    color: '#0091bd',
    lotStep: 1,
    isExternalDiscovery: true
  },
  {
    symbol: 'VST',
    yahooSymbol: 'VST',
    displayTicker: 'VST (AI電力)',
    name: 'Vistra Corp.',
    nameZh: 'Vistra (北美 AI 核能電力巨頭)',
    category: 'us-stock',
    subSector: 'discovery',
    sector: 'AI Data Center Nuclear & Power',
    sectorZh: 'AI 資料中心核能與基載電力供應商',
    thesisZh: 'AI 算力中心用電需求激增，具備零碳核能發電資產與高溢價長約優勢',
    color: '#22c55e',
    lotStep: 1,
    isExternalDiscovery: true
  },
  {
    symbol: 'APP',
    yahooSymbol: 'APP',
    displayTicker: 'APP',
    name: 'AppLovin Corp.',
    nameZh: 'AppLovin (AXON AI 廣告引擎)',
    category: 'us-stock',
    subSector: 'discovery',
    sector: 'AI AdTech & Monetization Engine',
    sectorZh: 'AI 演算法廣告變現高成長黑馬',
    thesisZh: 'AXON 2.0 AI 推薦引擎推升廣告轉換率與自由現金流，業務擴張至電商領域',
    color: '#8b5cf6',
    lotStep: 1,
    isExternalDiscovery: true
  },
  {
    symbol: 'NFLX',
    yahooSymbol: 'NFLX',
    displayTicker: 'NFLX',
    name: 'Netflix Inc.',
    nameZh: 'Netflix (全球串流與廣告巨頭)',
    category: 'us-stock',
    subSector: 'discovery',
    sector: 'Global Streaming & Ad Tier',
    sectorZh: '全球影音串流與廣告變現霸主',
    thesisZh: '廣告訂閱層級與體育直播賽事帶動訂戶與 ARPU 雙成長，具備極強抗景氣韌性',
    color: '#e50914',
    lotStep: 1,
    isExternalDiscovery: true
  },
  {
    symbol: 'NET',
    yahooSymbol: 'NET',
    displayTicker: 'NET',
    name: 'Cloudflare Inc.',
    nameZh: 'Cloudflare (邊緣 AI 雲端網路)',
    category: 'us-stock',
    subSector: 'discovery',
    sector: 'Edge AI Inference & Zero Trust',
    sectorZh: '全球邊緣 AI 推論與零信任網路平台',
    thesisZh: 'Workers AI 讓企業在全球邊緣節點低延遲執行 AI 模型推論，開發者生態高速擴張',
    color: '#f97316',
    lotStep: 1,
    isExternalDiscovery: true
  },
  {
    symbol: 'COIN',
    yahooSymbol: 'COIN',
    displayTicker: 'COIN',
    name: 'Coinbase Global Inc.',
    nameZh: 'Coinbase (合規加密金融樞紐)',
    category: 'us-stock',
    subSector: 'discovery',
    sector: 'Institutional Crypto & Base L2',
    sectorZh: '全美最大合規加密交易所與鏈上基建',
    thesisZh: '華爾街現貨 ETF 託管龍頭、USDC 穩定幣分潤與 Base 二層網路手續費多元成長',
    color: '#2563eb',
    lotStep: 1,
    isExternalDiscovery: true
  }
];

/**
 * The owner's real holdings (both brokerage accounts merged), synced from screenshots on 2026-11-17 TPE
 * (after the 2026-11-16 US close). TSLA merges 25 sh @ 439.46 (SinoPac sub-brokerage) and 27 sh @ 433.21
 * (SinoPac 豐存股) into 52 sh at the share-weighted average cost.
 * "My Portfolio" mode starts each AI with exactly these shares plus `cash`; any further buy must be funded by a sell.
 * `cash` = proceeds of the 2026-11-16 sells (NVDA 60, GOOG 18.34339, DRAM 45, TSLA 10.37759, TSLL 140),
 * estimated at the 2026-11-16 closes (exact fills unknown). Each AI decides by its own rules whether to use it.
 * avgCost is the real average cost (display only); AI performance is measured from the start-day close.
 *
 * Previous sync (2026-11-06): TSLA 62.37759 @ 418.53, VOO 19.26958 @ 589.15, QQQ 17.90924 @ 575.82,
 * NVDA 60 @ 182.47, GOOG 18.34339 @ 245.32, TSLL 290 @ 15.71, DRAM 45 @ 69.8.
 */
export const MY_PORTFOLIO = {
  startDate: '2026-11-17',
  syncedAt: '2026-11-17',
  cash: 21607.6,
  // 2026-12-23 asset allocation rule (DECISIONS.md §3): lock core index ETFs untouched; AI trades satellite only.
  lockedSymbols: ['VOO', 'QQQ'],
  holdings: [
    { symbol: 'TSLA', shares: 52, avgCost: 436.214 },
    { symbol: 'VOO', shares: 19.26958, avgCost: 589.15 },
    { symbol: 'QQQ', shares: 17.90924, avgCost: 575.82 },
    { symbol: 'TSLL', shares: 150, avgCost: 14.09 }
  ]
};

/** Holdings that are not part of the arena universe (synced daily, tradeable only in My Portfolio mode). */
export const HOLDING_ASSETS = [
  { symbol: 'VOO', yahooSymbol: 'VOO', name: 'Vanguard S&P 500 ETF', nameZh: 'VOO 標普500', category: 'us-etf',
    subSector: 'index', sector: 'S&P 500 Index', sectorZh: '標普500 指數', color: '#b91c1c', lotStep: 1 },
  { symbol: 'GOOG', yahooSymbol: 'GOOG', name: 'Alphabet Inc. C', nameZh: 'Google (GOOG)', category: 'us-stock',
    subSector: 'mega', sector: 'AI Platform', sectorZh: 'AI 平台', color: '#4285f4', lotStep: 1 },
  { symbol: 'TSLL', yahooSymbol: 'TSLL', name: 'Direxion Daily TSLA Bull 2X', nameZh: 'TSLL 2倍做多特斯拉',
    category: 'us-etf', subSector: 'leveraged', sector: '2x Leveraged TSLA', sectorZh: '2 倍槓桿 ETF',
    color: '#f59e0b', lotStep: 1 },
  { symbol: 'DRAM', yahooSymbol: 'DRAM', name: 'Roundhill Memory ETF', nameZh: 'DRAM 記憶體 ETF',
    category: 'us-etf', subSector: 'semi', sector: 'Memory ETF', sectorZh: '記憶體 ETF', color: '#a16207', lotStep: 1 }
];

export const ALL_SYNC_ASSETS = [...ASSET_UNIVERSE, ...DISCOVERY_CANDIDATE_UNIVERSE, ...HOLDING_ASSETS];

export const BENCHMARK_SYMBOL = 'SPY';

const EXTRA_META = new Map();
/** Registers metadata for assets loaded at runtime (the broad candidate universe). */
export function registerAssets(list) {
  for (const a of list) EXTRA_META.set(a.symbol, a);
}

export function getAssetMeta(symbol) {
  return (
    EXTRA_META.get(symbol) ||
    ASSET_UNIVERSE.find((a) => a.symbol === symbol) ||
    DISCOVERY_CANDIDATE_UNIVERSE.find((a) => a.symbol === symbol) ||
    HOLDING_ASSETS.find((a) => a.symbol === symbol) || {
      symbol,
      yahooSymbol: symbol,
      displayTicker: symbol,
      name: symbol,
      nameZh: symbol,
      category: symbol.includes('-USD') ? 'crypto' : 'us-stock',
      subSector: 'other',
      sector: 'Market Asset',
      sectorZh: '市場標的',
      color: '#38bdf8',
      lotStep: symbol.includes('-USD') ? 0.001 : 1
    }
  );
}
