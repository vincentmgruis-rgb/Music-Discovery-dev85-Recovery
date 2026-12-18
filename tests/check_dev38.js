const fs=require('fs'),assert=require('assert'),vm=require('vm');
const histories=JSON.parse(fs.readFileSync('data/album_history.json','utf8'));
const progress=JSON.parse(fs.readFileSync('data/research_progress.json','utf8'));
const context={};vm.createContext(context);vm.runInContext(fs.readFileSync('app/albums.js','utf8'),context);
const canon=context.MPG_ALBUMS.filter(a=>a[4]==='rock'&&a[7]===1);
const added=[
 ["(What's the Story) Morning Glory?","Oasis",1995],['Parklife','Blur',1994],['Different Class','Pulp',1995],
 ['Rage Against the Machine','Rage Against the Machine',1992],['Rubber Soul','The Beatles',1965],['Music from Big Pink','The Band',1968],
 ['Déjà Vu','Crosby, Stills, Nash & Young',1970],['After the Gold Rush','Neil Young',1970],['Beggars Banquet','The Rolling Stones',1968],['L.A. Woman','The Doors',1971]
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
assert(progress.version>='1.6.1-dev.38'&&progress.currentBatch.genre==='Rock');
assert(matches.length>=83&&rock.histories===matches.length&&rock.researchedAlbums===matches.length&&rock.remaining===canon.length-matches.length);
assert(progress.currentBatch.newTitles.length===10);
assert(canon.length===180);
console.log('dev.38 checks passed: 10 new histories; '+matches.length+'/'+canon.length+' Rock Canon histories complete.');
