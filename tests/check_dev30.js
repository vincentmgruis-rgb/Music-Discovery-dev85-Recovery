const fs=require('fs'),assert=require('assert'),vm=require('vm');
const histories=JSON.parse(fs.readFileSync('data/album_history.json','utf8'));
const progress=JSON.parse(fs.readFileSync('data/research_progress.json','utf8'));
const context={};vm.createContext(context);vm.runInContext(fs.readFileSync('app/albums.js','utf8'),context);
const canon=context.MPG_ALBUMS.filter(a=>a[4]==='hiphop'&&a[7]===1);
const added=[["ASTROWORLD", "Travis Scott", 2018], ["Bacdafucup", "Onyx", 1993], ["E. 1999 Eternal", "Bone Thugs-n-Harmony", 1995], ["Strictly Business", "EPMD", 1988], ["Enta da Stage", "Black Moon", 1993], ["It's Dark and Hell Is Hot", "DMX", 1998], ["LP!", "JPEGMAFIA", 2021], ["We Got It From Here… Thank You 4 Your Service", "A Tribe Called Quest", 2016]];
for(const [title,artist,year] of added){
 const h=histories.find(x=>x.title===title&&x.artist===artist&&x.year===year);assert(h,'history '+title);
 assert(h.context.length>=150&&h.legacy.length>=100&&h.reception.length>=100&&h.sources.length>=2,'complete history '+title);
 for(const s of h.sources){assert(/^https:\/\//.test(s.url),'https source '+title);assert(s.name,'source label '+title);}
 assert(canon.some(a=>a[0]===title&&a[1]===artist&&a[2]===year),'canonical match '+title);
}
const matches=canon.filter(a=>histories.some(h=>h.title===a[0]&&h.artist===a[1]&&h.year===a[2]));
assert(/^1\.6\.1-dev\.\d+$/.test(progress.version)&&progress.genres.find(g=>g.genre==='Hip Hop').status==='complete'&&['Hip Hop','Rock'].includes(progress.currentBatch.genre)&&['in progress','completed'].includes(progress.currentBatch.status));
assert(matches.length>=120,'Hip Hop Canon histories: expected at least 120, got '+matches.length);
assert(progress.genres.find(g=>g.genre==='Hip Hop').remaining<=14);
assert(['queued after Hip Hop','next','in progress','complete'].includes(progress.genres.find(g=>g.genre==='Rock').status));
assert(progress.genres.find(g=>g.genre==='Hard Rock').status==='queued after Rock');
console.log('dev.30 checks passed: eight new sourced Hip Hop histories; '+matches.length+'/'+canon.length+' Hip Hop Canon histories.');
