const fs = require('fs');
const path = require('path');
const root = path.join(__dirname, '..');
const html = fs.readFileSync(path.join(root, 'app', 'index.template.html'), 'utf8');
const main = fs.readFileSync(path.join(root, 'app', 'main.template.js'), 'utf8');
const required = [
  'id="v-home"',
  'href="#/home" data-tab="home"',
  'function renderHome()',
  'if(v==="home")',
  'function logList()',
  'recHtml(daily',
  'recHtml(nextPick',
  'href="#/foryou"',
  'href="#/decades"',
  'href="#/pathways"'
];
for (const token of required) {
  if (!(html + main).includes(token)) throw new Error(`Home dashboard requirement missing: ${token}`);
}
if (!/var VIEWS\s*=\s*\["home"/.test(main)) throw new Error('Home view is not registered in the view switcher');
if (!/var v = p\[0\] \|\| "home"/.test(main)) throw new Error('Fresh application visits should open the Home page');
console.log('check_home: Home route, navigation, profile-aware dashboard data and cross-feature entry points are present.');
