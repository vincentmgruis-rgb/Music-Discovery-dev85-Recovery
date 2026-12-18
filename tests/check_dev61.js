const fs=require('fs'),vm=require('vm'),path=require('path');
const root=path.join(__dirname,'..'),ctx={window:{}};
vm.runInNewContext(fs.readFileSync(path.join(root,'app/genres.js'),'utf8'),ctx);
vm.runInNewContext(fs.readFileSync(path.join(root,'app/deep.js'),'utf8'),ctx);
const G=ctx.MPG_GENRES||ctx.window.MPG_GENRES,D=ctx.window.MPG_DEEP;
const research=JSON.parse(fs.readFileSync(path.join(root,'data/style_research.json'),'utf8'));
const expected=['afro','wafrica','desert','ethio','bossa','mpb','salsa','latfolk','tango','reggaeton','reggae','flamenco','euro','celtic','mena','southasia','asia'];
for(const c of expected){
 const r=research[c],y=D.s[c];
 if(!r||!y)throw Error('Missing researched Global style '+c);
 if(r.history.split(/\s+/).length<100)throw Error('History too short '+c);
 if(r.sound.split(/\s+/).length<65)throw Error('Sound too short '+c);
 if(!r.research_note||r.research_note.length<100)throw Error('Missing research note '+c);
 if(!Array.isArray(r.sources)||r.sources.length<3)throw Error('Fewer than three sources '+c);
 if(r.sources.some(s=>!s.url.startsWith('https://')))throw Error('Non-HTTPS source '+c);
 if(y.h!==r.history||y.s!==r.sound)throw Error('Research not embedded '+c);
 if(!G.global.styles[c])throw Error('No Global taxonomy mapping '+c);
 if(!r.history.includes('\n\n'))throw Error('History needs multiple paragraphs '+c);
}
const all=Object.values(G).flatMap(g=>Object.keys(g.styles||{}));
if(all.length!==230)throw Error('Expected 230 styles, got '+all.length);
if(Object.keys(research).length!==230)throw Error('Expected complete 230/230 research coverage, got '+Object.keys(research).length);
console.log('dev61 passed: '+expected.length+' researched Global styles; '+Object.keys(research).length+'/230 total; '+all.length+' catalog styles.');
