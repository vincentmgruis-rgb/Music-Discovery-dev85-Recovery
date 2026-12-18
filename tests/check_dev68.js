const fs=require('fs'),path=require('path');const root=path.join(__dirname,'..');
const read=f=>JSON.parse(fs.readFileSync(path.join(root,f),'utf8'));
const profiles=read('data/artist_profiles.json'),history=read('data/album_history.json'),rels=read('data/artist_relationships.json'),graph=read('data/music_history_entities.json');
const profileNames=['AC/DC','Iron Maiden','The Smashing Pumpkins','The Strokes','Madonna','Prince','Public Enemy','Daft Punk'];
for(const name of profileNames){
 const p=profiles.find(x=>x.artist===name);if(!p)throw Error('Missing dev68 profile '+name);
 const d=p.dossier;if(!d)throw Error('Missing dossier '+name);
 for(const k of ['overview','musicalLanguage','creativeMethod','historicalContext'])if(!d[k]||d[k].length<180)throw Error(name+' incomplete '+k);
 if(d.careerPeriods?.length!==3||d.careerPeriods.some(x=>x.detail.length<140||x.recordings.length<2))throw Error(name+' career periods incomplete');
 if(d.listeningPathways?.length<2||d.listeningPathways.some(x=>x.sequence.length<3||x.purpose.length<60))throw Error(name+' listening pathways incomplete');
 if(d.listeningQuestions?.length<4)throw Error(name+' listening questions incomplete');
 if(p.sources?.length<3||p.sources.some(s=>!s.url.startsWith('https://')))throw Error(name+' needs 3 HTTPS sources');
 if(!rels.some(r=>(r.from===name||r.to===name)&&r.sourceUrl?.startsWith('https://')))throw Error('Missing sourced relationship '+name);
}
const albums=[['Highway to Hell','AC/DC',1979],['Back in Black','AC/DC',1980],['The Number of the Beast','Iron Maiden',1982],['Powerslave','Iron Maiden',1984],['Siamese Dream','The Smashing Pumpkins',1993],['Mellon Collie and the Infinite Sadness','The Smashing Pumpkins',1995],['Is This It','The Strokes',2001],['Room on Fire','The Strokes',2003],['Like a Prayer','Madonna',1989],['Ray of Light','Madonna',1998],['Purple Rain','Prince',1984],['Sign o’ the Times','Prince',1987],['It Takes a Nation of Millions to Hold Us Back','Public Enemy',1988],['Fear of a Black Planet','Public Enemy',1990],['Homework','Daft Punk',1997],['Discovery','Daft Punk',2001],['Random Access Memories','Daft Punk',2013]];
for(const [t,a,y] of albums){const h=history.find(x=>x.title===t&&x.artist===a&&x.year===y);if(!h||h.context?.length<180||h.legacy?.length<100||h.reception?.length<80||h.sources?.length<2||h.sources.some(s=>!s.url.startsWith('https://')))throw Error('Missing or incomplete sourced album history '+t);}
for(const n of ['Iron Maiden','The Smashing Pumpkins','The Strokes','Prince','Madonna','Public Enemy','Daft Punk','AC/DC'])if(!graph.relationships.some(r=>r.from===n&&r.sourceUrl?.startsWith('https://')))throw Error('Missing historical pathway link '+n);
const runtime=fs.readFileSync(path.join(root,'app/album_history.js'),'utf8');if(!runtime.includes('window.MPG_ALBUM_HISTORY = '+JSON.stringify(history)))throw Error('Album-history runtime out of sync');
if(profiles.length<99||history.length<307||rels.length<224||graph.entities.length<51)throw Error('Catalog totals below dev68 minimums');
console.log('check_dev68: 8 artist dossiers, 16 listening pathways, 17 album histories, sourced collaborator and scene connections passed.');
