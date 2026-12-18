const fs=require('fs'),assert=require('assert'),vm=require('vm');
const histories=JSON.parse(fs.readFileSync('data/album_history.json','utf8'));
const progress=JSON.parse(fs.readFileSync('data/research_progress.json','utf8'));
const context={};vm.createContext(context);vm.runInContext(fs.readFileSync('app/albums.js','utf8'),context);
const canon=context.MPG_ALBUMS.filter(a=>a[4]==='hiphop'&&a[7]===1);
const added=[["Be", "Common", 2005], ["Rodeo", "Travis Scott", 2015], ["Licensed to Ill", "Beastie Boys", 1986], ["Moment of Truth", "Gang Starr", 1998], ["Regulate... G Funk Era", "Warren G", 1994], ["AmeriKKKa's Most Wanted", "Ice Cube", 1990], ["Labor Days", "Aesop Rock", 2001]];
for(const [title,artist,year] of added){const h=histories.find(x=>x.title===title&&x.artist===artist&&x.year===year);assert(h,'history '+title);assert(h.context.length>=150&&h.legacy.length>=100&&h.reception.length>=100&&h.sources.length>=2,'complete history '+title);for(const s of h.sources){assert(/^https:\/\//.test(s.url),'https source '+title);assert(s.name,'source label '+title);}assert(canon.some(a=>a[0]===title&&a[1]===artist&&a[2]===year),'canonical match '+title);}
const matches=canon.filter(a=>histories.some(h=>h.title===a[0]&&h.artist===a[1]&&h.year===a[2]));
assert(/^1\.6\.1-dev\.\d+$/.test(progress.version)&&progress.genres.find(g=>g.genre==='Hip Hop').status==='complete'&&['Hip Hop','Rock'].includes(progress.currentBatch.genre)&&['in progress','completed'].includes(progress.currentBatch.status));
assert(matches.length>=96,'Hip Hop Canon histories: expected at least 96, got '+matches.length);
assert(['queued after Hip Hop','next','in progress','complete'].includes(progress.genres.find(g=>g.genre==='Rock').status));
assert(progress.genres.find(g=>g.genre==='Hard Rock').status==='queued after Rock');
console.log('dev.27 regression checks passed: seven baseline Hip Hop histories; '+matches.length+'/'+canon.length+' Hip Hop Canon histories.');
