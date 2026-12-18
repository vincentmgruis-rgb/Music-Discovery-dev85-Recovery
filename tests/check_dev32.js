const fs=require('fs'),assert=require('assert'),vm=require('vm');
const histories=JSON.parse(fs.readFileSync('data/album_history.json','utf8'));
const progress=JSON.parse(fs.readFileSync('data/research_progress.json','utf8'));
const context={};vm.createContext(context);vm.runInContext(fs.readFileSync('app/albums.js','utf8'),context);
const canon=context.MPG_ALBUMS.filter(a=>a[4]==='rock'&&a[7]===1);
const added=[
 ["Revolver","The Beatles",1966],
 ["Abbey Road","The Beatles",1969],
 ["The Dark Side of the Moon","Pink Floyd",1973],
 ["Wish You Were Here","Pink Floyd",1975],
 ["Rumours","Fleetwood Mac",1977],
 ["Born to Run","Bruce Springsteen",1975],
 ["The Velvet Underground & Nico","The Velvet Underground",1967],
 ["Are You Experienced","The Jimi Hendrix Experience",1967],
 ["OK Computer","Radiohead",1997],
 ["The Doors","The Doors",1967],
 ["Exile on Main St.","The Rolling Stones",1972],
 ["Kid A","Radiohead",2000],
];
for(const [title,artist,year] of added){
 const h=histories.find(x=>x.title===title&&x.artist===artist&&x.year===year);assert(h,'history '+title);
 assert(h.context.length>=150&&h.legacy.length>=100&&h.reception.length>=100,'complete history '+title);
 assert(h.sources.length>=2,'sources '+title);
 for(const s of h.sources){assert(/^https:\/\//.test(s.url),'https source '+title);assert(s.name,'source label '+title);}
 assert(canon.some(a=>a[0]===title&&a[1]===artist&&a[2]===year),'canonical match '+title);
}
const matches=canon.filter(a=>histories.some(h=>h.title===a[0]&&h.artist===a[1]&&h.year===a[2]));
assert(progress.currentBatch.genre==='Rock'&&progress.currentBatch.status==='in progress');
assert(matches.length>=16,'Rock histories fell below dev.32 baseline: '+matches.length);
assert(progress.genres.find(g=>g.genre==='Rock').remaining===180-matches.length);
assert(progress.genres.find(g=>g.genre==='Hip Hop').remaining===0);
assert(progress.genres.find(g=>g.genre==='Hip Hop').status==='complete');
assert(progress.genres.find(g=>g.genre==='Hard Rock').status==='queued after Rock');
assert(progress.genres.find(g=>g.genre==='R&B').status==='queued after Hard Rock');
console.log('dev.32 baseline checks passed: original 12 Rock histories retained; '+matches.length+'/'+canon.length+' Rock Canon histories complete.');
