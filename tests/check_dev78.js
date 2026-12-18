const fs = require('fs');
const path = require('path');
const root = path.join(__dirname, '..');
const profiles = JSON.parse(fs.readFileSync(path.join(root, 'data/artist_profiles.json'), 'utf8'));
const relationships = JSON.parse(fs.readFileSync(path.join(root, 'data/artist_relationships.json'), 'utf8'));
const expected = ['Haruomi Hosono','Ryuichi Sakamoto','Yukihiro Takahashi','Phew','Boredoms','Merzbow','Cornelius'];
const byName = new Map(profiles.map(p => [p.artist, p]));
for (const name of expected) {
  const p = byName.get(name);
  if (!p) throw new Error(`Missing dev.78 artist profile: ${name}`);
  for (const key of ['bio','milestones','sources','research','dossier']) {
    if (!p[key]) throw new Error(`${name}: missing ${key}`);
  }
  for (const key of ['musicalDevelopment','songwriting','production','influencesAndCollaborators','careerTransitions']) {
    if (!p.research[key] || p.research[key].length < 80) throw new Error(`${name}: incomplete ${key}`);
  }
  if (!p.dossier.careerPeriods?.length || !p.dossier.listeningQuestions?.length) {
    throw new Error(`${name}: missing dossier periods or listening questions`);
  }
  if (!p.sources.some(s => /^https?:\/\//.test(s.url))) throw new Error(`${name}: missing source URL`);
}
const requiredEdges = [
  ['Haruomi Hosono','Yellow Magic Orchestra','member'],
  ['Ryuichi Sakamoto','Yellow Magic Orchestra','member'],
  ['Yukihiro Takahashi','Yellow Magic Orchestra','member'],
  ['Phew','Aunt Sally','member'],
  ['Cornelius',"Flipper's Guitar",'member']
];
for (const [from,to,type] of requiredEdges) {
  if (!relationships.some(r => r.from===from && r.to===to && r.type===type)) {
    throw new Error(`Missing relationship: ${from} -> ${to} (${type})`);
  }
}
for (const r of relationships) {
  if (!r.from || !r.to || !r.type || !r.note || !r.sourceUrl) {
    throw new Error('Malformed artist relationship');
  }
}
console.log(`dev.78: ${expected.length} Japanese artist profiles and ${relationships.length} sourced relationships validated.`);
