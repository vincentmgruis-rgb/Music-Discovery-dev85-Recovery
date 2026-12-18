// v1.3.0: classification layer, crossover filter, Not for me, recommender (crossover genres, range setting,
// diversity, quiz cold start, reasons), Pathways codes and picks, and the data tools.
const {JSDOM}=require('jsdom'); const fs=require('fs'); const path=require('path'); const cp=require('child_process');
const sleep=ms=>new Promise(r=>setTimeout(r,ms)); const ROOT=path.join(__dirname,'..');
const fnv=s=>{ let h=0x811c9dc5; for(let i=0;i<s.length;i++){ h^=s.charCodeAt(i); h=Math.imul(h,0x01000193)>>>0; } return h>>>0; };
const key=(t,a)=>'a'+fnv(t+'|'+a).toString(36);
async function boot(ls,mockFetch){
  const errs=[]; const html=fs.readFileSync(path.join(ROOT,'app','offline-copy.txt'),'utf8');
  const dom=new JSDOM(html,{runScripts:'dangerously',pretendToBeVisual:true,url:'https://example.org/',beforeParse(w){ w.scrollTo=()=>{}; w.Element.prototype.scrollIntoView=function(){}; if(mockFetch) w.fetch=mockFetch; w.addEventListener('error',e=>errs.push(e.message));
    if(ls) for(const k in ls) w.localStorage.setItem(k,ls[k]); }});
  await sleep(450); return {w:dom.window,d:dom.window.document,errs};
}
(async()=>{
  const P=[];
  // ---- data tools
  const run=c=>{ try{ return cp.execSync(c,{cwd:ROOT,encoding:'utf8',stdio:['ignore','pipe','pipe']}); }catch(e){ P.push('command failed: '+c+' '+(e.stdout||'')+(e.stderr||'')); return ''; } };
  if(!/0 errors/.test(run('node scripts/check_data.js'))) P.push('check_data not clean');
  const tri=run('node scripts/triage.js'); if(!/flagged albums/.test(tri) || /"genre"/.test(tri)) P.push('triage left genre flags: '+tri.trim());
  const tmp=fs.mkdtempSync('/tmp/mpg13-'), csv=path.join(tmp,'c.csv');
  fs.writeFileSync(csv,'title,artist,year,styles,source\nAja,Steely Dan,1977,jazzrock,test\nSteve McQueen (Deluxe Edition),Prefab Sprout,1985,sophist,test\nA Brand New Record,Nobody At All,2020,synthw,test\n');
  const cc=run('node scripts/check_candidates.js '+csv+' --out '+path.join(tmp,'d.json'));
  if(!/3 candidates: 1 new, 0 to check, 2 duplicates/.test(cc)) P.push('check_candidates summary: '+cc.split('\n').slice(-3).join(' | '));
  const draft=JSON.parse(fs.readFileSync(path.join(tmp,'d.json'),'utf8')); if(draft.length!==1 || draft[0].row[4]!=='electronic') P.push('draft row '+JSON.stringify(draft));
  const add=(()=>{ try{ cp.execSync('python3 scripts/add_albums.py '+path.join(tmp,'d.json')+' --dry-run',{cwd:ROOT,stdio:'pipe'}); return 'ran'; }catch(e){ return String(e.stdout); } })();
  if(!/sound note under 25/.test(add)) P.push('add_albums should refuse an unfilled draft: '+add);
  if(!/wrote /.test(run('node scripts/coverage.js --plan --out '+path.join(tmp,'plan.json')))) P.push('coverage --plan');
  const plan=JSON.parse(fs.readFileSync(path.join(tmp,'plan.json'),'utf8'));
  // Since v1.5.0 every style has at least 25 albums, so the plan can be empty; when it has batches they must all be proposed.
  if(plan.batches.some(b=>b.status!=='proposed')) P.push('plan batches should all be proposed');
  if(!plan.totals || (plan.batches.length===0) !== (plan.totals.styles===0)) P.push('plan totals and batches disagree');

  // ---- pathways source: every code valid, prompts line up with steps
  const G=(()=>{ const w={}; const f=new Function('window',fs.readFileSync(path.join(ROOT,'app','genres.js'),'utf8')+';return typeof MPG_GENRES!=="undefined"?MPG_GENRES:window.MPG_GENRES;'); return f(w); })();
  const home={}; for(const g in G) for(const c in G[g].styles) home[c]=g;
  const tpl=fs.readFileSync(path.join(ROOT,'app','index.template.html'),'utf8');
  const pw=tpl.slice(tpl.indexOf('var PATHWAYS = ['), tpl.indexOf('];', tpl.indexOf('var PATHWAYS = ['))+1);
  const PW=new Function('return '+pw.replace('var PATHWAYS = ',''))();
  PW.forEach(p=>{ if(p.steps.length!==p.styles.length) P.push('pathway '+p.n+' steps/styles'); p.styles.forEach(c=>{ if(!home[c]) P.push('pathway '+p.n+' unknown code '+c); });
    if(p.prompts && p.prompts.length!==p.steps.length) P.push('pathway '+p.n+' prompts'); if(new Set(p.styles).size!==p.styles.length) P.push('pathway '+p.n+' repeats a style'); });

  // ---- app: classification
  const mbSeed={id:'11111111-1111-4111-8111-111111111111',title:'Illmatic (Deluxe Edition)',artist:'Nas',artistCredits:[{name:'Nas',id:'22222222-2222-4222-8222-222222222222'}],date:'2004-10-26',country:'US',status:'Official',labels:['Columbia'],tracks:[{title:'The World Is Yours',length:'04:50'},{title:'<img src=x onerror=alert(1)>'}],trackCount:2,releaseGroup:{id:'33333333-3333-4333-8333-333333333333',title:'Illmatic',type:'Album',releases:[{id:'44444444-4444-4444-8444-444444444444',title:'Illmatic',date:'1994-04-19',country:'US',status:'Official'},{id:'55555555-5555-4555-8555-555555555555',title:'Illmatic (Deluxe Edition)',date:'2004-10-26',country:'US',status:'Official'}]},url:'https://musicbrainz.org/release/11111111-1111-4111-8111-111111111111',importedAt:'2026-12-16'};
  let {w,d,errs}=await boot({'mpg-external-metadata':JSON.stringify({[key('Illmatic','Nas')]:mbSeed})});
  const A=w.MPG_ALBUMS; if(A.length<2250) P.push('album count '+A.length);
  const by=(t,a)=>A.find(r=>r[0]===t&&r[1]===a);
  if(A.some(r=>!r.genreTags || r.genreTags[0]!==r[4] || r.genreTags.slice(1).some(g=>!G[g]||g===r[4]))) P.push('genreTags malformed');
  if(A.filter(r=>r.secondaryGenres.length).length<700) P.push('too few crossover albums');
  const jp=by('John Prine','John Prine'); if(!jp || jp[4]!=='folk' || jp.secondaryGenres.join()!=='country' || jp.genreSrc.country!=='reviewed') P.push('John Prine classification');
  const btb=by('Back to Black','Amy Winehouse'); if(!btb || btb[4]!=='rnb' || btb.secondaryGenres.indexOf('pop')<0) P.push('Back to Black classification');
  const sw=by('Psychic Chasms','Neon Indian'); if(!sw || !sw.cls || sw.cls.status!=='added') P.push('added record missing');
  w.location.hash='#/genre/rock'; await sleep(40);
  const xo=d.querySelector('#v-genres #xoExplorer'); if(!xo || !/Genre crossover explorer/.test(xo.textContent) || !xo.querySelector('[data-xo-filter="partner"]') || !xo.querySelector('[data-xo-filter="heard"]') || !xo.querySelector('[data-xo-filter="query"]')) P.push('genre crossover explorer missing or incomplete on Rock');
  const open=k=>{ const b=d.createElement('button'); b.setAttribute('data-act','open'); b.setAttribute('data-k',k); d.body.appendChild(b); b.click(); b.remove(); };
  open(key('Reckoning','R.E.M.')); await sleep(20);
  let sh=d.querySelector('.cls'); if(!sh || !/AI editorial review/.test(sh.textContent) || !/Previously: Punk/.test(sh.textContent) || !/wikipedia/.test(sh.innerHTML)) P.push('sheet classification for Reckoning: '+(sh?sh.textContent.slice(0,200):'none'));
  open(key('Illmatic','Nas')); await sleep(20);
  sh=d.querySelectorAll('.cls'); sh=sh[sh.length-1]; if(!sh || !/Original curation/.test(sh.textContent)) P.push('sheet classification for an unreviewed album');
  const meta=d.querySelector('.sheet .panel:last-of-type')||d.querySelector('#sheetBody .panel:last-child');
  const sheetText=d.getElementById('sheetBody').textContent;
  if(!/Album in this collection/.test(sheetText)||!/Selected release/.test(sheetText)||!/Release history \(2 editions\)/.test(sheetText)) P.push('expanded overview did not distinguish album identity, selected edition and release history');
  if(!/Artist information/.test(sheetText)||!/MusicBrainz release group/.test(sheetText)) P.push('artist or release-group links missing from overview');
  if(d.getElementById('sheetBody').querySelector('img')) P.push('imported metadata was not safely escaped');
  const close=d.querySelector('[data-act="close"]'); if(close) close.click();

  // ---- MusicBrainz import: search, full release, release-group history and persistence
  const releaseId='66666666-6666-4666-8666-666666666666', groupId='77777777-7777-4777-8777-777777777777';
  const mockFetch=url=>Promise.resolve({ok:true,json:()=>Promise.resolve(
    url.includes('/releases?query=')?{releases:[{id:releaseId,title:'Kind of Blue',date:'1959-08-17',country:'US',status:'Official','artist-credit':[{name:'Miles Davis',artist:{id:'88888888-8888-4888-8888-888888888888'}}]}]}:
    url.includes('/release-groups/')?{releases:[{id:releaseId,title:'Kind of Blue',date:'1959-08-17',country:'US',status:'Official'}]}:
    {id:releaseId,title:'Kind of Blue',date:'1959-08-17',country:'US',status:'Official','artist-credit':[{name:'Miles Davis',artist:{id:'88888888-8888-4888-8888-888888888888'}}],'label-info':[{label:{name:'Columbia'}}],'release-group':{id:groupId,title:'Kind of Blue','primary-type':'Album'},media:[{ 'track-count':2,tracks:[{recording:{title:'So What'},length:545000},{title:'Freddie Freeloader',length:589000}]}]}
  )});
  const importKey=key('Kind of Blue','Miles Davis'), seedMarks={[importKey]:{h:true,l:true,n:'keep this note',nt:0,r:5,s:0}};
  const imp=await boot({'mpg-marks':JSON.stringify(seedMarks)},mockFetch);
  const mbFind=imp.d.createElement('button');mbFind.setAttribute('data-act','mbfind');mbFind.setAttribute('data-k',importKey);imp.d.body.appendChild(mbFind);mbFind.click();await sleep(40);
  imp.d.getElementById('mbAlbum').value='Kind of Blue';imp.d.getElementById('mbArtist').value='Miles Davis';imp.d.getElementById('mbSearch').click();await sleep(40);
  const candidate=imp.d.querySelector('[data-mb-import="0"]');if(!candidate)P.push('MusicBrainz search candidate did not render');else candidate.click();
  await sleep(100);
  const imported=JSON.parse(imp.w.localStorage.getItem('mpg-external-metadata')||'{}')[importKey];
  if(!imported||imported.id!==releaseId||!imported.labels.includes('Columbia')||imported.tracks.length!==2||imported.tracks[0].title!=='So What'||imported.tracks[1].title!=='Freddie Freeloader'||imported.releaseGroup.releases.length!==1||imported.releaseGroup.historyUnavailable)P.push('MusicBrainz full import data incomplete: '+JSON.stringify(imported));
  if(JSON.parse(imp.w.localStorage.getItem('mpg-marks')||'{}')[importKey].n!=='keep this note')P.push('MusicBrainz import changed personal album data');
  if(imp.errs.length)P.push('MusicBrainz import errors '+imp.errs.join(' | '));
  const reload=await boot({'mpg-external-metadata':imp.w.localStorage.getItem('mpg-external-metadata'),'mpg-marks':imp.w.localStorage.getItem('mpg-marks')});
  // Open the reloaded album in its own document and verify the imported overview is restored.
  const rb=reload.d.createElement('button');rb.setAttribute('data-act','open');rb.setAttribute('data-k',importKey);reload.d.body.appendChild(rb);rb.click();await sleep(30);
  const restored=reload.d.getElementById('sheetBody').textContent;
  if(!/Columbia/.test(restored)||!/Release history \(1 editions\)/.test(restored)||!/Track listing \(2\)/.test(restored)||!/So What/.test(restored)||!/Freddie Freeloader/.test(restored))P.push('MusicBrainz imported overview did not survive reload');
  if(reload.errs.length)P.push('MusicBrainz reload errors '+reload.errs.join(' | '));

  // ---- Generate: primary-only toggle
  w.location.hash='#/'; await sleep(30);
  const gbtn=d.querySelector('#genreRow [data-genre="electronic"]'); gbtn.click(); await sleep(30);
  if(d.getElementById('xoRow').hidden) P.push('match row hidden with a genre selected');
  const cnt=()=>parseInt(d.getElementById('matchCount').textContent,10);
  const withX=cnt(); d.querySelector('[data-xo="off"]').click(); await sleep(30); const prim=cnt();
  if(!(withX>prim) || prim!==A.filter(r=>r[4]==='electronic').length) P.push('crossover toggle counts '+withX+' / '+prim);
  const keysOn=[...d.querySelectorAll('#cards .card [data-act="h"]')].map(b=>b.getAttribute('data-k'));
  const byk={}; A.forEach(r=>byk[key(r[0],r[1])]=r); if(keysOn.some(k=>byk[k][4]!=='electronic')) P.push('primary-only set leaked crossovers');
  if(w.localStorage.getItem('mpg-xo')!=='off') P.push('xo not saved');
  d.querySelector('[data-xo="on"]').click(); await sleep(20);

  // ---- Not for me
  const c0=d.querySelector('#cards .card [data-act="x"]'); const k0=c0.getAttribute('data-k'); const before=cnt();
  c0.click(); await sleep(20);
  if(!JSON.parse(w.localStorage.getItem('mpg-nfm')||'{}')[k0]) P.push('nfm not stored');
  if(cnt()!==before-1) P.push('nfm should drop the match count '+before+' → '+cnt());
  if(c0.getAttribute('aria-pressed')!=='true') P.push('nfm button state');
  c0.click(); await sleep(20); if(cnt()!==before) P.push('nfm undo');
  d.querySelector('#genreRow [data-genre="any"]').click(); await sleep(20);
  if(errs.length) P.push('errors '+errs.join(' | '));

  // ---- recommender: loved hip-hop, check exclusions, reasons and the range setting
  const loved=['Illmatic|Nas','The Low End Theory|A Tribe Called Quest','Madvillainy|Madvillain','Aquemini|OutKast','Donuts|J Dilla'];
  const marks={}; loved.forEach(s=>{ const [t,a]=s.split('|'); marks[key(t,a)]={h:true,l:true,n:'',nt:0,r:0,s:0}; });
  const rated=key('Mm..Food','MF DOOM'); marks[rated]={h:true,l:false,n:'',nt:0,r:2,s:0};
  const heardOnly=key('The Chronic','Dr. Dre'); marks[heardOnly]={h:true,l:false,n:'',nt:0,r:0,s:0};
  const nfmK=key('Paid in Full','Eric B. & Rakim');
  async function recs(adv){
    const b=await boot({'mpg-marks':JSON.stringify(marks),'mpg-nfm':JSON.stringify({[nfmK]:1}),'mpg-adv':String(adv)});
    b.w.location.hash='#/foryou'; await sleep(80);
    const rows=[...b.d.querySelectorAll('#fyList .arow')];
    return {b, rows, keys:rows.map(r=>r.querySelector('[data-k]').getAttribute('data-k')), why:rows.map(r=>r.querySelector('.why').textContent)};
  }
  const lo=await recs(0), hi=await recs(1);
  [lo,hi].forEach((x,i)=>{
    if(x.rows.length<20) P.push('few recs '+x.rows.length);
    if(x.keys.some(k=>marks[k] && (marks[k].l||marks[k].r||marks[k].h)) || x.keys.indexOf(nfmK)>=0) P.push('recs include loved/rated/heard/set-aside albums');
    if(new Set(x.keys).size!==x.keys.length) P.push('duplicate recs');
    if(!x.why.every(t=>/^Because you loved/.test(t))) P.push('reason text '+x.why[0]);
    if(x.b.errs.length) P.push('errors '+x.b.errs.join(' | '));
    const lbl=x.b.d.getElementById('fyAdvL'); if(!lbl || lbl.textContent!==(i? 'Adventurous':'Familiar')) P.push('range label '+(lbl&&lbl.textContent));
  });
  const outside=x=>x.keys.filter(k=>byk[k][4]!=='hiphop').length;
  if(!(outside(hi)>outside(lo))) P.push('adventurous should reach outside hip hop more: '+outside(lo)+' vs '+outside(hi));
  if(!hi.why.some(t=>/a step into/.test(t))) P.push('no "step into" reasons when adventurous');
  // diversity: no two of the first 18 by the same artist
  const arts=lo.keys.slice(0,18).map(k=>byk[k][1]); if(new Set(arts).size!==arts.length) P.push('artist repeated in the first 18');
  // Not for me from the For You list removes the album
  const firstX=lo.b.d.querySelector('#fyList .arow [data-k]').getAttribute('data-k');
  const xb=lo.b.d.createElement('button'); xb.setAttribute('data-act','x'); xb.setAttribute('data-k',firstX); lo.b.d.body.appendChild(xb); xb.click(); await sleep(30);
  if([...lo.b.d.querySelectorAll('#fyList .arow [data-k]')].some(e=>e.getAttribute('data-k')===firstX)) P.push('set-aside album still recommended');
  // slider changes the stored setting and re-renders
  const sl=lo.b.d.getElementById('fyAdv'); sl.value='0.75'; sl.dispatchEvent(new lo.b.w.Event('change')); await sleep(30);
  if(lo.b.w.localStorage.getItem('mpg-adv')!=='0.75' || lo.b.d.getElementById('fyAdvL').textContent!=='Mostly adventurous') P.push('slider save');

  // ---- cold start from the quiz
  const qz={at:Date.now(),top:['jazz'],input:{songs:['Kind of Blue'],moods:[],era:'both',sounds:[],matches:[{text:'Kind of Blue',m:{kind:'album',k:key('Kind of Blue','Miles Davis')}}]}};
  const q=await boot({'mpg-quiz':JSON.stringify(qz)}); q.w.location.hash='#/foryou'; await sleep(80);
  const qrows=[...q.d.querySelectorAll('#fyList .arow')];
  if(!/Starting from your quiz answers/.test(q.d.getElementById('fyList').textContent) || qrows.length<10) P.push('quiz cold start '+qrows.length);
  if(qrows.some(r=>r.querySelector('[data-k]').getAttribute('data-k')===key('Kind of Blue','Miles Davis'))) P.push('quiz seed recommended back');
  if(!qrows.some(r=>/quiz/.test(r.querySelector('.why').textContent))) P.push('quiz reasons');
  if(q.errs.length) P.push('errors '+q.errs.join(' | '));

  // ---- pathways render: every step has picks from its style, one per artist
  const pb=await boot(); pb.w.location.hash='#/pathways'; await sleep(60);
  const v=pb.d.getElementById('v-pathways');
  if(/no confidently tagged/.test(v.textContent)) P.push('a pathway step has no albums');
  [...v.querySelectorAll('.panel')].forEach(p=>{ const ks=[...p.querySelectorAll('.arow .at')].map(b=>b.getAttribute('data-k')); const ar=ks.map(k=>byk[k][1]); if(new Set(ar).size!==ar.length) P.push('pathway step repeats an artist: '+p.querySelector('h3').textContent); });
  const steps=v.querySelectorAll('.panel h3').length, total=PW.reduce((n,p)=>n+p.steps.length,0); if(steps!==total) P.push('pathway steps rendered '+steps+'/'+total);
  if(pb.errs.length) P.push('errors '+pb.errs.join(' | '));

  console.log('check13 problems', P.length, P);
  process.exit(P.length?1:0);
})();
