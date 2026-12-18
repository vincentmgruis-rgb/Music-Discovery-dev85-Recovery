const {JSDOM}=require('jsdom'); const fs=require('fs');
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
(async()=>{
 let html=fs.readFileSync(require('path').join(__dirname,'..','app','offline-copy.txt'),'utf8').replace('window.MPG_OFFLINE=true;','window.MPG_OFFLINE=false;');
 const calls=[]; const errs=[];
 const dom=new JSDOM(html,{runScripts:'dangerously',pretendToBeVisual:true,url:'https://example.org/',beforeParse(w){
   w.addEventListener('error',e=>errs.push(e.message)); w.scrollTo=()=>{};
   const stub={ callTool:async(server,tool,input)=>{ calls.push([server,tool,input]);
       if(tool==='search'){ const m=/^(?:the album )?"(.+)" by (.+)$/.exec(input.prompt); const t=m[1],a=m[2], album=/^the album/.test(input.prompt);
         if(/Hell on Earth|Monkey/.test(t)) return {payload:{entities:[]}};
         return {payload:{entities:[{uri:(album?'spotify:album:':'spotify:track:')+Buffer.from(t).toString('hex').slice(0,22),name:t+(album?' (Remastered)':''),creators:[{name:a.split(/,| & /)[0]}],url:'https://open.spotify.com/'+(album?'album':'track')+'/X'+calls.length+'?utm=1',library_status:/Illmatic/.test(t)?'SAVED':'NOT_SAVED',display:{covers:[{url:'https://i.scdn.co/image/abc',size:'DEFAULT'}]}}]}}; }
       if(tool==='save_to_library'){ if(calls.filter(c=>c[1]==='save_to_library').length===3){ const e=new Error('x'); e.code='server_unavailable'; e.retryable=true; throw e; } return {payload:{ok:true}}; }
       if(tool==='generate_playlist') return {payload:'Generating playlists requires Spotify Premium.'};
     }};
   w.claude={use:n=>Promise.resolve(n==='mcp'?stub:null)};
 }});
 await sleep(400); const w=dom.window,d=w.document,P=[];
 const box=()=>d.getElementById('spBody'); const click=sel=>{ const b=box().querySelector(sel); if(!b) throw new Error('missing '+sel); b.click(); };
 // force a set containing Illmatic + Hell on Earth
 
 d.getElementById('spSet').click(); await sleep(60);
 if(!d.getElementById('spBox').hasAttribute('open')) P.push('dialog not open');
 const n0=box().querySelectorAll('.splist li').length; if(n0!==10) P.push('items '+n0);
 click('[data-act="spfind"]'); await sleep(300);
 const msg=d.getElementById('spMsg').textContent; console.log('find msg:',msg);
 const searches=calls.filter(c=>c[1]==='search').length; if(searches!==10) P.push('searches '+searches);
 const saveBtn=box().querySelector('[data-act="spsave"]'); console.log('save btn:',saveBtn.textContent, saveBtn.disabled);
 click('[data-act="spsave"]'); await sleep(300);
 const saves=calls.filter(c=>c[1]==='save_to_library'); console.log('saves',saves.length,'msg:',d.getElementById('spMsg').textContent);
 if(saves.some(c=>!/^spotify:album:/.test(c[2].uri))) P.push('save non-album uri');
 // second save press retries only failed
 const before=saves.length; const sb=box().querySelector('[data-act="spsave"]'); console.log('save again btn:',sb.textContent,sb.disabled); if(!sb.disabled){ sb.click(); await sleep(200); }
 console.log('saves after retry',calls.filter(c=>c[1]==='save_to_library').length-before);
 // tracks mode
 const tm=box().querySelector('[data-act="spmode"][data-m="tracks"]'); if(tm){ tm.click(); await sleep(30); console.log('track items',box().querySelectorAll('.splist li').length); click('[data-act="spfind"]'); await sleep(400); const ts=calls.filter(c=>c[1]==='search'&&!/^the album/.test(c[2].prompt)); console.log('track searches',ts.length, ts[0]&&ts[0][2].prompt); }
 // playlist premium msg
 click('[data-act="spplay"]'); await sleep(80); console.log('playlist msg:',d.getElementById('spMsg').textContent);
 if(/undefined|NaN/.test(box().innerHTML)) P.push('undefined in sp box');
 // escaping: names never raw
 click('[data-act="spclose"]'); await sleep(20);
 // cache -> sheet cover & spotify link
 const card=d.querySelector('#cards .card'); const amLinks=[...card.querySelectorAll('a.am')].map(a=>a.textContent+':'+a.href.slice(0,40)); console.log('card links',amLinks.join(' | '));
 // vince button
 w.location.hash='#/foryou'; await sleep(300); d.querySelector('[data-act="spvince"]').click(); await sleep(60); console.log('vince items',box().querySelectorAll('.splist li').length, box().querySelector('p.empty').textContent.slice(0,60));
 console.log('problems',P,'errors',errs.slice(0,5));
 process.exit(0);
})();
