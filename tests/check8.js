const {JSDOM}=require('jsdom'); const fs=require('fs');
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
async function boot(withMcp){
 let html=fs.readFileSync(require('path').join(__dirname,'..','app','offline-copy.txt'),'utf8'); if(withMcp) html=html.replace('window.MPG_OFFLINE=true;','window.MPG_OFFLINE=false;');
 const calls=[],errs=[];
 const dom=new JSDOM(html,{runScripts:'dangerously',pretendToBeVisual:true,url:'https://example.org/',beforeParse(w){ w.addEventListener('error',e=>errs.push(e.message)); w.scrollTo=()=>{};
   if(withMcp){ const stub={callTool:async(sv,tool,input)=>{ calls.push([tool,input]); if(tool==='search'&&/^songs similar/.test(input.prompt)) return {payload:{entities:[
      {uri:'spotify:track:aaa',name:'The World Is Yours',creators:[{name:'Nas'}],parent:{name:'Illmatic'},url:'https://open.spotify.com/track/aaa?x=1'},
      {uri:'spotify:track:bbb',name:'<img src=x onerror=alert(1)>',creators:[{name:'Evil'}],parent:{name:'Nope'},url:'javascript:alert(1)'},
      {uri:'spotify:album:ccc',name:'An Album',creators:[{name:'X'}],url:'https://open.spotify.com/album/ccc'}]}};
     if(tool==='search') return {payload:{entities:[{uri:'spotify:track:'+calls.length,name:/"(.+)"/.exec(input.prompt)[1],creators:[{name:/ by (.+)$/.exec(input.prompt)[1].split(/,| & /)[0]}],url:'https://open.spotify.com/track/T'+calls.length,library_status:'NOT_SAVED'}]}};
     return {payload:{ok:true}}; }}; w.claude={use:n=>Promise.resolve(n==='mcp'?stub:null)}; }
 }});
 await sleep(400); return {dom,w:dom.window,d:dom.window.document,calls,errs};
}
(async()=>{
 const P=[]; let {w,d,calls,errs}=await boot(true);
 const nav=async h=>{ w.location.hash=h; await sleep(40); };
 await nav('#/songs'); const v=d.getElementById('v-songs');
 if(v.hidden) P.push('songs view hidden'); if(!d.querySelector('.tab[data-tab="songs"][aria-current="page"]')) P.push('tab not current');
 const songs=()=>[...v.querySelectorAll('ol.songs > .song')];
 const info=li=>{ const o=li.querySelector('.smeta [data-act="open"]'); return {t:li.querySelector('.stitle').textContent, alb:o?o.textContent:'(single)', k:o?o.getAttribute('data-k'):null, meta:li.querySelector('.smeta').textContent}; };
 if(songs().length!==10) P.push('songs '+songs().length);
 const albs=new Set(songs().map(li=>info(li).k)); if(albs.size!==10) P.push('dup albums');
 if(!v.querySelector('.sday .song')) P.push('no song of the day');
 if(/undefined|NaN/.test(v.innerHTML)) P.push('undefined');
 console.log('first set:',songs().slice(0,3).map(li=>info(li).t+' / '+info(li).alb).join(' | '));
 console.log('tagline:',v.querySelector('.tagline').textContent.slice(0,60));
 // genre filter
 v.querySelector('[data-sf="genre"][data-v="hiphop"]').click(); await sleep(30);
 const R=w.MPG_ALBUMS; const byk={}; R.forEach(r=>byk[r.k]=r);
 songs().forEach(li=>{ const k=info(li).k; if(!k) return; const r=byk[k]; if(!r||r[4]!=='hiphop') P.push('genre leak '+info(li).t); });
 if(!v.querySelector('[data-sf="style"][data-v="wc90"]')) P.push('no style row');
 v.querySelector('[data-sf="style"][data-v="wc90"]').click(); await sleep(30);
 songs().forEach(li=>{ const k=info(li).k; if(!k) return; const r=byk[k]; if(!r[9].split(' ').includes('wc90')) P.push('style leak'); });
 console.log('wc90 songs',songs().length, v.querySelector('.songctl .empty').textContent);
 v.querySelector('[data-sf="genre"][data-v="any"]').click(); await sleep(30);
 v.querySelector('[data-sf="from"][data-v="vince"]').click(); await sleep(30);
 const VS=new Set(w.MPG_VINCENT); songs().forEach(li=>{ const r=byk[info(li).k]; if(!VS.has(r[0]+'|'+r[1])) P.push('vince leak'); });
 console.log('vince songs',songs().length);
 v.querySelector('[data-sf="era"][data-v="pre60"]').click(); await sleep(30); console.log('vince+pre60 songs',songs().length,'|',(v.querySelector('section.page .empty')||{}).textContent);
 v.querySelector('[data-sf="from"][data-v="any"]').click(); await sleep(30); v.querySelector('[data-sf="era"][data-v="any"]').click(); await sleep(30);
 // browse
 const br=v.querySelectorAll('details .songs.compact .song').length; console.log('browse rows',br);
 // more like this (with mcp)
 songs()[0].querySelector('[data-act="smore"]').click(); await sleep(80);
 const ml=d.getElementById('mlBody'); if(!d.getElementById('mlBox').hasAttribute('open')) P.push('ml not open');
 const spItems=[...ml.querySelectorAll('#mlSp li')]; console.log('ml spotify items',spItems.length, spItems.map(li=>li.textContent).join(' || '));
 if(ml.querySelector('img')) P.push('XSS img rendered'); if([...ml.querySelectorAll('a')].some(a=>/^javascript/i.test(a.getAttribute('href')))) P.push('javascript link');
 if(!ml.querySelector('#mlSp [data-act="open"]')) P.push('no in-collection link');
 console.log('ml local',ml.querySelectorAll('h4 + ul.mlist li').length);
 ml.querySelector('[data-act="mlclose"]').click(); await sleep(20);
 // send these to Spotify
 v.querySelector('[data-act="ssend"]').click(); await sleep(60);
 const sp=d.getElementById('spBody'); console.log('sp items',sp.querySelectorAll('.splist li').length, sp.querySelector('[data-act="spmode"][aria-pressed="true"]').textContent);
 sp.querySelector('[data-act="spfind"]').click(); await sleep(300); console.log('sp msg',d.getElementById('spMsg').textContent);
 sp.querySelector('[data-act="spclose"]').click(); await sleep(20);
 // persistence across reload simulated: localStorage
 console.log('stored', !!w.localStorage.getItem('mpg-songs'));
 console.log('problems',P,'errors',errs.slice(0,4));
 // offline
 ({w,d,errs}=await boot(false)); w.location.hash='#/songs'; await sleep(60);
 d.querySelector('#v-songs [data-act="smore"]').click(); await sleep(80); console.log('offline ml:',d.getElementById('mlSp').textContent.slice(0,80),'errors',errs.slice(0,3));
 process.exit(0);
})();
