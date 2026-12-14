import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import { runInNewContext } from 'node:vm';
import { selectNametagBadges } from '../scripts/build-nametag-badges.mjs';

const dist = (name) => new URL('../dist/' + name, import.meta.url);
const asset = (id) => 'assets/product-v3/' + id + '.png';

function badge(id, family, opts = {}) {
  return {id, title: id, family, art: asset(id), cadence: family === 'D'||family === 'C' ? 'monthly' : 'once', ...opts};
}
function pick(badges, records) {
  return selectNametagBadges({
    badges, profile: { records }, period: '2026-11',
    getRecord: (b, p) => p.records[b.id] || {},
    shareAllowed: (b, r) => r.status === 'achieved' && r.verified && !r.revokedAt && Boolean(b.art),
    safeTier: (b, r) => r.tier || null,
    familyLabels: {A:'Mảnh ghép',B:'Trọn bộ',C:'Mini',D:'Huy chương',E:'Thử thách'},
    tierLabels: {gold:'Vàng',diamond:'Kim cương'}
  });
}

test('medal and verified tiers first, five distinct original assets, verified awards only', () => {
  const earned = {status:'achieved',verified:true};
  const entries = [
    badge('PENDING','D',{month:11}), badge('RSVD','D',{month:11}),
    badge('MEDAL_11','D',{month:11}), badge('bundle','B'),
    badge('diamond','E'), badge('gold','E'), badge('regular','E'),
    badge('locked','B'), badge('secret','B',{isSecret:true}),
    badge('duplicate-art','A',{art:asset('diamond')}), badge('path','B',{art:'../unexpected.png'}),
  ];
  const awards = pick(entries,{
    PENDING: {status:'pending',verified:true}, RSVD:{...earned,revokedAt:'2026-11-01'},
    MEDAL_11:earned, bundle:earned,
    diamond:{...earned,tier:'diamond',recognitionPeriod:'2026-10'},
    gold:{...earned,tier:'gold',earnedAt:'2026-11-12'}, regular:earned,
    locked:{status:'locked',verified:true}, secret:earned, 'duplicate-art':earned, path:earned,
  });
  assert.deepEqual(awards.map(a => a.id),['MEDAL_11','diamond','gold','bundle','regular']);
  assert.deepEqual(awards.map(a => a.period),['2026-11','2026-10','2026-11',null,null]);
  assert.deepEqual(awards.map(a => a.tier),[null,'Kim cương','Vàng',null,null]);
  assert.equal(new Set(awards.map(a => a.art)).size, 5);
});

test('return zero or only actually earned badges, never pad or duplicate the profile row', () => {
  const earned = {status:'achieved',verified:true};
  const entries = [badge('one','C'),badge('copy','A',{art:asset('one')}),badge('unverified','A')];
  assert.deepEqual(pick(entries,{}),[]);
  assert.deepEqual(pick(entries,{one:earned,copy:earned,unverified:{...earned,verified:false}}).map(b => b.id),['one']);
});

test('live demo export is scoped to the five bridge profiles, with each artwork available', () => {
  const box = {};
  for (const f of ['demo-bridge.js','nametag-awards-data.js']) runInNewContext(readFileSync(dist(f),'utf8'),box);
  assert.deepEqual(Object.keys(box.nametagAwards), Object.keys(box.OSUNDemo.profiles));
  assert.deepEqual(Object.fromEntries(Object.entries(box.nametagAwards).map(([code,rows]) => [code,rows.length])),{
    OCB004:5, OCB001:4, OCB002:1, OCB003:1, OCBSTAR:3,
  });
  assert.equal(box.nametagAwards.OCB004[0].id,'MEDAL_11');
  assert.equal(box.nametagAwards.OCB002[0].id,'MINI_OMNI');
  assert.equal(box.nametagAwards.OCB003[0].id,'MINI_CASA');
  for (const rows of Object.values(box.nametagAwards)) {
    assert.equal(rows.length,new Set(rows.map(b => b.art)).size);
    for (const { art, period, tier } of rows) {
      assert.match(art,/^\/assets\/osunfest\/[\w-]+\.webp$/);
      assert.ok(existsSync(dist(art.slice(1))));
      assert.equal(period,'2026-11');
      assert.equal(tier,null);
    }
  }
});

test('nametag order is Product Holding then earned awards then ranking; old ticks are absent', () => {
  const html=readFileSync(dist('index.html'),'utf8');
  const tagFront=html.split('class="tag-front"')[1].split('class="tag-back"')[0];
  assert.match(tagFront,/Product Holding<\/span><strong id="myHolding">[\s\S]*id="nametag-awards"[\s\S]*id="myRank"/);
  assert.doesNotMatch(tagFront, /holdingDots|holding-stickers|tag-medal|Sản phẩm đã ghi nhận/);
  const passport=readFileSync(dist('passport.js'),'utf8');
  assert.match(passport,/e\.target\.closest\('button,a'\)/, 'awards have no drag interception');
});
