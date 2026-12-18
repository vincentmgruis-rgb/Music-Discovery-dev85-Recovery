const fs = require('fs');
const profiles = JSON.parse(fs.readFileSync('data/artist_profiles.json','utf8'));
const relationships = JSON.parse(fs.readFileSync('data/artist_relationships.json','utf8'));
const expected = ['Britney Spears','Ariana Grande','Katy Perry','Justin Bieber','Usher','Alicia Keys','Mary J. Blige','Frank Ocean','50 Cent','Travis Scott','Ed Sheeran','Foo Fighters'];
for (const name of expected) {
 const p = profiles.find(x => x.artist === name);
 if (!p) throw new Error(`Missing dev.82 profile: ${name}`);
 for (const key of ['musicalDevelopment','songwriting','production','influencesAndCollaborators','careerTransitions']) {
  if (!p.research?.[key] || p.research[key].length < 100) throw new Error(`${name} missing substantive ${key}`);
 }
 if (!p.sources?.length || p.sources.length < 3 || p.sources.some(s => !s.url.startsWith('https://'))) throw new Error(`${name} missing HTTPS sources`);
 if (p.dossier?.careerPeriods?.length < 3 || p.dossier?.listeningPathways?.length < 2 || p.dossier?.listeningQuestions?.length < 4) throw new Error(`${name} incomplete dossier`);
}
const edges = [
 ['Britney Spears','Max Martin','producer'],['Ariana Grande','Max Martin','producer'],['Katy Perry','Max Martin','producer'],
 ['Justin Bieber','Usher','mentor'],['Usher','Alicia Keys','collaborator'],['Mary J. Blige','Dr. Dre','producer'],
 ['Frank Ocean','Jay-Z','collaborator'],['50 Cent','Eminem','collaborator'],['Travis Scott','Kanye West','collaborator'],
 ['Ed Sheeran','Taylor Swift','collaborator'],['Foo Fighters','Nirvana','member-transition']
];
for (const [from,to,type] of edges) if (!relationships.some(e => e.from===from && e.to===to && e.type===type && e.sourceUrl?.startsWith('https://'))) throw new Error(`Missing sourced relationship ${from} -> ${to}`);
if (profiles.length < 205 || relationships.length < 331) throw new Error(`Historical dev.82 totals not preserved: ${profiles.length} profiles, ${relationships.length} relationships`);
console.log('dev.82 mainstream profiles, research depth, dossiers, sources and relationships passed');
