const fs=require('fs'),assert=require('assert');
const read=p=>fs.readFileSync(p,'utf8');
const histories=JSON.parse(read('data/album_history.json'));
const profiles=JSON.parse(read('data/artist_profiles.json'));
const rel=JSON.parse(read('data/artist_relationships.json'));
const picks=JSON.parse(read('data/modern_aoty_picks.json'));
const progress=JSON.parse(read('data/research_progress.json'));
const required=[['Paid in Full','Eric B. & Rakim',1987],['Raising Hell','Run-D.M.C.',1986],['The Low End Theory','A Tribe Called Quest',1991],['Illmatic','Nas',1994],['Ready to Die','The Notorious B.I.G.',1994],['Enter the Wu-Tang (36 Chambers)','Wu-Tang Clan',1993],['The Chronic','Dr. Dre',1992],['The Miseducation of Lauryn Hill','Lauryn Hill',1998],['Aquemini','OutKast',1998],['The Score','Fugees',1996],['To Pimp a Butterfly','Kendrick Lamar',2015]];
for(const [title,artist,year] of required){const x=histories.find(h=>h.title===title&&h.artist===artist&&h.year===year);assert(x,'history: '+title);assert(x.context&&x.legacy&&x.reception&&x.sources.length,'complete sourced history: '+title);}
for(const artist of ['Nas','Run-D.M.C.','A Tribe Called Quest','Wu-Tang Clan','OutKast','Tupac Shakur','Lauryn Hill','Kendrick Lamar'])assert(profiles.some(p=>p.artist===artist),'profile: '+artist);
assert(rel.length>=118,'relationship expansion retained');assert(picks.length>=13&&picks.every(x=>x.source&&x.basis),'AOTY candidate provenance');assert(progress.genres.find(g=>g.genre==='Hip Hop').status==='complete'&&['Hip Hop','Rock'].includes(progress.currentBatch.genre)&&['in progress','completed'].includes(progress.currentBatch.status),'honest research progress');
console.log('dev.20 checks passed: 11 sourced Hip Hop album histories, 8 artist profiles, '+rel.length+' relationships, '+picks.length+' AOTY discovery candidates.');
