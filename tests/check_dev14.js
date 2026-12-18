const fs=require('fs');
const src=fs.readFileSync('app/main.template.js','utf8');
const checks=[
 ['Chicago-to-Detroit pathway added',src.includes('Chicago House to Detroit Techno')],
 ['Bristol regional pathway added',src.includes('The Bristol Sound')],
 ['Jamaican reggae and dub pathway added',src.includes('Jamaican Reggae & Dub')],
 ['pathways carry regional and period metadata',src.includes('region:"Chicago & Detroit, United States"')&&src.includes('period:"1980s–1990s"')],
 ['chronological era labels render for individual steps',src.includes('path.eras&&path.eras[i]')],
 ['regional and period chips render in pathway headers',src.includes('path.region||path.period')],
 ['Detroit techno context distinguishes Chicago house',src.includes('Chicago house and Detroit techno influenced one another, but they are not interchangeable scenes.')],
 ['Bristol context credits overlapping local networks',src.includes('The Wild Bunch and related musicians')],
 ['Jamaican dub context attributes innovation to a collective culture',src.includes('history is collective and complex, not the invention of one person alone.')],
 ['new notes include further-reading sources',src.includes('British Council — The story of the Bristol Sound')&&src.includes('Wesleyan University Press — Dub: Soundscapes')]
];
let failed=0; for(const [name,ok] of checks){console.log((ok?'PASS':'FAIL')+' '+name);if(!ok)failed++;}
if(failed)process.exit(1); console.log(`${checks.length}/${checks.length} dev.14 checks passed`);
