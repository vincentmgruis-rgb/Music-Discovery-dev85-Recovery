const fs=require('fs'),assert=require('assert');
const read=p=>fs.readFileSync(p,'utf8');
const albums=read('app/albums.js'), profiles=JSON.parse(read('data/artist_profiles.json')), histories=JSON.parse(read('data/album_history.json')), picks=JSON.parse(read('data/modern_aoty_picks.json'));
for(const artist of ['Slayyyter','PVRIS','ADÉLA']) assert(profiles.some(x=>x.artist===artist),'sourced profile exists: '+artist);
for(const [title,artist,year] of [['White Noise','PVRIS',2014],['Use Me','PVRIS',2020],['Troubled Paradise','Slayyyter',2021],['STARFUCKER','Slayyyter',2023],['PRIMA','ADÉLA',2026]]) assert(histories.some(x=>x.title===title&&x.artist===artist&&x.year===year),'album history exists: '+title);
for(const x of histories.filter(x=>['Slayyyter','PVRIS','ADÉLA'].includes(x.artist))) assert(x.sources.length>=2&&x.context&&x.legacy&&x.reception,'requested artist album history is sourced and contextualized');
assert(picks.length>=5&&picks.every(x=>x.source&&x.basis),'modern AOTY picks retain source and selection rationale');
assert(albums.includes('"White Noise", "PVRIS"')&&albums.includes('"Use Me", "PVRIS"')&&albums.includes('"Troubled Paradise", "Slayyyter"')&&albums.includes('"STARFUCKER", "Slayyyter"'),'requested artists are represented in canonical album catalog');
console.log('dev.19 checks passed: requested electropop artists, album histories and '+picks.length+' sourced modern AOTY selections.');
