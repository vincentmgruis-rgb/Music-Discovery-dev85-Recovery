const {JSDOM}=require('jsdom');const fs=require('fs');const sleep=ms=>new Promise(r=>setTimeout(r,ms));
(async()=>{
 const stub=`window.__w=[];window.__docs={
   'a1':null,
   'log-2026-11':{e:{lA:{k:'__K0__',t:Date.parse('2026-11-20T12:00:00')},lB:null}}
 };
 function mkSnap(){ return {metadata:{fromCache:false},docs:Object.keys(__docs).filter(id=>__docs[id]).map(id=>({id,data:()=>__docs[id]}))}; }
 window.claude={use:n=>Promise.resolve(n==='user'?{can:()=>Promise.resolve(true),id:()=>Promise.resolve('u1')}:n==='db'?{collection:p=>({onSnapshot:(cb)=>{window.__cb=cb;setTimeout(()=>cb(mkSnap()),20);return ()=>{}},doc:k=>({
   set:b=>{__w.push(['set',k,JSON.stringify(b)]);__docs[k]=b;return Promise.resolve();},
   update:b=>{__w.push(['update',k,JSON.stringify(b)]); if(!__docs[k]) return Promise.reject({code:'not_found'}); var e=Object.assign({},__docs[k].e,b.e); __docs[k]={e:e}; return Promise.resolve();},
   delete:()=>{__w.push(['delete',k]);return Promise.resolve();}})})}:null)};`;
 const R0=fs.readFileSync(require('path').join(__dirname,'..','app','albums.js'),'utf8');
 const fnv=s=>{let h=0x811c9dc5;for(let i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,0x01000193)>>>0;}return h>>>0};
 const k0='a'+fnv('Illmatic|Nas').toString(36);
 const html=fs.readFileSync(require('path').join(__dirname,'..','app','offline-copy.txt'),'utf8').replace('<script>window.MPG_OFFLINE=true;</script>','<script>'+stub.replace('__K0__',k0)+'</script>');
 const errs=[];
 const dom=new JSDOM(html,{runScripts:'dangerously',pretendToBeVisual:true,url:'https://example.org/',beforeParse(w){w.addEventListener('error',e=>errs.push(e.message));}});
 await sleep(200); const w=dom.window,d=w.document;
 console.log('sync:',d.getElementById('sync').textContent.slice(0,60));
 w.location.hash='#/log'; await sleep(50);
 console.log('log rows from remote:',d.querySelectorAll('#v-log .lrow').length, d.querySelector('#v-log .lrow')&&d.querySelector('#v-log .lrow').textContent.slice(0,40));
 // rate a card -> set doc with r, auto log -> update to current month (not found -> set)
 w.location.hash='#/'; await sleep(30);
 const c=d.querySelector('#cards .card'); c.querySelectorAll('.star')[4].dispatchEvent(new w.MouseEvent('click',{bubbles:true}));
 await sleep(50);
 console.log('writes:',JSON.stringify(w.__w));
 // delete remote log entry lA
 w.location.hash='#/log'; await sleep(50);
 const rm=[...d.querySelectorAll('#v-log [data-act="unlog"]')].pop(); rm.click(); await sleep(50);
 console.log('after remove:',JSON.stringify(w.__w.slice(-1)), 'doc 2026-11:',JSON.stringify(w.__docs['log-2026-11']));
 w.__cb({metadata:{fromCache:false},docs:Object.keys(w.__docs).filter(id=>w.__docs[id]).map(id=>({id,data:()=>w.__docs[id]}))}); await sleep(50);
 console.log('rows after resnap:',d.querySelectorAll('#v-log .lrow').length,'errors',errs);
})();
