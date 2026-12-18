const fs = require('fs');
const profiles = JSON.parse(fs.readFileSync('data/artist_profiles.json','utf8'));
const relationships = JSON.parse(fs.readFileSync('data/artist_relationships.json','utf8'));
const expected = ["Michael Jackson", "Mariah Carey", "Rihanna", "Jay-Z", "Kanye West", "Lady Gaga", "Adele", "Justin Timberlake", "Bruno Mars", "Billie Eilish"];
for (const name of expected) {
 const p=profiles.find(x=>x.artist===name); if(!p) throw new Error(`Missing dev.81 profile: ${name}`);
 for(const key of ['musicalDevelopment','songwriting','production','influencesAndCollaborators','careerTransitions']) if(!p.research?.[key] || p.research[key].length<100) throw new Error(`${name} missing substantive ${key}`);
 if(!p.sources?.length || p.sources.some(s=>!s.url.startsWith('https://'))) throw new Error(`${name} missing HTTPS sources`);
 if(p.dossier?.careerPeriods?.length<3 || p.dossier?.listeningPathways?.length<2 || p.dossier?.listeningQuestions?.length<4) throw new Error(`${name} incomplete dossier`);
}
const edges=[["Michael Jackson", "Quincy Jones", "producer"], ["Michael Jackson", "Paul McCartney", "collaborator"], ["Mariah Carey", "Jermaine Dupri", "producer"], ["Rihanna", "Jay-Z", "collaborator"], ["Jay-Z", "Kanye West", "collaborator"], ["Kanye West", "Jay-Z", "collaborator"], ["Lady Gaga", "Beyonc\u00e9", "collaborator"], ["Justin Timberlake", "Timbaland", "producer"], ["Bruno Mars", "Anderson .Paak", "collaborator"], ["Billie Eilish", "Finneas", "collaborator"], ["Adele", "Paul Epworth", "producer"]];
for(const [from,to,type] of edges) if(!relationships.some(e=>e.from===from&&e.to===to&&e.type===type&&e.sourceUrl?.startsWith('https://'))) throw new Error(`Missing sourced relationship ${from} -> ${to}`);
if(profiles.length<193 || relationships.length<320) throw new Error(`Unexpected totals: ${profiles.length} profiles, ${relationships.length} relationships`);
console.log('dev.81 mainstream profiles, research depth, pathways, sources and relationships passed');
