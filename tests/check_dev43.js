const fs=require('fs'),assert=require('assert'),vm=require('vm'),path=require('path');
const root=path.join(__dirname,'..');
const profiles=JSON.parse(fs.readFileSync(root+'/data/artist_profiles.json','utf8'));
const fields=['musicalDevelopment','songwriting','production','influencesAndCollaborators','careerTransitions'];
assert(profiles.length>=45,'historical artist profiles retained');
for(const p of profiles){assert(p.research,p.artist+' has deeper research');for(const f of fields)assert(typeof p.research[f]==='string'&&p.research[f].length>=180,p.artist+' '+f+' is substantive');assert(p.sources&&p.sources.length,p.artist+' retains profile sources');}
const runtime=fs.readFileSync(root+'/app/artist_profiles.js','utf8');
assert(runtime.includes('"musicalDevelopment"')&&runtime.includes('"careerTransitions"'),'runtime artist profile bundle synchronized');
const main=fs.readFileSync(root+'/app/main.template.js','utf8');
assert(main.includes('function artistResearchHtml(')&&main.includes('artistResearchHtml(a)'),'artist research renderer is wired');
assert(main.includes('id="artist-research"')&&main.includes('href="#artist-research"'),'artist research section is navigable');
const ctx={window:{}};vm.runInNewContext(fs.readFileSync(root+'/app/genres.js','utf8'),ctx);ctx.window.MPG_GENRES=ctx.MPG_GENRES;
vm.runInNewContext(fs.readFileSync(root+'/app/deep.js','utf8'),ctx);
const D=ctx.window.MPG_DEEP,G=ctx.window.MPG_GENRES;
assert.strictEqual(Object.keys(G).length,15,'all primary genres retained');
const styleCount=Object.values(G).reduce((n,g)=>n+Object.keys(g.styles).length,0);
assert.strictEqual(styleCount,230,'all 230 styles retained');
for(const g of Object.keys(G)){assert(D.g[g].sceneContext&&D.g[g].listeningDetail,g+' genre history and sound enrichment');for(const c of Object.keys(G[g].styles)){assert(D.s[c].sceneContext&&D.s[c].listeningDetail,c+' style history and sound enrichment');}}
assert(main.includes('x.sceneContext')&&main.includes('y.sceneContext'),'genre and style renderers display enriched context');
assert(fs.readFileSync(root+'/scripts/build_deep.js','utf8').includes('not proof that every artist directly influenced'),'lineage caveat retained in generator');
console.log('dev.43 checks passed: 45 artist research profiles, 15 enriched genres, 230 enriched styles; runtime data synchronized.');
