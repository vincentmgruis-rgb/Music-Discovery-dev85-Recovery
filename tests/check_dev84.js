const fs = require('fs');
const profiles = JSON.parse(fs.readFileSync('data/artist_profiles.json','utf8'));
const relationships = JSON.parse(fs.readFileSync('data/artist_relationships.json','utf8'));
const expected = ['Linkin Park','Korn','Muse','Gorillaz','Paramore','Twenty One Pilots','Imagine Dragons','System of a Down','Avril Lavigne','Evanescence'];
for (const name of expected) {
  const p = profiles.find(x => x.artist === name);
  if (!p) throw new Error(`Missing dev.84 profile: ${name}`);
  for (const key of ['musicalDevelopment','songwriting','production','influencesAndCollaborators','careerTransitions']) {
    if (!p.research?.[key] || p.research[key].length < 100) throw new Error(`${name} missing substantive ${key}`);
  }
  if (!p.sources?.length || p.sources.some(s => !s.url.startsWith('https://'))) throw new Error(`${name} missing HTTPS source`);
  if (p.dossier?.careerPeriods?.length < 3 || p.dossier?.listeningPathways?.length < 2 || p.dossier?.listeningQuestions?.length < 4) throw new Error(`${name} incomplete dossier`);
  if (p.dossier.careerPeriods.some(x => !x.recordings?.length)) throw new Error(`${name} career period missing listening entry points`);
}
const edges = [
 ['Linkin Park','Jay-Z','collaboration'],['Gorillaz','De La Soul','collaboration'],['Gorillaz','Elton John','collaboration'],
 ['Paramore','Taylor Swift','collaboration'],['Imagine Dragons','Kendrick Lamar','collaboration'],['Linkin Park','Paul McCartney','collaboration']
];
for (const [from,to,type] of edges) if (!relationships.some(e => e.from===from && e.to===to && e.type===type && e.sourceUrl?.startsWith('https://'))) throw new Error(`Missing sourced relationship ${from} -> ${to}`);
if (profiles.length < 224 || relationships.length < 345) throw new Error(`Unexpected totals: ${profiles.length} profiles, ${relationships.length} relationships`);
console.log('dev.84 mainstream profiles, research depth, dossiers, sources and relationships passed');
