const fs=require('fs');
const main=fs.readFileSync('app/main.template.js','utf8');
const html=fs.readFileSync('app/index.template.html','utf8');
const checks=[
  ['profile and connections routes',/v==="profile"[\s\S]*?renderProfile\(\)[\s\S]*?v==="connections"[\s\S]*?renderConnections/.test(main)],
  ['profile views registered',/"profile","connections"/.test(main)&&/id="v-profile"/.test(html)&&/id="v-connections"/.test(html)],
  ['profile backup export schema',/app:"Music Discovery",format:1,profile:PROFILE_ID/.test(main)],
  ['profile restore validation and confirmation',/This is not a supported Music Discovery backup/.test(main)&&/if\(!confirm\(/.test(main)&&/k===\"active-profile\"/.test(main)&&/k.indexOf\(\"dad-\"\)===0/.test(main)],
  ['You backup excludes Dad namespace',/PROFILE_ID==="you" && k\.indexOf\("mpg-dad-"\)===0/.test(main)],
  ['profile backup action',/data-act="profile-export"/.test(main)&&/act==="profile-export"/.test(main)],
  ['connections map built from canonical genre/style/album records',/function renderConnections\(g, focus, relType, depth\)/.test(main)&&/RECS\.filter\(function\(r\).*genreTags/.test(main)],
  ['connections map navigable nodes',main.includes("'<a href=\"'+n.href")],
  ['connections map includes style lineage',main.includes('Genre and style context')&&main.includes('Grew out of:')&&main.includes('Led to:')],
  ['connections and backup navigation',/href="#\/connections"/.test(html)&&/href="#\/profile"/.test(html)],
  ['recommendation explanation includes musical rationale',/shares a .* mood/.test(main)&&/same era/.test(main)],
  ['stats includes listening history by year',/Listening history by year/.test(main)],
  ['artist similarity is qualified',/not verified influence or collaboration credits/.test(main)],
  ['pathway steps link to style guides and deeper notes',main.includes("style guide ↗")&&main.includes("DEEP.s[path.styles[i]].h")]
];
let bad=0; for(const [name,ok] of checks){console.log((ok?'PASS':'FAIL')+' '+name);if(!ok)bad++;}
if(bad)process.exit(1); console.log('All '+checks.length+' dev.6 checks passed.');
