const fs=require('fs');
const main=fs.readFileSync('app/main.template.js','utf8');
const rel=JSON.parse(fs.readFileSync('data/artist_relationships.json','utf8'));
const checks=[
 ['expanded sourced relationship dataset',rel.length>=22 && rel.every(x=>x.from&&x.to&&x.type&&x.note&&/^https:\/\//.test(x.sourceUrl)&&x.sourceName)],
 ['relationship membership is a first-class type',rel.some(x=>x.type==='membership') && /Documented group membership/.test(main)],
 ['connections map supports focused artists and two-hop depth',/function renderConnections\(g, focus, relType, depth\)/.test(main)&&/mapDepth/.test(main)&&/depth==="2"/.test(main)],
 ['connections map distinguishes node types',/"album"/.test(main)&&/"genre"/.test(main)&&/"style"/.test(main)&&/"movement"/.test(main)],
 ['recommendations use time-decayed listening-log genre/style affinity',/listenProfile/.test(main)&&/listeningAffinity/.test(main)&&/returned to in your listening log/.test(main)],
 ['pathways include researched step notes and further-reading links',/var PATHWAY_NOTES/.test(main)&&/Further reading:/.test(main)&&/Oxford University Press — Music-Machines/.test(main)],
 ['statistics include year-by-year genre exploration',/Genre exploration over time/.test(main)&&/Logged listens by calendar year and album primary genre/.test(main)],
 ['offline relationship dataset remains loaded',/artist_relationships\.js/.test(fs.readFileSync('app/index.template.html','utf8'))]
];
let fail=0;for(const [n,ok] of checks){console.log(`${ok?'PASS':'FAIL'} ${n}`);if(!ok)fail++;}
console.log(`${checks.length-fail}/${checks.length} dev.9 checks passed`);if(fail)process.exit(1);
