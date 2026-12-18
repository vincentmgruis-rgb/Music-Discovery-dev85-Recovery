const fs=require('fs'),assert=require('assert'),vm=require('vm');
const histories=JSON.parse(fs.readFileSync('data/album_history.json','utf8'));
const progress=JSON.parse(fs.readFileSync('data/research_progress.json','utf8'));
const context={};vm.createContext(context);vm.runInContext(fs.readFileSync('app/albums.js','utf8'),context);
const canon=context.MPG_ALBUMS.filter(a=>a[4]==='hiphop'&&a[7]===1);
const added=[
['CHROMAKOPIA','Tyler, the Creator',2024],['Operation: Doomsday','MF DOOM',1999],['Acid Rap','Chance the Rapper',2013],['Piñata','Freddie Gibbs & Madlib',2014],['Swimming','Mac Miller',2018],['It Was Written','Nas',1996],['Doggystyle','Snoop Doggy Dogg',1993],['Reasonable Doubt','Jay-Z',1996],['De La Soul Is Dead','De La Soul',1991],['Midnight Marauders','A Tribe Called Quest',1993]
];
for(const [title,artist,year] of added){const h=histories.find(x=>x.title===title&&x.artist===artist&&x.year===year);assert(h,'history '+title);assert(h.context.length>=150&&h.legacy.length>=100&&h.reception.length>=100&&h.sources.length>=2,'complete history '+title);for(const s of h.sources){assert(/^https:\/\//.test(s.url),'https source '+title);assert(s.name,'source label '+title);}assert(canon.some(a=>a[0]===title&&a[1]===artist&&a[2]===year),'canonical match '+title);}
const matches=canon.filter(a=>histories.some(h=>h.title===a[0]&&h.artist===a[1]&&h.year===a[2]));
assert(/^1\.6\.1-dev\.\d+$/.test(progress.version)&&progress.genres.find(g=>g.genre==='Hip Hop').status==='complete'&&['Hip Hop','Rock'].includes(progress.currentBatch.genre)&&['in progress','completed'].includes(progress.currentBatch.status));
assert(matches.length>=89,'Hip Hop Canon histories: expected at least 89, got '+matches.length);
console.log('dev.26 baseline checks passed: 10 sourced Hip Hop histories; current coverage '+matches.length+'/'+canon.length+'.');
