const fs=require('fs'),assert=require('assert'),vm=require('vm');
const histories=JSON.parse(fs.readFileSync('data/album_history.json','utf8'));
const progress=JSON.parse(fs.readFileSync('data/research_progress.json','utf8'));
const context={};vm.createContext(context);vm.runInContext(fs.readFileSync('app/albums.js','utf8'),context);
const canon=context.MPG_ALBUMS.filter(a=>a[4]==='hiphop'&&a[7]===1);
const added=[
 ["Jenny Death","Death Grips",2015],["Bottomless Pit","Death Grips",2016],["Exmilitary","Death Grips",2011],
 ["Doe or Die","AZ",1995],["Let's Get It: Thug Motivation 101","Young Jeezy",2005],["Quik Is the Name","DJ Quik",1991],
 ["The Predator","Ice Cube",1992],["Tical","Method Man",1994],["Fantastic Damage","El-P",2002],
 ["The Eminem Show","Eminem",2002],["Coloring Book","Chance the Rapper",2016],["Tha Carter II","Lil Wayne",2005],
 ["Vocal Studies + Uprock Narratives","Prefuse 73",2001],["The Sun Rises in the East","Jeru the Damaja",1994]
];
for(const [title,artist,year] of added){
 const h=histories.find(x=>x.title===title&&x.artist===artist&&x.year===year);assert(h,'history '+title);
 assert(h.context.length>=150&&h.legacy.length>=100&&h.reception.length>=100,'complete history '+title);
 assert(h.sources.length>=2,'sources '+title);
 for(const s of h.sources){assert(/^https:\/\//.test(s.url),'https source '+title);assert(s.name,'source label '+title);}
 assert(canon.some(a=>a[0]===title&&a[1]===artist&&a[2]===year),'canonical match '+title);
}
const matches=canon.filter(a=>histories.some(h=>h.title===a[0]&&h.artist===a[1]&&h.year===a[2]));
assert(/^1\.6\.1-dev\.\d+$/.test(progress.version)&&progress.genres.find(g=>g.genre==='Hip Hop').status==='complete'&&['Hip Hop','Rock'].includes(progress.currentBatch.genre));
assert(matches.length===134,'Hip Hop Canon histories: expected 134, got '+matches.length);
assert(progress.genres.find(g=>g.genre==='Hip Hop').remaining===0);
assert(progress.genres.find(g=>g.genre==='Hip Hop').status==='complete');
assert(['next','in progress'].includes(progress.genres.find(g=>g.genre==='Rock').status));
assert(progress.genres.find(g=>g.genre==='Hard Rock').status==='queued after Rock');
assert(progress.genres.find(g=>g.genre==='R&B').status==='queued after Hard Rock');
console.log('dev.31 checks passed: 14 new sourced Hip Hop histories; '+matches.length+'/'+canon.length+' Hip Hop Canon histories complete.');
