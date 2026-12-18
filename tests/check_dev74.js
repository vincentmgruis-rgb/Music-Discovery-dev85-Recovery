const fs=require('fs'),assert=require('assert');
const profiles=JSON.parse(fs.readFileSync('data/artist_profiles.json','utf8'));
const expected=['The Rolling Stones','The Who','Queen','The Kinks','The Clash'];
const context={};require('vm').createContext(context);require('vm').runInContext(fs.readFileSync('app/albums.js','utf8'),context);
for(const name of expected){
 const p=profiles.find(x=>x.artist===name);assert(p,'profile '+name);
 assert(p.bio.length>=300,'bio depth '+name);assert(p.milestones.length>=5,'milestones '+name);
 assert(p.sources.length>=3,'sources '+name);for(const s of p.sources){assert(/^https:\/\//.test(s.url),'HTTPS '+name);assert(s.name,'source label '+name);}
 for(const key of ['musicalDevelopment','songwriting','production','influencesAndCollaborators','careerTransitions']) assert(p.research[key]&&p.research[key].length>=150,key+' '+name);
 const d=p.dossier;assert(d.overview&&d.musicalLanguage&&d.creativeMethod&&d.historicalContext,'dossier '+name);
 assert(d.careerPeriods.length>=3,'career periods '+name);assert(d.listeningPathways.length>=2,'pathways '+name);assert(d.listeningQuestions.length>=4,'questions '+name);
 for(const pathway of d.listeningPathways){assert(pathway.sequence.length>=3,'sequence '+name);for(const title of pathway.sequence)assert(context.MPG_ALBUMS.some(a=>a[0]===title&&a[1]===name),'catalog album '+name+' / '+title);}
}
assert(profiles.length>=112,'cumulative profile count');
const runtime=fs.readFileSync('app/artist_profiles.js','utf8');
assert(runtime.includes('window.MPG_ARTIST_PROFILES = '+JSON.stringify(profiles)),'artist profile runtime mirror out of sync');
console.log('check_dev74: five sourced artist dossiers, milestones, research depth, catalog pathways and runtime sync passed (current cumulative catalog).');
