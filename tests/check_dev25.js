const fs=require('fs'),assert=require('assert'),vm=require('vm');
const histories=JSON.parse(fs.readFileSync('data/album_history.json','utf8'));
const progress=JSON.parse(fs.readFileSync('data/research_progress.json','utf8'));
const context={};vm.createContext(context);vm.runInContext(fs.readFileSync('app/albums.js','utf8'),context);
const canon=context.MPG_ALBUMS.filter(a=>a[4]==='hiphop'&&a[7]===1);
const added=[
['Southernplayalisticadillacmuzik','OutKast',1994],['Chapter 2: World Domination','Three 6 Mafia',1997],['Under Construction','Missy Elliott',2002],
["People's Instinctive Travels and the Paths of Rhythm",'A Tribe Called Quest',1990],['Hell Hath No Fury','Clipse',2006],['Igor','Tyler, the Creator',2019],
['Kids See Ghosts','Kids See Ghosts',2018],['Yeezus','Kanye West',2013],['My Beautiful Dark Twisted Fantasy','Kanye West',2010],
['Take Care','Drake',2011],['The Forever Story','JID',2022],['Culture','Migos',2017],['Flockaveli','Waka Flocka Flame',2010],
['Trap House','Gucci Mane',2005],['Gang Signs & Prayer','Stormzy',2017],['The Great Adventures of Slick Rick','Slick Rick',1988],
['The Cold Vein','Cannibal Ox',2001],['Buhloone Mindstate','De La Soul',1993]
];
for(const [title,artist,year] of added){
 const h=histories.find(x=>x.title===title&&x.artist===artist&&x.year===year);
 assert(h,'history '+title);assert(h.context.length>=150&&h.legacy.length>=100&&h.reception.length>=100&&h.sources.length>=2,'complete history '+title);
 for(const s of h.sources){assert(/^https:\/\//.test(s.url),'https source '+title);assert(s.name,'source label '+title);}
 assert(canon.some(a=>a[0]===title&&a[1]===artist&&a[2]===year),'canonical match '+title);
}
const matches=canon.filter(a=>histories.some(h=>h.title===a[0]&&h.artist===a[1]&&h.year===a[2]));
assert(/^1\.6\.1-dev\.\d+$/.test(progress.version)&&progress.genres.find(g=>g.genre==='Hip Hop').status==='complete'&&['Hip Hop','Rock'].includes(progress.currentBatch.genre)&&['in progress','completed'].includes(progress.currentBatch.status));
assert(matches.length>=79,'Hip Hop Canon histories: expected at least 79, got '+matches.length);
console.log('dev.25 checks passed: 18 detailed sourced Hip Hop histories; '+matches.length+'/'+canon.length+' Hip Hop Canon histories.');
