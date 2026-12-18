// Onboarding quiz
const {JSDOM}=require('jsdom'); const fs=require('fs'); const sleep=ms=>new Promise(r=>setTimeout(r,ms));
async function boot(opts){
  opts=opts||{}; const errs=[], calls=[]; let html=fs.readFileSync(require('path').join(__dirname,'..','app','offline-copy.txt'),'utf8'); if(opts.mcp) html=html.replace('window.MPG_OFFLINE=true;','window.MPG_OFFLINE=false;');
  const dom=new JSDOM(html,{runScripts:'dangerously',pretendToBeVisual:true,url:'https://example.org/',beforeParse(w){ w.scrollTo=()=>{}; w.Element.prototype.scrollIntoView=function(){}; w.addEventListener('error',e=>errs.push(e.message));
    if(opts.ls) for(const k in opts.ls) w.localStorage.setItem(k,opts.ls[k]);
    if(opts.mcp){ const stub={callTool:async(sv,tool,input)=>{ calls.push(input.prompt);
      if(/^artists similar to Sabrina/.test(input.prompt)) return {payload:{entities:[{entity_type:'CREATOR',name:'Lorde'},{entity_type:'CREATOR',name:'Charli XCX'},{entity_type:'CREATOR',name:'Some Unknown'}]}};
      if(/espresso/i.test(input.prompt)) return {payload:{entities:[{entity_type:'MUSIC',name:'Espresso',creators:[{name:'Sabrina Carpenter'}]}]}};
      if(/bohemian rapsody/i.test(input.prompt)) return {payload:{entities:[{entity_type:'MUSIC',name:'Bohemian Rhapsody',creators:[{name:'Queen'}]}]}};
      return {payload:{entities:[]}}; }}; w.claude={use:n=>Promise.resolve(n==='mcp'?stub:null)}; }
  }});
  await sleep(450); return {dom,w:dom.window,d:dom.window.document,errs,calls};
}
(async()=>{
 const P=[]; let {w,d,errs}=await boot();
 // entry points
 if(!d.querySelector('.tab[href="#/start"]')) P.push('no Quiz tab');
 if(!d.querySelector('#tipBox a[href="#/start"]')) P.push('no tip link');
 w.location.hash='#/genres'; await sleep(30); if(!d.querySelector('#v-genres a[href="#/start"]')) P.push('no genres link');
 w.location.hash='#/foryou'; await sleep(60); if(!/New here\?/.test(d.querySelector('#v-foryou .qzcard').textContent)) P.push('foryou card');
 // form
 w.location.hash='#/start'; await sleep(40); const v=d.getElementById('v-start');
 if(v.querySelectorAll('input[data-qz="song"]').length!==3) P.push('3 inputs'); if(v.querySelectorAll('.qzs').length!==15) P.push('15 sounds');
 if(!d.getElementById('qzList') || d.querySelectorAll('#qzList option').length<3000) P.push('datalist '+(d.getElementById('qzList')||{children:[]}).children.length);
 if(/undefined|NaN/.test(v.innerHTML)) P.push('undefined in form');
 // empty submit
 d.getElementById('qzGo').click(); await sleep(10); if(!/at least one/.test(d.getElementById('qzMsg').textContent)) P.push('empty submit msg');
 // matcher unit checks through the page's own function via answers
 const set=(i,t)=>{ const inp=v.querySelector('input[data-i="'+i+'"]'); inp.value=t; inp.dispatchEvent(new w.Event('input')); };
 set(0,'Smells Like Teen Spirit by Nirvana'); set(1,'Dreams — Fleetwood Mac'); set(2,'Radiohead');
 v.querySelector('[data-act="qzmood"][data-v="energetic"]').click(); v.querySelector('[data-act="qzera"][data-v="old"]').click();
 const snd=[...v.querySelectorAll('.qzs')].find(b=>b.getAttribute('data-v')==='hardrock'); snd.click();
 if(snd.getAttribute('aria-pressed')!=='true') P.push('sound toggle');
 d.getElementById('qzGo').click(); await sleep(60);
 const heard=[...v.querySelectorAll('.qzheard li')].map(li=>li.textContent); console.log('heard:\n  '+heard.join('\n  '));
 if(!/Nevermind/.test(heard[0]||'')) P.push('teen spirit match'); if(!/Rumours/.test(heard[1]||'')) P.push('dreams match'); if(!/Radiohead \(/.test(heard[2]||'')) P.push('artist match');
 const tops=[...v.querySelectorAll('.qzres h3')].map(h=>h.textContent.replace(/^\d\s*/,'')); console.log('top:',tops.join(' / '),'| title:',v.querySelector('h2').textContent);
 if(tops.length!==3) P.push('top count'); if(!tops.includes('Rock')) P.push('rock not in top');
 v.querySelectorAll('.qzres').forEach(sec=>{ if(sec.querySelectorAll('.arow').length!==3) P.push('albums per genre'); if(sec.querySelectorAll('.qzst .scard').length<1) P.push('styles'); if(!/^Because|A close fit/.test(sec.querySelector('.qzwhy').textContent)) P.push('why'); });
 console.log('why 1:',v.querySelector('.qzres .qzwhy').textContent);
 // known albums are not recommended back
 const recs=[...v.querySelectorAll('.qzres .arow .at')].map(b=>b.textContent); if(recs.includes('Nevermind')||recs.includes('Rumours')) P.push('recommended a named album'); console.log('albums:',recs.join(', '));
 const songs=v.querySelectorAll('.toplist li'); if(songs.length<3) P.push('songs '+songs.length); console.log('songs:',[...songs].map(li=>li.querySelector('.ttl').textContent.replace('▶ ','')).join(' | '));
 if(/undefined|NaN|\[object/.test(v.innerHTML)) P.push('undefined in results');
 // saved; For You shows the genres
 const saved=JSON.parse(w.localStorage.getItem('mpg-quiz')); if(!saved||saved.top.length!==3) P.push('not saved');
 w.location.hash='#/foryou'; await sleep(60); const fyc=d.querySelector('#v-foryou .qzcard'); if(!/Your starting genres/.test(fyc.textContent)) P.push('foryou results card'); console.log('foryou chips:',[...fyc.querySelectorAll('.chip')].map(a=>a.textContent).join(', '));
 // generate a set from results
 w.location.hash='#/start'; await sleep(40); const gb=v.querySelector('.qzres [data-act="gengen"]'); const gg=gb.getAttribute('data-g'); gb.click(); await sleep(60);
 if(d.getElementById('v-generate').hidden) P.push('generate not shown'); const cg=[...d.querySelectorAll('#cards .card')].map(c=>c.querySelector('[data-act="h"]').getAttribute('data-k'));
 const byk={}; w.MPG_ALBUMS.forEach(r=>byk[r.k]=r); if(!cg.every(k=>(byk[k].genreTags||[byk[k][4]]).includes(gg))) P.push('generated set not in genre '+gg);
 // retake keeps answers
 w.location.hash='#/start/retake'; await sleep(40); if(v.querySelector('input[data-i="0"]').value!=='Smells Like Teen Spirit by Nirvana') P.push('retake prefill'); if(v.querySelector('[data-act="qzmood"][data-v="energetic"]').getAttribute('aria-pressed')!=='true') P.push('retake mood');
 // tricky inputs: short titles, title containing 'by', artist alone, nonsense
 const T=[['Stand by Me',null],['One by Metallica','One'],['Time','?'],['can',null],['Billie Jean','Billie Jean'],['the beatles','The Beatles'],['xqzzt blorp',null],['Voodoo Child','Voodoo Child (Slight Return)'],['Bjork','Björk']];
 for(const [t,want] of T){ set(0,t); set(1,''); set(2,''); d.getElementById('qzGo').click(); await sleep(40); const li=v.querySelector('.qzheard li'); console.log('  ',t,'→',li?li.textContent.replace(/^.*?→ /,''):'(none)'); if(want && want!=='?' && !(li&&li.textContent.includes(want))) P.push('match '+t); w.location.hash='#/start/retake'; await sleep(30); }
 console.log('problems so far',P,'errors',errs);
 // Spotify fallback for songs outside the collection
 const b2=await boot({mcp:true}); b2.w.location.hash='#/start'; await sleep(40); const v2=b2.d.getElementById('v-start');
 const set2=(i,t)=>{ const inp=v2.querySelector('input[data-i="'+i+'"]'); inp.value=t; inp.dispatchEvent(new b2.w.Event('input')); };
 set2(0,'Espresso'); set2(1,'bohemian rapsody'); b2.d.getElementById('qzGo').click(); await sleep(10);
 const qm=b2.d.getElementById('qzMsg'); console.log('busy msg:',qm?qm.textContent:'(results already shown)', b2.w.MPG_OFFLINE, typeof b2.w.claude); await sleep(150);
 const h2=[...v2.querySelectorAll('.qzheard li')].map(li=>li.textContent); console.log('spotify heard:\n  '+h2.join('\n  '),'\n calls:',b2.calls.join(' || '));
 if(!/artists like Sabrina Carpenter/.test(h2[0]||'')) P.push('similar-artist fallback'); if(!/Queen/.test(h2[1]||'')) P.push('spotify direct fallback');
 console.log('problems',P,'errors',errs.concat(b2.errs)); process.exit(0);
})();
