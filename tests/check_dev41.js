const fs=require('fs');
const assert=require('assert');
const vm=require('vm');
const root=__dirname+'/..';
const artists=JSON.parse(fs.readFileSync(root+'/data/artist_profiles.json','utf8'));
assert(artists.length>=45,'historical artist profiles retained');
for(const p of artists){
  assert(p.bio.length>=500,`${p.artist} biography should be expanded (got ${p.bio.length})`);
  assert(Array.isArray(p.sources)&&p.sources.length>=1,`${p.artist} retains source links`);
  assert(p.sources.every(s=>/^https:\/\//.test(s.url)),`${p.artist} sources remain HTTPS`);
}
const w={};vm.runInNewContext(fs.readFileSync(root+'/app/artist_profiles.js','utf8'),{window:w});
assert.strictEqual(w.MPG_ARTIST_PROFILES.length,artists.length,'runtime artist profiles synchronized');
assert.strictEqual(w.MPG_ARTIST_PROFILES[0].bio,artists[0].bio,'runtime artist bio matches source data');
const gctx={};vm.runInNewContext(fs.readFileSync(root+'/app/genres.js','utf8'),gctx);
const genres=gctx.MPG_GENRES||gctx.window?.MPG_GENRES;
assert.strictEqual(Object.keys(genres).length,15,'all primary genres retained');
for(const [code,g] of Object.entries(genres)) assert(g.blurb.length>=400,`${code} genre overview expanded`);
const dctx={window:{}};
vm.runInNewContext(fs.readFileSync(root+'/app/deep.js','utf8'),dctx);
const deep=dctx.window.MPG_DEEP;
for(const code of ['rock','indie','punk','hardrock','electronic','jazz','hiphop','rnb','global']){
  assert(deep.g[code].h.length>=5,`${code} genre history expanded`);
  assert(deep.g[code].s.length>=500,`${code} genre sound description expanded`);
}
const styles=['brinv','classic','psych','garage','prog','kraut','artrock','glam','brock','roots','heartland','altrock','grunge','britpop','postrock','hrclass','hblues','heavypsy','arena','jangle','noise','proto','p77','post','goth','emo','folkrock','irock','ipop','shoe','dream','slow'];
for(const code of styles){
  assert(deep.s[code],`style ${code} exists`);
  assert(String(deep.s[code].h).split(/\n\n+/).length>=2,`style ${code} has multiple history paragraphs`);
  assert(deep.s[code].s.length>=350,`style ${code} sound description expanded`);
}
const template=fs.readFileSync(root+'/app/main.template.js','utf8');
assert(template.includes('String(y.h).split(/\\n\\n+/)'), 'style page renderer displays multiple history paragraphs');
console.log(`dev.41 artist/genre/style enrichment passed: ${artists.length} artist profiles, ${Object.keys(genres).length} genres, ${styles.length} expanded style histories.`);
