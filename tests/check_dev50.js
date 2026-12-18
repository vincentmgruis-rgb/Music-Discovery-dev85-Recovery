const fs=require('fs'),vm=require('vm'),path=require('path');
const root=path.join(__dirname,'..'),ctx={window:{}};
vm.runInNewContext(fs.readFileSync(path.join(root,'app/genres.js'),'utf8'),ctx);
vm.runInNewContext(fs.readFileSync(path.join(root,'app/deep.js'),'utf8'),ctx);
const G=ctx.MPG_GENRES||ctx.window.MPG_GENRES,D=ctx.window.MPG_DEEP;
const research=JSON.parse(fs.readFileSync(path.join(root,'data/style_research.json'),'utf8'));
const expected=['ec','wc','wc90','south','memphis','mw','intl','old','boom','jazzrap','conscious','street','mafioso','abst','trap','beats','hardcorehh','underground','poprap','rap'];
for(const c of expected){
 const r=research[c],y=D.s[c];
 if(!r||!y)throw Error('Missing researched Hip-Hop style '+c);
 if(r.history.split(/\s+/).length<85)throw Error('History too short '+c);
 if(r.sound.split(/\s+/).length<55)throw Error('Sound description too short '+c);
 if(!Array.isArray(r.sources)||r.sources.length<3)throw Error('Fewer than three sources '+c);
 if(r.sources.some(s=>!/^https:\/\//.test(s.url)))throw Error('Non-HTTPS source '+c);
 if(y.h!==r.history||y.s!==r.sound)throw Error('Research not embedded in runtime '+c);
 if(!G.hiphop.styles[c])throw Error('Research batch does not map to Hip-Hop catalog '+c);
}
const all=Object.values(G).flatMap(g=>Object.keys(g.styles||{}));
if(all.length!==230)throw Error('Expected 230 style entries, got '+all.length);
if(expected.some(c=>!research[c]))throw Error('Historical research batch missing entries');
console.log('dev50 checks passed: '+expected.length+' individually researched Hip-Hop styles; '+Object.keys(research).length+' cumulative researched styles; '+all.length+' catalog entries retained.');
