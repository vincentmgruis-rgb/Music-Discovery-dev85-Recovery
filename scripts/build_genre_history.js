const fs=require('fs'),path=require('path');
const root=path.join(__dirname,'..');
const data=JSON.parse(fs.readFileSync(path.join(root,'data/genre_history.json'),'utf8'));
const vm=require('vm'),ctx={window:{}};vm.runInNewContext(fs.readFileSync(path.join(root,'app/genres.js'),'utf8'),ctx);
const genres=ctx.MPG_GENRES, valid=new Set(Object.keys(genres));
const seen=new Set();
for(const x of data){if(!valid.has(x.genre))continue;if(!x.title||!x.context||!x.connections||!x.listen||!Array.isArray(x.timeline)||x.timeline.length<4||!Array.isArray(x.sources)||x.sources.length<2)throw Error('Incomplete genre history '+x.genre);if(seen.has(x.genre))throw Error('Duplicate genre history '+x.genre);seen.add(x.genre);for(const s of x.sources)if(!/^https:\/\//.test(s.url))throw Error('Invalid source '+s.url);}
for(const g of valid)if(!seen.has(g))throw Error('Missing curated genre history '+g);
fs.writeFileSync(path.join(root,'app/genre_history.js'),'// Curated, source-backed histories for every primary genre.\nwindow.MPG_GENRE_HISTORY = '+JSON.stringify(data)+';\n');
console.log('Built '+seen.size+' primary genre histories ('+data.length+' total records, including legacy scene entries).');
