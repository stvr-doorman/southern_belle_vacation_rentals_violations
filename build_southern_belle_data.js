// Builds data/ for the Southern Belle-only map from the full stvr-occupancy-timeline data.
// Usage: node build_southern_belle_data.js <path to stvr-occupancy-timeline checkout>
// Keeps listings hosted by Southern Belle Vacation Rentals, plus listings quoting a Savannah
// permit that names Southern Belle as rental agent (the page can turn those off), the parcels
// whose permits name Southern Belle as rental agent, and only the companies those listings mention.
'use strict';
const fs = require('fs');
const path = require('path');

const SRC = process.argv[2];
if (!SRC) { console.error('Give the path to the stvr-occupancy-timeline checkout.'); process.exit(1); }
const OUT = path.join(__dirname, 'data');
const SB = 'southern-belle-vacation-rentals';
fs.mkdirSync(OUT, { recursive: true });

global.window = {};
const load = f => (0, eval)(fs.readFileSync(path.join(SRC, 'data', f), 'utf8'));
load('snapshots.js');
const snaps = window.SNAPSHOTS;
snaps.forEach(s => load(`snapshot_${s.id}.js`));
load('companies.js');
load('parcels.js');

const isSB = r => r.c === SB || (r.ca || []).includes(SB);
const usedCompanies = new Set([SB]);
const stamp = `// Southern Belle Vacation Rentals only; filtered by build_southern_belle_data.js on ${new Date().toISOString().slice(0, 10)}\n`;

const meta = snaps.map(s => {
  const listings = window.SNAPSHOT_DATA[s.id].listings.filter(isSB);
  listings.forEach(r => { if (r.c) usedCompanies.add(r.c); (r.ca || []).forEach(c => usedCompanies.add(c)); });
  const m = {
    id: s.id, label: s.label, captured: s.captured,
    note: s.note + ' Filtered to Southern Belle Vacation Rentals.',
    count: listings.length,
    over: listings.filter(r => (r.o ?? 0) > 0 && !r.mo).length,
    over_high: listings.filter(r => (r.o ?? 0) > 0 && !r.mo && r.k === 'h').length,
    county_count: s.count
  };
  fs.writeFileSync(path.join(OUT, `snapshot_${s.id}.js`),
    stamp + 'window.SNAPSHOT_DATA = window.SNAPSHOT_DATA || {};\n' +
    `window.SNAPSHOT_DATA[${JSON.stringify(s.id)}] = ${JSON.stringify({ meta: m, listings })};\n`);
  console.log(`${s.id}: ${listings.length} listings (${listings.filter(r => r.c === SB).length} hosted, ` +
    `${listings.filter(r => r.c !== SB).length} through the rental agent), ${m.over_high} over a high-confidence limit`);
  return m;
});
fs.writeFileSync(path.join(OUT, 'snapshots.js'), stamp + `window.SNAPSHOTS = ${JSON.stringify(meta, null, 1)};\n`);

const companies = window.COMPANIES.filter(c => usedCompanies.has(c.id));
fs.writeFileSync(path.join(OUT, 'companies.js'), stamp + `window.COMPANIES = ${JSON.stringify(companies)};\n`);

const permitsOf = f => typeof f.properties.permits === 'string' ? JSON.parse(f.properties.permits) : f.properties.permits;
const parcels = window.PARCELS.features.filter(f => permitsOf(f).some(q => /southern\s*belle/i.test(q.agent || '')));
fs.writeFileSync(path.join(OUT, 'parcels.js'), stamp + `window.PARCELS = ${JSON.stringify({ type: 'FeatureCollection', features: parcels })};\n`);
console.log(`${parcels.length} parcels with a Southern Belle permit, ${companies.length} companies kept`);

fs.copyFileSync(path.join(SRC, 'data', 'municipalities.js'), path.join(OUT, 'municipalities.js'));
