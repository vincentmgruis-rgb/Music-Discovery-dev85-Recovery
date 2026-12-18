const fs=require('fs'),assert=require('assert'),vm=require('vm');
const histories=JSON.parse(fs.readFileSync('data/album_history.json','utf8'));
const progress=JSON.parse(fs.readFileSync('data/research_progress.json','utf8'));
const context={};vm.createContext(context);vm.runInContext(fs.readFileSync('app/albums.js','utf8'),context);
const canon=context.MPG_ALBUMS.filter(a=>a[4]==='rock'&&a[7]===1);
const added=[
 ["Rust Never Sleeps","Neil Young & Crazy Horse",1979],
 ["The Velvet Underground","The Velvet Underground",1969],
 ["Blonde on Blonde","Bob Dylan",1966],
 ["Ladies and Gentlemen We Are Floating in Space","Spiritualized",1997],
 ["The Band","The Band",1969],
 ["Trout Mask Replica","Captain Beefheart & His Magic Band",1969],
 ["Harvest","Neil Young",1972],
 ["Moondance","Van Morrison",1970],
 ["Selling England by the Pound","Genesis",1973],
 ["Crosby, Stills & Nash","Crosby, Stills & Nash",1969]
];
for(const [title,artist,year] of added){
 const h=histories.find(x=>x.title===title&&x.artist===artist&&x.year===year);assert(h,'history '+title);
 assert(h.context.length>=150&&h.legacy.length>=100&&h.reception.length>=100,'complete history '+title);
 assert(h.sources.length>=2,'sources '+title);
 for(const s of h.sources){assert(/^https:\/\//.test(s.url),'https source '+title);assert(s.name,'source label '+title);}
 assert(canon.some(a=>a[0]===title&&a[1]===artist&&a[2]===year),'canonical match '+title);
}
const matches=canon.filter(a=>histories.some(h=>h.title===a[0]&&h.artist===a[1]&&h.year===a[2]));
const rock=progress.genres.find(g=>g.genre==='Rock');
assert(progress.version>='1.6.1-dev.35'&&progress.currentBatch.genre==='Rock');
assert(matches.length>=53&&rock.histories===matches.length&&rock.researchedAlbums===matches.length&&rock.remaining===180-matches.length);
assert(progress.currentBatch.newTitles.length===10);
assert(progress.genres.find(g=>g.genre==='Hip Hop').remaining===0&&progress.genres.find(g=>g.genre==='Hip Hop').status==='complete');
assert(progress.genres.find(g=>g.genre==='Hard Rock').status==='queued after Rock');
assert(progress.genres.find(g=>g.genre==='R&B').status==='queued after Hard Rock');
assert(canon.length===180,'Rock canonical catalog count changed: '+canon.length);
console.log('dev.35 checks passed: 10 new histories; '+matches.length+'/'+canon.length+' Rock Canon histories complete.');
