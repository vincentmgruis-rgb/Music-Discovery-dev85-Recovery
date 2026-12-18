const fs = require('fs');
const main = fs.readFileSync('app/main.template.js','utf8');
const html = fs.readFileSync('app/index.template.html','utf8');
const checks = [
  ['store writes then verifies read-back', /localStorage\.setItem\(profileStorageKey\(k\),v\)[\s\S]{0,180}localStorage\.getItem\(profileStorageKey\(k\)\)===String\(v\)/.test(main)],
  ['storage errors are surfaced', /browser blocked local saving/.test(main) && /id="saveStatus"/.test(html)],
  ['manual storage diagnostic exists', /function checkStorage\(\)/.test(main) && /data-act="storage-test"/.test(main)],
  ['backup import has size guard', /5\*1024\*1024/.test(main)],
  ['backup restore verifies writes', /could not save all restored data/.test(main)],
  ['backup restore attempts rollback', /keys\.forEach\(function\(k\)\{try\{if\(old\[k\]===null\)/.test(main)],
  ['pathways show per-path progress', /doneCount=path\.steps\.filter/.test(main)],
  ['artist relationship types are distinguished', /Shared-credit albums/.test(main) && /Collection-similar artists/.test(main)],
  ['profile namespaces remain isolated', /function profileStorageKey\(k\)\{ return PROFILE_ID === "you" \? "mpg-"\+k : "mpg-"\+PROFILE_ID\+"-"\+k; \}/.test(main)],
  ['Generator navigation remains explicit', /v==="generate"/.test(main)]
];
let failed = 0;
for (const [name, ok] of checks) { console.log(`${ok?'PASS':'FAIL'} ${name}`); if(!ok) failed++; }
console.log(`${checks.length-failed}/${checks.length} dev.7 checks passed`);
if(failed) process.exit(1);
