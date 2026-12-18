const fs=require('fs'),assert=require('assert'),vm=require('vm');
const histories=JSON.parse(fs.readFileSync('data/album_history.json','utf8'));
const batch=JSON.parse(fs.readFileSync('data/research_batches/2026-12-17-rock-batch9.json','utf8'));
const progress=JSON.parse(fs.readFileSync('data/research_progress.json','utf8'));
const context={};vm.createContext(context);vm.runInContext(fs.readFileSync('app/albums.js','utf8'),context);
const canon=context.MPG_ALBUMS.filter(a=>a[4]==='rock'&&a[7]===1);
assert.strictEqual(batch.length,10);
for(const item of batch){
 const h=histories.find(x=>x.title===item.title&&x.artist===item.artist&&x.year===item.year);
 assert(h,'history '+item.title);
 assert(h.context.length>=150&&h.legacy.length>=100&&h.reception.length>=100,'complete history '+item.title);
 assert(h.sources.length>=2,'sources '+item.title);
 for(const source of h.sources){assert(/^https:\/\//.test(source.url),'HTTPS source '+item.title);assert(source.name,'source label '+item.title);}
 assert(canon.some(a=>a[0]===item.title&&a[1]===item.artist&&a[2]===item.year),'canonical match '+item.title);
}
const matches=canon.filter(a=>histories.some(h=>h.title===a[0]&&h.artist===a[1]&&h.year===a[2]));
const rock=progress.genres.find(g=>g.genre==='Rock');
assert(/^1\.6\.1-dev\.\d+$/.test(progress.version),'later releases must preserve the dev.40 historical baseline');
assert.strictEqual(progress.currentBatch.genre,'Rock');
assert.strictEqual(progress.currentBatch.newAlbumHistories,10);
assert.strictEqual(progress.currentBatch.newTitles.length,10);
assert.strictEqual(canon.length,180);
assert(matches.length>=103,'later releases must preserve the dev.40 Rock baseline');
assert.strictEqual(rock.histories,matches.length);assert.strictEqual(rock.researchedAlbums,matches.length);assert.strictEqual(rock.remaining,180-matches.length);
console.log('dev.40 checks passed: 10 new histories; '+matches.length+'/'+canon.length+' Rock Canon histories complete.');
