const fs=require("fs");global.window={};
for(const f of ["genres.js","albums.js","keytracks.js","glossary.js"]) eval(fs.readFileSync(require("path").join(__dirname,"..","app")+"/"+f,"utf8"));
const MPG_GLOSS=window.MPG_GLOSS, MPG_EASY=window.MPG_EASY; const G=MPG_GLOSS, P=[];
for(const g in MPG_GENRES){ if(!G.genres[g]) P.push("genre "+g); for(const c in MPG_GENRES[g].styles) if(!G.styles[c]) P.push("style "+c); if(!MPG_EASY.g[g]) P.push("easy "+g); }
for(const c in G.styles) if(!Object.values(MPG_GENRES).some(x=>x.styles[c])) P.push("extra style "+c);
const seen={};G.terms.forEach(t=>{ if(seen[t[0]]) P.push("dup id "+t[0]); seen[t[0]]=1; t[2].forEach(a=>{ if(seen["a:"+a]) P.push("dup alias "+a); seen["a:"+a]=1; if(a!==a.toLowerCase()) P.push("alias case "+a); });
  if(t[4]&&!MPG_ALBUMS.find(r=>r[0]+"|"+r[1]===t[4][0])) P.push("example missing "+t[4][0]); });
console.log("terms",G.terms.length,"styles",Object.keys(G.styles).length,"problems",P);
// how often aliases hit in prompts and notes
const esc=s=>s.replace(/[.*+?^${}()|[\]\\]/g,"\\$&");
const A=[];G.terms.forEach(t=>t[2].forEach(a=>A.push([a,t[0]])));A.sort((x,y)=>y[0].length-x[0].length);
const re=new RegExp("(^|[^a-z0-9'-])("+A.map(x=>esc(x[0])).join("|")+")(?=$|[^a-z0-9-])","gi");
const hits={};let texts=0,withHit=0;
const lb=fs.readFileSync(require("path").join(__dirname,"..","app","listen_block.txt"),"utf8");
const T=MPG_ALBUMS.map(r=>r[10]).concat(MPG_ALBUMS.map(r=>r[5])).concat([...lb.matchAll(/\["([^"]+)"/g)].map(m=>m[1])).concat(MPG_EASY.all,MPG_EASY.song,...Object.values(MPG_EASY.g));
for(const t of T){ if(!t) continue; texts++; let m,any=false; re.lastIndex=0; while((m=re.exec(t))){ any=true; const k=m[2].toLowerCase(); (hits[k]=hits[k]||[]).push(t.slice(Math.max(0,m.index-30),m.index+m[0].length+25)); } if(any) withHit++; }
console.log("texts",texts,"with a term",withHit);
const ord=Object.entries(hits).sort((a,b)=>b[1].length-a[1].length);
console.log(ord.map(([k,v])=>k+":"+v.length).join("  "));
for(const k of ["bars","chops","slide","kick","scale","mode","bridge","flow","organ","delay","brass","drone","dub","verse","hook","canon","intro","harmony","texture","echo","melodic","strings","arranged"]) if(hits[k]) console.log("\n##",k,"\n  "+hits[k].slice(0,6).join("\n  "));
