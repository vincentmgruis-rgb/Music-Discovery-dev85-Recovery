const fs=require('fs'),assert=require('assert'),vm=require('vm');
const profiles=JSON.parse(fs.readFileSync('data/artist_profiles.json','utf8'));
const relationships=JSON.parse(fs.readFileSync('data/artist_relationships.json','utf8'));
const expected=['Dinosaur Jr.','Pavement','Swans','The Replacements','Hüsker Dü','Slowdive','My Bloody Valentine','Wire','Scott Walker','Boards of Canada','Squarepusher','Oneohtrix Point Never','Al Green','Isaac Hayes','Minnie Riperton','Judas Priest','Slayer','Motörhead'];
const context={};vm.createContext(context);vm.runInContext(fs.readFileSync('app/albums.js','utf8'),context);
for(const name of expected){
 const p=profiles.find(x=>x.artist===name);assert(p,'profile '+name);
 assert(p.bio.length>=350,'bio depth '+name);assert(p.milestones.length>=6,'milestones '+name);
 assert(p.sources.length>=3,'sources '+name);
 const urls=new Set(p.sources.map(s=>s.url));assert(urls.size>=3,'distinct sources '+name);
 for(const s of p.sources){assert(/^https:\/\//.test(s.url),'HTTPS '+name);assert(s.name,'source label '+name);}
 for(const key of ['musicalDevelopment','songwriting','production','influencesAndCollaborators','careerTransitions']) assert(p.research[key]&&p.research[key].length>=150,key+' '+name);
 const d=p.dossier;assert(d.overview&&d.musicalLanguage&&d.creativeMethod&&d.historicalContext,'dossier '+name);
 assert(d.careerPeriods.length>=3,'career periods '+name);assert(d.listeningPathways.length>=2,'pathways '+name);assert(d.listeningQuestions.length>=4,'questions '+name);
 for(const pathway of d.listeningPathways){assert(pathway.sequence.length>=1,'sequence '+name);for(const title of pathway.sequence)assert(context.MPG_ALBUMS.some(a=>a[0]===title&&a[1]===name),'catalog album '+name+' / '+title);}
}
const newEdges=relationships.filter(r=>expected.includes(r.from)||expected.includes(r.to));
assert(newEdges.length>=18,'sourced historical relationship expansion');
for(const r of newEdges){assert(r.note&&r.sourceName&&/^https:\/\//.test(r.sourceUrl),'relationship source '+r.from+' -> '+r.to);}
assert(profiles.length>=144,'cumulative profile count');
assert(relationships.length>=267,'cumulative relationship count');
const runtime=fs.readFileSync('app/artist_profiles.js','utf8');
assert(runtime.includes('window.MPG_ARTIST_PROFILES = '+JSON.stringify(profiles)),'artist profile runtime mirror out of sync');
const relRuntime=fs.readFileSync('app/artist_relationships.js','utf8');
assert(relRuntime.includes('window.MPG_ARTIST_RELATIONSHIPS = '+JSON.stringify(relationships)),'artist relationship runtime mirror out of sync');
console.log('check_dev76: 18 researched artist dossiers, catalog-backed pathways, 20 sourced relationship edges and runtime sync passed (144 profiles; 267 relationships).');
