const fs = require('fs');
const path = require('path');
const root = path.join(__dirname, '..');
const main = fs.readFileSync(path.join(root, 'app', 'main.template.js'), 'utf8');
const required = [
  'id="fyMode"',
  'Familiar favorites',
  'Outside my comfort zone',
  'Essential listening',
  'Hidden gems & deep cuts',
  'Unexplored corners',
  'Short listens',
  'Long-form albums',
  'modeDepth="canon"',
  'modeDepth="deep"',
  'if(mode==="unexplored" && newGenre) novelty+=1.35;',
  'Strongest genre connections',
  'Common styles across these bridges',
  'Career across the collection',
  'Suggested starting album',
  'function pathwayProgress()',
  'data-act="path-step"',
  'store("path-progress"',
  'Your discovery profile'
];
for (const token of required) {
  if (!main.includes(token)) throw new Error(`Discovery enhancement missing: ${token}`);
}
if (!/mode:\(function\(\)\{var saved=load\("fy-mode"\)/.test(main) || !main.includes('store("fy-mode",fy.mode)')) throw new Error('Discovery mode should persist and validate per profile');
if (!/function setPathwayStep\(pi,si,done\)/.test(main)) throw new Error('Pathway progress toggle is missing');
console.log('check_discovery_enhancements: eight recommendation modes, crossover bridge summaries, artist collection timelines, profile-specific pathway progress and discovery insights are present.');
