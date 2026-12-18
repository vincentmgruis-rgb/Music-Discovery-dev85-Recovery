const fs=require('fs');
const assert=require('assert');
const vm=require('vm');
const root=__dirname+'/..';
const template=fs.readFileSync(root+'/app/main.template.js','utf8');
const required=[
  ['artistDevelopmentHtml','artist development view'],
  ['artistSoundFingerprintHtml','collection-grounded artist sound guide'],
  ['styleComparisonHtml','neighboring-style comparison view'],
  ['genreConnectionsHtml','genre historical connections view'],
  ['styleConnectionsHtml','style relationship view'],
  ['connectedArtistHistoryHtml','shared connected-history renderer'],
  ['artistHistoricalHtml','artist legacy and relationship summary']
];
for(const [name,label] of required) assert(template.includes('function '+name+'('),label+' exists');
assert(template.includes('artistDevelopmentHtml(a,artistAlbums)'), 'artist page renders development section');
assert(template.includes('artistSoundFingerprintHtml(artistAlbums)'), 'artist page renders collection-grounded sound guide');
assert(template.includes('styleComparisonHtml(c,g)'), 'style page renders comparison section');
assert(template.includes('genreConnectionsHtml(g)'), 'genre page renders historical connections');
assert(template.includes('styleConnectionsHtml(c,g)'), 'style page renders historical connections');
assert(template.includes('artist- development')===false,'no accidental malformed anchor');
const profiles=JSON.parse(fs.readFileSync(root+'/data/artist_profiles.json','utf8'));
assert(profiles.length>=45,'historical artist profiles retained');
for(const p of profiles){assert(p.bio.length>=500,p.artist+' biography retained');assert(p.sources&&p.sources.length,p.artist+' sources retained');}
const relctx={window:{}};vm.runInNewContext(fs.readFileSync(root+'/app/artist_relationships.js','utf8'),relctx);
const rel=relctx.window.MPG_ARTIST_RELATIONSHIPS;
assert(rel.length>=135,'sourced artist relationship graph retained');
assert(rel.every(x=>x.from&&x.to&&x.type&&/^https:\/\//.test(x.sourceUrl)),'every relationship edge retains provenance');
const gctx={};vm.runInNewContext(fs.readFileSync(root+'/app/genres.js','utf8'),gctx);
const genres=gctx.MPG_GENRES||gctx.window.MPG_GENRES;
assert.strictEqual(Object.keys(genres).length,15,'all primary genres retained');
for(const [code,g] of Object.entries(genres)) assert(g.artists.length&&Object.keys(g.styles).length,code+' keeps artist and style pathways');
console.log('dev.42 encyclopedia and connected-history checks passed: 45 artists, 15 genres, '+rel.length+' sourced relationship edges.');
