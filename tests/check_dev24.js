const fs=require('fs'),assert=require('assert'),vm=require('vm');
const histories=JSON.parse(fs.readFileSync('data/album_history.json','utf8'));
const profiles=JSON.parse(fs.readFileSync('data/artist_profiles.json','utf8'));
const rel=JSON.parse(fs.readFileSync('data/artist_relationships.json','utf8'));
const progress=JSON.parse(fs.readFileSync('data/research_progress.json','utf8'));
const context={};vm.createContext(context);vm.runInContext(fs.readFileSync('app/albums.js','utf8'),context);
const canon=context.MPG_ALBUMS.filter(a=>a[4]==='hiphop'&&a[7]===1);
const matches=canon.filter(a=>histories.some(h=>h.title===a[0]&&h.artist===a[1]&&h.year===a[2]));
const added=[
['Modal Soul','Nujabes',2005],['Alfredo','Freddie Gibbs & The Alchemist',2020],['Black on Both Sides','Mos Def',1999],
['Bizarre Ride II the Pharcyde','The Pharcyde',1992],['Atrocity Exhibition','Danny Brown',2016],['The Money Store','Death Grips',2012],
['Mos Def & Talib Kweli Are Black Star','Black Star',1998],['Daily Operation','Gang Starr',1992],['Mecca and the Soul Brother','Pete Rock & CL Smooth',1992],
['Soul Food','Goodie Mob',1995],['Trap Muzik','T.I.',2003],['Prose Combat','MC Solaar',1994],['Psychodrama','Dave',2019],
['MM..FOOD','MF DOOM',2004],['Funcrusher Plus','Company Flow',1997],['Critical Beatdown','Ultramagnetic MCs',1988],['Run the Jewels 2','Run the Jewels',2014]
];
for(const [title,artist,year] of added){
 const h=histories.find(x=>x.title===title&&x.artist===artist&&x.year===year);
 assert(h,'history '+title);assert(h.context&&h.legacy&&h.reception&&h.sources.length>=2,'complete sourced history '+title);
 for(const s of h.sources){assert(/^https:\/\//.test(s.url),'https source '+title);assert(s.name,'source label '+title);}
 assert(canon.some(a=>a[0]===title&&a[1]===artist&&a[2]===year),'canonical match '+title);
}
for(const name of ['Nujabes','The Pharcyde','Danny Brown','MC Solaar','Dave','Goodie Mob'])assert(profiles.some(x=>x.artist===name),'profile '+name);
for(const [from,to,type] of [['Goodie Mob','Southern Hip Hop','movement'],['MC Solaar','French Hip Hop','movement'],['Dave','UK Hip Hop','movement'],['Nujabes','Japanese Hip Hop','movement'],['The Pharcyde','Alternative Hip Hop','movement']])assert(rel.some(x=>x.from===from&&x.to===to&&x.type===type),'relationship '+from+' -> '+to);
assert(progress.genres.find(g=>g.genre==='Hip Hop').status==='complete'&&['Hip Hop','Rock'].includes(progress.currentBatch.genre)&&['in progress','completed'].includes(progress.currentBatch.status));
assert(matches.length>=61,'Hip Hop Canon histories: expected at least the dev.24 baseline of 61, got '+matches.length);
console.log('dev.24 checks passed: 17 new sourced Hip Hop album histories; '+matches.length+'/'+canon.length+' Hip Hop Canon histories; '+profiles.length+' artist profiles; '+rel.length+' relationship edges.');
