const fs = require('fs');
const main = fs.readFileSync('app/main.template.js','utf8');
const html = fs.readFileSync('app/index.template.html','utf8');
const rel = require('../data/artist_relationships.json');
const albumsText = fs.readFileSync('app/albums.js','utf8');
const checks = [
  ['artist relationship data is loaded by the app', /artist_relationships\.js/.test(html) && /window\.MPG_ARTIST_RELATIONSHIPS/.test(fs.readFileSync('app/artist_relationships.js','utf8'))],
  ['relationships have source URLs and explanatory notes', rel.length >= 10 && rel.every(x => /^https:\/\//.test(x.sourceUrl) && x.sourceName && x.note)],
  ['relationship types are separated', ['influence','collaboration','side_project'].every(t => rel.some(x => x.type === t))],
  ['artist pages render sourced relationship groups', /function artistRelationshipHtml/.test(main) && /Documented musical relationships/.test(main)],
  ['relationship-only artist pages remain explorable', /still explore documented relationships below/.test(main)],
  ['connections map includes source-backed artist edges', /function renderConnections\(g, focus, relType, depth\)/.test(main) && /ARTIST_RELATIONSHIPS\.filter/.test(main) && /Documented relationships/.test(main)],
  ['pathway steps offer progressive historical context', /Historical context &amp; focused listening/.test(main)],
  ['recommendation explanations mention newly introduced styles', /introduces \"\+STYLES\[freshStyles\[0\]\]\.n/.test(main)],
  ['recommendation explanations disclose negative similarity penalty', /ranked lower because it resembles something you rated less favorably/.test(main)],
  ['statistics include year-over-year listen and unique-album totals', /Year-over-year listening/.test(main) && /Repeat listens/.test(main)],
  ['offline shell includes relationship dataset', /artist_relationships\.js/.test(html)]
];
let failed=0;
for (const [name,ok] of checks) { console.log(`${ok?'PASS':'FAIL'} ${name}`); if(!ok) failed++; }
console.log(`${checks.length-failed}/${checks.length} dev.8 checks passed`);
if(failed) process.exit(1);
