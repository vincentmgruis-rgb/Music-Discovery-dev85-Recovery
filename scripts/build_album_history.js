const fs=require('fs'),path=require('path');
const root=path.join(__dirname,'..');
const data=JSON.parse(fs.readFileSync(path.join(root,'data/album_history.json'),'utf8'));
if(!Array.isArray(data))throw Error('data/album_history.json must contain an array');
for(const item of data){
 if(!item.title||!item.artist||!Number.isInteger(item.year)||!item.context||!item.legacy||!item.reception||!Array.isArray(item.sources)||!item.sources.length)throw Error('Incomplete album history: '+JSON.stringify({title:item.title,artist:item.artist,year:item.year}));
 for(const s of item.sources)if(!s.name||!/^https:\/\//.test(s.url))throw Error('Invalid album-history source for '+item.title);
}
const output='// Source-attributed research data.\nwindow.MPG_ALBUM_HISTORY = '+JSON.stringify(data)+';\n';
fs.writeFileSync(path.join(root,'app/album_history.js'),output);
console.log(`Built runtime album history: ${data.length} sourced records.`);
