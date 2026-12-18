const fs=require('fs'),path=require('path');const root=path.join(__dirname,'..');
const read=f=>JSON.parse(fs.readFileSync(path.join(root,f),'utf8'));
const profiles=read('data/artist_profiles.json'),history=read('data/album_history.json'),rels=read('data/artist_relationships.json'),graph=read('data/music_history_entities.json');
const names=['Black Sabbath','Metallica','Van Halen','Dr. Dre','Snoop Dogg','The Prodigy','Moby','George Michael'];
for(const name of names){
 const p=profiles.find(x=>x.artist===name);if(!p)throw Error('Missing dev69 profile '+name);
 const d=p.dossier;if(!d)throw Error('Missing dossier '+name);
 for(const k of ['overview','musicalLanguage','creativeMethod','historicalContext'])if(!d[k]||d[k].length<180)throw Error(name+' incomplete '+k);
 if(d.careerPeriods?.length!==3||d.careerPeriods.some(x=>x.detail.length<140||x.recordings.length<2))throw Error(name+' career periods incomplete');
 if(d.listeningPathways?.length<2||d.listeningPathways.some(x=>x.sequence.length<3||x.purpose.length<60))throw Error(name+' listening pathways incomplete');
 if(d.listeningQuestions?.length<4)throw Error(name+' listening questions incomplete');
 if(p.sources?.length<3||p.sources.some(s=>!s.url.startsWith('https://')))throw Error(name+' needs 3 HTTPS sources');
 if(!rels.some(r=>(r.from===name||r.to===name)&&r.sourceUrl?.startsWith('https://')))throw Error('Missing sourced artist relationship '+name);
 if(!graph.relationships.some(r=>r.from===name&&r.sourceUrl?.startsWith('https://')))throw Error('Missing historical pathway '+name);
}
const albums=[
 ['Black Sabbath','Black Sabbath',1970],['Paranoid','Black Sabbath',1970],['Sabbath Bloody Sabbath','Black Sabbath',1973],
 ['Kill ’Em All','Metallica',1983],['Ride the Lightning','Metallica',1984],['Master of Puppets','Metallica',1986],
 ['Van Halen','Van Halen',1978],['1984','Van Halen',1984],['Straight Outta Compton','N.W.A',1988],
 ['The Chronic','Dr. Dre',1992],['2001','Dr. Dre',1999],['Doggystyle','Snoop Dogg',1993],['Bush','Snoop Dogg',2015],
 ['Experience','The Prodigy',1992],['Music for the Jilted Generation','The Prodigy',1994],['The Fat of the Land','The Prodigy',1997],
 ['Play','Moby',1999],['18','Moby',2002],['Faith','George Michael',1987],['Listen Without Prejudice Vol. 1','George Michael',1990],['Older','George Michael',1996]
];
for(const [t,a,y] of albums){const h=history.find(x=>x.title===t&&x.artist===a&&x.year===y);if(!h||h.context?.length<180||h.legacy?.length<100||h.reception?.length<80||h.sources?.length<2||h.sources.some(s=>!s.url.startsWith('https://')))throw Error('Missing/incomplete album history '+t+' — '+a);}
const runtime=fs.readFileSync(path.join(root,'app/album_history.js'),'utf8');if(!runtime.includes('window.MPG_ALBUM_HISTORY = '+JSON.stringify(history)))throw Error('Album-history runtime out of sync');
const artistRuntime=fs.readFileSync(path.join(root,'app/artist_profiles.js'),'utf8');if(!artistRuntime.includes('window.MPG_ARTIST_PROFILES = '+JSON.stringify(profiles)))throw Error('Artist runtime out of sync');
for(const id of ['birmingham-heavy-metal','bay-area-thrash-metal','los-angeles-hard-rock-scene','death-row-records','g-funk','british-rave','new-york-electronic-dance','wham-pop'])if(!graph.entities.some(e=>e.id===id))throw Error('Missing historical entity '+id);
if(profiles.length<107||history.length<325||rels.length<232||graph.entities.length<60||graph.relationships.length<75)throw Error('Catalog totals below dev69 minimums');
console.log('check_dev69: 8 artist dossiers, 16 listening pathways, 21 album-history targets, production/scene links and runtime synchronization passed.');
