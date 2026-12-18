// Lightweight regression checks for local profile storage isolation.
const fs = require('fs');
const vm = require('vm');
const source = fs.readFileSync(require('path').join(__dirname, '..', 'app', 'main.template.js'), 'utf8');
const html = fs.readFileSync(require('path').join(__dirname, '..', 'app', 'index.template.html'), 'utf8');
const match = source.match(/function profileStorageKey\(k\)\{([\s\S]*?)\}/);
if (!match) throw new Error('profileStorageKey helper is missing');
function keyFor(profile, key) {
  const context = { PROFILE_ID: profile };
  return vm.runInNewContext('(function(k){' + match[1] + '})', context)(key);
}
const cases = [
  ['you', 'marks', 'mpg-marks'],
  ['you', 'songs', 'mpg-songs'],
  ['dad', 'marks', 'mpg-dad-marks'],
  ['dad', 'log', 'mpg-dad-log'],
  ['dad', 'spc', 'mpg-dad-spc']
];
for (const [profile, key, expected] of cases) {
  const actual = keyFor(profile, key);
  if (actual !== expected) throw new Error(`${profile}/${key}: expected ${expected}, got ${actual}`);
}
if (!html.includes('id="activeProfile"') || !html.includes('<option value="dad">Dad</option>')) {
  throw new Error('Profile selector is missing from the application shell');
}
if (!source.includes('if(PROFILE_ID !== "you") { setSync("local"); return; }')) {
  throw new Error('Non-primary profiles must remain isolated from the existing cloud-sync collection');
}
const directStorage = [...source.matchAll(/localStorage\.(?:getItem|setItem)\(([^)]*)\)/g)].map(m => m[1]);
if (directStorage.some(arg => !arg.includes('mpg-active-profile') && !arg.includes('profileStorageKey'))) {
  throw new Error('Found a profile data key bypassing the profile storage namespace');
}
console.log('check_profiles: You and Dad storage namespaces are isolated; selector and cloud-sync guard are present.');
