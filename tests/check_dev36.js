const fs=require('fs'),assert=require('assert'),vm=require('vm');
const histories=JSON.parse(fs.readFileSync('data/album_history.json','utf8'));
const progress=JSON.parse(fs.readFileSync('data/research_progress.json','utf8'));
const context={};vm.createContext(context);vm.runInContext(fs.readFileSync('app/albums.js','utf8'),context);
const canon=context.MPG_ALBUMS.filter(a=>a[4]==='rock'&&a[7]===1);
const added=[
 ["American Beauty","Grateful Dead",1970],
 ["Astral Weeks","Van Morrison",1968],
 ["Close to the Edge","Yes",1972],
 ["Lift Your Skinny Fists Like Antennas to Heaven","Godspeed You! Black Emperor",2000],
 ["Blackstar","David Bowie",2016],
 ["Darkness on the Edge of Town","Bruce Springsteen",1978],
 ["Let It Bleed","The Rolling Stones",1969],
 ["Electric Warrior","T. Rex",1971],
 ["Weezer","Weezer",1994],
 ["Hot Rats","Frank Zappa",1969]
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
assert(progress.version>='1.6.1-dev.36'&&progress.currentBatch.genre==='Rock');
assert(matches.length>=63&&rock.histories===matches.length&&rock.researchedAlbums===matches.length&&rock.remaining===180-matches.length);
assert(progress.currentBatch.newTitles.length===10);
assert(progress.genres.find(g=>g.genre==='Hip Hop').remaining===0&&progress.genres.find(g=>g.genre==='Hip Hop').status==='complete');
assert(progress.genres.find(g=>g.genre==='Hard Rock').status==='queued after Rock');
assert(progress.genres.find(g=>g.genre==='R&B').status==='queued after Hard Rock');
assert(canon.length===180,'Rock canonical catalog count changed: '+canon.length);
console.log('dev.36 historical regression passed; '+matches.length+'/'+canon.length+' Rock Canon histories complete.');
