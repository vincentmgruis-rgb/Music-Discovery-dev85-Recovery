const fs=require('fs');
const rel=JSON.parse(fs.readFileSync('data/artist_relationships.json','utf8'));
const js=fs.readFileSync('app/artist_relationships.js','utf8');
const main=fs.readFileSync('app/main.template.js','utf8');
function ok(name,pass){console.log((pass?'PASS ':'FAIL ')+name);if(!pass)process.exitCode=1;}
ok('artist relationship dataset expanded beyond the dev.11 baseline',rel.length>=85);
ok('every relationship has a source URL and explanatory note',rel.every(x=>x.sourceUrl&&/^https:\/\//.test(x.sourceUrl)&&x.sourceName&&x.note));
ok('relationship records preserve typed direction',rel.every(x=>x.from&&x.to&&x.type));
ok('relationship dataset avoids duplicate directed typed edges',new Set(rel.map(x=>[x.from,x.to,x.type].join('|'))).size===rel.length);
ok('offline app relationship bundle matches the curated dataset',js.includes('window.MPG_ARTIST_RELATIONSHIPS = '+JSON.stringify(rel)+';'));
ok('pathway research adds sourced hip-hop origin and East Coast context',main.includes('old:{context:')&&main.includes('ec:{context:')&&main.includes('searchablemuseum.com/hip-hop-origins'));
ok('pathway research adds sourced jazz fusion and post-punk context',main.includes('fusion:{context:')&&main.includes('post:{context:')&&main.includes('academic.oup.com/book/39631/chapter-abstract/339588013'));
ok('statistics include style-level listening trends',main.includes('Style exploration over time')&&main.includes('r.s.forEach(function(c)'));
ok('statistics include first-encounter artist discovery by year',main.includes('New artists discovered over time')&&main.includes('firstBy[a]'));
ok('adventurous recommendations add a modest new-artist signal',main.includes('artistNovelty=artistKnown?0:0.45*adv')&&main.includes('introduces an artist you have not logged yet'));
ok('new-artist recommendation signal uses Heard marks and listening-log history',main.includes('artistRows.some(function(r){return isH(r.k)||logCount(r.k)>0;}')); 
