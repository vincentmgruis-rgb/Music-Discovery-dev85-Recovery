const fs=require('fs'),vm=require('vm'),path=require('path');
const root=path.join(__dirname,'..'),ctx={window:{}};
vm.runInNewContext(fs.readFileSync(path.join(root,'app/genres.js'),'utf8'),ctx);
vm.runInNewContext(fs.readFileSync(path.join(root,'app/deep.js'),'utf8'),ctx);
const G=ctx.MPG_GENRES||ctx.window.MPG_GENRES,D=ctx.window.MPG_DEEP;
const research=JSON.parse(fs.readFileSync(path.join(root,'data/style_research.json'),'utf8'));
const expected=["srock", "calrock", "heartland", "jazzrock", "powerpop", "altrock", "postrock", "irock", "ipop", "jangle", "shoe", "dream", "slow", "lofi", "noise", "neopsy", "revive"];
for(const c of expected){const r=research[c],y=D.s[c];if(!r||!y)throw Error('Missing researched style '+c);if(r.history.split(/\s+/).length<85)throw Error('History too short '+c);if(r.sound.split(/\s+/).length<55)throw Error('Sound description too short '+c);if(!Array.isArray(r.sources)||r.sources.length<3)throw Error('Fewer than three sources '+c);if(r.sources.some(s=>!/^https:\/\//.test(s.url)))throw Error('Non-HTTPS source '+c);if(y.h!==r.history||y.s!==r.sound)throw Error('Research not embedded '+c);if(!G.rock.styles[c]&&!G.indie.styles[c])throw Error('No catalog mapping '+c);}
const all=Object.values(G).flatMap(g=>Object.keys(g.styles||{}));if(all.length!==230)throw Error('Expected 230 styles, got '+all.length);if(Object.keys(research).length<137)throw Error('Expected at least 137 researched styles, got '+Object.keys(research).length);
console.log('dev53 regression passed: '+expected.length+' researched Rock/Indie styles retained; '+Object.keys(research).length+' total; '+all.length+' catalog styles.');
