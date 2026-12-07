import fs from 'node:fs/promises';
import path from 'node:path';

const SYMBOLS = ['^TWII', '2330.TW', '^TWOII', '^DJI', '^IXIC', '^GSPC', '^SOX'];
const INTERVALS = [
  ['1d', '1y'],
  ['1wk', '2y'],
  ['1mo', '5y'],
  ['60m', '1mo']
];

async function fetchChart(sym, iv, rg) {
  const url = `https://query1.finance.yahoo.com/v8/finance/chart/${encodeURIComponent(sym)}?interval=${iv}&range=${rg}`;
  const res = await fetch(url, {
    headers: { 'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64)' }
  });
  if (!res.ok) throw new Error(`HTTP ${res.status} for ${sym} ${iv}`);
  return res.json();
}

async function main() {
  const out = { updated: new Date().toISOString(), yahoo: {}, elec: {} };
  for (const sym of SYMBOLS) {
    out.yahoo[sym] = {};
    for (const [iv, rg] of INTERVALS) {
      try {
        out.yahoo[sym][iv] = await fetchChart(sym, iv, rg);
        console.log(`OK ${sym} ${iv}`);
      } catch (err) {
        console.warn(`FAIL ${sym} ${iv}: ${err.message}`);
      }
      await new Promise(r => setTimeout(r, 350));
    }
  }
  await fs.mkdir('data', { recursive: true });
  await fs.writeFile(path.join('data', 'market.json'), JSON.stringify(out), 'utf8');
  console.log('Saved data/market.json');
}

main().catch(err => {
  console.error(err);
  process.exit(1);
});
