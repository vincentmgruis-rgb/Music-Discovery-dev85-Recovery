const fs = require('fs');
const profiles = JSON.parse(fs.readFileSync('data/artist_profiles.json','utf8'));
const expected = ['Arctic Monkeys','blink-182','My Chemical Romance','Fall Out Boy','Nine Inch Nails','Deftones','Avicii'];
for (const name of expected) {
  const p = profiles.find(x => x.artist === name);
  if (!p) throw new Error(`Missing dev.85 profile: ${name}`);
  if (!p.bio || p.bio.length < 500) throw new Error(`${name} biography is too short`);
  for (const key of ['musicalDevelopment','songwriting','production','influencesAndCollaborators','careerTransitions']) {
    if (!p.research?.[key] || p.research[key].length < 100) throw new Error(`${name} missing substantive ${key}`);
  }
  if (!p.sources?.length || p.sources.some(s => !s.url.startsWith('https://'))) throw new Error(`${name} missing HTTPS source`);
  const d = p.dossier;
  if (!d || d.careerPeriods?.length < 3 || d.listeningPathways?.length < 2 || d.listeningQuestions?.length < 4) throw new Error(`${name} incomplete dossier`);
  if (d.careerPeriods.some(x => !x.recordings?.length)) throw new Error(`${name} career period missing listening entry points`);
}
if (profiles.length !== 231) throw new Error(`Unexpected artist profile total: ${profiles.length}`);
const batch = JSON.parse(fs.readFileSync('data/artist_expansion_batches/2026-12-18-dev85-mainstream-batch.json','utf8'));
if (batch.artists.length !== 7 || !batch.note.includes('final phase')) throw new Error('Dev.85 batch ledger missing scope/priority note');
console.log('dev.85 artist profiles, research depth, dossiers, sources and batch ledger passed');
