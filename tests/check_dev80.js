const fs = require('fs');
const profiles = JSON.parse(fs.readFileSync('data/artist_profiles.json','utf8'));
const relationships = JSON.parse(fs.readFileSync('data/artist_relationships.json','utf8'));
const albums = JSON.parse(fs.readFileSync('data/album_history.json','utf8'));
const expected = ['U2','Red Hot Chili Peppers','Elton John','ABBA','Whitney Houston','Beyoncé','Taylor Swift','Eminem','Drake'];
for (const name of expected) {
  const p = profiles.find(x => x.artist === name);
  if (!p) throw new Error(`Missing dev.80 artist profile: ${name}`);
  for (const key of ['musicalDevelopment','songwriting','production','influencesAndCollaborators','careerTransitions']) {
    if (!p.research?.[key] || p.research[key].length < 100) throw new Error(`${name} missing substantive ${key}`);
  }
  if (!Array.isArray(p.sources) || p.sources.length === 0 || p.sources.some(s => !s.url.startsWith('https://'))) throw new Error(`${name} missing HTTPS sources`);
  if (!Array.isArray(p.dossier?.careerPeriods) || p.dossier.careerPeriods.length < 3) throw new Error(`${name} missing career periods`);
  if (!Array.isArray(p.dossier?.listeningPathways) || p.dossier.listeningPathways.length < 1) throw new Error(`${name} missing listening pathways`);
  if (!Array.isArray(p.dossier?.listeningQuestions) || p.dossier.listeningQuestions.length < 4) throw new Error(`${name} missing listening questions`);
  for (const path of p.dossier.listeningPathways) for (const rec of path.sequence) {
    const m = rec.match(/^(.*) \((\d{4})\)$/);
    if (!m || !albums.some(a => a.artist === name && a.title === m[1] && String(a.year) === m[2])) throw new Error(`${name} pathway has non-catalog recording: ${rec}`);
  }
}
const edges = [
 ['U2','Brian Eno','collaborator'],['Red Hot Chili Peppers','George Clinton','producer'],['Beyoncé','JAY-Z','collaborator'],
 ['Taylor Swift','Kendrick Lamar','collaborator'],['Eminem','Dr. Dre','producer'],['Eminem','Snoop Dogg','collaborator'],
 ['Drake','Lil Wayne','collaborator'],['Drake','Future','collaborator']
];
for (const [from,to,type] of edges) if (!relationships.some(e => e.from===from && e.to===to && e.type===type && e.sourceUrl?.startsWith('https://'))) throw new Error(`Missing sourced edge ${from} -> ${to}`);
if (profiles.length < 183 || relationships.length < 309) throw new Error('Dev.80 cumulative counts below expected totals');
const runtime = fs.readFileSync('app/artist_profiles.js','utf8');
if (!runtime.includes('window.MPG_ARTIST_PROFILES = ')) throw new Error('Artist runtime bundle missing');
console.log('dev.80 mainstream artist profiles, pathways, sources and relationships passed');
