const fs=require('fs'),path=require('path');
const root=path.join(__dirname,'..');
const data=JSON.parse(fs.readFileSync(path.join(root,'data/music_history_entities.json'),'utf8'));
const ids=new Set(data.entities.map(x=>x.id));
const vm=require('vm');const ctx={window:{}};vm.runInNewContext(fs.readFileSync(path.join(root,'app/albums.js'),'utf8'),ctx);const artists=new Set((ctx.MPG_ALBUMS||[]).map(r=>r[1]).concat(JSON.parse(fs.readFileSync(path.join(root,'data/artist_profiles.json'),'utf8')).map(x=>x.artist)));
// A relationship may involve an artist represented by album records even without a dedicated profile.
const seen=new Set();
for(const e of data.entities){if(!e.id||!e.name||!e.type||!e.description||!/^https:\/\//.test(e.url))throw Error('Invalid entity '+JSON.stringify(e));}
for(const r of data.relationships){if(!artists.has(r.from))throw Error('Unknown artist '+r.from);if(!ids.has(r.entity))throw Error('Unknown entity '+r.entity);if(!r.type||!r.note||!r.sourceName||!/^https:\/\//.test(r.sourceUrl))throw Error('Incomplete sourced edge '+JSON.stringify(r));const k=r.from+'|'+r.entity+'|'+r.type;if(seen.has(k))throw Error('Duplicate entity edge '+k);seen.add(k);}
const out='// Source-backed links from artists to labels, producers, collectives and scenes.\nwindow.MPG_MUSIC_HISTORY_ENTITIES = '+JSON.stringify(data.entities)+';\nwindow.MPG_MUSIC_HISTORY_ENTITY_EDGES = '+JSON.stringify(data.relationships)+';\n';
fs.writeFileSync(path.join(root,'app/music_history_entities.js'),out);
console.log('Built '+data.entities.length+' historical entities and '+data.relationships.length+' sourced artist-to-entity links.');
