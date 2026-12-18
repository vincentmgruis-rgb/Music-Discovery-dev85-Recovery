const fs=require('fs'),assert=require('assert'),vm=require('vm');
const histories=JSON.parse(fs.readFileSync('data/album_history.json','utf8'));
const profiles=JSON.parse(fs.readFileSync('data/artist_profiles.json','utf8'));
const rel=JSON.parse(fs.readFileSync('data/artist_relationships.json','utf8'));
const progress=JSON.parse(fs.readFileSync('data/research_progress.json','utf8'));
const context={};vm.createContext(context);vm.runInContext(fs.readFileSync('app/albums.js','utf8'),context);
const canon=context.MPG_ALBUMS.filter(a=>a[4]==='hiphop'&&a[7]===1);
const matches=canon.filter(a=>histories.some(h=>h.title===a[0]&&h.artist===a[1]&&h.year===a[2]));
const added=[['Run-D.M.C.','Run-D.M.C.',1984],['Radio','LL Cool J',1985],['Criminal Minded','Boogie Down Productions',1987],['Follow the Leader','Eric B. & Rakim',1988],['Death Certificate','Ice Cube',1991],['Me Against the World','2Pac',1995],['All Eyez on Me','2Pac',1996],['Supa Dupa Fly','Missy Elliott',1997],['Things Fall Apart','The Roots',1999],['Stankonia','OutKast',2000],['The College Dropout','Kanye West',2004],['Get Rich or Die Tryin\'','50 Cent',2003],['Tha Carter III','Lil Wayne',2008],['DS2','Future',2015],['Flower Boy','Tyler, the Creator',2017],['DAMN.','Kendrick Lamar',2017]];
for(const [title,artist,year] of added){const h=histories.find(x=>x.title===title&&x.artist===artist&&x.year===year);assert(h,'history '+title);assert(h.context&&h.legacy&&h.reception&&h.sources.length>=2,'sourced history '+title);for(const s of h.sources)assert(/^https:\/\//.test(s.url),'https source '+title);}
for(const name of ['LL Cool J','Ice Cube','Missy Elliott','Lil Wayne','Future','Tyler, the Creator'])assert(profiles.some(x=>x.artist===name),'profile '+name);
assert(rel.some(x=>x.from==='Missy Elliott'&&x.to==='Timbaland'&&x.type==='collaboration'));
assert(progress.genres.find(g=>g.genre==='Hip Hop').status==='complete'&&['Hip Hop','Rock'].includes(progress.currentBatch.genre)&&['in progress','completed'].includes(progress.currentBatch.status));
assert(matches.length>=44,'Hip Hop Canon histories should retain dev.23 baseline of 44, got '+matches.length);
console.log('dev.22 checks passed: 16 new sourced Hip Hop album histories; '+matches.length+'/'+canon.length+' Hip Hop Canon histories; '+profiles.length+' artist profiles; '+rel.length+' relationship edges.');
