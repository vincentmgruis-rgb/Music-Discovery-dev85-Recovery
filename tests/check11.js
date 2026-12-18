// In-depth genre and style pages
const {JSDOM}=require('jsdom'); const fs=require('fs'); const sleep=ms=>new Promise(r=>setTimeout(r,ms));
(async()=>{
 const errs=[]; const dom=new JSDOM(fs.readFileSync(require('path').join(__dirname,'..','app','offline-copy.txt'),'utf8'),{runScripts:'dangerously',pretendToBeVisual:true,url:'https://example.org/',beforeParse(w){ w.scrollTo=()=>{}; w.Element.prototype.scrollIntoView=function(){}; w.addEventListener('error',e=>errs.push(e.message)); }});
 await sleep(450); const w=dom.window,d=w.document,P=[]; const G=w.MPG_GENRES, D=w.MPG_DEEP;
 const el=d.getElementById('v-genres'); let sty=0, links=0, gls=0, t0=Date.now();
 for(const g in G){
   w.location.hash='#/genre/'+g; await sleep(15);
   const dp=el.querySelector('.deep'); if(!dp){P.push('no deep '+g);continue;}
   const hs=[...dp.querySelectorAll('h3')].map(h=>h.textContent).join('|'); if(hs!=='History|What it sounds like') P.push('genre heads '+g+' '+hs);
   if(dp.querySelectorAll('ol.tl li').length<6) P.push('timeline '+g); if(dp.querySelectorAll('dl.traits > div').length<5) P.push('traits '+g); if(dp.querySelectorAll('ul.tips li').length<3) P.push('tips '+g);
   const order=[...el.querySelectorAll('section.page h3')].map(h=>h.textContent); if(order.indexOf('History')>order.indexOf('Start here')) P.push('order '+g);
   gls+=dp.querySelectorAll('.gl').length;
   if(/undefined|NaN|\[object/.test(el.innerHTML)) P.push('undefined on '+g);
   for(const c in G[g].styles){
     w.location.hash='#/genre/'+g+'/'+c; await sleep(8); sty++;
     const sp=el.querySelector('.deep'); if(!sp){P.push('no deep style '+c);continue;}
     if(!/Peak years/.test(sp.textContent)||!/Key places/.test(sp.textContent)) P.push('facts '+c);
     if(sp.querySelectorAll('ul.tips li').length<3) P.push('listen '+c);
     const want=(D.s[c].from||[]).length+(D.s[c].to||[]).length, got=sp.querySelectorAll('.chips a.chip').length; if(want!==got) P.push('chips '+c+' '+got+'/'+want);
     links+=got; gls+=sp.querySelectorAll('.gl').length;
     if(/undefined|NaN|\[object/.test(el.innerHTML)) P.push('undefined on style '+c);
   }
 }
 console.log('genres',Object.keys(G).length,'styles visited',sty,'family links',links,'tappable words',gls,'ms',Date.now()-t0);
 // a family link navigates to the right style page
 w.location.hash='#/genre/rock/grunge'; await sleep(20);
 const a=[...el.querySelectorAll('.deep .chips a')].find(x=>/Hardcore/.test(x.textContent)); if(!a) P.push('no hardcore link from grunge'); else { w.location.hash=a.getAttribute('href'); await sleep(20); if(!/^Hardcore$/.test(el.querySelector('h2').textContent)) P.push('link went to '+el.querySelector('h2').textContent); }
 // glossary link from a style page focuses that style
 const gla=el.querySelector('.deep a[href^="#/glossary/style-"]'); w.location.hash=gla.getAttribute('href'); await sleep(40); if(!d.querySelector('#v-glossary .gli.hit')) P.push('glossary focus from style page');
 // a tappable word in a history paragraph opens a definition
 w.location.hash='#/genre/jazz'; await sleep(20); const b=el.querySelector('.deep .gl'); b.click(); await sleep(10); const box=b.closest('p,dd,li,div').nextElementSibling; if(!box||!box.classList.contains('gldef')) P.push('gl in deep');
 console.log('sample:',el.querySelector('.deep p').textContent.slice(0,120));
 console.log('problems',P,'errors',errs);
 process.exit(0);
})();
