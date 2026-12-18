const fs=require('fs'),vm=require('vm'),path=require('path');
const root=path.join(__dirname,'..'),ctx={window:{}};
vm.runInNewContext(fs.readFileSync(path.join(root,'app/genres.js'),'utf8'),ctx);
vm.runInNewContext(fs.readFileSync(path.join(root,'app/deep.js'),'utf8'),ctx);
const G=ctx.MPG_GENRES||ctx.window.MPG_GENRES,D=ctx.window.MPG_DEEP;
const research=JSON.parse(fs.readFileSync(path.join(root,'data/style_research.json'),'utf8'));
const expected=['hrclass','hblues','heavypsy','hprog','occult','intlhr','pub','arena','sleaze','althr','stoner','retro','actionrock'];
for(const c of expected){
 const r=research[c],y=D.s[c];
 if(!r||!y)throw Error('Missing researched hard-rock style '+c);
 if(r.history.split(/\s+/).length<85)throw Error('History too short '+c);
 if(r.sound.split(/\s+/).length<55)throw Error('Sound description too short '+c);
 if(!Array.isArray(r.sources)||r.sources.length<3)throw Error('Fewer than three sources '+c);
 if(r.sources.some(s=>!/^https:\/\//.test(s.url)))throw Error('Non-HTTPS source '+c);
 if(y.h!==r.history||y.s!==r.sound)throw Error('Research not embedded in runtime '+c);
}
const template=fs.readFileSync(path.join(root,'app/main.template.js'),'utf8');
if(!template.includes('Further reading &amp; sources')||!template.includes('arr(y.sources)'))throw Error('Style source renderer missing');
const all=Object.values(G).flatMap(g=>Object.keys(g.styles||{}));
if(all.length!==230)throw Error('Expected 230 style entries, got '+all.length);
if(expected.some(c=>!G.hardrock.styles[c]))throw Error('Research batch does not map to hard-rock style catalog');
console.log('dev46 checks passed: '+expected.length+' individually researched hard-rock styles, each with history, sound analysis and 3+ HTTPS sources; '+all.length+' total style entries retained.');
