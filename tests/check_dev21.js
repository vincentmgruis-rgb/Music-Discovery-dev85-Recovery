const fs=require('fs'),assert=require('assert');
const histories=JSON.parse(fs.readFileSync('data/album_history.json','utf8'));
const profiles=JSON.parse(fs.readFileSync('data/artist_profiles.json','utf8'));
const rel=JSON.parse(fs.readFileSync('data/artist_relationships.json','utf8'));
const progress=JSON.parse(fs.readFileSync('data/research_progress.json','utf8'));
const required=[['The Message','Grandmaster Flash and the Furious Five',1982],['It Takes a Nation of Millions to Hold Us Back','Public Enemy',1988],['Straight Outta Compton','N.W.A',1988],['3 Feet High and Rising','De La Soul',1989],['Fear of a Black Planet','Public Enemy',1990],["Paul's Boutique",'Beastie Boys',1989]];
for(const [title,artist,year] of required){const x=histories.find(h=>h.title===title&&h.artist===artist&&h.year===year);assert(x,'history '+title);assert(x.context&&x.legacy&&x.reception&&x.sources.length>=1,'sourced complete history '+title);}
for(const artist of ['Grandmaster Flash and the Furious Five','Public Enemy','De La Soul','N.W.A','Beastie Boys'])assert(profiles.some(p=>p.artist===artist),'profile '+artist);
assert(rel.length>=122,'membership connections retained');assert(progress.genres.find(g=>g.genre==='Hip Hop').status==='complete'&&['Hip Hop','Rock'].includes(progress.currentBatch.genre)&&['in progress','completed'].includes(progress.currentBatch.status),'honest Hip Hop progress');
console.log('dev.21 checks passed: 6 additional Hip Hop album histories, 5 artist profiles, '+rel.length+' relationship edges.');
