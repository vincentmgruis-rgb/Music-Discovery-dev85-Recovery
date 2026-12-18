const {JSDOM}=require('jsdom'); const fs=require('fs');
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
(async()=>{
 const html=fs.readFileSync(require('path').join(__dirname,'..','app','offline-copy.txt'),'utf8'); const errs=[];
 const dom=new JSDOM(html,{runScripts:'dangerously',pretendToBeVisual:true,url:'https://example.org/',beforeParse(w){ w.addEventListener('error',e=>errs.push(e.message)); w.scrollTo=()=>{}; }});
 await sleep(300); const w=dom.window,d=w.document,P=[]; const V=w.MPG_VINCENT; const VS=new Set(V);
 const nav=async h=>{ w.location.hash=h; await sleep(30); };
 if(V.length!==53) P.push('V len '+V.length);
 const t0=Date.now(); await nav('#/foryou'); const ms=Date.now()-t0;
 const sec=d.getElementById('vince'); if(!sec) P.push('no vince section'); else {
   if(/undefined|NaN/.test(sec.innerHTML)) P.push('undef in vince');
   const lists=sec.querySelectorAll('ul.alist'); const top=lists[0].querySelectorAll('.arow');
   if(top.length!==12) P.push('top rows '+top.length);
   if(!top[0].querySelector('.at').textContent.includes('Dopamine Chamber')) P.push('order #1 '+top[0].querySelector('.at').textContent);
   const all=sec.querySelector('details ul.alist').querySelectorAll('.arow').length; if(all!==41) P.push('rest rows '+all);
   const recs=[...sec.querySelectorAll('h3')].find(h=>h.textContent==="More like Vincent's picks"); if(!recs) P.push('no vrecs'); else { const rl=recs.nextElementSibling.nextElementSibling.querySelectorAll('.arow'); if(rl.length<6) P.push('vrecs few '+rl.length); rl.forEach(r=>{ const t=r.querySelector('.at').textContent; if(V.some(k=>k.startsWith(t+'|'))) P.push('vrec is a pick '+t); }); console.log('vrecs:',[...rl].map(r=>r.querySelector('.at').textContent+' ('+r.querySelector('.why').textContent+')').join(' | ')); }
   console.log('taste:',sec.querySelector('.two .empty').textContent,'| artists:',[...sec.querySelectorAll('.two .chips a')].map(a=>a.textContent).join(', '));
 }
 // generate vince set
 sec.querySelector('[data-act="vincegen"]').click(); await sleep(40);
 const cards=[...d.querySelectorAll('#cards .card')]; if(cards.length!==10) P.push('vince cards '+cards.length);
 cards.forEach(c=>{ const t=c.querySelector('.rec strong').textContent, a=c.querySelector('.rec .by a').textContent; if(!VS.has(t+'|'+a)) P.push('non-vince card '+t); if(!c.querySelector('.vbadge')) P.push('no badge '+t); });
 if(d.querySelector('[data-show="vince"]').getAttribute('aria-pressed')!=='true') P.push('vince chip not pressed');
 // vince + genre filter
 d.querySelector('#v-generate [data-genre="hiphop"]').click(); await sleep(20);
 [...d.querySelectorAll('#cards .card')].forEach(c=>{ const t=c.querySelector('.rec strong').textContent, a=c.querySelector('.rec .by a').textContent; if(!VS.has(t+'|'+a)) P.push('vince+hh leak '+t); });
 console.log('vince hip hop cards', d.querySelectorAll('#cards .card').length, '| matches:', d.getElementById('matchCount').textContent);
 // genre page block
 await nav('#/genre/pop'); const gp=[...d.querySelectorAll('#v-genres h3')].find(h=>h.textContent==='Vincent recommends'); if(!gp) P.push('no vince on pop page'); else console.log('pop page picks', gp.nextElementSibling.querySelectorAll('.arow').length);
 // badge on search rows
 await nav('#/search/lana'); const b=d.querySelectorAll('#qres .vbadge').length; if(b<4) P.push('search badges '+b);
 console.log('foryou render ms',ms,'problems',P.length,P.slice(0,20),'errors',errs.slice(0,5));
 process.exit(0);
})();
