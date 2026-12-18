const fs=require('fs'),assert=require('assert'),vm=require('vm');
const histories=JSON.parse(fs.readFileSync('data/album_history.json','utf8'));
const profiles=JSON.parse(fs.readFileSync('data/artist_profiles.json','utf8'));
const rel=JSON.parse(fs.readFileSync('data/artist_relationships.json','utf8'));
const progress=JSON.parse(fs.readFileSync('data/research_progress.json','utf8'));
const context={};vm.createContext(context);vm.runInContext(fs.readFileSync('app/albums.js','utf8'),context);
const canon=context.MPG_ALBUMS.filter(a=>a[4]==='hiphop'&&a[7]===1);
const matches=canon.filter(a=>histories.some(h=>h.title===a[0]&&h.artist===a[1]&&h.year===a[2]));
const added=[['Donuts','J Dilla',2006],['Madvillainy','Madvillain',2004],['ATLiens','OutKast',1996],['The Infamous','Mobb Deep',1995],['Liquid Swords','GZA',1995],['good kid, m.A.A.d city','Kendrick Lamar',2012],['Speakerboxxx/The Love Below','OutKast',2003],['Sobrevivendo no Inferno',"Racionais MC's",1997],['Konnichiwa','Skepta',2016],['Invasion of Privacy','Cardi B',2018],['Endtroducing.....','DJ Shadow',1996],['Only Built 4 Cuban Linx...','Raekwon',1995]];
for(const [title,artist,year] of added){const h=histories.find(x=>x.title===title&&x.artist===artist&&x.year===year);assert(h,'history '+title);assert(h.context&&h.legacy&&h.reception&&h.sources.length>=2,'sourced history '+title);for(const s of h.sources)assert(/^https:\/\//.test(s.url),'https source '+title);assert(canon.some(a=>a[0]===title&&a[1]===artist&&a[2]===year),'canonical match '+title);}
for(const name of ['J Dilla','Madlib','Mobb Deep','GZA','DJ Shadow','Raekwon','Skepta',"Racionais MC's",'Cardi B'])assert(profiles.some(x=>x.artist===name),'profile '+name);
for(const [from,to,type] of [['Madlib','MF DOOM','collaboration'],['Raekwon','Ghostface Killah','collaboration'],['GZA','Wu-Tang Clan','membership'],['Skepta','UK Grime','movement'],["Racionais MC's",'Brazilian Hip Hop','movement']])assert(rel.some(x=>x.from===from&&x.to===to&&x.type===type),'relationship '+from+' -> '+to);
assert(progress.genres.find(g=>g.genre==='Hip Hop').status==='complete'&&['Hip Hop','Rock'].includes(progress.currentBatch.genre)&&['in progress','completed'].includes(progress.currentBatch.status));
assert(matches.length>=44,'Hip Hop Canon histories should retain dev.23 baseline of 44, got '+matches.length);
console.log('dev.23 checks passed: 12 new sourced Hip Hop album histories; '+matches.length+'/'+canon.length+' Hip Hop Canon histories; '+profiles.length+' artist profiles; '+rel.length+' relationship edges.');
