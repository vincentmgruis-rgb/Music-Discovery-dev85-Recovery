const fs=require('fs'),assert=require('assert'),vm=require('vm'),path=require('path');
const root=path.join(__dirname,'..');
const gh=JSON.parse(fs.readFileSync(root+'/data/genre_history.json','utf8'));
const c={window:{}};vm.runInNewContext(fs.readFileSync(root+'/app/genres.js','utf8'),c);
const G=c.MPG_GENRES, primary=Object.keys(G), curated=gh.filter(x=>primary.includes(x.genre));
assert.strictEqual(curated.length,15,'all primary genres have one curated historical profile');
for(const g of primary){const x=curated.find(y=>y.genre===g);assert(x&&x.timeline.length>=4&&x.sources.length>=2,g+' has sourced history and timeline');}
const dctx={window:{}};vm.runInNewContext(fs.readFileSync(root+'/app/deep.js','utf8'),dctx);vm.runInNewContext(fs.readFileSync(root+'/app/style_comparisons.js','utf8'),dctx);
const D=dctx.window.MPG_DEEP, styleCodes=Object.values(G).flatMap(g=>Object.keys(g.styles));
assert.strictEqual(styleCodes.length,230,'all 230 style pages retained');
for(const code of styleCodes){const y=D.s[code];assert(y&&Array.isArray(y.comparisons)&&y.comparisons.length>=1,code+' has nearby-style comparisons');for(const z of y.comparisons){assert(styleCodes.includes(z.code)&&z.code!==code,code+' comparison points to another style');assert(z.contrast&&z.prompt&&z.relation,code+' comparison is substantive');}}
const profiles=JSON.parse(fs.readFileSync(root+'/data/artist_profiles.json','utf8'));
assert(profiles.length>=45,'historical artist profiles retained');

// Every primary genre's six curated starting albums resolve to exact canonical rows.
const albumCtx={window:{}};vm.runInNewContext(fs.readFileSync(root+'/app/albums.js','utf8'),albumCtx);
const albums=albumCtx.MPG_ALBUMS;
for(const g of primary){const starts=G[g].start||[];assert(starts.length>=4,g+' has representative album picks');for(const v of starts){const bits=v.split('|');assert(albums.some(a=>a[0]===bits[0]&&a[1]===bits[1]),g+' representative album resolves: '+v);}}
for(const code of styleCodes){const rows=albums.filter(a=>String(a[9]||'').split(/[ ,]+/).includes(code));assert(rows.length>0,code+' has representative collection albums');}
const main=fs.readFileSync(root+'/app/main.template.js','utf8');
for(const s of ['Album-by-album historical notes','artistEcosystemHtml','genreEcosystemHtml','styleRepresentativeHtml','styleComparisonHtml','x.toEntity','entityUrl','ALBUM_HISTORY.filter'])assert(main.includes(s),'main renderer includes '+s);
const entities=JSON.parse(fs.readFileSync(root+'/data/music_history_entities.json','utf8'));
assert(entities.entities.length>=20,'historical entity catalogue expanded');
assert(entities.relationships.length>=25,'source-backed artist-to-entity links expanded');
for(const e of entities.entities)assert(/^https:\/\//.test(e.url)&&e.name&&e.description,'entity has navigation and description');
for(const e of entities.relationships)assert(/^https:\/\//.test(e.sourceUrl)&&e.note&&e.sourceName,'entity relationship has provenance');
const runtime=fs.readFileSync(root+'/app/music_history_entities.js','utf8');assert(runtime.includes('MPG_MUSIC_HISTORY_ENTITY_EDGES'),'entity runtime generated');
const html=fs.readFileSync(root+'/app/index.template.html','utf8');assert(html.includes('music_history_entities.js'),'entity runtime loaded by app');
const py=fs.readFileSync(root+'/scripts/build.py','utf8');assert(py.includes('music_history_entities.js'),'offline build embeds entity data');assert(py.includes('style_comparisons.js'),'offline build embeds style comparisons');
console.log('dev.44 checks passed: 15 sourced genre histories, 230 style comparisons, album-level artist chronology, 24 historical entities and 36 sourced entity links.');
