// Glossary + beginner prompts
const {JSDOM}=require('jsdom'); const fs=require('fs'); const sleep=ms=>new Promise(r=>setTimeout(r,ms));
async function boot(ls){
  const errs=[]; const dom=new JSDOM(fs.readFileSync(require('path').join(__dirname,'..','app','offline-copy.txt'),'utf8'),{runScripts:'dangerously',pretendToBeVisual:true,url:'https://example.org/',beforeParse(w){ w.scrollTo=()=>{}; w.Element.prototype.scrollIntoView=function(){}; w.addEventListener('error',e=>errs.push(e.message)); if(ls) for(const k in ls) w.localStorage.setItem(k,ls[k]); }});
  await sleep(450); return {dom,w:dom.window,d:dom.window.document,errs};
}
(async()=>{
 const P=[]; let {w,d,errs}=await boot();
 const EZ=w.MPG_EASY, G=w.MPG_GLOSS, ALL=new Set([].concat(EZ.all,...Object.values(EZ.g)));
 if(d.querySelectorAll('#cards .card .rel').length!==10 || /<\/textarea>from /.test(d.getElementById('cards').innerHTML)) P.push('related-albums block missing on cards');
 const tip=d.getElementById('tipBox'); if(tip.hidden) P.push('tip hidden on first visit');
 // a .gl in the standard cards
 const g1=d.querySelector('#cards .gl'); if(!g1) P.push('no gl in cards'); else {
   g1.click(); await sleep(10); const box=g1.closest('p,li,div').nextElementSibling;
   if(!box||!box.classList.contains('gldef')) P.push('no gldef'); else { console.log('def:',box.textContent.slice(0,140)); if(g1.getAttribute('aria-expanded')!=='true') P.push('aria'); if(box.id!==g1.getAttribute('aria-controls')) P.push('aria-controls');
     box.querySelector('[data-act="glx"]').click(); await sleep(10); if(d.getElementById(box.id)) P.push('glx did not close'); if(g1.getAttribute('aria-expanded')!=='false') P.push('aria after close'); }
   g1.click(); await sleep(5); g1.click(); await sleep(5); if(g1.closest('p,li,div').nextElementSibling && g1.closest('p,li,div').nextElementSibling.classList.contains('gldef')) P.push('toggle off failed');
 }
 // turn on beginner mode from the tip
 d.querySelector('[data-act="tipeasy"]').click(); await sleep(20);
 if(!tip.hidden) P.push('tip stays'); if(w.localStorage.getItem('mpg-pmode')!=='easy') P.push('pmode not stored');
 if(d.querySelector('[data-pmode="easy"]').getAttribute('aria-pressed')!=='true') P.push('easy chip not pressed');
 let cards=[...d.querySelectorAll('#cards .card')];
 const prompts=cards.map(c=>c.querySelector('.prompt').textContent);
 if(new Set(prompts).size!==10) P.push('dup easy prompts '+new Set(prompts).size);
 prompts.forEach(t=>{ if(!ALL.has(t)) P.push('not an easy prompt: '+t); });
 cards.forEach(c=>{ if(!/^Beginner prompt/.test(c.querySelector('.tag').textContent)) P.push('tag'); if(!c.querySelector('details.deeper')) P.push('no deeper'); });
 console.log('easy card:',prompts[0],'| deeper:',cards[0].querySelector('details.deeper p').textContent.slice(0,90));
 // genre-matched: card prompt belongs to the album's genre pool or the general pool
 // set text
 let copied=''; w.navigator.clipboard={writeText:t=>{copied=t;return Promise.resolve();}};
 // album sheet in easy mode
 const k=cards[0].querySelector('[data-act="h"]').getAttribute('data-k'); const btn=d.createElement('button'); btn.setAttribute('data-act','open'); btn.setAttribute('data-k',k); d.body.appendChild(btn); btn.click(); await sleep(30);
 const sh=d.getElementById('sheetBody'); const ap=sh.querySelector('.ap'); if(!ap||!/^Try this:/.test(ap.textContent)) P.push('sheet try this: '+(ap&&ap.textContent)); if(!sh.querySelector('details.deeper')) P.push('sheet no deeper');
 sh.querySelector('[data-act="close"]').click(); await sleep(10);
 // songs page
 w.location.hash='#/songs'; await sleep(60); const v=d.getElementById('v-songs');
 const sp=[...v.querySelectorAll('ol.songs .sprompt')].map(p=>p.textContent); sp.forEach(t=>{ if(!EZ.song.includes(t)) P.push('song prompt not easy: '+t); });
 if(new Set(sp).size!==sp.length) P.push('dup song prompts');
 if(v.querySelector('[data-act="spm"][data-v="easy"]').getAttribute('aria-pressed')!=='true') P.push('songs easy chip');
 v.querySelector('[data-act="spm"][data-v="std"]').click(); await sleep(20);
 const sp2=[...v.querySelectorAll('ol.songs .sprompt')].map(p=>p.textContent); if(sp2.some(t=>EZ.song.includes(t))) P.push('std still easy');
 if(w.localStorage.getItem('mpg-pmode')!=='album') P.push('std did not store album: '+w.localStorage.getItem('mpg-pmode'));
 if(/^Beginner/.test(d.querySelector('#cards .card .tag').textContent)) P.push('cards not re-rendered after songs toggle');
 v.querySelector('[data-act="spm"][data-v="easy"]').click(); await sleep(20);
 // glossary page
 w.location.hash='#/glossary'; await sleep(60); const gv=d.getElementById('v-glossary');
 const n=gv.querySelectorAll('.gli').length, want=G.terms.length+15+230; if(n!==want) P.push('gli '+n+' want '+want);
 console.log('glossary info:',d.getElementById('glinfo').textContent);
 const q=d.getElementById('glq'); q.value='reverb'; q.dispatchEvent(new w.Event('input')); await sleep(10);
 const vis=[...gv.querySelectorAll('.gli:not([hidden])')].map(x=>x.querySelector('dt').textContent); console.log('reverb ->',vis.join(', '),'|',d.getElementById('glinfo').textContent);
 if(!vis.includes('Reverb')) P.push('search reverb');
 q.value='boom bap'; q.dispatchEvent(new w.Event('input')); await sleep(10); const vis2=[...gv.querySelectorAll('.gli:not([hidden])')].map(x=>x.querySelector('dt').textContent); console.log('boom bap ->',vis2.join(', '));
 if(!vis2.includes('Boom Bap')) P.push('search boom bap');
 q.value='zzzz'; q.dispatchEvent(new w.Event('input')); await sleep(10); if(gv.querySelectorAll('.gli:not([hidden])').length) P.push('zzzz'); if(!gv.querySelector('#gl-words').hidden) P.push('empty section shown');
 // hear-it button opens album
 q.value=''; q.dispatchEvent(new w.Event('input')); await sleep(10);
 const hear=gv.querySelector('#g-reverb .hear [data-act="open"]'); hear.click(); await sleep(30); if(!d.getElementById('sheet').open) P.push('hear it did not open'); else console.log('hear it opened:',d.querySelector('#sheetBody strong').textContent);
 d.querySelector('#sheetBody [data-act="close"]').click(); await sleep(10);
 // focus route
 w.location.hash='#/glossary/shoe'; await sleep(60); if(!d.querySelector('#g-style-shoe.hit')) P.push('focus style');
 w.location.hash='#/glossary/sample'; await sleep(60); if(!d.querySelector('#g-sample.hit')) P.push('focus term');
 // examples all resolve
 const missingEx=G.terms.filter(t=>t[4]).filter(t=>!gv.querySelector('#g-'+t[0]+' .hear')); if(missingEx.length) P.push('examples not resolved '+missingEx.map(t=>t[0]));
 // genre + style pages
 w.location.hash='#/genre/metal'; await sleep(60); const gp=d.getElementById('v-genres'); if(!gp.querySelector('.plain')) P.push('genre plain'); console.log('metal plain:',gp.querySelector('.plain').textContent);
 const sc=gp.querySelector('.scard span').textContent; if(sc!==G.styles.heavy) P.push('scard not plain in easy mode: '+sc);
 w.location.hash='#/genre/indie/shoe'; await sleep(60); if(!gp.querySelector('.plain')||!/walls of blurry/.test(gp.querySelector('.plain').textContent)) P.push('style plain');
 const sl=d.querySelector('#cards .meta a[title]'); if(!sl||!sl.getAttribute('title')) P.push('style link title');
 // capitalized title words are not glossified mid-sentence
 if(/Under the <button/.test(d.body.innerHTML)) P.push('Under the Bridge glossified');
 if(/undefined|NaN/.test(d.getElementById('v-glossary').innerHTML)) P.push('undefined in glossary');
 // reload keeps easy and no tip
 const b2=await boot({'mpg-pmode':'easy','mpg-tip1':'1'}); if(!b2.d.getElementById('tipBox').hidden) P.push('tip after dismiss'); if(!/^Beginner/.test(b2.d.querySelector('#cards .card .tag').textContent)) P.push('easy not restored');
 console.log('problems',P,'errors',errs.concat(b2.errs));
 process.exit(0);
})();
