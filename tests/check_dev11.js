const fs = require('fs');
const main = fs.readFileSync('app/main.template.js', 'utf8');
const block = main.slice(main.indexOf('function renderConnections'), main.indexOf('/* Log */', main.indexOf('function renderConnections')));
const checks = [
  ['documented relationship edges are rendered as SVG lines', /edges\.forEach\(function\(x\).*?<line/s.test(block)],
  ['relationship types have distinct visual styles', /edgeStyles=\{influence:/.test(block) && /collaboration:/.test(block) && /membership:/.test(block) && /side_project:/.test(block) && /movement:/.test(block)],
  ['collection albums, genres and styles receive separate dotted spokes', /ring\.filter\(function\(n\).*?n\.type==='album'.*?stroke-dasharray="3 6"/s.test(block)],
  ['lines are drawn before nodes and labels', block.indexOf('edges.forEach') < block.indexOf('nodes.forEach')],
  ['map legend explains connection types', /Map connection legend/.test(block) && /Collection context/.test(block)],
  ['SVG links preserve theme-aware contrast', /st\.color/.test(block) && /var\(--line\)/.test(block)]
];
let failed = 0;
for (const [name, ok] of checks) { console.log(`${ok ? 'PASS' : 'FAIL'} ${name}`); if (!ok) failed++; }
if (failed) process.exit(1);
console.log(`dev.11 checks: ${checks.length}/${checks.length} passed`);
