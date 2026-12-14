/* Export public demo display metadata and artwork derivatives, not raw award records. */
import { mkdirSync, readFileSync, writeFileSync, existsSync } from 'node:fs';
import { spawnSync } from 'node:child_process';
import { basename, join, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { runInNewContext } from 'node:vm';

const order = { D: 0, B: 1, E: 2, C: 3, A: 4 };
const tierOrder = { diamond: 3, gold: 2, silver: 1 };
const prefix = '/assets/osunfest/';
const validPeriod = (value) => /^\d{4}-(0[1-9]|1[0-2])$/.test(value || '');

export function selectNametagBadges({ badges, profile, period, getRecord, shareAllowed, safeTier, familyLabels, tierLabels }) {
  if (!profile) return [];
  const candidates = [];
  for (const badge of badges) {
    const record = getRecord(badge, profile, period);
    if (badge.isSecret || !shareAllowed(badge, record) || !(badge.family in order) ||
        !/^assets\/product-v3\/[a-zA-Z0-9_-]+\.png$/.test(badge.art)) continue;
    const tier = safeTier(badge, record);
    const earnedPeriod = validPeriod(record.recognitionPeriod) ? record.recognitionPeriod
      : badge.cadence === 'monthly' ? (badge.family === 'D' ? period.slice(0, 4) + '-' + String(badge.month).padStart(2, '0') : period)
      : validPeriod(record.earnedAt?.slice(0, 7)) ? record.earnedAt.slice(0, 7) : null;
    const category = badge.family === 'D' ? 0 : tierOrder[tier] ? 1 : order[badge.family] + 1;
    candidates.push({ badge, tier, category, period: earnedPeriod });
  }
  const sorted = candidates.sort((a, b) => a.category - b.category ||
    (tierOrder[b.tier] || 0) - (tierOrder[a.tier] || 0) ||
    (b.period || '').localeCompare(a.period || '') ||
    a.badge.id.localeCompare(b.badge.id));
  const picked = [], deferred = [], artSeen = new Set(), products = new Set();
  const take = (candidate) => {
    if (artSeen.has(candidate.badge.art)) return;
    artSeen.add(candidate.badge.art);
    picked.push(candidate);
    if (candidate.badge.product) products.add(candidate.badge.product);
  };
  for (const candidate of sorted) {
    if (picked.length >= 5) break;
    const { badge, tier } = candidate;
    // Diversify equally ranked non-tiered challenge art; don't skip an earned tier.
    if (badge.family === 'E' && !tier && products.has(badge.product)) deferred.push(candidate);
    else take(candidate);
  }
  for (const candidate of deferred) {
    if (picked.length >= 5) break;
    take(candidate);
  }
  return picked.map(({ badge, tier, period }) => ({
    id: badge.id,
    title: badge.title,
    family: familyLabels[badge.family],
    tier: tierLabels[tier] || null,
    period: validPeriod(period) ? period : null,
    art: prefix + basename(badge.art, '.png') + '.webp',
  }));
}

async function main() {
  if (!process.argv[2]) throw new Error('Usage: node scripts/build-nametag-badges.mjs <verified OSUNFEST checkout>');
  const site = fileURLToPath(new URL('../dist/', import.meta.url));
  const osun = resolve(process.argv[2], 'dist');
  const load = (file) => import(pathToFileURL(join(osun, file)).href);
  const [{ demo }, { badges, familyLabels }, model] = await Promise.all([
    load('demo-roster.mjs'), load('catalog.mjs'), load('model.mjs')
  ]);
  const box = {};
  runInNewContext(readFileSync(join(site, 'demo-bridge.js'), 'utf8'), box);
  const codes = Object.keys(box.OSUNDemo.profiles);
  if (!codes.length || codes.some((code) => demo.get(code)?.demo !== true)) throw new Error('Expected only canonical public demo profiles');
  if (box.OSUNDemo.period !== model.demoPeriod) throw new Error('Badge period does not match the shared demo bridge');
  const profiles = Object.fromEntries(codes.map((code) => [code,
    selectNametagBadges({ badges, profile: demo.get(code), period: model.demoPeriod, familyLabels, ...model })
  ]));
  const assetDir = join(site, 'assets', 'osunfest');
  mkdirSync(assetDir, { recursive: true });
  const assets = new Map(Object.values(profiles).flat().map((badge) => [badge.id, badge.art]));
  for (const [id, publicArt] of assets) {
    const original = join(osun, badges.find((badge) => badge.id === id).art);
    if (!existsSync(original)) throw new Error('Missing original award artwork: ' + id);
    const target = join(assetDir, basename(publicArt));
    if (existsSync(target)) continue; // Keep shared, existing verified derivatives.
    const convert = spawnSync('magick', [original, '-resize', '224x224>', '-strip', '-quality', '83', target], { encoding: 'utf8' });
    if (convert.error || convert.status) throw new Error(convert.stderr || String(convert.error));
  }
  writeFileSync(join(site, 'nametag-awards-data.js'), '/* Verified OSUNFEST public demo display by profile; generated. */\n' +
    'globalThis.nametagAwards = Object.freeze(' + JSON.stringify(profiles, null, 1) + ');\n');
  console.log(Object.fromEntries(Object.entries(profiles).map(([code, entries]) => [code, entries.map(({ id }) => id)])));
}

if (process.argv[1] && pathToFileURL(resolve(process.argv[1])).href === import.meta.url) await main();
