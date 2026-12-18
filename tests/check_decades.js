const fs = require('fs');
const path = require('path');
const vm = require('vm');
const root = path.join(__dirname, '..');
const albumSource = fs.readFileSync(path.join(root, 'app', 'albums.js'), 'utf8');
const mainSource = fs.readFileSync(path.join(root, 'app', 'main.template.js'), 'utf8');
const context = {};
vm.runInNewContext(albumSource, context);
const albums = context.MPG_ALBUMS;
if (!Array.isArray(albums) || albums.length < 1000) throw new Error('Album data unavailable for Decade Explorer checks');
const eras = ['pre60', '1960', '1970', '1980', '1990', '2000', '2010', '2020'];
const eraOf = year => year < 1960 ? 'pre60' : String(Math.floor(year / 10) * 10);
const counts = Object.fromEntries(eras.map(e => [e, 0]));
for (const row of albums) {
  if (!Array.isArray(row) || !Number.isFinite(Number(row[2]))) throw new Error('Malformed album row encountered');
  const era = eraOf(Number(row[2]));
  if (!(era in counts)) throw new Error(`Album year ${row[2]} falls outside supported Decade Explorer ranges`);
  counts[era]++;
}
for (const era of eras) if (!counts[era]) throw new Error(`No albums available for ${era}`);
for (const required of ['function renderDecades(decade, genre)', 'else if(v==="decades")', 'function decadeStats(e, genre)', 'function crossoverAlbums(g)']) {
  if (!mainSource.includes(required)) throw new Error(`Decade / crossover integration missing: ${required}`);
}
if (!mainSource.includes('href="#/decades"')) throw new Error('Genres landing page does not link to the Decade Explorer');
console.log(`check_decades: ${albums.length} albums mapped across ${eras.length} eras; all eras populated; Decade Explorer route, filters, and crossover entry points present.`);
console.log('Era counts:', counts);
