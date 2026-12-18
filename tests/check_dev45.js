const fs=require('fs'),vm=require('vm'),path=require('path');
const root=path.join(__dirname,'..'),ctx={window:{}};
vm.runInNewContext(fs.readFileSync(path.join(root,'app/genres.js'),'utf8'),ctx);
vm.runInNewContext(fs.readFileSync(path.join(root,'app/deep.js'),'utf8'),ctx);
const G=ctx.MPG_GENRES||ctx.window.MPG_GENRES,D=ctx.window.MPG_DEEP;
const research=JSON.parse(fs.readFileSync(path.join(root,'data/style_research.json'),'utf8'));
const expected=['swing','bebop','cool','hardbop','modal','free','spirit','orch','soulj','latinj','vocal','jpiano','fusion','ecm','newjazz'];
for(const c of expected){const r=research[c],y=D.s[c];if(!r||!y)throw Error('Missing researched style '+c);if(r.history.split(/\s+/).length<75)throw Error('History too short '+c);if(r.sound.split(/\s+/).length<55)throw Error('Sound description too short '+c);if(!Array.isArray(y.sources)||y.sources.length<3)throw Error('Missing source trail '+c);if(y.sources.some(s=>!/^https:\/\//.test(s.url)))throw Error('Invalid source URL '+c);if(y.h!==r.history||y.s!==r.sound)throw Error('Research not embedded in runtime '+c);}
const template=fs.readFileSync(path.join(root,'app/main.template.js'),'utf8');if(!template.includes('Further reading &amp; sources')||!template.includes('arr(y.sources)'))throw Error('Style source renderer missing');
const codes=Object.values(G).flatMap(g=>Object.keys(g.styles||{}));if(codes.length!==230)throw Error('Unexpected style count '+codes.length);
console.log('dev45 style research checks passed: '+expected.length+' jazz style pages expanded, sourced and rendered; '+codes.length+' styles retained.');
