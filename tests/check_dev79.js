const fs = require('fs');
const profiles = JSON.parse(fs.readFileSync('data/artist_profiles.json','utf8'));
const relationships = JSON.parse(fs.readFileSync('data/artist_relationships.json','utf8'));
const expected = ['The Beatles','Led Zeppelin','Pink Floyd','Bruce Springsteen','Fleetwood Mac','Eagles','Guns N’ Roses','Green Day','Oasis','Coldplay'];
for (const name of expected) {
  const p = profiles.find(x => x.artist === name);
  if (!p) throw new Error(`Missing profile: ${name}`);
  for (const key of ['musicalDevelopment','songwriting','production','influencesAndCollaborators','careerTransitions']) if (!p.research?.[key]) throw new Error(`${name} missing ${key}`);
  if (!Array.isArray(p.dossier?.careerPeriods) || p.dossier.careerPeriods.length < 3) throw new Error(`${name} missing career periods`);
  if (!Array.isArray(p.dossier?.listeningQuestions) || p.dossier.listeningQuestions.length < 4) throw new Error(`${name} missing listening questions`);
  if (!Array.isArray(p.sources) || p.sources.length === 0) throw new Error(`${name} missing sources`);
}
console.log('dev.79 mainstream artist profile checks passed');
