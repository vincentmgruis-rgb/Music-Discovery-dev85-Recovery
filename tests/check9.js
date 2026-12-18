// RYM top songs chart: badges, depth filter, chart section, singles, Spotify, album KeyTracks stars
const {JSDOM}=require('jsdom'); const fs=require('fs'); const sleep=ms=>new Promise(r=>setTimeout(r,ms));
(async()=>{
 let html=fs.readFileSync(require('path').join(__dirname,'..','app','offline-copy.txt'),'utf8').replace('window.MPG_OFFLINE=true;','window.MPG_OFFLINE=false;');
 const calls=[],errs=[];
 const dom=new JSDOM(html,{runScripts:'dangerously',pretendToBeVisual:true,url:'https://example.org/',beforeParse(w){ w.addEventListener('error',e=>errs.push(e.message)); w.scrollTo=()=>{}; w.Element.prototype.scrollIntoView=function(){};
   const stub={callTool:async(sv,tool,input)=>{ calls.push([tool,input]); if(tool==='search') return {payload:{entities:[]}}; return {payload:{ok:true}}; }};
   w.claude={use:n=>Promise.resolve(n==='mcp'?stub:null)}; }});
 await sleep(400); const w=dom.window,d=w.document,P=[];
 w.location.hash='#/songs'; await sleep(60); const v=d.getElementById('v-songs');
 const tops=v.querySelector('section.tops'); if(!tops) P.push('no chart section');
 const rows=[...tops.querySelectorAll('.toplist > li')]; if(rows.length!==160) P.push('chart rows '+rows.length);
 const ranks=rows.map(li=>+li.querySelector('.trk').textContent); if(ranks.join()!==Array.from({length:160},(_,i)=>i+1).join()) P.push('ranks not 1..160');
 console.log('chart top 5:',rows.slice(0,5).map(li=>li.querySelector('.trk').textContent+'. '+li.querySelector('.ttl').textContent.replace('▶ ','')+' / '+li.querySelector('small').textContent).join(' | '));
 const byRank=n=>rows[n-1].textContent;
 if(!/Blue Monday/.test(byRank(153))||!/single/.test(byRank(153))) P.push('Blue Monday row: '+byRank(153));
 if(!/on the compilation The Fire This Time/.test(byRank(139))) P.push('compilation row: '+byRank(139));
 if(!/Hasta que te conocí/.test(byRank(90))||!/En el Palacio de Bellas Artes/.test(byRank(90))) P.push('Juan Gabriel row');
 if(!/Luv\(sic\) Part 2/.test(byRank(157))||!/Metaphorical Music/.test(byRank(157))) P.push('Luv(sic) 2 row');
 if(!/Long Season/.test(byRank(39))||!/98\.12\.28/.test(byRank(39))) P.push('Long Season live row');
 const bm=rows[152].querySelector('.ttl').getAttribute('href'); if(bm!=='https://open.spotify.com/track/6hHc7Pks7wtBIW8Z6A0iFq') P.push('Blue Monday link '+bm);
 console.log('summary:',tops.querySelector('.split .empty').textContent);
 if(/undefined|NaN/.test(v.innerHTML)) P.push('undefined in songs page');
 if(!/★ marks the 160 songs/.test(v.querySelector('.tagline').textContent)) P.push('tagline');
 console.log('tagline:',v.querySelector('.tagline').textContent);
 // depth = top
 v.querySelector('[data-sf="depth"][data-v="top"]').click(); await sleep(30);
 let songs=[...v.querySelectorAll('ol.songs > .song')]; if(songs.length!==10) P.push('top songs set '+songs.length);
 songs.forEach(li=>{ if(!li.querySelector('.stitle .topb')) P.push('no star '+li.querySelector('.stitle').textContent); });
 console.log('match line:',v.querySelector('.songctl .empty').textContent,'| set:',songs.slice(0,4).map(li=>li.querySelector('.stitle').textContent).join(' | '));
 // stgen resets other filters
 v.querySelector('[data-sf="genre"][data-v="metal"]').click(); await sleep(30);
 const metalN=v.querySelector('.songctl .empty').textContent; console.log('metal + top:',metalN);
 v.querySelector('[data-act="stgen"]').click(); await sleep(30);
 if(v.querySelector('[data-sf="genre"][aria-pressed="true"]').getAttribute('data-v')!=='any') P.push('stgen did not reset genre');
 if(v.querySelector('[data-sf="depth"][aria-pressed="true"]').getAttribute('data-v')!=='top') P.push('stgen depth');
 // singles: render a set containing a single by forcing filters: genre punk + top -> Blue Monday possible; instead check via many generates
 let sawSingle=false, singleMks=false;
 for(let i=0;i<60 && !sawSingle;i++){ v.querySelector('[data-act="sgen"]').click(); await sleep(5);
   [...v.querySelectorAll('ol.songs > .song')].forEach(li=>{ const m=li.querySelector('.smeta').textContent; if(/· single ·|on the compilation/.test(m)){ sawSingle=true; if(li.querySelector('.mks')) singleMks=true; console.log('single card:',li.querySelector('.stitle').textContent,'/',m); } }); }
 if(!sawSingle) P.push('never saw a single in 60 chart sets'); if(singleMks) P.push('single has marks');
 // copy text
 let copied=''; w.navigator.clipboard={writeText:t=>{copied=t;return Promise.resolve();}};
 v.querySelector('[data-act="stcopy"]').click(); await sleep(20);
 const cl=copied.split('\n'); if(cl.length!==162) P.push('copy lines '+cl.length); console.log('copy:',cl[2],'||',cl[154]);
 // send all to Spotify
 v.querySelector('[data-act="stsend"]').click(); await sleep(60);
 const sp=d.getElementById('spBox'); const chips=[...sp.querySelectorAll('[data-act="spmode"]')].map(b=>b.textContent); console.log('sp chips:',chips.join(' / '));
 if(!chips.some(c=>/160 songs/.test(c))) P.push('sp count');
 if(sp.querySelectorAll('.splist li').length!==160) P.push('sp list '+sp.querySelectorAll('.splist li').length);
 sp.querySelector('[data-act="spclose"]').click(); await sleep(20);
 // More like this on a single
 const bmBtn=[...v.querySelectorAll('section.tops .toplist > li')][152].querySelector('[data-act="smore"]'); bmBtn.click(); await sleep(60);
 const ml=d.getElementById('mlBody'); console.log('ml head:',ml.querySelector('.empty').textContent,'| local:',[...ml.querySelectorAll('.mlist li')].length);
 if(!/single/.test(ml.querySelector('.empty').textContent)) P.push('ml head single');
 ml.querySelector('[data-act="mlclose"]').click(); await sleep(20);
 // album sheet star: Red -> Starless #1
 const red=w.MPG_ALBUMS.find(r=>r[0]==='Red'&&r[1]==='King Crimson'); w.location.hash='#/genre/rock'; await sleep(60);
 const btn=d.createElement('button'); btn.setAttribute('data-act','open'); btn.setAttribute('data-k',red.k); d.getElementById('v-genre')?d.getElementById('v-genre').appendChild(btn):d.body.appendChild(btn); btn.click(); await sleep(60);
 const sheetTxt=(d.querySelector('dialog[open]')||{}).textContent||''; console.log('sheet has ★ #1:',/Starless\s*★ #1/.test(sheetTxt));
 if(!/Starless\s*★ #1/.test(sheetTxt)) P.push('no star in album sheet');
 // persisted depth survives reload guard
 const st=JSON.parse(w.localStorage.getItem('mpg-songs')); if(st.f.depth!=='top') P.push('depth not stored');
 // new albums exist and are in the album generator
 const names=['The Wall','Stankonia','Magical Mystery Tour','Demon Days','Undertale Soundtrack','Underground Vol. 1: 1991-1994']; names.forEach(n=>{ if(!w.MPG_ALBUMS.find(r=>r[0]===n)) P.push('missing album '+n); });
 if(w.MPG_ALBUMS.find(r=>r[0]==='Blue Monday')) P.push('single leaked into albums');
 console.log('problems',P,'errors',errs);
 process.exit(0);
})();
