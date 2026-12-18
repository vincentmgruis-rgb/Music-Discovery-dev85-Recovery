// Concatenate deep/*.js into deep.js and validate coverage and links
const fs=require("fs");const dir=require("path").join(__dirname,"..","app")+"/";global.window={};
eval(fs.readFileSync(dir+"genres.js","utf8"));const G=(typeof MPG_GENRES!=="undefined")?MPG_GENRES:window.MPG_GENRES;
const order=Object.keys(G);let body="";
for(const g of order){ const f=dir+"deep/"+g+".js"; if(!fs.existsSync(f)){ console.log("MISSING FILE",g); continue; } body+="// "+G[g].name+"\n"+fs.readFileSync(f,"utf8").trim()+"\n"; }
let out="// In-depth genre and style pages: history, sound, what to listen for, peak years, key places, roots and branches.\n// D.g[genre] = {h:[paragraphs], s:sound, k:[[label,text]], t:[[year,event]], tips:[...]}\n// D.s[style] = {h:history, s:sound, l:[listen for], era, where, from:[style codes], to:[style codes]}\nwindow.MPG_DEEP=(function(){var D={g:{},s:{}};\n"+body+"return D;})();\n";
out=out.replace("return D;})();", `
const G=window.MPG_GENRES||{}; const clean=x=>String(x||'').replace(/\\s+/g,' ').trim();
for(const c of Object.keys(D.s)){const y=D.s[c],owner=Object.keys(G).find(g=>G[g].styles&&G[g].styles[c]),meta=owner&&G[owner].styles[c]||{};const names=xs=>(xs||[]).map(z=>{for(const g of Object.keys(G))if(G[g].styles&&G[g].styles[z])return G[g].styles[z].n;return z;});const roots=names(y.from),branches=names(y.to),artists=(meta.a||[]).slice(0,5),cues=(y.l||[]).slice(0,3);y.sceneContext='Scene and lineage: this style is associated with '+clean(y.where||'multiple local scenes')+' and the period '+clean(y.era||'shown in its historical overview')+'. Representative listening points include '+(artists.length?artists.join(', '):'the artists listed on this page')+'. The guide maps '+(roots.length?'related roots such as '+roots.join(', '):'no single agreed root')+' and '+(branches.length?'later or adjacent developments such as '+branches.join(', '):'a range of neighboring approaches')+'. These are historical and stylistic routes for comparison, not proof that every artist directly influenced every later style; scenes overlap and boundaries are porous.';y.listeningDetail='Focused listening: begin with '+(cues[0]||'the rhythmic and textural character')+'. Then isolate '+(cues[1]||'the arrangement and instrumental roles')+' and '+(cues[2]||'the production and vocal approach')+'. Ask whether the track creates its identity mainly through groove, riff, melody, vocal delivery, studio texture or their interaction. Compare two representative artists rather than assuming the style has one fixed sound; the same label can cover different regional scenes and production eras.';}
for(const g of Object.keys(D.g)){const x=D.g[g],meta=G[g]||{},styles=Object.values(meta.styles||{}),sample=styles.slice(0,8).map(z=>z.n),traits=(x.k||[]).slice(0,4).map(z=>z[0]);x.sceneContext='Scenes and branches: '+(meta.name||g)+' is best approached as a family of related practices rather than a single uniform sound. Its page connects substyles including '+sample.join(', ')+(styles.length>sample.length?', among others':'')+'. These branches developed at different times and places; the taxonomy is a navigation aid, not a rigid historical ladder. Follow the individual style pages to compare local settings, representative artists and musical differences.';x.listeningDetail='A closer listening pass: pay attention to '+(traits.length?traits.join(', ').toLowerCase():'rhythm, instrumentation, arrangement and production')+'. Compare a foundational recording with a later example and notice which features remain recognizable and which change with technology, audience, region or neighboring genres. No single instrument or production trick defines every branch; the interaction among musical choices and historical setting is more revealing.';}
return D;})();`);
eval(out); const D=window.MPG_DEEP, P=[]; let words=0;
const styleResearch=JSON.parse(fs.readFileSync(require("path").join(__dirname,"..","data","style_research.json"),"utf8"));
for(const code of Object.keys(styleResearch)){if(!D.s[code]) throw Error("Style research references missing style: "+code);D.s[code].h=styleResearch[code].history;D.s[code].s=styleResearch[code].sound;D.s[code].sources=styleResearch[code].sources;}
out += "\n(function(){var R="+JSON.stringify(styleResearch)+";Object.keys(R).forEach(function(c){if(window.MPG_DEEP.s[c]){window.MPG_DEEP.s[c].h=R[c].history;window.MPG_DEEP.s[c].s=R[c].sound;window.MPG_DEEP.s[c].sources=R[c].sources;}});})();\n";
fs.writeFileSync(dir+"deep.js",out);
// Derived page expansions use the project's own era/place/lineage/representative-artist metadata.
// The wording explicitly labels lineage as an editorial map, not proof of direct influence.
const escText=x=>String(x||'').replace(/\s+/g,' ').trim();
for(const c of Object.keys(D.s)){
  const y=D.s[c], owner=order.find(g=>G[g].styles[c]), meta=G[owner].styles[c];
  const roots=(y.from||[]).filter(z=>G[owner].styles[z]||order.some(g=>G[g].styles[z])).map(z=>{for(const g of order)if(G[g].styles[z])return G[g].styles[z].n;return z;});
  const branches=(y.to||[]).map(z=>{for(const g of order)if(G[g].styles[z])return G[g].styles[z].n;return z;});
  const artists=(meta.a||[]).slice(0,5);
  y.sceneContext='Scene and lineage: this style is associated in this guide with '+escText(y.where||'multiple local scenes')+' and the period '+escText(y.era||'shown in its historical overview')+'. The representative listening points include '+(artists.length?artists.join(', '):'the artists listed on this page')+'. The guide maps '+(roots.length?'related roots such as '+roots.join(', '):'no single agreed root')+' and '+(branches.length?'later or adjacent developments such as '+branches.join(', '):'a range of neighboring approaches')+'. These are useful historical and stylistic routes for comparison, not a claim that every artist directly influenced every later style; scenes overlap, and the boundaries are porous.';
  const cues=(y.l||[]).slice(0,3);
  y.listeningDetail='Focused listening: begin with '+(cues[0]||'the rhythmic and textural character')+'. Then isolate '+(cues[1]||'the arrangement and instrumental roles')+' and '+(cues[2]||'the production and vocal approach')+'. On a second listen, ask whether the track creates its identity mainly through groove, riff, melody, vocal delivery, studio texture or the way these elements interact. Compare two representative artists rather than assuming the style has one fixed sound; the same label can cover different regional scenes and production eras.';
}
const codes=new Set(); for(const g of order) for(const c in G[g].styles) codes.add(c);
const wc=s=>String(s).split(/\s+/).filter(Boolean).length;
for(const g of order){ const x=D.g[g]; if(!x){P.push("no genre "+g);continue;}
  if(!Array.isArray(x.h)||x.h.length<3) P.push("genre history "+g); if(!x.s) P.push("genre sound "+g); if(!x.k||x.k.length<5) P.push("genre traits "+g); if(!x.t||x.t.length<6) P.push("genre timeline "+g); if(!x.tips||x.tips.length<3) P.push("tips "+g);
  words+=wc(x.h.join(" "))+wc(x.s)+wc(x.k.map(k=>k.join(" ")).join(" "))+wc(x.t.map(t=>t.join(" ")).join(" "))+wc(x.tips.join(" "));
  for(const c in G[g].styles){ const y=D.s[c]; if(!y){P.push("no style "+c);continue;}
    for(const f of ["h","s","era","where"]) if(!y[f]) P.push(c+" missing "+f);
    if(!Array.isArray(y.l)||y.l.length<3) P.push(c+" listen");
    for(const f of ["from","to"]) (y[f]||[]).forEach(z=>{ if(!codes.has(z)) P.push(c+" "+f+" bad code "+z); if(z===c) P.push(c+" self-link"); });
    words+=wc(y.h)+wc(y.s)+wc(y.l.join(" "))+wc(y.era)+wc(y.where); } }
for(const c in D.s) if(!codes.has(c)) P.push("extra style "+c);
console.log("genres",Object.keys(D.g).length,"styles",Object.keys(D.s).length,"words",words,"bytes",out.length,"problems",P);
