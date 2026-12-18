const fs=require('fs'),assert=require('assert');
const artists=JSON.parse(fs.readFileSync('data/artist_profiles.json','utf8'));
const albums=JSON.parse(fs.readFileSync('data/album_history.json','utf8'));
const rel=JSON.parse(fs.readFileSync('data/artist_relationships.json','utf8'));
const main=fs.readFileSync('app/main.js','utf8');
const html=fs.readFileSync('app/index.template.html','utf8');
const py=fs.readFileSync('scripts/build.py','utf8');
assert(artists.length>=4,'curated artist profiles exist');
assert(albums.length>=4,'curated album histories exist');
for(const p of artists){assert(p.artist&&p.bio&&p.origin&&p.activeYears&&p.sources?.length,'artist profile complete');for(const s of p.sources)assert(/^https:\/\//.test(s.url),'artist source URL');}
for(const a of albums){assert(a.title&&a.artist&&a.year&&a.context&&a.legacy&&a.reception&&a.sources?.length,'album history complete');for(const s of a.sources)assert(/^https:\/\//.test(s.url),'album source URL');}
assert(rel.some(x=>x.from==='Kraftwerk'&&x.to==='Afrika Bambaataa'&&x.sourceUrl.includes('cambridge.org')),'Kraftwerk–Afrika Bambaataa pathway is sourced');
assert(main.includes('artistBiographyHtml')&&main.includes('artistMilestonesHtml')&&main.includes('albumHistoricalResearchHtml'),'research renders in artist and album profiles');
assert(html.includes('artist_profiles.js')&&html.includes('album_history.js'),'research modules load in app');
assert(py.includes('artist_profiles.js')&&py.includes('album_history.js'),'offline build embeds research modules');
console.log(`dev.16 research checks passed: ${artists.length} artist profiles, ${albums.length} album histories, ${rel.length} sourced relationships.`);
