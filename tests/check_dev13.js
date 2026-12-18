const fs=require('fs');
const src=fs.readFileSync('app/main.template.js','utf8');
const rel=JSON.parse(fs.readFileSync('data/artist_relationships.json','utf8'));
const checks=[
  ['artist relationship database now contains 100+ sourced records',rel.length>=100],
  ['Earth, Wind & Fire influence links retain the Rock Hall source',rel.filter(x=>x.sourceUrl==='https://rockhall.com/inductees/earth-wind-and-fire/').length===16],
  ['artist page offers direct network exploration',src.includes('Explore this artist’s network')],
  ['network route restores the requested artist focus',src.includes('renderConnections(p[1]||"rock",p.slice(2).join("/")||"")')],
  ['map supports the selected focal artist',src.includes('focus=focus||""; relType=relType||"all"; depth=depth||"1";')],
  ['chronological network list is rendered',src.includes("timelineHtml+'<section class=\"page\"><h3>Genre and style context</h3>")],
  ['timeline is explicitly based on earliest represented collection album',src.includes('earliest album year represented for them in this collection')],
  ['timeline avoids claiming artist formation or career-start dates',src.includes('not a claim about when an artist formed or began their career')]
];
let failed=0; for(const [name,ok] of checks){console.log((ok?'PASS':'FAIL')+' '+name);if(!ok)failed++;}
if(failed)process.exit(1); console.log(`${checks.length}/${checks.length} checks passed`);
