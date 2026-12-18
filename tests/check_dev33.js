const fs=require('fs'),assert=require('assert'),vm=require('vm');
const histories=JSON.parse(fs.readFileSync('data/album_history.json','utf8'));
const progress=JSON.parse(fs.readFileSync('data/research_progress.json','utf8'));
const context={};vm.createContext(context);vm.runInContext(fs.readFileSync('app/albums.js','utf8'),context);
const canon=context.MPG_ALBUMS.filter(a=>a[4]==='rock'&&a[7]===1);
const added=[
 ["Workingman's Dead","Grateful Dead",1970],
 ["Another Green World","Brian Eno",1975],
 ["Spirit of Eden","Talk Talk",1988],
 ["In Rainbows","Radiohead",2007],
 ["Rain Dogs","Tom Waits",1985],
 ["To Be Kind","Swans",2014],
 ["Spiderland","Slint",1991],
 ["Daydream Nation","Sonic Youth",1988],
 ["In Utero","Nirvana",1993],
 ["Hotel California","Eagles",1976],
 ["All Things Must Pass","George Harrison",1970],
 ["Superunknown","Soundgarden",1994],
 ["Siamese Dream","Smashing Pumpkins",1993]
];
for(const [title,artist,year] of added){
 const h=histories.find(x=>x.title===title&&x.artist===artist&&x.year===year);assert(h,'history '+title);
 assert(h.context.length>=150&&h.legacy.length>=100&&h.reception.length>=100,'complete history '+title);
 assert(h.sources.length>=2,'sources '+title);
 for(const s of h.sources){assert(/^https:\/\//.test(s.url),'https source '+title);assert(s.name,'source label '+title);}
 assert(canon.some(a=>a[0]===title&&a[1]===artist&&a[2]===year),'canonical match '+title);
}
const matches=canon.filter(a=>histories.some(h=>h.title===a[0]&&h.artist===a[1]&&h.year===a[2]));
assert(matches.length>=29,'Rock histories fell below dev.33 baseline: '+matches.length);
const rock=progress.genres.find(g=>g.genre==='Rock');
assert(/^1\.6\.1-dev\.\d+$/.test(progress.version)&&progress.currentBatch.genre==='Rock');
assert(rock.histories===matches.length&&rock.researchedAlbums===matches.length&&rock.remaining===180-matches.length);
assert(progress.genres.find(g=>g.genre==='Hip Hop').remaining===0&&progress.genres.find(g=>g.genre==='Hip Hop').status==='complete');
assert(progress.genres.find(g=>g.genre==='Hard Rock').status==='queued after Rock');
assert(progress.genres.find(g=>g.genre==='R&B').status==='queued after Hard Rock');
console.log('dev.33 baseline checks passed: original 13 sourced Rock histories retained; '+matches.length+'/'+canon.length+' Rock Canon histories complete.');
