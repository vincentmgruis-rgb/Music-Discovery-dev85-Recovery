const {JSDOM}=require('jsdom'); const fs=require('fs');
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
(async()=>{
 const html=fs.readFileSync(require('path').join(__dirname,'..','app','offline-copy.txt'),'utf8');
 const errs=[];
 const dom=new JSDOM(html,{runScripts:'dangerously',pretendToBeVisual:true,url:'https://example.org/',beforeParse(w){ w.addEventListener('error',e=>errs.push(e.message)); }});
 await sleep(300);
 const w=dom.window,d=w.document,probs=[];
 const R=w.MPG_ALBUMS, G=w.MPG_GENRES;
 const byTitle={}; R.forEach(r=>byTitle[r[0]+'|'+r[1]]=r);
 const cards=()=>[...d.querySelectorAll('#cards .card')];
 const recOf=c=>byTitle[c.querySelector('.rec strong').textContent+'|'+c.querySelector('.rec .by').textContent.replace(/ · \d{4}$/,'')];
 const click=sel=>{const b=d.querySelector(sel); if(!b) throw new Error('missing '+sel); b.click();};
 const nav=async h=>{ w.location.hash=h; await sleep(30); };
 const era=y=>y<1960?'pre60':String(Math.floor(y/10)*10);
 // first set: album prompts
 if(cards().length!==10) probs.push('first set '+cards().length);
 cards().forEach((c,i)=>{ const r=recOf(c); if(!r) probs.push('no rec '+i); else if(c.querySelector('.prompt').textContent!==r[10]) probs.push('album prompt not shown '+i);
   if(!c.querySelector('.stars')) probs.push('no stars '+i); if(/undefined|NaN/.test(c.innerHTML)) probs.push('undefined in card '+i); });
 if(d.querySelectorAll('#genreRow [data-genre]').length!==16) probs.push('genre chips');
 // style filter
 click('#v-generate [data-genre="hiphop"]'); if(d.getElementById('styleRow').hidden) probs.push('style row hidden');
 const sc=d.querySelectorAll('#styleChips [data-style]').length; if(sc!==Object.keys(G.hiphop.styles).length+1) probs.push('style chips '+sc);
 click('#styleChips [data-style="wc90"]');
 cards().forEach(c=>{ const r=recOf(c); if(!r[9].split(' ').includes('wc90')) probs.push('wc90 leak '+r[0]); });
 click('#v-generate [data-era="1990"]'); cards().forEach(c=>{ const r=recOf(c); if(!(r[9].includes('wc90')&&era(r[2])==='1990')) probs.push('wc90+90s leak '+r[0]); });
 const n90=R.filter(r=>r[9].split(' ').includes('wc90')&&era(r[2])==='1990').length;
 if(!d.getElementById('matchCount').textContent.startsWith(String(n90))) probs.push('count wc90 '+d.getElementById('matchCount').textContent+' vs '+n90);
 click('#v-generate [data-genre="any"]'); if(!d.getElementById('styleRow').hidden) probs.push('style row should hide');
 click('#v-generate [data-era="any"]');
 // filter sweep incl. styles (v1.2.1+ multi-select: clear with "Any" first; genre matches primary or crossover genres; genre/style never relax)
 let runs=0;
 const tagsOf=r=>(r.genreTags||[r[4]]);
 for(const g of Object.keys(G)) for(const s of ['any'].concat(Object.keys(G[g].styles))) for(const dp of ['any','canon','deep']){
   if(Math.random()>0.25) continue;
   click('#v-generate [data-genre="any"]'); click(`#v-generate [data-genre="${g}"]`); if(s!=='any') click(`#styleChips [data-style="${s}"]`); click(`#v-generate [data-depth="${dp}"]`);
   runs++;
   const cs=cards(), recs=cs.map(recOf);
   const gsOk=r=>tagsOf(r).includes(g)&&(s==='any'||r[9].split(' ').includes(s));
   const ok=r=>gsOk(r)&&(dp==='any'||(dp==='canon')===(r[7]===1));
   const strict=R.filter(gsOk).length, exact=R.filter(ok).length, note=d.getElementById('notice').textContent;
   if(cs.length!==Math.min(10,strict)||recs.some(x=>!x)){probs.push('cards '+cs.length+' want '+Math.min(10,strict)+' '+[g,s,dp]);continue;}
   if(new Set(recs).size!==cs.length) probs.push('dupe '+[g,s,dp]);
   if(!recs.every(gsOk)) probs.push('genre/style leak '+[g,s,dp]);
   if(exact>=10){ if(!recs.every(ok)) probs.push('leak '+[g,s,dp]); if(note) probs.push('notice not needed '+[g,s,dp]); }
   else { if(!note) probs.push('no notice '+[g,s,dp]); if(recs.filter(ok).length!==Math.min(exact,cs.length)) probs.push('exact unused '+[g,s,dp]); }
 }
 // multi-select: two genres = either; genre + two styles = genre AND (either style)
 click('#v-generate [data-genre="any"]'); click('#v-generate [data-depth="any"]');
 click('#v-generate [data-genre="jazz"]'); click('#v-generate [data-genre="classical"]');
 if(!cards().every(c=>{const t=tagsOf(recOf(c)); return t.includes('jazz')||t.includes('classical');})) probs.push('two-genre OR leak');
 if(d.querySelectorAll('#styleChips [data-style]').length!==Object.keys(G.jazz.styles).length+Object.keys(G.classical.styles).length+1) probs.push('two-genre style chips');
 click('#styleChips [data-style="modal"]'); click('#styleChips [data-style="baroque"]');
 if(!cards().every(c=>{const r=recOf(c),st=r[9].split(' '); return st.includes('modal')||st.includes('baroque');})) probs.push('two-style OR leak');
 const nMB=R.filter(r=>(tagsOf(r).includes('jazz')||tagsOf(r).includes('classical'))&&(r[9].split(' ').includes('modal')||r[9].split(' ').includes('baroque'))).length;
 if(!d.getElementById('matchCount').textContent.startsWith(String(nMB))) probs.push('multi count '+d.getElementById('matchCount').textContent+' vs '+nMB);
 console.log('sweep runs',runs);
 click('#v-generate [data-genre="any"]'); click('#v-generate [data-depth="any"]');
 // general prompts mode
 click('#v-generate [data-pmode="general"]'); if(cards().some(c=>{const r=recOf(c); return c.querySelector('.prompt').textContent===r[10];})) probs.push('general mode shows album prompts');
 if(!cards()[0].querySelector('.ap')) probs.push('general mode lacks album prompt box');
 click('#v-generate [data-pmode="album"]');
 // ratings
 const c0=cards()[0], r0=recOf(c0), k0=c0.querySelector('.stars').getAttribute('data-k');
 c0.querySelectorAll('.star')[3].dispatchEvent(new w.MouseEvent('click',{bubbles:true,clientX:0}));
 let st=JSON.parse(w.localStorage.getItem('mpg-marks'));
 if(!st[k0]||st[k0].r!==4||!st[k0].h) probs.push('rating click '+JSON.stringify(st[k0]));
 const lg=JSON.parse(w.localStorage.getItem('mpg-log')||'{}'); if(Object.keys(lg).length!==1) probs.push('auto-log '+Object.keys(lg).length);
 const stars=c0.querySelector('.stars'); stars.focus(); stars.dispatchEvent(new w.KeyboardEvent('keydown',{key:'ArrowRight',bubbles:true}));
 st=JSON.parse(w.localStorage.getItem('mpg-marks')); if(st[k0].r!==4.5) probs.push('arrow rating '+st[k0].r);
 if(stars.getAttribute('aria-valuenow')!=='4.5') probs.push('aria-valuenow '+stars.getAttribute('aria-valuenow'));
 const sf=[...stars.querySelectorAll('.sf')].map(x=>x.style.width).join(','); if(sf!=='100%,100%,100%,100%,50%') probs.push('star paint '+sf);
 c0.querySelector('[data-act="h"]').click(); st=JSON.parse(w.localStorage.getItem('mpg-marks')); if(st[k0]) probs.push('unheard should clear rating '+JSON.stringify(st[k0]));
 // love a handful + rate some
 const loves=['Illmatic|Nas','Kind of Blue|Miles Davis','Loveless|My Bloody Valentine','The Low End Theory|A Tribe Called Quest','Blue|Joni Mitchell','Mezzanine|Massive Attack'];
 for(const t of loves){ const r=byTitle[t]; if(!r){probs.push('missing '+t);continue;} await nav('#/search/'+encodeURIComponent(r[0])); const b=[...d.querySelectorAll('#qres .at')].find(x=>x.textContent===r[0]); if(!b){probs.push('search miss '+t);continue;} b.click(); d.querySelector('#sheetBody [data-act="l"]').click(); d.querySelector('#sheetBody [data-act="close"]').click(); }
 st=JSON.parse(w.localStorage.getItem('mpg-marks')); if(Object.values(st).filter(m=>m.l).length!==6) probs.push('loves '+Object.values(st).filter(m=>m.l).length);
 // views
 await nav('#/foryou');
 const recRows=d.querySelectorAll('#fyList .arow').length; if(recRows<10) probs.push('few recs '+recRows);
 if(!/Because you loved/.test(d.getElementById('fyList').textContent)) probs.push('no because');
 if(!/center of gravity/.test(d.getElementById('taste').textContent)) probs.push('taste text');
 if(!d.querySelectorAll('#blind .arow').length) probs.push('no blind spots');
 const recTitles=[...d.querySelectorAll('#fyList .at')].map(x=>x.textContent);
 if(recTitles.some(t=>loves.some(l=>l.startsWith(t+'|')))) probs.push('recs include loved');
 click('[data-fyg="jazz"]'); const jz=[...d.querySelectorAll('#fyList .at')]; if(!jz.length) probs.push('no jazz recs');
 await nav('#/genres'); if(d.querySelectorAll('#v-genres .gcard').length!==15) probs.push('genre cards');
 for(const g of Object.keys(G)){
   await nav('#/genre/'+g); const t=d.getElementById('v-genres').textContent;
   if(!t.includes(G[g].name)||!t.includes('Start here')||!t.includes('Essential artists')) probs.push('genre page '+g);
   const starts=[...d.querySelectorAll('#v-genres .page')].find(x=>{const h=x.querySelector('h3');return h&&h.textContent==='Start here';}).querySelector('ul.alist').querySelectorAll('.arow').length; if(starts!==G[g].start.length) probs.push('start rows '+g+' '+starts);
   if(d.querySelectorAll('#v-genres .scard').length!==Object.keys(G[g].styles).length) probs.push('style cards '+g);
   if(/undefined|NaN/.test(d.getElementById('v-genres').innerHTML)) probs.push('undefined genre '+g);
   for(const s of Object.keys(G[g].styles)){
     await nav('#/genre/'+g+'/'+s); const n=d.querySelectorAll('#v-genres .alist .arow').length, want=R.filter(r=>r[9].split(' ').includes(s)).length;
     if(n!==want) probs.push('style rows '+s+' '+n+'/'+want);
     if(/undefined|NaN/.test(d.getElementById('v-genres').innerHTML)) probs.push('undefined style '+s);
   }
 }
 await nav('#/genre/hiphop/wc90'); click('[data-act="stylegen"]'); await sleep(30);
 if(w.location.hash!=='#/'||d.getElementById('v-generate').hidden) probs.push('stylegen nav');
 cards().forEach(c=>{ if(!recOf(c)[9].includes('wc90')) probs.push('stylegen leak'); });
 click('#v-generate [data-genre="any"]');
 await nav('#/search/coltrane'); const sh=d.querySelectorAll('#qres .arow').length; if(sh<5) probs.push('search coltrane '+sh);
 await nav('#/search/'+encodeURIComponent('bjork')); if(!d.getElementById('qres').textContent.includes('Homogenic')) probs.push('accent search');
 await nav('#/search/shoegaze'); if(!d.querySelector('#qres a[href="#/genre/indie/shoe"]')) probs.push('style search');
 await nav('#/artist/Nas'); const at=d.getElementById('v-artist').textContent; if(!at.includes('Illmatic')||!at.includes('Similar artists')) probs.push('artist page');
 await nav('#/artist/'+encodeURIComponent('Freddie Gibbs')); const fg=d.getElementById('v-artist').textContent; if(!fg.includes('Also appears on')||!fg.includes('Alfredo')) probs.push('also appears '+fg.slice(0,200));
 await nav('#/artist/'+encodeURIComponent('Earth, Wind & Fire')); if(d.getElementById('v-artist').textContent.includes('In this credit')) probs.push('EWF split');
 // log
 await nav('#/log'); const L0=d.querySelectorAll('#v-log .lrow').length;
 const lq=d.getElementById('lq'); lq.value='aja steely'; lq.dispatchEvent(new w.Event('input',{bubbles:true}));
 d.querySelector('#lqres [data-act="log"]').click(); await sleep(300);
 const L1=d.querySelectorAll('#v-log .lrow').length; if(L1!==L0+1) probs.push('log add '+L0+'->'+L1);
 const di=d.querySelector('#v-log input[type="date"]'); di.value='2026-03-05'; di.dispatchEvent(new w.Event('change',{bubbles:true})); await sleep(300);
 const lgs=Object.values(JSON.parse(w.localStorage.getItem('mpg-log'))); if(!lgs.some(e=>e.m==='2026-03')) probs.push('date move '+JSON.stringify(lgs));
 d.querySelector('#v-log [data-act="unlog"]').click(); await sleep(300); if(d.querySelectorAll('#v-log .lrow').length!==L1-1) probs.push('log remove');
 // stats
 await nav('#/stats'); const sx=d.getElementById('v-stats'); if(/undefined|NaN|Infinity/.test(sx.innerHTML)) probs.push('stats NaN');
 if(sx.querySelectorAll('table.st tbody tr').length<15+8) probs.push('stats tables');
 if(!/Loved/.test(sx.textContent)) probs.push('stats tiles');
 // share code with album prompts
 await nav('#/'); click('#generate');
 const before=cards().map(c=>c.querySelector('.rec strong').textContent+'|'+c.querySelector('.prompt').textContent);
 click('#shareSet'); const txt=d.getElementById('copyTa').value, code=(txt.match(/mpg1-[0-9a-z.\-]+/)||[])[0];
 if(!code||!/^mpg1-(zz)+-/.test(code)) probs.push('code '+code);
 click('[data-act="closecopy"]'); click('#generate'); click('#openToggle'); d.getElementById('codeIn').value=code; click('#codeGo');
 const after=cards().map(c=>c.querySelector('.rec strong').textContent+'|'+c.querySelector('.prompt').textContent);
 if(JSON.stringify(before)!==JSON.stringify(after)) probs.push('code roundtrip');
 // csv
 click('#dlLists');
 console.log('checks done','problems',probs.length,probs.slice(0,25),'errors',errs.slice(0,5));
 console.log('recs sample:',recTitles.slice(0,8).join(' | '));
 console.log('taste:',d.getElementById('taste')?'' : '');
})();
