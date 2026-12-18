const fs=require('fs'),path=require('path');const root=path.join(__dirname,'..');
const read=f=>JSON.parse(fs.readFileSync(path.join(root,f),'utf8'));
const profiles=read('data/artist_profiles.json'),history=read('data/album_history.json'),rels=read('data/artist_relationships.json'),graph=read('data/music_history_entities.json');
const runtime=fs.readFileSync(path.join(root,'app/album_history.js'),'utf8');
if(!runtime.includes('window.MPG_ALBUM_HISTORY = '+JSON.stringify(history)))throw Error('Generated album-history runtime is out of sync with canonical data');
const names=['Bob Dylan','Radiohead','Nick Drake','Janet Jackson','Selena','Lucinda Williams'];
for(const name of names){
 const p=profiles.find(x=>x.artist===name);if(!p)throw Error('Missing dev67 profile '+name);
 const d=p.dossier;if(!d)throw Error('Missing dossier '+name);
 for(const k of ['overview','musicalLanguage','creativeMethod','historicalContext'])if(!d[k]||d[k].length<180)throw Error(name+' incomplete '+k);
 if(d.careerPeriods?.length!==3||d.careerPeriods.some(x=>x.detail.length<140||x.recordings.length<1))throw Error(name+' career periods incomplete');
 if(d.listeningPathways?.length<2||d.listeningPathways.some(x=>x.sequence.length<3||x.purpose.length<60))throw Error(name+' listening pathways incomplete');
 if(d.listeningQuestions?.length<4)throw Error(name+' listening questions incomplete');
 if(p.sources?.length<3||p.sources.some(s=>!s.url.startsWith('https://')))throw Error(name+' needs 3 HTTPS sources');
}
const albums=[
['The Freewheelin’ Bob Dylan','Bob Dylan',1963],['Bringing It All Back Home','Bob Dylan',1965],['Blood on the Tracks','Bob Dylan',1975],
['Amnesiac','Radiohead',2001],['A Moon Shaped Pool','Radiohead',2016],
['Five Leaves Left','Nick Drake',1969],['Bryter Layter','Nick Drake',1970],['Pink Moon','Nick Drake',1972],
['Control','Janet Jackson',1986],['Janet Jackson’s Rhythm Nation 1814','Janet Jackson',1989],['The Velvet Rope','Janet Jackson',1997],
['Ven Conmigo','Selena',1990],['Entre a Mi Mundo','Selena',1992],['Amor Prohibido','Selena',1994],['Dreaming of You','Selena',1995],
['Lucinda Williams','Lucinda Williams',1988],['Car Wheels on a Gravel Road','Lucinda Williams',1998],['Essence','Lucinda Williams',2001],['World Without Tears','Lucinda Williams',2003]
];
for(const [t,a,y] of albums){const h=history.find(x=>x.title===t&&x.artist===a&&x.year===y);if(!h||h.context?.length<180||h.legacy?.length<100||h.reception?.length<80||h.sources?.length<2||h.sources.some(s=>!s.url.startsWith('https://')))throw Error('Missing or incomplete sourced album history '+t);}
for(const n of names){if(!rels.some(r=>(r.from===n||r.to===n)&&r.sourceUrl?.startsWith('https://')))throw Error('Missing sourced artist relationship '+n);if(!graph.relationships.some(r=>r.from===n&&r.sourceUrl?.startsWith('https://')))throw Error('Missing historical entity link '+n);}
if(profiles.length<93||history.length<292||rels.length<211||graph.entities.length<45)throw Error('Catalog totals below dev67 expected minimums');
console.log('check_dev67: 6 artist dossiers, 12 guided pathways, 19 album histories, sourced relationship and scene connections passed.');
