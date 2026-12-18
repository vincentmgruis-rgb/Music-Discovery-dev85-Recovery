const fs=require('fs'),assert=require('assert'),vm=require('vm');
const histories=JSON.parse(fs.readFileSync('data/album_history.json','utf8'));
const progress=JSON.parse(fs.readFileSync('data/research_progress.json','utf8'));
const context={};vm.createContext(context);vm.runInContext(fs.readFileSync('app/albums.js','utf8'),context);
const canon=context.MPG_ALBUMS.filter(a=>a[4]==='rock'&&a[7]===1);
const added=[
 ['Ten','Pearl Jam',1991],['The Colour and the Shape','Foo Fighters',1997],['Transformer','Lou Reed',1972],
 ['At Fillmore East','The Allman Brothers Band',1971],['Imagine','John Lennon',1971],['Meddle','Pink Floyd',1971],
 ['Nebraska','Bruce Springsteen',1982],['Dirt','Alice in Chains',1992],['Green River','Creedence Clearwater Revival',1969],
 ['Band on the Run','Paul McCartney & Wings',1973]
];
for(const [title,artist,year] of added){
 const h=histories.find(x=>x.title===title&&x.artist===artist&&x.year===year);assert(h,'history '+title);
 assert(h.context.length>=150&&h.legacy.length>=100&&h.reception.length>=100,'complete history '+title);
 assert(h.sources.length>=2,'sources '+title);
 for(const s of h.sources){assert(/^https:\/\//.test(s.url),'HTTPS source '+title);assert(s.name,'source label '+title);}
 assert(canon.some(a=>a[0]===title&&a[1]===artist&&a[2]===year),'canonical match '+title);
}
const matches=canon.filter(a=>histories.some(h=>h.title===a[0]&&h.artist===a[1]&&h.year===a[2]));
const rock=progress.genres.find(g=>g.genre==='Rock');
assert(progress.version>='1.6.1-dev.37'&&progress.currentBatch.genre==='Rock');
assert(matches.length>=73&&rock.histories===matches.length&&rock.researchedAlbums===matches.length&&rock.remaining===180-matches.length);
assert(progress.currentBatch.newTitles.length===10);
assert(progress.genres.find(g=>g.genre==='Hip Hop').remaining===0&&progress.genres.find(g=>g.genre==='Hip Hop').status==='complete');
assert(progress.genres.find(g=>g.genre==='Hard Rock').status==='queued after Rock');
assert(progress.genres.find(g=>g.genre==='R&B').status==='queued after Hard Rock');
assert(canon.length===180,'Rock canonical catalog count changed: '+canon.length);
console.log('dev.37 checks passed: 10 new histories; '+matches.length+'/'+canon.length+' Rock Canon histories complete.');
