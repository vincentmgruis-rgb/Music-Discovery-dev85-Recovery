const {JSDOM}=require('jsdom'); const fs=require('fs');
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
(async()=>{
 const html=fs.readFileSync(require('path').join(__dirname,'..','app','offline-copy.txt'),'utf8');
 const errs=[];
 const dom=new JSDOM(html,{runScripts:'dangerously',pretendToBeVisual:true,url:'https://example.org/',beforeParse(w){ w.addEventListener('error',e=>errs.push(e.message)); w.scrollTo=()=>{}; }});
 await sleep(300);
 const w=dom.window,d=w.document,P=[];
 const R=w.MPG_ALBUMS,G=w.MPG_GENRES,T=w.MPG_TRACKS,S=w.MPG_SOUNDS;
 const have=new Set(R.map(r=>r[0]+'|'+r[1]));
 Object.keys(T).forEach(k=>{ if(!have.has(k)) P.push('track key missing '+k); });
 const nav=async h=>{ w.location.hash=h; await sleep(25); };
 const v=id=>d.getElementById(id);
 const ktSec=el=>[...el.querySelectorAll('section.page')].find(s=>s.querySelector('h3')&&s.querySelector('h3').textContent==='KeyTracks');
 let gp=0,sp=0,spk=0,spl=0;
 for(const g of Object.keys(G)){
   await nav('#/genre/'+g); const el=v('v-genres'); gp++;
   if(/undefined|NaN/.test(el.innerHTML)) P.push('undef genre '+g);
   const k=ktSec(el); if(!k) { P.push('no KeyTracks on '+g); continue; }
   const top=k.querySelectorAll(':scope > .ktgrid > .ktal').length; if(top<1||top>6) P.push('kt top count '+g+' '+top);
   [...k.querySelectorAll('.ktl a')].forEach(a=>{ if(!a.href.startsWith('https://open.spotify.com/')) P.push('bad link '+a.href); });
   const inS=S.filter(s=>s[3].startsWith(g+'/')).length, li=[...el.querySelectorAll('section.page')].find(s=>/^The Sound of .* on Spotify$/.test((s.querySelector('h3')||{}).textContent||''));
   if(inS && (!li || li.querySelectorAll('li').length!==inS)) P.push('sounds list '+g);
   const gl=S.filter(s=>s[3]===g).length, btn=el.querySelectorAll('.btnrow a[href*="open.spotify.com/playlist"]').length; if(btn!==gl) P.push('genre playlist btn '+g+' '+btn+'/'+gl);
   for(const c of Object.keys(G[g].styles)){
     await nav('#/genre/'+g+'/'+c); const e=v('v-genres'); sp++;
     if(/undefined|NaN/.test(e.innerHTML)) P.push('undef style '+c);
     const withT=R.filter(r=>r[9].split(' ').includes(c)&&T[r[0]+'|'+r[1]]).length;
     const ks=ktSec(e); if(withT && !ks) P.push('no kt style '+c); if(ks) spk++;
     if(ks && ks.querySelectorAll(':scope > .ktgrid > .ktal').length!==Math.min(4,withT)) P.push('style kt count '+c);
     const pl=S.filter(s=>s[3]===g+'/'+c).length; if(pl){ spl++; if(e.querySelectorAll('.btnrow a[href*="open.spotify.com/playlist"]').length!==pl) P.push('style pl '+c); }
   }
 }
 // new styles have pages + albums
 for(const c of 'hardcorehh underground poprap rap popsoul northern modernrock spacerock actionrock punkblues punknroll streetpunk anthememo funkmetal electronica ambpop'.split(' ')){
   const g=Object.keys(G).find(x=>G[x].styles[c]); if(!g){P.push('new style missing '+c);continue;}
   await nav('#/genre/'+g+'/'+c); const n=v('v-genres').querySelectorAll('.alist .arow').length; if(n<5) P.push('new style few albums '+c+' '+n);
   if(!S.find(s=>s[3]===g+'/'+c)) P.push('new style no playlist '+c);
 }
 // genres index
 await nav('#/genres'); const idx=[...v('v-genres').querySelectorAll('section.page')].find(s=>(s.querySelector('h3')||{}).textContent==='The Sound of ___ playlists');
 if(!idx || idx.querySelectorAll('li').length!==S.length) P.push('index playlists '+(idx?idx.querySelectorAll('li').length:'none')+'/'+S.length);
 // album sheet
 await nav('#/'); const ill=R.find(r=>r[0]==='Illmatic'); const key='a'+(()=>{let h=0x811c9dc5;const s=ill[0]+'|'+ill[1];for(let i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,0x01000193)>>>0;}return h.toString(36);})();
 const b=d.createElement('button'); b.setAttribute('data-act','open'); b.setAttribute('data-k',key); d.body.appendChild(b); b.click(); await sleep(20);
 const kts=d.querySelector('#sheetBody .kts'); if(!kts) P.push('no sheet kts'); else { const as=kts.querySelectorAll('a'); if(as.length!==3) P.push('sheet tracks '+as.length); if(!as[0].href.includes('/track/0trHOzAhNpGCsGBEu7dOJo')) P.push('verified link '+as[0].href); }
 d.querySelector('#sheetBody [data-act="close"]').click();
 // generate cards ktline
 const cards=[...d.querySelectorAll('#cards .card')]; const withLine=cards.filter(c=>c.querySelector('.ktline')).length;
 const expect=cards.filter(c=>{ const t=c.querySelector('.rec strong').textContent, a=c.querySelector('.rec .by a').textContent; return T[t+'|'+a]; }).length;
 if(withLine!==expect) P.push('ktline '+withLine+'/'+expect);
 // search
 await nav('#/search/hey%20ya'); await sleep(30);
 let q=v('qres'); const kh=[...q.querySelectorAll('section.page')].find(s=>(s.querySelector('h3')||{}).textContent==='KeyTracks');
 if(!kh || !/Speakerboxxx/.test(kh.textContent)) P.push('search hey ya '+(v('qinfo').textContent));
 await nav('#/search/sonic%20reducer'); await sleep(30); if(!/Young Loud and Snotty/.test(v('qres').textContent)) P.push('search sonic reducer');
 await nav('#/search/zzqxv'); await sleep(30); if(!/No albums match/.test(v('qres').textContent)) P.push('empty search msg');
 // artist
 await nav('#/artist/'+encodeURIComponent('Nas')); const ae=v('v-artist'); const ak=ktSec(ae); if(!ak||ak.querySelectorAll('.ktal').length<2) P.push('artist kt');
 await nav('#/artist/'+encodeURIComponent('The Hellacopters')); if(!ktSec(v('v-artist'))) P.push('hellacopters kt');
 console.log('genres',gp,'styles',sp,'styles with KeyTracks',spk,'styles with playlist',spl,'tracks',Object.values(T).reduce((s,x)=>s+x.length,0),'albums',R.length);
 console.log('problems',P.length,P.slice(0,30)); console.log('errors',errs.length,errs.slice(0,5));
 process.exit(0);
})();
