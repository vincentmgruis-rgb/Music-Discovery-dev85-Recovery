const fs=require('fs'),assert=require('assert'),vm=require('vm');
const histories=JSON.parse(fs.readFileSync('data/album_history.json','utf8'));
const progress=JSON.parse(fs.readFileSync('data/research_progress.json','utf8'));
const context={};vm.createContext(context);vm.runInContext(fs.readFileSync('app/albums.js','utf8'),context);
const canon=context.MPG_ALBUMS.filter(a=>a[4]==='hiphop'&&a[7]===1);
const added=[["The Don Killuminati: The 7 Day Theory", "Makaveli", 1996], ["Lifestylez ov da Poor & Dangerous", "Big L", 1995], ["Illadelph Halflife", "The Roots", 1996], ["Lord Willin'", "Clipse", 2002], ["Wu-Tang Forever", "Wu-Tang Clan", 1997], ["Deltron 3030", "Deltron 3030", 2000], ["2001", "Dr. Dre", 1999], ["Samurai Champloo Music Record: Departure", "Nujabes & Fat Jon", 2004]];
for(const [title,artist,year] of added){
 const h=histories.find(x=>x.title===title&&x.artist===artist&&x.year===year);assert(h,'history '+title);
 assert(h.context.length>=150&&h.legacy.length>=100&&h.reception.length>=100&&h.sources.length>=2,'complete history '+title);
 for(const s of h.sources){assert(/^https:\/\//.test(s.url),'https source '+title);assert(s.name,'source label '+title);}
 assert(canon.some(a=>a[0]===title&&a[1]===artist&&a[2]===year),'canonical match '+title);
}
const matches=canon.filter(a=>histories.some(h=>h.title===a[0]&&h.artist===a[1]&&h.year===a[2]));
assert(/^1\.6\.1-dev\./.test(progress.version)&&progress.genres.find(g=>g.genre==='Hip Hop').status==='complete'&&['Hip Hop','Rock'].includes(progress.currentBatch.genre)&&['in progress','completed'].includes(progress.currentBatch.status));
assert(matches.length>=112,'Hip Hop Canon histories: expected at least 112, got '+matches.length);
assert(progress.genres.find(g=>g.genre==='Hip Hop').remaining<=22);
assert(['queued after Hip Hop','next','in progress','complete'].includes(progress.genres.find(g=>g.genre==='Rock').status));
assert(progress.genres.find(g=>g.genre==='Hard Rock').status==='queued after Rock');
console.log('dev.29 checks passed: eight new sourced Hip Hop histories; '+matches.length+'/'+canon.length+' Hip Hop Canon histories.');
