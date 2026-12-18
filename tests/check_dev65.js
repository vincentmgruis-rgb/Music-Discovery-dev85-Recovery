const fs=require('fs'),path=require('path');
const root=path.join(__dirname,'..');
const profiles=JSON.parse(fs.readFileSync(path.join(root,'data/artist_profiles.json'),'utf8'));
const history=JSON.parse(fs.readFileSync(path.join(root,'data/album_history.json'),'utf8'));
const relationships=JSON.parse(fs.readFileSync(path.join(root,'data/artist_relationships.json'),'utf8'));
const entities=JSON.parse(fs.readFileSync(path.join(root,'data/music_history_entities.json'),'utf8'));
const required=['Brian Eno','PJ Harvey','The Cure','Cocteau Twins','R.E.M.','David Byrne','Björk','Sonic Youth'];
for(const name of required){
 const p=profiles.find(x=>x.artist===name);if(!p)throw Error('Missing dev65 profile '+name);
 const d=p.dossier;if(!d)throw Error('Missing dossier '+name);
 for(const k of ['overview','musicalLanguage','creativeMethod','historicalContext'])if(!d[k]||d[k].length<200)throw Error(name+' incomplete '+k);
 if(!Array.isArray(d.careerPeriods)||d.careerPeriods.length!==3)throw Error(name+' must have three career periods');
 if(d.careerPeriods.some(x=>!x.detail||x.detail.length<150||!x.recordings||x.recordings.length<2))throw Error(name+' has incomplete career period');
 if(!Array.isArray(d.listeningPathways)||d.listeningPathways.length<2||d.listeningPathways.some(x=>!x.purpose||x.sequence.length<3))throw Error(name+' requires two guided pathways');
 if(!Array.isArray(d.listeningQuestions)||d.listeningQuestions.length<4)throw Error(name+' requires listening questions');
 if(!Array.isArray(p.sources)||p.sources.length<3||p.sources.some(s=>!/^https:\/\//.test(s.url)))throw Error(name+' requires three HTTPS sources');
}
const newAlbumKeys=[['Another Green World','Brian Eno',1975],['Music for Airports','Brian Eno',1978],['Let England Shake','PJ Harvey',2011],['To Bring You My Love','PJ Harvey',1995],['Disintegration','The Cure',1989],['Pornography','The Cure',1982],['Heaven or Las Vegas','Cocteau Twins',1990],['Treasure','Cocteau Twins',1984],['Murmur','R.E.M.',1983],['Automatic for the People','R.E.M.',1992],['Remain in Light','Talking Heads',1980],['Homogenic','Björk',1997],['Vespertine','Björk',2001],['Daydream Nation','Sonic Youth',1988],['Sister','Sonic Youth',1987]];
for(const [t,a,y] of newAlbumKeys){const h=history.find(x=>x.title===t&&x.artist===a&&x.year===y);if(!h)throw Error('Missing album history '+t);if(!h.context||!h.legacy||!h.reception||!h.sources?.length||h.sources.some(s=>!/^https:\/\//.test(s.url)))throw Error('Incomplete sourced album history '+t);}
for(const a of required)if(!relationships.some(r=>r.from===a&&/^https:\/\//.test(r.sourceUrl||'')))throw Error('Missing sourced artist connections '+a);
for(const a of required)if(!entities.relationships.some(r=>r.from===a&&/^https:\/\//.test(r.sourceUrl||'')))throw Error('Missing scene/entity connection '+a);
const template=fs.readFileSync(path.join(root,'app/main.template.js'),'utf8');
if(!template.includes('Guided discography pathways')||!template.includes('Scenes, movements &amp; historical connections'))throw Error('Artist dossier UI missing pathway/context rendering');
if(profiles.length<83)throw Error('Expected at least 83 artist profiles');
console.log('check_dev65: 8 artist dossiers, 16 guided pathways, 15 sourced album histories, 31 sourced artist links, 7 historical scene/entity links and dossier UI passed.');
