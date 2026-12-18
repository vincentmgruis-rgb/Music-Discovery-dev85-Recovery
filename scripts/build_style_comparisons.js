const fs=require('fs'),path=require('path'),vm=require('vm');
const root=path.join(__dirname,'..'),app=path.join(root,'app');
const ctx={window:{}};
vm.runInNewContext(fs.readFileSync(path.join(app,'genres.js'),'utf8'),ctx);
ctx.window.MPG_GENRES=ctx.MPG_GENRES;
vm.runInNewContext(fs.readFileSync(path.join(app,'deep.js'),'utf8'),ctx);
const G=ctx.MPG_GENRES,D=ctx.window.MPG_DEEP;
const comparisons={};
for(const g of Object.keys(G)){
 const codes=Object.keys(G[g].styles||{});
 for(const c of codes){
  const y=D.s[c],meta=G[g].styles[c],linked=[].concat(y.from||[],y.to||[]).filter(z=>codes.includes(z)&&z!==c);
  const ranked=codes.filter(z=>z!==c).map((z,i)=>{const o=G[g].styles[z],overlap=(meta.a||[]).filter(a=>(o.a||[]).includes(a)).length,lineage=linked.includes(z)?1:0;return {code:z,score:lineage*100+overlap*10+(codes.length-i)/1000};}).sort((a,b)=>b.score-a.score);
  const chosen=[];ranked.forEach(z=>{if(chosen.length<3&&!chosen.includes(z.code))chosen.push(z.code);});
  comparisons[c]=chosen.map(z=>{const o=G[g].styles[z],trim=t=>String(t||'').replace(/\s+/g,' ').trim().replace(/[.!?]+$/,'').slice(0,230);const relation=linked.includes(z)?'This pair is connected by the page’s editorial lineage map.':(meta.a||[]).some(a=>(o.a||[]).includes(a))?'The taxonomy lists at least one artist in both representative groups; that overlap does not make the styles identical.':'These are neighboring styles within the same broad genre family.';return {code:z,relation,contrast:trim(meta.d)+' By contrast, '+trim(o.d)+'.',prompt:'Compare the rhythmic foundation, arrangement, vocal approach and production choices in examples from both pages. Treat the distinction as a listening guide rather than a hard boundary.'};});
 }
}
const all=Object.values(comparisons).flat();
if(Object.keys(comparisons).length!==230||Object.values(comparisons).some(x=>!x.length))throw Error('Style comparison coverage incomplete');
const out='// Generated explicit comparison prompts for all style pages.\n(function(){var D=window.MPG_DEEP||{s:{}};var C='+JSON.stringify(comparisons)+';Object.keys(C).forEach(function(k){if(D.s[k])D.s[k].comparisons=C[k];});})();\n';
fs.writeFileSync(path.join(app,'style_comparisons.js'),out);
console.log('Built style comparisons for '+Object.keys(comparisons).length+' styles ('+Object.values(comparisons).reduce((n,x)=>n+x.length,0)+' comparison links).');
