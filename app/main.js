(function(){
  // Local profiles: the existing unprefixed mpg-* keys remain the primary user's data.
  // Additional profiles receive an isolated namespace. Profile switching reloads the app
  // so every in-memory view is reconstructed from the selected profile's storage.
  var PROFILE_ID = "you";
  try { PROFILE_ID = localStorage.getItem("mpg-active-profile") || "you"; } catch(e) { PROFILE_ID = "you"; }
  if (PROFILE_ID !== "dad") PROFILE_ID = "you";
  function profileStorageKey(k){ return PROFILE_ID === "you" ? "mpg-"+k : "mpg-"+PROFILE_ID+"-"+k; }
  function initProfileControl(){
    var select = document.getElementById("activeProfile");
    if(!select) return;
    select.value = PROFILE_ID;
    select.addEventListener("change", function(){
      var next = select.value === "dad" ? "dad" : "you";
      try { localStorage.setItem("mpg-active-profile", next); } catch(e) {}
      location.reload();
    });
  }
  initProfileControl();
  var LISTEN = [
    ["Listen with your eyes closed and sketch the room the album seems to be recorded in.","dreamy"],
    ["Pick one line from the record and write the scene that happened just before it.","moody"],
    ["Count how many separate instruments you hear in the first two minutes, then listen again and beat your count.","energetic"],
    ["Make this the soundtrack to a walk with no destination. Notice which track makes you slow down.","chill"],
    ["Put it on while you tidy one small corner of your room. Stop when the album ends, finished or not.","chill"],
    ["Make tea or coffee slowly while it plays. Note which song is on when your cup is ready.","chill"],
    ["Listen for the drums: are they loud, soft or missing? Track how that changes from song to song.","chill"],
    ["Listen lying down with your phone in another room. No skipping, no checking the time.","chill"],
    ["Write three words for the album's mood after the first song, then three more at the end. Compare.","chill"],
    ["Play it during a meal with someone and ask what they would title the album if it were theirs.","chill"],
    ["Listen after dark with one lamp on and jot down any image a song puts in your head.","dreamy"],
    ["Pick the song that feels most like a dream and describe its setting in two sentences.","dreamy"],
    ["Lie on the floor and play the quietest track twice in a row.","dreamy"],
    ["Listen on a walk at dusk and match each song to something you pass.","dreamy"],
    ["Find a sound you can't name and describe it without naming any instrument.","dreamy"],
    ["Listen on headphones and notice where each sound sits: left, right, close or far away.","dreamy"],
    ["Listen alone, then write a short note to the person the album seems to be addressed to.","moody"],
    ["Find the saddest moment on the record and work out what makes it sad: the words, the chords or the voice.","moody"],
    ["Play it on a grey or rainy day and choose the track that matches the weather best.","moody"],
    ["Read the lyrics to one song while it plays and underline the line that hits hardest.","moody"],
    ["Listen with the lights off and note the track number where your mood shifts.","moody"],
    ["Picture a film this album could score, and pick the exact song for its final shot.","moody"],
    ["Put it on during a workout or a brisk walk and notice which track makes you speed up.","energetic"],
    ["Tap along to every song and guess which one is the fastest. Check the BPM afterwards.","energetic"],
    ["Pick the best riff or hook on the album, then try to hum it an hour later without replaying it.","energetic"],
    ["Listen with a friend and each pick a favorite before it ends. Compare and defend your picks.","energetic"],
    ["Play it while you clean and let each song set your speed.","energetic"],
    ["Find the loudest moment on the album and listen closely to what comes right before it.","energetic"],
    ["Listen once start to finish, then write a three-sentence review without using the words good, sad or vibe.","moody"],
    ["Play it while you cook something you have never made. Note which song lands on which step.","chill"],
    ["Follow only the bass for a whole song. Then do the same with the drums.","energetic"],
    ["Put it on at sunrise or sunset and pick the track that matches the light.","dreamy"],
    ["Text one friend the track you would put on their birthday playlist, and why.","chill"],
    ["Listen on the train or bus and people-watch. Give one stranger a theme song from the album.","moody"],
    ["Find the moment in a song where everything drops out. Listen to it three times.","dreamy"],
    ["Dance to the whole first side alone in your room. Yes, the whole side.","energetic"],
    ["Read the album credits while it plays and look up one person you have never heard of.","chill"],
    ["Write down the first memory each track brings up, even if it makes no sense.","moody"],
    ["Listen at low volume while studying and notice which track pulls you away from the page.","dreamy"],
    ["Make a three-song mini playlist starting with your favorite track here.","energetic"]
  ];
  var GDATA = window.MPG_GENRES || {};
  var GORDER = Object.keys(GDATA);
  var GENRES = {}; GORDER.forEach(function(g){ GENRES[g] = GDATA[g].name; });
  var STYLES = {}, SORDER = {};
  GORDER.forEach(function(g){ SORDER[g] = Object.keys(GDATA[g].styles); SORDER[g].forEach(function(c){ var s = GDATA[g].styles[c]; STYLES[c] = {g:g, n:s.n, d:s.d, a:s.a||[]}; }); });
  /* ---------- glossary and beginner prompts ---------- */
  var GLO = window.MPG_GLOSS || {}, EZ = window.MPG_EASY || {};
  var GTERMS = {}, GLIST = [], GAMAP = {}, GALIAS = [];
  (Array.isArray(GLO.terms) ? GLO.terms : []).forEach(function(t){
    if(!Array.isArray(t) || !t[0] || !t[1] || !t[3]) return;
    var T = {id:String(t[0]), n:String(t[1]), d:String(t[3]), ex:Array.isArray(t[4]) ? t[4] : null}; GTERMS[T.id] = T; GLIST.push(T);
    (Array.isArray(t[2]) ? t[2] : []).forEach(function(a){ a = String(a).toLowerCase(); if(a && !GAMAP[a]){ GAMAP[a] = T.id; GALIAS.push(a); } });
  });
  GLIST.sort(function(a,b){ return a.n.toLowerCase().localeCompare(b.n.toLowerCase()); });
  GALIAS.sort(function(a,b){ return b.length-a.length; });
  var GRE = GALIAS.length ? new RegExp("(^|[^A-Za-z0-9'\\-])("+GALIAS.map(function(a){ return a.replace(/[.*+?^${}()|[\]\\]/g,"\\$&"); }).join("|")+")(?=$|[^A-Za-z0-9\\-])", "gi") : null;
  // Words that are music terms only in some uses: "flows into" is a verb, "bars" are pubs unless counted or rapped.
  var GRULE = {
    flow: function(b, a){ return !/^\s+(into|from|through|over|out|back|between|together)\b/i.test(a); },
    flows: function(b, a){ return !/^\s+(into|from|through|over|out|back|between|together)\b/i.test(a); },
    bars: function(b, a){ return /(\d|rap|rapped|political|his|her|their|sharp|hard|trading|trade|trades|16|eight)\s*$/i.test(b); }
  };
  var GCAP = {mellotron:1, mellotrons:1, hammond:1, rhodes:1, "auto-tune":1, ep:1, eps:1, bpm:1, wurlitzer:1, keytracks:1};
  function plainStyle(c){ return (GLO.styles && GLO.styles[c]) || ""; }
  function plainGenre(g){ return (GLO.genres && GLO.genres[g]) || ""; }
  var DEEP = window.MPG_DEEP || {g:{}, s:{}};
  function arr(x){ return Array.isArray(x) ? x : []; }
  function styleChip(c){ return STYLES[c] ? '<a class="chip sm" href="'+styleHref(c)+'" title="'+esc(plainStyle(c))+'">'+esc(STYLES[c].n)+' <small>'+esc(GENRES[STYLES[c].g]||"")+'</small></a>' : ''; }
  function deepGenreHtml(g){
    var x = DEEP.g && DEEP.g[g]; if(!x) return '';
    return '<div class="two deep">'+
      '<section class="page"><h3>History</h3>'+arr(x.h).map(function(p){ return '<p>'+gl(p, 2)+'</p>'; }).join("")+
        (x.sceneContext ? '<h4>Scenes &amp; historical branches</h4><p>'+gl(x.sceneContext,3)+'</p>' : '')+(arr(x.t).length ? '<h4>Timeline</h4><ol class="tl">'+arr(x.t).map(function(t){ return '<li><b>'+esc(t[0])+'</b><span>'+esc(t[1])+'</span></li>'; }).join("")+'</ol>' : '')+'</section>'+
      '<section class="page"><h3>What it sounds like</h3>'+(x.s ? '<p>'+gl(x.s, 4)+'</p>' : '')+
        (arr(x.k).length ? '<h4>Key characteristics</h4><dl class="traits">'+arr(x.k).map(function(k){ return '<div><dt>'+esc(k[0])+'</dt><dd>'+gl(k[1], 2)+'</dd></div>'; }).join("")+'</dl>' : '')+
        (x.listeningDetail ? '<h4>Listening more closely</h4><p>'+gl(x.listeningDetail,3)+'</p>' : '')+(arr(x.tips).length ? '<h4>How to listen</h4><ul class="tips">'+arr(x.tips).map(function(t){ return '<li>'+gl(t, 2)+'</li>'; }).join("")+'</ul>' : '')+'</section></div>';
  }
  function deepStyleHtml(c){
    var y = DEEP.s && DEEP.s[c]; if(!y) return '';
    var from = arr(y.from).filter(function(z){ return STYLES[z] && z!==c; }), to = arr(y.to).filter(function(z){ return STYLES[z] && z!==c; });
    return '<div class="two deep">'+
      '<section class="page"><h3>History</h3>'+(y.h ? String(y.h).split(/\n\n+/).map(function(p){return '<p>'+gl(p, 3)+'</p>';}).join('') : '')+
        '<dl class="facts">'+(y.era ? '<div><dt>Peak years</dt><dd>'+esc(y.era)+'</dd></div>' : '')+(y.where ? '<div><dt>Key places</dt><dd>'+esc(y.where)+'</dd></div>' : '')+'</dl>'+(y.sceneContext ? '<h4>Scene context &amp; historical pathways</h4><p>'+gl(y.sceneContext,3)+'</p>' : '')+
        (from.length ? '<h4>Grew out of</h4><div class="chips">'+from.map(styleChip).join("")+'</div>' : '')+
        (to.length ? '<h4>Led to</h4><div class="chips">'+to.map(styleChip).join("")+'</div>' : '')+(arr(y.sources).length ? '<h4>Further reading &amp; sources</h4><ul class="tips source-list">'+arr(y.sources).map(function(src){return '<li><a href="'+esc(src.url)+'" target="_blank" rel="noopener noreferrer">'+esc(src.name)+'</a></li>';}).join('')+'</ul>' : '')+'</section>'+
      '<section class="page"><h3>What it sounds like</h3>'+(y.s ? '<p>'+gl(y.s, 4)+'</p>' : '')+
        (y.listeningDetail ? '<h4>What to listen for in detail</h4><p>'+gl(y.listeningDetail,3)+'</p>' : '')+(arr(y.l).length ? '<h4>Listen for</h4><ul class="tips">'+arr(y.l).map(function(t){ return '<li>'+gl(t, 2)+'</li>'; }).join("")+'</ul>' : '')+
        '<p class="empty" style="margin-top:12px">New to these words? Tap any dotted word, or open the <a href="#/glossary/style-'+c+'">Glossary</a>.</p></section></div>';
  }
  // Escape text and turn up to `max` known music words into tappable definitions.
  function gl(text, max){
    text = String(text==null ? "" : text); if(!GRE) return esc(text);
    max = max || 3; var out = "", last = 0, used = {}, n = 0, m;
    GRE.lastIndex = 0;
    while(n<max && (m = GRE.exec(text))){
      var word = m[2], low = word.toLowerCase(), id = GAMAP[low], start = m.index + m[1].length;
      if(!id || used[id]) continue;
      if(GRULE[low] && !GRULE[low](text.slice(0, start), text.slice(start+word.length))) continue;
      if(/[A-Z]/.test(word.charAt(0)) && !GCAP[low]){ var before = text.slice(0, start).replace(/\s+$/,""); if(before && !/[.!?:;"“(]$/.test(before)) continue; }
      out += esc(text.slice(last, start))+'<button type="button" class="gl" data-act="gl" data-g="'+id+'" aria-expanded="false">'+esc(word)+'</button>';
      last = start+word.length; used[id] = 1; n++;
    }
    return out+esc(text.slice(last));
  }
  function easyOn(){ return state.pmode==="easy"; }
  function easyPool(g){ var a = (EZ.g && EZ.g[g]) || [], b = EZ.all || []; return a.concat(b); }
  function easyPick(r, salt){ var pool = easyPool(r[4]); return pool.length ? pool[fnv("ez|"+(salt||"")+r[0]+"|"+r[1]) % pool.length] : (r[10] || ""); }
  function easySet(rs){
    var used = {};
    return rs.map(function(r){ var pool = easyPool(r[4]); if(!pool.length) return r[10] || ""; var i = fnv("ez|"+r[0]+"|"+r[1]) % pool.length, g = 0; while(used[pool[i]] && g++<pool.length) i = (i+1) % pool.length; used[pool[i]] = 1; return pool[i]; });
  }
  function deeperHtml(t){ return t ? '<details class="deeper"><summary>Ready to go deeper?</summary><p>'+gl(t)+'</p></details>' : ''; }
  var ERAS = {any:"Any era", pre60:"before 1960", "1960":"the '60s", "1970":"the '70s", "1980":"the '80s", "1990":"the '90s", "2000":"the 2000s", "2010":"the 2010s", "2020":"the 2020s"};
  var ERA_ORDER = ["pre60","1960","1970","1980","1990","2000","2010","2020"];
  var ERA_SHORT = {pre60:"Pre-'60", "1960":"'60s", "1970":"'70s", "1980":"'80s", "1990":"'90s", "2000":"2000s", "2010":"2010s", "2020":"2020s"};
  var LENS = {1:"Under 40 min", 2:"40–60 min", 3:"Over an hour"};
  var LENS_TXT = {1:"under 40 minutes", 2:"40 to 60 minutes", 3:"over an hour"};
  var LEN_MIN = {1:35, 2:50, 3:75};
  var AP = 1295; // set-code index meaning "this album's own prompt"
  // [title, artist, year, mood, genre, sound, when, canon(1)/deep(0), length 1-3, style tags, album prompt]
  var RECS = window.MPG_ALBUMS || [];
  var NEAR = {chill:["dreamy","moody","energetic"], dreamy:["chill","moody","energetic"], moody:["dreamy","chill","energetic"], energetic:["moody","chill","dreamy"]};
  var SKINS = {vinyl:"Vinyl",midnight:"Midnight",paper:"Paper",garden:"Garden"};
  var OFFLINE = !!window.MPG_OFFLINE;
  var state = {mood:"any", genre:"any", style:"any", genres:[], styles:[], xo:"on", era:"any", depth:"any", len:"any", show:"all", pmode:"album", set:0, current:[]};
  var root = document.documentElement, list = document.getElementById("cards");

  /* ---------- helpers ---------- */
  var storageHealth = {ok:null, message:"Not checked yet"};
  function updateStorageStatus(){
    var el=document.getElementById("saveStatus");
    if(!el) return;
    el.textContent=storageHealth.ok===true?"● Saved locally":storageHealth.ok===false?"! Save problem":"● Local saving not checked";
    el.title=storageHealth.message;
    el.setAttribute("aria-label",storageHealth.message);
  }
  function store(k,v){
    try{
      localStorage.setItem(profileStorageKey(k),v);
      var ok=localStorage.getItem(profileStorageKey(k))===String(v);
      storageHealth={ok:ok,message:ok?"Changes are being saved in this browser's local storage.":"A saved value could not be verified. Export a backup and check browser storage permissions."};
      updateStorageStatus(); return ok;
    }catch(e){
      storageHealth={ok:false,message:"The browser blocked local saving ("+(e&&e.name||"storage error")+"). Export anything still available and check browser storage settings."};
      updateStorageStatus(); return false;
    }
  }
  function load(k){ try{ return localStorage.getItem(profileStorageKey(k)); }catch(e){ storageHealth={ok:false,message:"The browser could not read local saved data."}; updateStorageStatus(); return null; } }
  function checkStorage(){
    var key="storage-check-"+Date.now()+"-"+Math.random().toString(36).slice(2);
    try{localStorage.setItem(profileStorageKey(key),"ok");var ok=localStorage.getItem(profileStorageKey(key))==="ok";localStorage.removeItem(profileStorageKey(key));storageHealth={ok:ok,message:ok?"Local storage write, read and delete test passed for the active profile.":"Local storage test failed verification."};}
    catch(e){try{localStorage.removeItem(profileStorageKey(key));}catch(ignore){}storageHealth={ok:false,message:"Local storage test failed: "+(e&&e.name||"unknown error")};}
    updateStorageStatus(); return storageHealth;
  }
  function shuffle(a){ a=a.slice(); for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1));var t=a[i];a[i]=a[j];a[j]=t;} return a; }
  function cap(s){ return s.charAt(0).toUpperCase()+s.slice(1); }
  function esc(s){ return String(s).replace(/[&<>"']/g,function(c){return {"&":"&amp;","<":"&lt;",">":"&gt;","\"":"&quot;","'":"&#39;"}[c];}); }
  function pad(n){ return (n<10?"0":"")+n; }
  function fnv(s){ var h=0x811c9dc5; for(var i=0;i<s.length;i++){ h^=s.charCodeAt(i); h=Math.imul(h,0x01000193)>>>0; } return h>>>0; }
  function keyOf(r){ return "a"+fnv(r[0]+"|"+r[1]).toString(36); }
  function eraOf(y){ return y<1960 ? "pre60" : String(Math.floor(y/10)*10); }
  function whenText(w){ return /^when /.test(w) ? 'Put it on '+w+'.' : 'Put it on for '+w+'.'; }
  function amUrl(r){ return "https://music.apple.com/us/search?term="+encodeURIComponent(r[0]+" "+r[1]); }
  /* KeyTracks + Spotify "The Sound of" playlists */
  var SOUNDS = window.MPG_SOUNDS || [], KT = window.MPG_TRACKS || {}, KTID = window.MPG_TRACKIDS || {};
  function ktOf(r){ return KT[r[0]+"|"+r[1]] || null; }
  var TOPT = {}; (window.MPG_TOPSONGS || []).forEach(function(x){ TOPT[x[1]+"|"+x[2]] = x[0]; });
  function topRank(r, t){ return TOPT[r[0]+"|"+r[1]+"|"+t] || 0; }
  function topBadge(n){ return n ? ' <span class="topb" title="No. '+n+' on Rate Your Music\'s all-time top songs chart">★ #'+n+'</span>' : ''; }
  var VINCE = {}; (window.MPG_VINCENT || []).forEach(function(k, i){ VINCE[k] = i+1; });
  function isV(r){ return !!VINCE[r[0]+"|"+r[1]]; }
  function vList(){ return RECS.filter(isV).sort(function(a,b){ return VINCE[a[0]+"|"+a[1]]-VINCE[b[0]+"|"+b[1]]; }); }
  var VBADGE = '<span class="vbadge" title="On Vincent\'s Favorite Albums topster">Vincent recommends</span>';
  function trackParts(t, r){ var i = t.lastIndexOf("@"); return i>0 ? {t:t.slice(0,i), a:t.slice(i+1)} : {t:t, a:r[1]}; }
  var SPC = {}; try{ SPC = JSON.parse(load("spc") || "{}") || {}; }catch(e){ SPC = {}; }
  function spSaveCache(){ store("spc", JSON.stringify(SPC)); }
  function spSafe(u){ return typeof u==="string" && u.indexOf("https://")===0 ? u : ""; }
  function spTrackUrl(t, a){ var c = SPC["T|"+t+"|"+a], id = KTID[t+"|"+a]; return c && spSafe(c.url) ? c.url : id ? "https://open.spotify.com/track/"+id : "https://open.spotify.com/search/"+encodeURIComponent(t+" "+a); }
  function spAlbumUrl(r){ var c = SPC["A|"+r[0]+"|"+r[1]]; return c && spSafe(c.url) ? c.url : "https://open.spotify.com/search/"+encodeURIComponent(r[0]+" "+r[1]); }
  function spPlUrl(id){ return "https://open.spotify.com/playlist/"+id; }
  function soundsAt(t){ return SOUNDS.filter(function(s){ return s[3]===t; }); }
  function soundsIn(g){ return SOUNDS.filter(function(s){ return s[3].indexOf(g+"/")===0; }); }
  function soundLink(s, cls){ return '<a class="'+(cls||"chip sm")+'" target="_blank" rel="noopener" href="'+spPlUrl(s[1])+'" title="Spotify playlist by thesoundsofspotify'+(s[2]?', saved in the connected Spotify library':'')+'">▶ The Sound of '+esc(s[0])+(s[2] ? ' <span class="badge">saved</span>' : '')+'</a>'; }
  function soundTarget(s){ if(!s[3]) return '<a href="#/genres">Genres</a>'; var p = s[3].split("/"); return p[1] ? '<a href="'+styleHref(p[1])+'">'+esc(STYLES[p[1]].n)+'</a>' : '<a href="#/genre/'+p[0]+'">'+esc(GENRES[p[0]])+'</a>'; }
  function ktItems(r, n){ var t = ktOf(r) || []; return t.slice(0, n||t.length).map(function(x){ return trackParts(x, r); }); }
  function ktLink(p, r){ var v = KTID[p.t+"|"+p.a] || SPC["T|"+p.t+"|"+p.a]; return '<a target="_blank" rel="noopener" href="'+esc(spTrackUrl(p.t, p.a))+'" title="'+(v ? 'Open this track in Spotify' : 'Search Spotify for this track')+'">'+esc(p.t)+'</a>'+(p.a!==r[1] ? ' <small>'+esc(p.a)+'</small>' : '')+topBadge(topRank(r, p.t))+(v ? ' <span class="badge">Spotify ✓</span>' : ''); }
  function ktListHtml(r, n){ return '<ol class="ktl">'+ktItems(r, n).map(function(p){ return '<li>'+ktLink(p, r)+'</li>'; }).join("")+'</ol>'; }
  function ktCard(r, n){ return '<div class="ktal"><button class="at" data-act="open" data-k="'+r.k+'">'+esc(r[0])+'</button><div class="aa"><a href="'+artistHref(r[1])+'">'+esc(r[1])+'</a> · '+r[2]+'</div>'+ktListHtml(r, n)+'</div>'; }
  function ktBlock(rs, opt){
    opt = opt || {}; rs = rs.filter(ktOf);
    var max = opt.max || rs.length, top = rs.slice(0, max), more = rs.slice(max);
    var nT = top.reduce(function(s,r){ return s+Math.min(ktOf(r).length, opt.n||9); },0);
    var sounds = opt.sounds || [];
    if(!top.length && !sounds.length) return '';
    return '<section class="page"><div class="split"><h3>KeyTracks</h3><span class="empty" style="margin:0">'+(top.length ? plural(nT,"track")+' from '+plural(top.length,"album")+', grouped by album · tracks open in Spotify' : '')+'</span></div>'+
      (opt.intro ? '<p class="empty" style="margin:4px 0 0">'+opt.intro+'</p>' : '')+
      (sounds.length ? '<div class="chips" style="margin-top:10px">'+sounds.map(function(s){ return soundLink(s); }).join("")+'</div>' : '')+
      (top.length ? '<div class="ktgrid">'+top.map(function(r){ return ktCard(r, opt.n); }).join("")+'</div>' : '')+
      (more.length ? '<details style="margin-top:12px"><summary style="cursor:pointer;font-weight:600">More KeyTracks ('+plural(more.length,"album")+')</summary><div class="ktgrid">'+more.map(function(r){ return ktCard(r, opt.n); }).join("")+'</div></details>' : '')+'</section>';
  }
  function toast(msg){ var t=document.getElementById("toast"); t.textContent=msg; t.classList.add("show"); clearTimeout(toast.t); toast.t=setTimeout(function(){ t.classList.remove("show"); },2200); }
  function notice(msg){ document.getElementById("notice").textContent = msg || ""; }
  function norm(s){ return String(s).normalize ? String(s).normalize("NFKD").replace(/[̀-ͯ]/g,"").toLowerCase() : String(s).toLowerCase(); }
  function plural(n, one, many){ return n+" "+(n===1 ? one : (many||one+"s")); }
  function pct(a,b){ return b ? Math.round(a/b*1000)/10 : 0; }
  function fmt1(x){ return (Math.round(x*10)/10).toFixed(1); }
  function fmtDate(t){ if(!t) return ""; var d = new Date(t); return d.toLocaleDateString(undefined,{month:"short",day:"numeric",year:"numeric"}); }
  function dayKey(t){ var d = new Date(t); return d.getFullYear()+"-"+pad(d.getMonth()+1)+"-"+pad(d.getDate()); }
  function monthOf(t){ var d = new Date(t); return d.getFullYear()+"-"+pad(d.getMonth()+1); }
  function artistHref(a){ return "#/artist/"+encodeURIComponent(a); }
  function styleHref(c){ return "#/genre/"+STYLES[c].g+"/"+c; }

  var BYKEY = {}, ARTISTS = {}, STYLE_N = {};
  RECS.forEach(function(r){
    r.k = keyOf(r); BYKEY[r.k] = r;
    r.s = String(r[9]||"").split(/\s+/).filter(function(c){ return STYLES[c]; });
    r.s.forEach(function(c){ STYLE_N[c] = (STYLE_N[c]||0)+1; });
    (ARTISTS[r[1]] = ARTISTS[r[1]] || []).push(r);
    r.q = " "+norm(r[0]+" "+r[1]+" "+r[2]+" "+GENRES[r[4]]+" "+r.s.map(function(c){ return STYLES[c].n; }).join(" ")).replace(/[^a-z0-9]+/g," ")+" ";
  });
  // Genre classification v1.3 (see app/classifications.js). Row field 5 (r[4]) stays the primary genre.
  // Crossover genres: an explicit reviewed record wins; otherwise each style's home genre plus the curated crossover table.
  var TAX = window.MPG_TAXONOMY || {cross:{}}, CLS = window.MPG_CLASS || {};
  var GSRC_LABEL = {reviewed:"set by review", style:"from its style tags", cross:"a common crossover of its styles"};
  function genreClassifications(r){
    var primary = r[4], sec = [], src = {}, rec = CLS[r[0]+"|"+r[1]] || null, cross = TAX.cross || {};
    function add(g, how){ if(GDATA[g] && g!==primary && sec.indexOf(g)<0){ sec.push(g); src[g] = how; } }
    if(rec && Array.isArray(rec.g2)) rec.g2.forEach(function(g){ add(g, "reviewed"); });
    else {
      r.s.forEach(function(c){ if(STYLES[c]) add(STYLES[c].g, "style"); });
      r.s.forEach(function(c){ (cross[c] || []).forEach(function(g){ add(g, "cross"); }); });
    }
    if(rec && Array.isArray(rec.not)) sec = sec.filter(function(g){ return rec.not.indexOf(g)<0; });
    r.primaryGenres = [primary]; r.secondaryGenres = sec; r.genreSrc = src; r.genreTags = [primary].concat(sec);
    r.subgenres = r.s.slice(); r.cls = rec; return r;
  }
  RECS.forEach(genreClassifications);
  // Search text gets the crossover genre names once they exist (v1.2 read them before they were set, which stopped the app).
  RECS.forEach(function(r){ if(r.secondaryGenres.length) r.q += norm(r.secondaryGenres.map(function(g){ return GENRES[g]; }).join(" ")).replace(/[^a-z0-9]+/g," ")+" "; });
  function genreChipsForAlbum(r){ return r.genreTags.map(function(g,i){ return '<a class="chip sm" href="#/genre/'+g+'"'+(i ? ' title="Crossover genre, '+esc(GSRC_LABEL[r.genreSrc[g]]||"")+'"' : ' title="Primary genre"')+'>'+esc(GENRES[g])+'<small>'+(i===0?'primary':'crossover')+'</small></a>'; }).join(''); }
  var CLS_STATUS = {"ai-reviewed":"AI editorial review", "source-checked":"Checked against a source", "added":"Added to the collection"};
  function classHtml(r){
    var rec = r.cls, bits = [];
    if(!rec) bits.push("Original curation; not individually reviewed yet.");
    else {
      bits.push(esc(CLS_STATUS[rec.status]||rec.status)+(rec.ver ? " (v"+esc(rec.ver)+")" : "")+(rec.conf ? " · "+esc(rec.conf)+" confidence" : "")+".");
      if(rec.why) bits.push(esc(rec.why));
      if(rec.was) bits.push('<small>Previously: '+(rec.was.p && GENRES[rec.was.p] ? esc(GENRES[rec.was.p]) : esc(GENRES[r[4]]))+(rec.was.st ? " · "+String(rec.was.st).split(/\s+/).filter(function(c){ return STYLES[c]; }).map(function(c){ return esc(STYLES[c].n); }).join(", ") : "")+'</small>');
      if(rec.ev) bits.push('<small>Evidence: '+(/^https?:\/\//.test(rec.ev) ? '<a target="_blank" rel="noopener" href="'+esc(rec.ev)+'">'+esc(rec.ev.replace(/^https?:\/\/(www\.)?/,"").slice(0,60))+'</a>' : esc(rec.ev))+'</small>');
    }
    return '<section class="panel cls" style="margin-top:12px"><h3>Classification</h3><div class="chips">'+genreChipsForAlbum(r)+'</div>'+
      '<p class="empty" style="margin:8px 0 0">Styles: '+r.s.map(function(c){ return '<a href="'+styleHref(c)+'">'+esc(STYLES[c].n)+'</a>'; }).join(" · ")+'</p>'+
      (r.secondaryGenres.length ? '<p class="empty" style="margin:4px 0 0">Why the crossovers: '+r.secondaryGenres.map(function(g){ return esc(GENRES[g])+' ('+esc(GSRC_LABEL[r.genreSrc[g]]||"")+')'; }).join("; ")+'.</p>' : '')+
      '<p class="clsrev"><b>Review:</b> '+bits.join(" ")+'</p></section>';
  }
  var TIDX = [];
  RECS.forEach(function(r){ ktItems(r).forEach(function(p){ TIDX.push({r:r, p:p, q:" "+norm(p.t+" "+p.a).replace(/[^a-z0-9]+/g," ")+" "}); }); });
  // Collaborations: link the parts of a credit that are artists in their own right.
  var ALSO = {};
  Object.keys(ARTISTS).forEach(function(name){
    var parts = name.split(/\s+&\s+|,\s+|\s+and\s+|\s+feat\.?\s+|\s+with\s+|\s+x\s+/i).map(function(x){ return x.trim(); });
    parts.forEach(function(part){
      // One-word parts only count in two-name credits, so "Earth, Wind & Fire" never links to Earth.
      if(part && part!==name && ARTISTS[part] && (part.indexOf(" ")>0 || parts.length===2)) (ALSO[part] = ALSO[part] || []).push(name);
    });
  });

  /* ---------- similarity ---------- */
  var STOP = {};
  ("the and with for from its his her their into over under like more than that this those these out one two all are was were has have who whom when where which while also just very much most many some any every each other such only own same both few after before about across along around near off onto upon still even yet then them they she him our your you not but nor can could would should will may might must shall did does done had being been here there what whose why how lot full big new old little long short early late first last one-man two-piece five six seven ten album albums record records song songs set sets track tracks side plus mostly kind sort way ways sound sounds music made making make makes back down along").split(" ").forEach(function(w){ STOP[w]=1; });
  function tokens(s){
    var o = {};
    String(s).toLowerCase().replace(/[^a-z0-9'\- ]+/g," ").split(/\s+/).forEach(function(w){
      w = w.replace(/^[-']+|[-']+$/g,"").replace(/'s$/,"").replace(/'/g,"");
      if(!w) return;
      var parts = w.indexOf("-")>0 ? [w].concat(w.split("-")) : [w];
      parts.forEach(function(p){
        if(p.length<3 || STOP[p] || /^\d+$/.test(p)) return;
        if(p.length>4 && /s$/.test(p) && !/(ss|us|is)$/.test(p)) p = p.slice(0,-1);
        o[p] = 1;
      });
    });
    return o;
  }
  var DF = {};
  RECS.forEach(function(r){ r.t = tokens(r[5]); for(var w in r.t) DF[w]=(DF[w]||0)+1; });
  var NREC = RECS.length || 1;
  function idf(w){ return Math.log(NREC/(DF[w]||1)); }
  function sim(a, b){
    var s = 0;
    if(b[4]===a[4]) s += 2.2;
    var shared = 0; for(var i=0;i<a.s.length;i++){ if(b.s.indexOf(a.s[i])>=0) shared++; }
    s += Math.min(shared,2)*1.4;
    if(b[3]===a[3]) s += 1;
    var dy = Math.abs(b[2]-a[2]); s += dy<=3 ? 1.6 : dy<=8 ? 1 : dy<=15 ? 0.4 : 0;
    var kw = 0; for(var w in a.t){ if(b.t[w]) kw += idf(w); }
    s += Math.min(kw,9)*0.6;
    if(b[1]===a[1]) s += 1.2;
    return s;
  }
  function related(a, n){
    var scored = [];
    for(var i=0;i<RECS.length;i++){ var b = RECS[i]; if(b===a) continue; var s = sim(a,b); if(s>2.8) scored.push([s,b]); }
    scored.sort(function(x,y){ return y[0]-x[0]; });
    var out = [], artists = {};
    for(var j=0;j<scored.length && out.length<n;j++){
      var c = scored[j][1];
      if(artists[c[1]]) continue;
      artists[c[1]] = 1; out.push(c);
    }
    return out;
  }

  /* ---------- Heard / Loved / ratings / notes ---------- */
  var marks = {};
  try{ marks = JSON.parse(load("marks")||"{}") || {}; }catch(e){ marks = {}; }
  function clampR(v){ v = Math.round((+v||0)*2)/2; return v<0 ? 0 : v>5 ? 5 : v; }
  function getM(k){ return marks[k] || {h:false,l:false,n:"",nt:0,r:0}; }
  function isH(k){ return !!(marks[k] && marks[k].h); }
  function isL(k){ return !!(marks[k] && marks[k].l); }
  function rOf(k){ return (marks[k] && marks[k].r) || 0; }
  function noteOf(k){ return (marks[k] && marks[k].n) || ""; }
  // "Not for me": albums the listener has set aside. Kept in this browser (mpg-nfm) so the synced Heard/Loved/rating
  // records keep their existing shape. Hidden from For You and from generated sets; used as a negative signal.
  var NFM = {};
  try{ NFM = JSON.parse(load("nfm")||"{}") || {}; }catch(e){ NFM = {}; }
  function isX(k){ return !!NFM[k]; }
  function setNfm(k, on){
    if(on) NFM[k] = Date.now(); else delete NFM[k];
    store("nfm", JSON.stringify(NFM)); refreshMarks(k); showCount();
    if(cur.v==="foryou") renderRecs();
    toast(on ? "Set aside: it won't be suggested again. Undo from the album page." : "Back in your suggestions");
  }
  function saveLocal(){ store("marks", JSON.stringify(marks)); }
  var remote = {col:null, ready:false, pending:{}};
  var writing = {}, again = {}, noteTimers = {};
  function setSync(s){
    var t = {local:PROFILE_ID === "dad" ? "Dad’s ratings, notes and listening history are saved separately in this browser." : "Heard, Loved, ratings, notes and your log are saved in this browser.",
             loading:"Connecting to your Claude account…",
             synced:"Heard, Loved, ratings, notes and your log are saved to your Claude account, so they follow you across devices.",
             slow:"Can't reach your saved list yet. Changes are kept in this browser and will sync when it connects."}[s] || "";
    document.getElementById("sync").textContent = t;
  }
  function commit(k, m, delay){
    m.n = (m.n||"").slice(0,1000); m.r = clampR(m.r);
    if(m.h || m.l || m.n.trim() || m.r) marks[k] = {h:!!m.h, l:!!m.l, n:m.n, nt:m.nt||0, r:m.r, s:0}; else delete marks[k];
    saveLocal(); refreshMarks(k); renderProgress(); renderNotes(); liveRefresh();
    if(!remote.ready){ remote.pending[k] = 1; return; }
    if(delay){ clearTimeout(noteTimers[k]); noteTimers[k] = setTimeout(function(){ writeRemote(k); }, delay); }
    else writeRemote(k);
  }
  function writeRemote(k){
    if(!remote.col) return;
    if(writing[k]){ again[k] = 1; return; }
    writing[k] = 1;
    var m = marks[k], ref, p;
    try{
      ref = remote.col.doc(k);
      p = m ? ref.set({h:!!m.h, l:!!m.l, n:m.n||"", nt:m.nt||0, r:m.r||0}) : ref.delete();
    }catch(e){ p = Promise.reject(e); }
    p.then(function(){ if(marks[k]) marks[k].s = 1; saveLocal(); }, function(e){
      if(e && e.code==="invalid_argument"){ remote.col = null; remote.ready = false; setSync("local"); } else setSync("slow");
    })
     .then(function(){ writing[k] = 0; if(again[k]){ again[k] = 0; writeRemote(k); } });
  }
  function heardNow(k, wasHeard){ if(!wasHeard && isH(k) && autoLog() && !logCount(k)){ addLog(k, Date.now(), true); } }
  function toggle(k, field){
    var m = Object.assign({}, getM(k)), was = isH(k);
    m[field] = !m[field];
    if(field==="l" && m.l) m.h = true;
    if(field==="h" && !m.h){ m.l = false; m.r = 0; }
    commit(k, m); heardNow(k, was);
  }
  function setRating(k, v){
    var m = Object.assign({}, getM(k)), was = isH(k);
    m.r = clampR(v); if(m.r) m.h = true;
    commit(k, m); heardNow(k, was);
  }
  function setNote(k, text){
    var m = Object.assign({}, getM(k));
    m.n = text; m.nt = Date.now();
    commit(k, m, 900);
  }

  /* ---------- listening log ---------- */
  var logs = {};
  try{ logs = JSON.parse(load("log")||"{}") || {}; }catch(e){ logs = {}; }
  Object.keys(logs).forEach(function(id){ var e = logs[id]; if(!e || !BYKEY[e.k] || !e.t){ delete logs[id]; return; } if(!e.m) e.m = monthOf(e.t); });
  var logDel = {};
  try{ logDel = JSON.parse(load("logdel")||"{}") || {}; }catch(e){ logDel = {}; }
  function saveLog(){ store("log", JSON.stringify(logs)); store("logdel", JSON.stringify(logDel)); }
  function autoLog(){ return load("autolog")!=="0"; }
  function newId(){ return "l"+Date.now().toString(36)+Math.floor(Math.random()*1679616).toString(36); }
  function logCount(k){ var n = 0; for(var id in logs){ if(logs[id].k===k) n++; } return n; }
  function logList(){ return Object.keys(logs).map(function(id){ var e = logs[id]; return {id:id, k:e.k, t:e.t}; }).sort(function(a,b){ return b.t-a.t; }); }
  function addLog(k, t, auto){
    var id = newId(); logs[id] = {k:k, t:t, m:monthOf(t), s:0}; saveLog();
    logRemote(id, logs[id].m, {k:k, t:t});
    toast(auto ? "Marked heard and logged a listen for today" : "Logged a listen");
    refreshMarks(k); liveRefresh();
  }
  function removeLog(id){
    var e = logs[id]; if(!e) return;
    delete logs[id];
    if(e.s || remote.ready){ if(remote.ready) logRemote(id, e.m, null); else logDel[id] = e.m; }
    saveLog(); refreshMarks(e.k); liveRefresh();
  }
  function moveLog(id, t){
    var e = logs[id]; if(!e || !t) return;
    var oldM = e.m; e.t = t; e.m = monthOf(t); e.s = 0; saveLog();
    if(oldM!==e.m){ if(remote.ready) logRemote(id, oldM, null); else logDel[id] = oldM; }
    logRemote(id, e.m, {k:e.k, t:t}); liveRefresh();
  }
  function logRemote(id, month, val){
    if(!remote.col || !remote.ready) return;
    var ref = remote.col.doc("log-"+month), patch = {e:{}}; patch.e[id] = val;
    var p; try{ p = ref.update(patch); }catch(e){ p = Promise.reject(e); }
    p.catch(function(e){
      var missing = e && (e.code==="not_found" || /not.?found|does not exist|no such/i.test(String(e.message||"")));
      if(val && missing) return ref.set(patch);
      if(!val && missing) return;
      throw e;
    }).then(function(){ if(val && logs[id]){ logs[id].s = 1; saveLog(); } }, function(e){
      if(e && e.code==="invalid_argument"){ remote.col = null; remote.ready = false; setSync("local"); } else setSync("slow");
    });
  }

  function applySnap(snap){
    var next = {}, nextLog = {}, pushLog = [], pushDel = [];
    snap.docs.forEach(function(d){
      var v = d.data() || {};
      if(d.id.indexOf("log-")===0){
        var e = v.e || {}, m = d.id.slice(4);
        Object.keys(e).forEach(function(id){ var x = e[id]; if(x && x.k && BYKEY[x.k]) nextLog[id] = {k:x.k, t:+x.t||0, m:m, s:1}; });
        return;
      }
      if(v.h || v.l || (v.n && String(v.n).trim()) || v.r) next[d.id] = {h:!!v.h, l:!!v.l, n:String(v.n||""), nt:+v.nt||0, r:clampR(v.r), s:1};
    });
    var push = [];
    if(!remote.ready){
      // Keep what was saved in this browser but never reached the account, and this visit's changes.
      Object.keys(marks).forEach(function(k){ var m = marks[k]; if((!m.s && !next[k]) || remote.pending[k]){ next[k] = m; push.push(k); } });
      Object.keys(remote.pending).forEach(function(k){ if(!marks[k] && next[k]){ delete next[k]; push.push(k); } });
      remote.pending = {};
      Object.keys(logDel).forEach(function(id){ if(nextLog[id] && nextLog[id].m===logDel[id]) delete nextLog[id]; pushDel.push([id, logDel[id]]); });
      logDel = {};
      Object.keys(logs).forEach(function(id){ var x = logs[id]; if(x.s) return; var y = nextLog[id]; if(!y || y.t!==x.t || y.m!==x.m){ nextLog[id] = x; pushLog.push(id); } });
    } else {
      Object.keys(logs).forEach(function(id){ if(!logs[id].s && !nextLog[id]) nextLog[id] = logs[id]; });
    }
    // Never overwrite a note box that is being typed in.
    var active = document.activeElement;
    if(active && active.classList && active.classList.contains("noteta")){ var ak = active.getAttribute("data-k"); if(marks[ak]) next[ak] = marks[ak]; }
    marks = next; logs = nextLog; saveLocal(); saveLog();
    remote.ready = true; setSync("synced");
    refreshAll();
    push.forEach(function(k){ writeRemote(k); });
    pushLog.forEach(function(id){ var e = logs[id]; if(e) logRemote(id, e.m, {k:e.k, t:e.t}); });
    pushDel.forEach(function(x){ logRemote(x[0], x[1], null); });
  }
  function initRemote(){
    // Cloud sync remains attached to the primary profile only until remote profile isolation is implemented.
    if(PROFILE_ID !== "you") { setSync("local"); return; }
    if(!window.claude || typeof window.claude.use !== "function") return;
    Promise.all([window.claude.use("user"), window.claude.use("db")]).then(function(res){
      var user = res[0], db = res[1];
      if(!user || !db) return;
      var canWrite = (user.can ? Promise.resolve(user.can("data.write")).catch(function(){ return null; }) : Promise.resolve(null));
      return canWrite.then(function(w){ if(w===false) return null; return user.id(); }).then(function(id){
        if(!id) return;
        var col; try{ col = db.collection("data/users/"+id); }catch(e){ return; }
        remote.col = col; setSync("loading");
        var timer = setTimeout(function(){ if(!remote.ready) setSync("slow"); }, 10000);
        col.onSnapshot(function(snap){
          if(snap.metadata && snap.metadata.fromCache && !remote.ready) return;
          clearTimeout(timer); applySnap(snap);
        }, function(){ clearTimeout(timer); remote.col = null; remote.ready = false; setSync("local"); });
      });
    }).catch(function(){});
  }

  /* ---------- small renderers ---------- */
  function starsHtml(k, label){
    var r = rOf(k), out = '<div class="rate"><div class="stars" role="slider" tabindex="0" data-role="stars" data-k="'+k+'" aria-label="'+esc(label||"Rating")+'" aria-valuemin="0" aria-valuemax="5" aria-valuenow="'+r+'" aria-valuetext="'+(r ? r+" out of 5 stars" : "Not rated")+'">';
    for(var i=1;i<=5;i++){ var f = r>=i ? 100 : r>=i-0.5 ? 50 : 0; out += '<span class="star" data-i="'+i+'"><span class="sf" style="width:'+f+'%"></span></span>'; }
    return out+'</div><span class="rv" data-role="rv" data-k="'+k+'">'+(r ? r.toFixed(1)+" ★" : "Rate it")+'</span></div>';
  }
  function paintStars(el, r){
    el.setAttribute("aria-valuenow", r); el.setAttribute("aria-valuetext", r ? r+" out of 5 stars" : "Not rated");
    Array.prototype.forEach.call(el.querySelectorAll(".star"), function(s){ var i = +s.getAttribute("data-i"); s.firstChild.style.width = (r>=i ? 100 : r>=i-0.5 ? 50 : 0)+"%"; });
  }
  function mksHtml(k){
    var bits = [], r = rOf(k), n = logCount(k);
    if(isL(k)) bits.push("♥"); else if(isH(k)) bits.push("✓");
    if(NFM[k]) bits.push("set aside");
    if(r) bits.push("<b>"+r.toFixed(1)+"★</b>");
    if(n) bits.push(n+"× logged");
    return bits.join(" · ");
  }
  function styleLinks(r){ return r.s.map(function(c){ return '<a href="'+styleHref(c)+'" title="'+esc(plainStyle(c))+'">'+esc(STYLES[c].n)+'</a>'; }).join(""); }
  function metaHtml(r){
    return '<div class="meta"><a href="#/genre/'+r[4]+'" title="'+esc(plainGenre(r[4]))+'">'+esc(GENRES[r[4]]||r[4])+'</a>'+styleLinks(r)+'<em>'+(r[7] ? "Canon" : "Deep cut")+'</em><em>'+LENS[r[8]]+'</em></div>';
  }
  function noteHtml(r){ return r[5] ? '<p class="note">'+gl(r[5], 2)+'<span class="when">'+esc(whenText(r[6]))+'</span></p>' : ''; }
  function actsHtml(r){
    var hasNote = !!noteOf(r.k);
    return starsHtml(r.k, "Rating for "+r[0])+'<div class="acts">'+
      '<button class="mk" data-act="h" data-k="'+r.k+'" aria-pressed="'+isH(r.k)+'">✓ Heard</button>'+
      '<button class="mk love" data-act="l" data-k="'+r.k+'" aria-pressed="'+isL(r.k)+'">♥ Loved</button>'+
      '<button class="mk" data-act="note" data-k="'+r.k+'" aria-expanded="false" aria-pressed="'+hasNote+'">✎ Note</button>'+
      '<button class="mk" data-act="log" data-k="'+r.k+'">＋ Log listen</button>'+
      '<button class="mk nfm" data-act="x" data-k="'+r.k+'" aria-pressed="'+isX(r.k)+'" title="Stop suggesting this album">✕ Not for me</button>'+
      '<a class="am" target="_blank" rel="noopener" href="'+esc(amUrl(r))+'">Apple Music ↗</a>'+
      '<a class="am" target="_blank" rel="noopener" href="'+esc(spAlbumUrl(r))+'">Spotify ↗</a></div>'+
      '<textarea class="noteta" data-k="'+r.k+'" maxlength="1000" placeholder="What did you notice? A moment, a sound, a feeling…" aria-label="Listening note for '+esc(r[0])+'" hidden></textarea>';
  }
  function relHtml(r){
    var rel = related(r, 3);
    if(!rel.length) return '';
    return '<div class="rel"><small>If you liked this, try</small>'+rel.map(function(x){
      return '<button class="rl" data-act="open" data-k="'+x.k+'"><b>'+esc(x[0])+'</b> <span>· '+esc(x[1])+' · '+x[2]+'</span></button>';
    }).join('')+'</div>';
  }
  function recHtml(r, label, opts){
    opts = opts || {};
    return '<div class="rec"><div><small>'+(label||"Put on")+'</small>'+(isV(r) ? VBADGE : '')+'<strong>'+esc(r[0])+'</strong><span class="by"><a href="'+artistHref(r[1])+'">'+esc(r[1])+'</a> · '+r[2]+'</span>'+metaHtml(r)+'</div>'+
      (opts.ap && r[10] ? (easyOn() ? '<p class="ap"><b>Try this:</b> '+gl(easyPick(r))+'</p>'+deeperHtml(r[10]) : '<p class="ap"><b>Listening prompt:</b> '+gl(r[10])+'</p>') : '')+
      (opts.deeper ? deeperHtml(opts.deeper) : '')+
      (ktOf(r) ? (opts.kt ? '<div class="kts"><h4>KeyTracks</h4>'+ktListHtml(r)+'</div>' : '<p class="ktline"><b>KeyTracks:</b> '+ktItems(r, 3).map(function(p){ return ktLink(p, r); }).join(" · ")+'</p>') : '')+
      noteHtml(r)+actsHtml(r)+relHtml(r)+'</div>';
  }
  function rowHtml(r, why){
    return '<li class="arow"><div><button class="at" data-act="open" data-k="'+r.k+'">'+esc(r[0])+'</button>'+
      '<div class="aa"><a href="'+artistHref(r[1])+'">'+esc(r[1])+'</a> · '+r[2]+' · '+esc(GENRES[r[4]])+(r.s.length ? ' · '+esc(STYLES[r.s[0]].n) : '')+(r[7] ? '' : ' · deep cut')+(isV(r) ? ' '+VBADGE : '')+'</div>'+
      '<div class="why">'+(why ? esc(why)+' · ' : '')+esc(r[3])+' mood · '+(r[8]&&LENS[r[8]]?LENS[r[8]]:'length unknown')+'</div></div><span class="mks" data-role="mks" data-k="'+r.k+'">'+mksHtml(r.k)+'</span></li>';
  }
  function rowsHtml(arr, whyFn){ return arr.length ? '<ul class="alist">'+arr.map(function(r){ return rowHtml(r, whyFn ? whyFn(r) : ""); }).join("")+'</ul>' : '<p class="empty">Nothing here yet.</p>'; }
  function promptOf(it){ return it.pi===AP ? it.r[10] : LISTEN[it.pi][0]; }
  function cardPrompt(it){ return easyOn() && it.ez ? it.ez : promptOf(it); }
  function cardHtml(it, i){
    var r = it.r, ap = it.pi===AP, mood = ap ? r[3] : LISTEN[it.pi][1];
    if(easyOn()) return '<li class="card" style="animation-delay:'+(i*40)+'ms"><div class="card-top"><span class="num">'+pad(i+1)+'</span><span class="tag">Beginner prompt · '+cap(r[3])+'</span></div>'+
      '<p class="prompt">'+gl(cardPrompt(it))+'</p>'+recHtml(r, "Put on", {deeper:promptOf(it)})+'</li>';
    return '<li class="card" style="animation-delay:'+(i*40)+'ms"><div class="card-top"><span class="num">'+pad(i+1)+'</span><span class="tag">'+(ap ? "Album prompt" : "Listen")+' · '+cap(mood)+'</span></div>'+
      '<p class="prompt">'+gl(promptOf(it))+'</p>'+recHtml(r, "Put on", {ap:!ap})+'</li>';
  }
  function renderSet(){
    var ez = easySet(state.current.map(function(it){ return it.r; })); state.current.forEach(function(it, i){ it.ez = ez[i]; });
    list.innerHTML = state.current.length ? state.current.map(cardHtml).join("") : '<p class="empty">No albums match the selected genre/style combination. Clear a filter or choose a related style.</p>';
    document.getElementById("setInfo").textContent = "Set #"+state.set;
  }
  function refreshMarks(k){
    Array.prototype.forEach.call(document.querySelectorAll('[data-k="'+k+'"]'), function(el){
      var a = el.getAttribute("data-act"), role = el.getAttribute("data-role");
      if(a==="h") el.setAttribute("aria-pressed", isH(k));
      else if(a==="l") el.setAttribute("aria-pressed", isL(k));
      else if(a==="x") el.setAttribute("aria-pressed", isX(k));
      else if(a==="note") el.setAttribute("aria-pressed", !!noteOf(k));
      else if(role==="stars") paintStars(el, rOf(k));
      else if(role==="rv") el.textContent = rOf(k) ? rOf(k).toFixed(1)+" ★" : "Rate it";
      else if(role==="mks") el.innerHTML = mksHtml(k);
      else if(el.classList.contains("noteta") && el!==document.activeElement) el.value = noteOf(k);
    });
  }
  function refreshAll(){
    var seen = {};
    Array.prototype.forEach.call(document.querySelectorAll("[data-k]"), function(el){ var k = el.getAttribute("data-k"); if(!seen[k]){ seen[k]=1; refreshMarks(k); } });
    renderProgress(); renderNotes(); showCount(); liveRefresh(true);
  }
  function renderProgress(){
    var tot = {}, h = {}, l = {}, H = 0, L = 0, R = 0;
    RECS.forEach(function(r){ tot[r[4]] = (tot[r[4]]||0)+1; if(isH(r.k)){ h[r[4]]=(h[r[4]]||0)+1; H++; } if(isL(r.k)){ l[r[4]]=(l[r[4]]||0)+1; L++; } if(rOf(r.k)) R++; });
    document.getElementById("progSum").textContent = H+" of "+RECS.length+" heard · "+L+" loved · "+R+" rated";
    document.getElementById("bars").innerHTML = GORDER.map(function(g){
      var n = tot[g]||0, hn = h[g]||0, p = pct(hn,n);
      return '<div class="bar-row" data-tip="'+esc(GENRES[g])+': '+hn+' of '+n+' heard ('+p+'%), '+(l[g]||0)+' loved"><a href="#/genre/'+g+'">'+esc(GENRES[g])+'</a>'+
        '<span class="track" role="img" aria-label="'+esc(GENRES[g])+': '+hn+' of '+n+' heard"><span class="fill" style="width:'+p+'%"></span></span>'+
        '<span class="bn">'+hn+' / '+n+' heard · '+(l[g]||0)+' ♥</span></div>';
    }).join("");
  }
  function renderNotes(){
    var items = Object.keys(marks).filter(function(k){ return marks[k].n && marks[k].n.trim() && BYKEY[k]; })
      .sort(function(a,b){ return (marks[b].nt||0)-(marks[a].nt||0); });
    document.getElementById("notesSum").textContent = plural(items.length, "note");
    var box = document.getElementById("notesList");
    if(!items.length){ box.innerHTML = '<p class="empty">No notes yet. Tap ✎ Note on any album to jot down what you noticed while listening.</p>'; return; }
    box.innerHTML = items.map(function(k){
      var r = BYKEY[k];
      return '<article class="lnote"><button class="rl" data-act="open" data-k="'+k+'"><b>'+esc(r[0])+'</b> <span>· '+esc(r[1])+' · '+r[2]+'</span></button>'+
        '<p>'+esc(marks[k].n)+'</p><small>'+esc(fmtDate(marks[k].nt))+'</small></article>';
    }).join("");
  }

  /* ---------- picking ---------- */
  function filters(){ return {genres:state.genres.slice(), styles:state.styles.slice(), xo:state.xo, era:state.era, depth:state.depth, len:state.len, show:state.show}; }
  function passes(r, f){
    var tags = f.xo==="off" ? [r[4]] : (r.genreTags || [r[4]]);
    if(f.styles && f.styles.length && !f.styles.some(function(c){ return r.s.indexOf(c)>=0; })) return false;
    if(f.genres && f.genres.length && !f.genres.some(function(g){ return tags.indexOf(g)>=0; })) return false;
    if(f.era!=="any" && eraOf(r[2])!==f.era) return false;
    if(f.depth!=="any" && ((f.depth==="canon") !== (r[7]===1))) return false;
    if(f.len!=="any" && String(r[8])!==f.len) return false;
    if(f.show==="new" && isH(r.k)) return false;
    if(f.show==="loved" && !isL(r.k)) return false;
    if(f.show==="vince" && !isV(r)) return false;
    if(NFM[r.k]) return false;
    return true;
  }
  var RELAX = [["len","length"],["depth","canon / deep cuts"],["era","era"],["show","heard / loved / Vincent's picks"]];
  function pools(){
    var f = filters(), exact = RECS.filter(function(r){ return passes(r,f); }), fb = exact, relaxed = [];
    for(var i=0; fb.length<10 && i<RELAX.length; i++){
      var key = RELAX[i][0], off = key==="show" ? "all" : "any";
      if(f[key]===off) continue;
      f[key] = off; relaxed.push(RELAX[i][1]);
      fb = RECS.filter(function(r){ return passes(r,f); });
    }
    return {exact:exact, fallback:fb, relaxed:relaxed};
  }
  function pickFrom(arr, mood, used){
    var fresh = arr.filter(function(r){ return !used[r.k]; });
    var order = [mood].concat(NEAR[mood]);
    for(var i=0;i<order.length;i++){
      var c = fresh.filter(function(r){ return r[3]===order[i]; });
      if(c.length) return c[Math.floor(Math.random()*c.length)];
    }
    return null;
  }
  function pickPrompts(){
    var pool = [];
    LISTEN.forEach(function(p,i){ if(state.mood==="any" || p[1]===state.mood) pool.push(i); });
    pool = shuffle(pool);
    var out = pool.slice(0,10);
    while(out.length<10 && pool.length) out.push(pool[out.length % pool.length]);
    return out;
  }
  function generate(){
    if(!RECS.length) return;
    var P = pools(), used = {};
    var genreStyleLocked = state.genres.length>0 || state.styles.length>0;
    state.current = pickPrompts().map(function(pi){
      var mood = LISTEN[pi][1];
      var r = pickFrom(P.exact, mood, used) || pickFrom(P.fallback, mood, used);
      if(!r && !genreStyleLocked) r = pickFrom(RECS, mood, used) || RECS[Math.floor(Math.random()*RECS.length)];
      if(!r) return null;
      used[r.k] = 1; return {pi: state.pmode!=="general" && r[10] ? AP : pi, r:r};
    }).filter(Boolean);
    state.set++;
    renderSet();
    if(P.exact.length < 10){
      notice((P.exact.length ? "Only "+P.exact.length+(P.exact.length===1?" album matches":" albums match") : "No albums match")+
        (P.relaxed.length ? " all your filters, so this set may relax "+P.relaxed.join(", ")+" while keeping selected genres and styles." : "; selected genre and style filters remain in effect."));
    } else notice("");
  }
  function showCount(){
    var n = RECS.filter(function(r){ return passes(r, filters()); }).length;
    document.getElementById("matchCount").textContent = n+(n===1?" album matches":" albums match");
  }

  /* ---------- album of the day ---------- */
  function albumOfDay(){
    var d = new Date();
    var r = RECS[fnv("aotd|"+d.getFullYear()+"-"+(d.getMonth()+1)+"-"+d.getDate()) % RECS.length];
    var label = d.toLocaleDateString(undefined,{weekday:"long",month:"long",day:"numeric"});
    document.getElementById("aotd").innerHTML =
      '<div class="feature-top"><span class="eyebrow">Album of the day · '+esc(label)+'</span><button class="ghost sm" data-act="shareaotd" data-k="'+r.k+'">Share</button></div>'+
      '<p class="blurb">Today\'s pick is a '+r[2]+' '+esc(GENRES[r[4]])+(r.s.length ? ' ('+esc(STYLES[r.s[0]].n)+')' : '')+' album and '+(r[7] ? "a canon favorite" : "a deep cut")+', running '+LENS_TXT[r[8]]+'.</p>'+
      recHtml(r, "Album of the day", {ap:true});
  }

  /* ---------- album sheet ---------- */
  var EXT_META = {}; try{ EXT_META = JSON.parse(load("external-metadata")||"{}") || {}; }catch(e){}
  function saveExternalMeta(){ store("external-metadata", JSON.stringify(EXT_META)); }
  var sheet = document.getElementById("sheet"), sheetBody = document.getElementById("sheetBody"), sheetStack = [], sheetCur = null;
  function showDialog(d){ if(!d.open){ if(typeof d.showModal==="function"){ try{ d.showModal(); return; }catch(e){} } d.setAttribute("open",""); } }
  function hideDialog(d){ if(typeof d.close==="function"){ try{ d.close(); }catch(e){} } d.removeAttribute("open"); }
  function albumTracklistHtml(r, meta){
    var tracks=(meta&&Array.isArray(meta.tracks))?meta.tracks:[], keyTracks=ktItems(r), out='';
    if(tracks.length){ out='<ol class="album-tracklist">'+tracks.slice(0,80).map(function(t,i){var title=t.title||t.recording&&t.recording.title||'Track '+(i+1), len=t.length||'', credit=t.artistCredit||t.artist||'';return '<li><span>'+esc(title)+'</span><small>'+esc(len)+(credit?' · '+esc(credit):'')+'</small></li>';}).join('')+'</ol><p class="empty">Track listing imported from MusicBrainz for the selected release edition; editions can differ.</p>'; }
    else if(keyTracks.length){out='<ol class="album-tracklist">'+keyTracks.map(function(t){return '<li><span>'+esc(t.t)+'</span><small>'+(t.a!==r[1]?esc(t.a):'KeyTrack selection')+'</small></li>';}).join('')+'</ol><p class="empty">These are selected KeyTracks, not a complete tracklist.</p>';}
    else out='<p class="empty">No tracklist is currently available. Import a verified MusicBrainz release to add one.</p>';
    return out;
  }
  function albumProducerCreditsHtml(meta, r){
    if(!meta) return '';
    var credits=arr(meta.producers).concat(arr(meta.credits).filter(function(c){return /producer|beat.?maker/i.test(String(c.role||''));}));
    if(!credits.length) return '';
    return '<section class="panel" id="album-producers"><h3>Production credits</h3><p class="empty">Shown where explicitly imported or curated; this section is especially useful for hip-hop releases and does not imply a complete personnel list.</p><div class="chips">'+credits.map(function(c){var name=typeof c==='string'?c:(c.name||c.artist||'');return name?'<span class="chip sm">'+esc(name)+(c.role?' <small>'+esc(c.role)+'</small>':'')+'</span>':'';}).join('')+'</div></section>';
  }
  function albumConnectionsHtml(r){
    var rel=related(r,6), same=(ARTISTS[r[1]]||[]).filter(function(x){return x.k!==r.k;}).slice(0,8), artistLinks=ARTIST_RELATIONSHIPS.filter(function(x){return x.from===r[1]||x.to===r[1];}).slice(0,10);
    return '<section class="panel" id="album-connections"><h3>Connections &amp; further listening</h3><p class="empty">These links use shared collection records, curated relationship records, and tag-based similarity. Similarity is not presented as documented influence.</p>'+
      (same.length?'<h4>More by '+esc(r[1])+'</h4><div class="chips">'+same.map(function(x){return '<button class="slink" data-act="open" data-k="'+x.k+'">'+esc(x[0])+' · '+x[2]+'</button>';}).join('')+'</div>':'')+
      (rel.length?'<h4 style="margin-top:12px">Collection-similar albums</h4><div class="chips">'+rel.map(function(x){return '<button class="slink" data-act="open" data-k="'+x.k+'">'+esc(x[0])+' · '+esc(x[1])+'</button>';}).join('')+'</div>':'')+
      (artistLinks.length?'<h4 style="margin-top:12px">Artist relationships</h4><ul>'+artistLinks.map(function(x){var other=x.from===r[1]?x.to:x.from;return '<li><a href="'+artistHref(other)+'">'+esc(other)+'</a> · '+esc(x.type.replace('_',' '))+' — '+esc(x.note)+' <a target="_blank" rel="noopener" href="'+esc(x.sourceUrl)+'">Source ↗</a></li>';}).join('')+'</ul>':'')+'</section>';
  }
  function canonContextHtml(r){
    if(!r[7]) return '';
    var decade=Math.floor(r[2]/10)*10, decadeLabel=decade<1960?'pre-1960':decade+'s', styleNames=(r.s||[]).map(function(c){return STYLES[c]&&STYLES[c].n;}).filter(Boolean);
    var genre=GENRES[r[4]]||r[4];
    return '<section class="panel" id="canon-context"><h3>Canon guide</h3><p><b>Why it is included:</b> This collection classifies this album as a canon selection—an essential-listening recommendation within its genre and style context. “Canon” is an editorial discovery label, not an objective or universal ranking.</p><p><b>Historical placement:</b> Released in '+r[2]+', within the '+decadeLabel+'. Its primary collection category is '+esc(genre)+(styleNames.length?' and its tagged styles include '+esc(styleNames.join(', ')):'')+'.</p><p><b>What to listen for:</b> '+gl(r[10]||r[5]||'Listen to the album as a complete work; note how its musical ideas, arrangements and sequencing develop.')+'</p><p class="empty">Album-specific historical claims, reception and influence are displayed above only when supported by curated research. This guide supplies collection context, not an invented biography or critical verdict.</p></section>';
  }
  function albumHistoricalResearchHtml(r){
    var h=albumHistoryFor(r);
    if(!h) return '<p class="empty">No album-specific historical research has been curated for this title yet. Reception or influence is never inferred from genre tags or release year.</p>';
    return '<h4>Historical context</h4><p>'+esc(h.context)+'</p><h4>Legacy</h4><p>'+esc(h.legacy)+'</p><h4>Reception &amp; evidence status</h4><p>'+esc(h.reception)+'</p><p class="empty">Curated research · '+h.sources.length+' cited source'+(h.sources.length===1?'':'s')+'</p><ul>'+h.sources.map(function(x){return '<li><a target="_blank" rel="noopener" href="'+esc(x.url)+'">'+esc(x.name)+' ↗</a></li>';}).join('')+'</ul>';
  }
  function renderSheet(k){
    var r = BYKEY[k], meta=EXT_META[k]||null; sheetCur = k;
    var played=logCount(k), logged=logList().filter(function(x){return x.k===k;}).sort(function(a,b){return a.t-b.t;}), first=logged.length?fmtDate(logged[0].t):'', last=logged.length?fmtDate(logged[logged.length-1].t):'';
    var genres=genreChipsForAlbum(r), styleTags=r.s.map(function(c){return styleChip(c);}).join('');
    var producerBlock=(r.genreTags.indexOf('hiphop')>=0||r.genreTags.indexOf('rnb')>=0)?albumProducerCreditsHtml(meta,r):'';
    sheetBody.innerHTML = '<div class="sheet-top">'+(sheetStack.length ? '<button class="ghost sm" data-act="back">← Back</button>' : '<span class="eyebrow">Album profile</span>')+
      '<button class="ghost sm" data-act="close" aria-label="Close">Close</button></div>'+recHtml(r, GENRES[r[4]]+" · "+(r[7]?"Canon":"Deep cut"), {ap:true, kt:true})+
      '<nav class="chips album-jump" aria-label="Album profile sections"><a class="chip sm" href="#album-overview">Overview</a><a class="chip sm" href="#album-identity">Musical identity</a><a class="chip sm" href="#album-tracklist">Tracklist</a><a class="chip sm" href="#album-history">Context</a><a class="chip sm" href="#album-connections">Connections</a><a class="chip sm" href="#album-personal">Your record</a></nav>'+
      '<section class="panel" id="album-overview"><h3>Album overview</h3><p><b>'+esc(r[0])+'</b> by <a href="'+artistHref(r[1])+'">'+esc(r[1])+'</a> · '+r[2]+' · '+esc(r[8]&&LENS[r[8]]?LENS[r[8]]:'Runtime not recorded')+'.</p><p>'+gl(r[5]||'No editorial album description is currently recorded.')+'</p><p class="empty">Collection record: '+(r[7]?'Canon selection':'Deep cut')+' · Primary genre: '+esc(GENRES[r[4]])+'.</p></section>'+
      '<section class="panel" id="album-identity"><h3>Musical identity</h3><p><b>Genres:</b></p><div class="chips">'+genres+'</div><p><b>Styles:</b></p><div class="chips">'+(styleTags||'<span class="empty">No specific styles recorded.</span>')+'</div><p><b>Listening setting:</b> '+gl(whenText(r[6]))+'</p><p><b>Focused listening:</b> '+gl(r[10]||'Listen for recurring musical ideas, arrangement choices and how the album develops from track to track.')+'</p>'+classHtml(r)+'</section>'+
      '<section class="panel" id="album-tracklist"><h3>Tracklist &amp; key selections</h3>'+albumTracklistHtml(r,meta)+'</section>'+producerBlock+
      '<section class="panel" id="album-history"><h3>Historical context &amp; legacy</h3>'+albumHistoricalResearchHtml(r)+'<p><b>Artist context:</b> <a href="'+artistHref(r[1])+'">Explore '+esc(r[1])+'&#39;s career, discography and documented relationships ↗</a></p><p class="empty">Historical notes are curated separately from imported release-edition metadata. Awards and review scores are shown only when specifically sourced.</p></section>'+
      canonContextHtml(r)+albumConnectionsHtml(r)+
      '<section class="panel" id="album-personal"><h3>Your album record · '+(PROFILE_ID==='dad'?'Dad':'You')+'</h3><p data-role="mks" data-k="'+k+'">'+mksHtml(k)+'</p><div class="tiles">'+tile(played,'Logged listening sessions')+tile(first||'—','First logged')+tile(last||'—','Most recent logged')+'</div><p class="empty">Ratings, Heard/Loved status, notes and listening sessions belong to this active profile. Last.fm scrobbles will be shown separately if imported later.</p></section>'+
      '<details class="panel" style="margin-top:12px"><summary style="cursor:pointer;font-weight:600">Imported database metadata &amp; release editions</summary>'+externalMetaHtml(k)+'</details>'+
      '<div class="btnrow"><button class="ghost sm" data-act="mbfind" data-k="'+k+'">Find external metadata</button><button class="ghost sm" data-act="spalbum" data-k="'+k+'">Save to Spotify</button></div>';
  }
  function openAlbum(k){
    if(!BYKEY[k]) return;
    if(sheet.open && sheetCur && sheetCur!==k) sheetStack.push(sheetCur); else if(!sheet.open) sheetStack = [];
    renderSheet(k); showDialog(sheet);
  }
  sheet.addEventListener("close", function(){ sheetStack = []; sheetCur = null; });

  /* ---------- Send to Spotify (the viewer's own Spotify connector) ---------- */
  var SP = {mcp:undefined, albums:[], label:"", mode:"albums", items:[], busy:false, found:false, stop:false};
  var spBox = document.getElementById("spBox"), spBody = document.getElementById("spBody");
  function spMcp(){
    if(SP.mcp!==undefined) return Promise.resolve(SP.mcp);
    if(OFFLINE || !window.claude || typeof window.claude.use!=="function"){ SP.mcp = null; return Promise.resolve(null); }
    return window.claude.use("mcp").then(function(m){ SP.mcp = m || null; return SP.mcp; }, function(){ SP.mcp = null; return null; });
  }
  function spNorm(s){ return norm(String(s||"")).replace(/\(.*?\)|\[.*?\]/g," ").replace(/ - .*$/,"").replace(/[^a-z0-9]+/g,""); }
  function spErrText(e){
    var c = e && e.code;
    if(c==="server_not_connected" || c==="selection_required" || c==="server_not_found") return "Spotify isn't connected for you here. Check claude.ai Settings → Connectors, then try again.";
    if(c==="needs_reauth") return "Your Spotify connection needs signing in again: reconnect Spotify in claude.ai Settings → Connectors.";
    if(c==="not_in_manifest" || c==="approval_required" || c==="consent_required") return "Spotify wasn't allowed for this page. Press the button again and allow Spotify when asked.";
    if(c==="blocked_by_policy") return "That Spotify action isn't available to this page.";
    if(c==="not_granted" || c==="capability_disabled" || c==="capability_removed") return "Connectors aren't available in this view. Open the generator in Claude to use Spotify.";
    if(c==="held_export") return (e.message && e.message.length<300) ? e.message : "Connectors can't run on this copy of the page.";
    if(c==="server_unavailable" || c==="rate_limited") return "Spotify didn't answer in time. Try again in a moment.";
    if(c==="tool_error") return "Spotify reported a problem: "+String(e.message||"").slice(0,160);
    return "Something went wrong talking to Spotify ("+(c||"unknown")+").";
  }
  function spFatal(e){ var c = e && e.code; return c && c!=="tool_error" && c!=="server_unavailable" && c!=="upstream_error" && c!=="rate_limited"; }
  function spPayload(res){
    var p = res && res.payload;
    if(typeof p==="string"){ try{ p = JSON.parse(p); }catch(e){} }
    return p;
  }
  function spItems(){
    if(SP.mode==="tracks" && SP.fixed) return SP.fixed.map(function(x){ return {kind:"track", t:x.t, a:x.a, r:x.r, key:"T|"+x.t+"|"+x.a}; });
    if(SP.mode==="albums") return SP.albums.map(function(r){ return {kind:"album", t:r[0], a:r[1], r:r, key:"A|"+r[0]+"|"+r[1]}; });
    var out = [];
    SP.albums.forEach(function(r){ ktItems(r, 3).forEach(function(p){ if(out.length<45) out.push({kind:"track", t:p.t, a:p.a, r:r, key:"T|"+p.t+"|"+p.a}); }); });
    return out;
  }
  function spOpenTracks(songs, label){
    var albs = []; songs.forEach(function(x){ if(!x.r.single && albs.indexOf(x.r)<0) albs.push(x.r); });
    spOpen(albs, label, {fixed:songs});
  }
  function spOpen(albums, label, opts){
    SP.albums = albums.slice(); SP.label = label; SP.found = false; SP.stop = false; SP.mode = opts && opts.fixed ? "tracks" : "albums"; SP.fixed = opts && opts.fixed || null; SP.msg = ""; SP.err = false;
    SP.items = spItems(); SP.items.forEach(function(it){ var c = SPC[it.key]; if(c){ it.c = c; it.st = "found"; } });
    spRender(""); showDialog(spBox);
    spMcp().then(function(m){ if(!m) spMsg("Spotify can only be reached when the generator is open in Claude (claude.ai or the Claude app). You can still copy the list and add it in Spotify by hand.", true); spRender(); });
  }
  function spMsg(t, err){ SP.msg = t; SP.err = !!err; var el = document.getElementById("spMsg"); if(el){ el.textContent = t||""; el.className = err ? "err" : ""; } }
  function spCounts(){ var f = SP.items.filter(function(i){ return i.c; }), had = f.filter(function(i){ return i.had; }); return {found:f.length, had:had.length, todo:f.filter(function(i){ return !i.had && i.st!=="saved"; }).length, saved:SP.items.filter(function(i){ return i.st==="saved"; }).length}; }
  function spRender(msg){
    if(msg!==undefined) spMsg(msg);
    var n = spCounts(), nt = SP.fixed ? SP.fixed.length : SP.albums.reduce(function(s,r){ return s+Math.min(3,(ktOf(r)||[]).length); },0), off = SP.mcp===null;
    var icon = function(it){ return it.st==="saved" ? "✓" : it.st==="err" ? "!" : it.st==="none" ? "–" : it.had ? "♥" : it.c ? "●" : it.st==="look" ? "…" : "○"; };
    spBody.innerHTML = '<div class="sheet-top"><strong>Send to Spotify</strong><button class="ghost sm" data-act="spclose">Close</button></div>'+
      '<p class="empty" style="margin:0">'+esc(SP.label)+'. This uses the Spotify account connected to whoever has the generator open, and nothing is saved until you press Save.</p>'+
      '<div class="chips" style="margin-top:10px"><button class="chip sm" data-act="spmode" data-m="albums" aria-pressed="'+(SP.mode==="albums")+'">'+plural(SP.albums.length,"album")+' → Your Library</button>'+
      (nt ? '<button class="chip sm" data-act="spmode" data-m="tracks" aria-pressed="'+(SP.mode==="tracks")+'">'+plural(SP.fixed ? nt : Math.min(nt,45), SP.fixed ? "song" : "KeyTrack")+' → Liked Songs</button>' : '')+'</div>'+
      '<div class="btnrow"><button class="go inl" data-act="spfind"'+(off||SP.busy?' disabled':'')+'>1. Find on Spotify</button>'+
      '<button class="go inl" data-act="spsave"'+(off||SP.busy||!n.todo?' disabled':'')+'>2. Save '+(n.todo ? n.todo+' ' : '')+(SP.mode==="albums" ? 'to Your Library' : 'to Liked Songs')+'</button>'+
      (SP.busy ? '<button class="ghost sm" data-act="spstop">Stop</button>' : '')+'</div>'+
      '<div class="btnrow" style="margin-top:6px"><button class="ghost sm" data-act="spplay"'+(off||SP.busy?' disabled':'')+'>Make a playlist (Spotify Premium)</button><button class="ghost sm" data-act="spcopy">Copy the list</button></div>'+
      '<p id="spMsg" role="status" aria-live="polite" class="'+(SP.err?'err':'')+'">'+esc(SP.msg||"")+'</p>'+
      '<p class="empty" style="margin:2px 0 0;font-size:12px">'+(n.found ? n.found+' of '+SP.items.length+' found'+(n.had ? ' · '+n.had+' already saved (♥)' : '')+(n.saved ? ' · '+n.saved+' saved now (✓)' : '') : 'Not looked up yet (○)')+'</p>'+
      '<ol class="splist">'+SP.items.map(function(it){
        var c = it.c, cov = c && spSafe(c.cover), u = c && spSafe(c.url);
        return '<li><span class="spst" title="'+esc(it.st||"")+'">'+icon(it)+'</span>'+
          '<span>'+(u ? '<a target="_blank" rel="noopener" href="'+esc(u)+'">'+esc(c.name||it.t)+'</a>' : esc(it.t))+'<small>'+esc(c && c.by || it.a)+(it.kind==="track" ? ' · from '+esc(it.r[0]) : '')+(it.st==="none" ? ' · not found on Spotify' : '')+(it.note ? ' · '+esc(it.note) : '')+'</small></span></li>';
      }).join("")+'</ol>';
  }
  function spPick(it, payload){
    var ents = (payload && payload.entities) || [], want = it.kind==="album" ? "spotify:album:" : "spotify:track:";
    var nt = spNorm(it.t), na = spNorm(it.a.split(/,| & | and | featuring | feat\. /i)[0]), best = null, bs = 0;
    ents.forEach(function(e){
      if(!e || typeof e.uri!=="string" || e.uri.indexOf(want)!==0) return;
      var en = spNorm(e.name), sc = 0;
      if(en===nt) sc += 4; else if(en && nt && (en.indexOf(nt)===0 || nt.indexOf(en)===0)) sc += 2;
      var cr = (e.creators||[]).map(function(c){ return spNorm(c && c.name); }).join("|");
      if(na && cr.indexOf(na)>=0) sc += 3; else if(/^variousartists/.test(spNorm(it.a))) sc += 1;
      if(sc>bs){ bs = sc; best = e; }
    });
    if(!best || bs<5) return null;
    var cov = ((best.display && best.display.covers) || []).filter(function(c){ return c && c.size==="DEFAULT"; })[0] || ((best.display && best.display.covers) || [])[0];
    return {uri:best.uri, url:String(best.url||"").split("?")[0], name:String(best.name||""), by:(best.creators||[]).map(function(c){ return c && c.name; }).filter(Boolean).join(", "), cover:cov && cov.url || "", lib:best.library_status==="SAVED"};
  }
  function spSearch(m, it){
    var q = it.kind==="album" ? 'the album "'+it.t+'" by '+it.a : '"'+it.t+'" by '+it.a;
    var args = {prompt:q.slice(0,900), language:"en-US", limit:5};
    return m.callTool("Spotify", "search", args, {cache:{staleTime:6*36e5, gcTime:7*864e5}}).catch(function(e){
      if(e && e.retryable){ return new Promise(function(ok){ setTimeout(ok, Math.min(e.retryAfterMs||1500, 8000)+Math.random()*500); }).then(function(){ return m.callTool("Spotify", "search", args); }); }
      throw e;
    });
  }
  function spFind(){
    spMcp().then(function(m){
      if(!m){ spRender(); return; }
      SP.busy = true; SP.stop = false; var i = 0, nf = 0;
      spRender("Looking up "+plural(SP.items.length, SP.mode==="albums" ? "album" : "track")+" on Spotify…");
      (function next(){
        if(SP.stop || i>=SP.items.length){ SP.busy = false; SP.found = true; spSaveCache(); var n = spCounts(); spRender(SP.stop ? "Stopped." : "Found "+n.found+" of "+SP.items.length+(nf ? ". "+nf+" not found on Spotify." : ".")+(n.todo ? " Press Save to add "+n.todo+"." : n.had ? " Everything found is already saved." : "")); refreshKtLinks(); return; }
        var it = SP.items[i++];
        if(it.c && it.lib!==undefined){ next(); return; }
        it.st = "look"; spRender();
        spSearch(m, it).then(function(res){
          var pick = spPick(it, spPayload(res));
          if(pick){ it.c = {uri:pick.uri, url:pick.url, name:pick.name, by:pick.by, cover:pick.cover}; SPC[it.key] = it.c; it.had = pick.lib; it.lib = pick.lib; it.st = pick.lib ? "had" : "found"; }
          else { it.st = "none"; nf++; }
          next();
        }, function(e){
          it.st = "err"; spMsg(spErrText(e), true);
          if(spFatal(e)){ SP.busy = false; spRender(); return; }
          next();
        });
      })();
    });
  }
  function spSave(){
    spMcp().then(function(m){
      if(!m){ spRender(); return; }
      var todo = SP.items.filter(function(i){ return i.c && !i.had && i.st!=="saved"; }); if(!todo.length) return;
      SP.busy = true; SP.stop = false; var i = 0, ok = 0, bad = 0;
      spRender("Saving "+plural(todo.length, SP.mode==="albums" ? "album" : "track")+"…");
      (function next(){
        if(SP.stop || i>=todo.length){ SP.busy = false; spRender((SP.stop ? "Stopped. " : "")+"Saved "+ok+(SP.mode==="albums" ? " to Your Library → Albums" : " to Liked Songs")+(bad ? ". "+bad+" didn't save; you can press Save again for those." : ".")); if(ok) toast("Saved "+plural(ok, SP.mode==="albums"?"album":"track")+" to Spotify"); return; }
        var it = todo[i++];
        m.callTool("Spotify", "save_to_library", {uri:it.c.uri}, {cache:false}).then(function(){ it.st = "saved"; it.note = ""; ok++; spRender(); next(); }, function(e){
          it.st = "err"; bad++; it.note = "not saved"; spMsg(spErrText(e), true);
          if(spFatal(e)){ SP.busy = false; spRender(); return; }
          spRender(); next();
        });
      })();
    });
  }
  function spPlaylist(){
    spMcp().then(function(m){
      if(!m){ spRender(); return; }
      var songs = [], len = 0;
      if(SP.fixed) SP.fixed.forEach(function(x){ var s = x.t+" by "+x.a; if(len+s.length<760){ songs.push(s); len += s.length+2; } });
      else SP.albums.forEach(function(r){ ktItems(r, 2).forEach(function(p){ var s = p.t+" by "+p.a; if(len+s.length<760){ songs.push(s); len += s.length+2; } }); });
      if(!songs.length) SP.albums.forEach(function(r){ var s = "songs from "+r[0]+" by "+r[1]; if(len+s.length<760){ songs.push(s); len += s.length+2; } });
      var prompt = 'Create a playlist called "'+SP.label.slice(0,60)+'" with these songs: '+songs.join("; ");
      SP.busy = true; spRender("Asking Spotify to make the playlist…");
      m.callTool("Spotify", "generate_playlist", {prompt:prompt.slice(0,990), language:"en-US"}, {cache:false}).then(function(res){
        SP.busy = false; var txt = JSON.stringify(res && (res.payload!==undefined ? res.payload : res.content) || ""), u = (txt.match(/https:\/\/open\.spotify\.com\/playlist\/[A-Za-z0-9]+/) || [])[0];
        if(u){ spRender(""); var el = document.getElementById("spMsg"); el.className = ""; el.textContent = "Spotify made the playlist. Spotify picks the final tracks, so check it: "; var a = document.createElement("a"); a.href = u; a.target = "_blank"; a.rel = "noopener"; a.textContent = "open it ↗"; el.appendChild(a); SP.msg = ""; }
        else if(/premium|not_subscribed/i.test(txt)) spRender("Spotify only makes playlists for Premium accounts. Saving the albums or KeyTracks above works on any account.");
        else spRender("Spotify answered without a playlist link. Check Your Library in Spotify.");
      }, function(e){ SP.busy = false; spRender(); spMsg(/premium/i.test(String(e && e.message)) ? "Spotify only makes playlists for Premium accounts. Saving the albums or KeyTracks above works on any account." : spErrText(e), true); });
    });
  }
  function spListText(){
    var lines = [SP.label, ""];
    if(SP.mode==="albums") SP.albums.forEach(function(r, i){ lines.push((i+1)+". "+r[0]+" – "+r[1]+" ("+r[2]+")"); });
    else SP.items.forEach(function(it, i){ lines.push((i+1)+". "+it.t+" – "+it.a+" (from "+it.r[0]+")"); });
    return lines.join("\n");
  }
  function refreshKtLinks(){ if(cur.v==="generate") renderSet(); }
  document.getElementById("spSet").onclick = function(){ spOpen(state.current.map(function(it){ return it.r; }), "Music Prompt Generator, Set #"+state.set); };
  spBox.addEventListener("click", function(e){
    var el = e.target.closest ? e.target.closest("[data-act]") : null; if(!el) return;
    var act = el.getAttribute("data-act");
    if(act==="spclose"){ SP.stop = true; hideDialog(spBox); refreshKtLinks(); }
    else if(act==="spmode" && !SP.busy){ SP.mode = el.getAttribute("data-m"); SP.items = spItems(); SP.items.forEach(function(it){ var c = SPC[it.key]; if(c){ it.c = c; it.st = "found"; } }); spRender(""); }
    else if(act==="spfind" && !SP.busy){ spFind(); }
    else if(act==="spsave" && !SP.busy){ spSave(); }
    else if(act==="spplay" && !SP.busy){ spPlaylist(); }
    else if(act==="spstop"){ SP.stop = true; }
    else if(act==="spcopy"){ copyText(spListText(), "Copied the list"); }
  });
  spBox.addEventListener("close", function(){ SP.stop = true; refreshKtLinks(); });

  /* ---------- Songs: individual track discovery ---------- */
  var SONGS = [], SBYK = {};
  RECS.forEach(function(r){ ktItems(r).forEach(function(p, i){ var s = {r:r, t:p.t, a:p.a, i:i, k:r.k+"."+i}; SONGS.push(s); SBYK[s.k] = s; }); });
  // Song-only releases (singles, compilation tracks): shaped like album rows, kept out of the album generator.
  var SINGLES = (window.MPG_SINGLES || []).filter(function(x){ return Array.isArray(x) && x.length>=13 && GENRES[x[4]]; }).map(function(x){
    var r = x.slice(0, 11); r.kind = String(x[11]||"single"); r.single = true; r.k = "s"+fnv("single|"+r[0]+"|"+r[1]).toString(36);
    r.s = String(r[9]||"").split(/\s+/).filter(function(c){ return STYLES[c]; }); r.t = tokens(r[5]);
    (Array.isArray(x[12]) ? x[12] : []).forEach(function(t, i){ var p = trackParts(String(t), r), so = {r:r, t:p.t, a:p.a, i:i, k:r.k+"."+i}; SONGS.push(so); SBYK[so.k] = so; });
    return r;
  });
  // Rate Your Music's all-time top songs chart: rank and RYM genre on each song.
  var TOPS = [], SIDX = {};
  SONGS.forEach(function(s){ SIDX[s.r[0]+"|"+s.r[1]+"|"+s.t] = s; });
  (window.MPG_TOPSONGS || []).forEach(function(x){ var s = SIDX[x[1]+"|"+x[2]]; if(s && !s.top){ s.top = +x[0]; s.tg = String(x[3]||""); TOPS.push(s); } });
  TOPS.sort(function(a,b){ return a.top-b.top; });
  function srcHtml(r){ return r.single ? (r.kind==="compilation" ? 'on the compilation <i>'+esc(r[0])+'</i>' : 'single') : 'from <button class="slink" data-act="open" data-k="'+r.k+'">'+esc(r[0])+'</button>'; }
  function relText(r){ return r.single ? (r.kind==="compilation" ? "on the compilation "+r[0] : "single") : "from "+r[0]; }
  var TPROMPTS = [
    "Listen once just for the drums: where do they change, drop out or come back?",
    "Follow the bass line all the way through, then hum it back afterwards.",
    "Map the sections (intro, verse, chorus, bridge). Which one hits hardest?",
    "Pick one lyric line that sticks with you and write it down.",
    "Notice the first five seconds: what does the intro promise, and does the song keep it?",
    "Listen for one background sound you didn't catch the first time.",
    "Find the moment the song gets quietest. What happens right after?",
    "Close your eyes and place each instrument: left, right or center?",
    "How does the voice change between the verse and the chorus?",
    "Tap the beat on your leg: does the groove push ahead or lay back?",
    "Notice the ending: does it fade, stop dead or resolve? Why that choice?",
    "What line, riff or loop comes back most, and does it change each time?",
    "Describe the mood in three words before it ends, then check if they still fit.",
    "Find the hook. Is it a vocal line, a riff or a rhythm?",
    "Listen to the room: does it sound small and close or huge and echoing?",
    "Mark the first time a new instrument enters.",
    "Guess the year from the production alone, then check the album date.",
    "Which part would you put on repeat, and why that part?",
    "Follow the main melody instrument only, and tune out the vocal.",
    "Listen for a tempo change, a key change or a sudden stop.",
    "What scene does the song paint? Who is singing to whom?",
    "Compare how loud and full it is at the start with the end.",
    "Listen for call and response between voices or instruments.",
    "If the song were a place, where would it be?",
    "Play it once loud and once quietly: what survives at low volume?",
    "Is the texture thick and layered or bare and simple? Notice where it changes.",
    "Find the bridge or middle section: how does it turn the song?",
    "Pay attention to breaths, rasp and grain in the voice.",
    "Which instrument would you remove first, and what would be lost?",
    "Notice the rhythm of the words themselves, apart from their meaning."
  ];
  function sPromptPool(){ return easyOn() && EZ.song && EZ.song.length ? EZ.song : TPROMPTS; }
  function sPrompt(s){ var P = sPromptPool(); return P[fnv("tp|"+s.r[0]+"|"+s.t) % P.length]; }
  function sSetPrompts(list){ var used = {}, P = sPromptPool(), n = P.length; return list.map(function(s){ var i = fnv("tp|"+s.r[0]+"|"+s.t) % n, g = 0; while(used[i] && g++<n) i = (i+1) % n; used[i] = 1; return P[i]; }); }
  var sf = {mood:"any", genre:"any", style:"any", era:"any", depth:"any", from:"any"}, sset = [];
  try{ var sv0 = JSON.parse(load("songs") || "null"); if(sv0){ Object.keys(sf).forEach(function(x){ if(sv0.f && typeof sv0.f[x]==="string") sf[x] = sv0.f[x]; }); if(Array.isArray(sv0.set)) sset = sv0.set.filter(function(x){ return SBYK[x]; }); } }catch(e){}
  if(sf.genre!=="any" && !GDATA[sf.genre]) sf.genre = "any"; if(sf.style!=="any" && !STYLES[sf.style]) sf.style = "any";
  function sStore(){ store("songs", JSON.stringify({f:sf, set:sset})); }
  function sMatch(s){
    var r = s.r;
    if(sf.mood!=="any" && r[3]!==sf.mood) return false;
    if(sf.style!=="any"){ if(r.s.indexOf(sf.style)<0) return false; } else if(sf.genre!=="any" && r[4]!==sf.genre) return false;
    if(sf.era!=="any" && eraOf(r[2])!==sf.era) return false;
    if(sf.depth==="canon" && !r[7]) return false; if(sf.depth==="deep" && r[7]) return false; if(sf.depth==="top" && !s.top) return false;
    if(sf.from==="unheard" && isH(r.k)) return false; if(sf.from==="loved" && !isL(r.k)) return false; if(sf.from==="vince" && !isV(r)) return false;
    return true;
  }
  function sPool(){ return SONGS.filter(sMatch); }
  function sShuffle(a){ for(var i=a.length-1;i>0;i--){ var j = Math.floor(Math.random()*(i+1)), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function sGenerate(){
    var pool = sShuffle(sPool().slice()), picks = [], albums = {}, arts = {};
    [[1,1],[1,2],[3,3]].forEach(function(cap){ pool.forEach(function(s){ if(picks.length>=10 || picks.indexOf(s)>=0) return; var a = s.a.toLowerCase(); if((albums[s.r.k]||0)>=cap[0] || (arts[a]||0)>=cap[1]) return; picks.push(s); albums[s.r.k] = (albums[s.r.k]||0)+1; arts[a] = (arts[a]||0)+1; }); });
    sset = picks.map(function(s){ return s.k; }); sStore(); renderSongs();
  }
  function sotd(){ var d = new Date(); return SONGS.length ? SONGS[fnv("sotd|"+d.getFullYear()+"-"+(d.getMonth()+1)+"-"+d.getDate()) % SONGS.length] : null; }
  function sArtistLink(s){ return ARTISTS[s.a] ? '<a href="'+artistHref(s.a)+'">'+esc(s.a)+'</a>' : '<a href="#/search/'+encodeURIComponent(s.a)+'">'+esc(s.a)+'</a>'; }
  function songHtml(s, n, opts){
    opts = opts || {}; var r = s.r, sty = r.s.length ? r.s[0] : "";
    return '<li class="song">'+(n ? '<span class="snum">'+pad(n)+'</span>' : '')+'<div class="sbody">'+
      '<h3 class="stitle">'+esc(s.t)+topBadge(s.top)+'</h3>'+
      '<p class="smeta">'+sArtistLink(s)+' · '+srcHtml(r)+' · '+r[2]+' · <a href="#/genre/'+r[4]+'">'+esc(GENRES[r[4]])+'</a>'+(sty ? ' / <a href="'+styleHref(sty)+'">'+esc(STYLES[sty].n)+'</a>' : '')+(isV(r) ? ' '+VBADGE : '')+'</p>'+
      (opts.prompt===false ? '' : '<p class="sprompt">'+gl(opts.p || sPrompt(s))+'</p>')+
      '<div class="sacts"><a class="go inl sm" target="_blank" rel="noopener" href="'+esc(spTrackUrl(s.t, s.a))+'">▶ Play on Spotify</a>'+
      '<button class="ghost sm" data-act="smore" data-s="'+s.k+'">More like this</button>'+
      (r.single ? '' : '<span class="mks" data-role="mks" data-k="'+r.k+'">'+mksHtml(r.k)+'</span>')+'</div></div></li>';
  }
  function sRow(label, field, opts){
    return '<div class="row"><span class="label">'+label+'</span>'+opts.map(function(o){ return '<button class="chip'+(o[2]?' sm':'')+'" data-sf="'+field+'" data-v="'+o[0]+'" aria-pressed="'+(sf[field]===o[0])+'">'+o[1]+'</button>'; }).join("")+'</div>';
  }
  function topRow(s){
    var r = s.r;
    return '<li><span class="trk">'+s.top+'</span><div><a class="ttl" target="_blank" rel="noopener" href="'+esc(spTrackUrl(s.t, s.a))+'">▶ '+esc(s.t)+'</a> <button class="ghost xs" data-act="smore" data-s="'+s.k+'">More like this</button>'+
      '<small>'+sArtistLink(s)+' · '+srcHtml(r)+' · '+r[2]+(s.tg ? ' · '+esc(s.tg) : '')+(!r.single && isH(r.k) ? ' · <span class="heardk">album heard</span>' : '')+'</small></div></li>';
  }
  function topsHtml(){
    if(!TOPS.length) return '';
    var heard = TOPS.filter(function(s){ return !s.r.single && isH(s.r.k); }).length, rel = {};
    TOPS.forEach(function(s){ rel[s.r.k] = 1; });
    return '<section class="page tops"><div class="split"><h3>★ All-time great songs</h3><span class="empty" style="margin:0">'+plural(TOPS.length,"song")+' from '+plural(Object.keys(rel).length,"release")+' · '+(heard ? 'you\'ve heard the albums behind '+plural(heard,"song") : 'none of their albums marked heard yet')+'</span></div>'+
      '<p class="tagline" style="margin-top:6px">The top '+TOPS.length+' of Rate Your Music\'s all-time songs chart (pasted December 15, 2026), with RYM\'s genre for each song. These songs carry a ★ everywhere in the generator and lead their albums\' KeyTracks.</p>'+
      '<div class="row"><button class="go" data-act="stgen">Generate 10 from the chart</button><button class="ghost" data-act="stsend">Send all '+TOPS.length+' to Spotify</button><button class="ghost" data-act="stcopy">Copy the chart</button></div>'+
      '<ol class="toplist">'+TOPS.slice(0,10).map(topRow).join("")+'</ol>'+
      (TOPS.length>10 ? '<details><summary style="cursor:pointer;font-weight:600">Show ranks 11–'+TOPS[TOPS.length-1].top+'</summary><ol class="toplist">'+TOPS.slice(10).map(topRow).join("")+'</ol></details>' : '')+'</section>';
  }
  function topsText(){
    var lines = ["Rate Your Music: all-time top songs (ranks 1-"+TOPS.length+", pasted Dec 15, 2026)", ""];
    TOPS.forEach(function(s){ lines.push(s.top+". "+s.t+" – "+s.a+" ("+relText(s.r)+", "+s.r[2]+")"+(s.tg ? " · "+s.tg : "")); });
    return lines.join("\n");
  }
  function renderSongs(){
    var el = document.getElementById("v-songs"), pool = sPool(), day = sotd();
    if(!sset.length && pool.length){ sGenerate(); return; }
    var cur10 = sset.map(function(k){ return SBYK[k]; }).filter(Boolean), cp = sSetPrompts(cur10);
    var gs = GORDER.map(function(g){ return [g, esc(GENRES[g])]; }), styles = sf.genre!=="any" ? SORDER[sf.genre].filter(function(c){ return SONGS.some(function(s){ return s.r.s.indexOf(c)>=0; }); }) : [];
    el.innerHTML = '<section class="page"><p class="eyebrow">Songs</p><h2>Track discovery</h2>'+
      '<p class="tagline">'+SONGS.length.toLocaleString()+' songs: KeyTracks from '+Object.keys(KT).length.toLocaleString()+' albums'+(SINGLES.length ? ' plus '+plural(SINGLES.length,"song")+' released outside an album' : '')+'. Each song carries its release\'s genre, style, mood and era, so you can dig by sound and jump to the full record when a song hooks you.'+(TOPS.length ? ' ★ marks the '+TOPS.length+' songs on Rate Your Music\'s all-time top songs chart.' : '')+'</p></section>'+
      (day ? '<section class="feature sday"><div class="feature-top"><span class="eyebrow">Song of the day · '+esc(new Date().toLocaleDateString(undefined,{weekday:"long",month:"long",day:"numeric"}))+'</span></div><ul class="songs one">'+songHtml(day)+'</ul></section>' : '')+
      '<section class="controls songctl">'+
        sRow("Mood","mood",[["any","Any"],["chill","Chill"],["energetic","Energetic"],["moody","Moody"],["dreamy","Dreamy"]])+
        sRow("Genre","genre",[["any","Any"]].concat(gs))+
        (styles.length ? sRow("Style","style",[["any","All "+esc(GENRES[sf.genre]),1]].concat(styles.map(function(c){ return [c, esc(STYLES[c].n), 1]; }))) : '')+
        sRow("Era","era",[["any","Any"]].concat(ERA_ORDER.map(function(e){ return [e, ERA_SHORT[e]]; })))+
        sRow("Depth","depth",[["any","Any"],["canon","Canon albums"],["deep","Deep cuts"]].concat(TOPS.length ? [["top","★ All-time great songs"]] : []))+
        sRow("From","from",[["any","Everything"],["unheard","Albums I haven't heard"],["loved","Albums I loved"],["vince","Vincent recommends"]])+
        '<div class="row"><span class="label">Prompts</span><button class="chip" data-act="spm" data-v="std" aria-pressed="'+!easyOn()+'">Standard</button><button class="chip" data-act="spm" data-v="easy" aria-pressed="'+easyOn()+'">Beginner</button></div>'+
        '<div class="row"><button class="go" data-act="sgen">Generate 10 songs</button><button class="ghost" data-act="ssend"'+(cur10.length?'':' disabled')+'>Send these to Spotify</button><button class="ghost" data-act="scopy"'+(cur10.length?'':' disabled')+'>Copy the list</button>'+
        '<span class="empty" style="margin:0 0 0 auto">'+plural(pool.length,"song")+' match</span></div></section>'+
      (cur10.length ? '<ol class="songs">'+cur10.map(function(s, i){ return songHtml(s, i+1, {p:cp[i]}); }).join("")+'</ol>' :
        '<section class="page"><p class="empty">No songs match these filters yet. Try another genre or era; KeyTracks cover the best-known albums in each style first.</p></section>')+
      topsHtml()+
      (pool.length ? '<section class="page"><details><summary style="cursor:pointer;font-weight:600">Browse all '+plural(pool.length,"matching song")+', oldest first'+(pool.length>300?' (first 300)':'')+'</summary><ul class="songs compact">'+
        pool.slice().sort(function(a,b){ return a.r[2]-b.r[2] || (a.r[0]<b.r[0]?-1:1) || a.i-b.i; }).slice(0,300).map(function(s){ return songHtml(s, 0, {prompt:false}); }).join("")+'</ul></details></section>' : '');
  }
  function sListText(){
    var lines = ["Music Prompt Generator: 10 songs ("+new Date().toLocaleDateString()+")", ""];
    var list = sset.map(function(k){ return SBYK[k]; }).filter(Boolean), cp = sSetPrompts(list);
    list.forEach(function(s, i){ lines.push((i+1)+". "+s.t+" – "+s.a+" ("+relText(s.r)+", "+s.r[2]+")"+(s.top ? " ★ #"+s.top+" all-time on RYM" : "")); lines.push("   "+cp[i]); lines.push("   Spotify: "+spTrackUrl(s.t, s.a)); });
    return lines.join("\n");
  }
  /* More like this */
  var mlBox = document.getElementById("mlBox"), mlBody = document.getElementById("mlBody"), mlCur = null;
  var ALBIDX = {}; RECS.forEach(function(r){ ALBIDX[spNorm(r[0])+"|"+spNorm(r[1].split(/,| & | and /)[0])] = r; });
  function mlLocal(s){
    var out = [], seen = {}; seen[s.r.k] = 1;
    related(s.r, 12).forEach(function(r){ if(out.length>=6 || seen[r.k] || !ktOf(r)) return; seen[r.k] = 1; out.push(SBYK[r.k+".0"]); });
    return out.filter(Boolean);
  }
  function openMore(k){
    var s = SBYK[k]; if(!s) return; mlCur = k;
    var loc = mlLocal(s);
    mlBody.innerHTML = '<div class="sheet-top"><strong>More like “'+esc(s.t)+'”</strong><button class="ghost sm" data-act="mlclose">Close</button></div>'+
      '<p class="empty" style="margin:0">'+esc(s.a)+' · '+esc(relText(s.r))+' ('+s.r[2]+')'+(s.top ? ' · ★ #'+s.top+' all-time on RYM' : '')+'</p>'+
      '<h4 style="margin:14px 0 4px">From Spotify</h4><div id="mlSp"><p class="empty" style="margin:0">Asking Spotify…</p></div>'+
      (loc.length ? '<h4 style="margin:16px 0 4px">Close in this collection</h4><ul class="mlist">'+loc.map(function(x){ return '<li><a target="_blank" rel="noopener" href="'+esc(spTrackUrl(x.t, x.a))+'">▶ '+esc(x.t)+'</a>'+topBadge(x.top)+'<small>'+esc(x.a)+' · from <button class="slink" data-act="open" data-k="'+x.r.k+'">'+esc(x.r[0])+'</button> · '+x.r[2]+'</small></li>'; }).join("")+'</ul>' : '');
    showDialog(mlBox);
    spMcp().then(function(m){
      var box = document.getElementById("mlSp"); if(!box || mlCur!==k) return;
      if(!m){ box.innerHTML = '<p class="empty" style="margin:0">Spotify suggestions work when the generator is open in Claude with Spotify connected. The collection picks below work anywhere.</p>'; return; }
      m.callTool("Spotify", "search", {prompt:('songs similar to "'+s.t+'" by '+s.a).slice(0,900), language:"en-US", limit:12}, {cache:{staleTime:864e5, gcTime:7*864e5}}).then(function(res){
        if(mlCur!==k) return;
        var p = spPayload(res), ents = ((p && p.entities) || []).filter(function(e){ return e && typeof e.uri==="string" && e.uri.indexOf("spotify:track:")===0 && spNorm(e.name)!==spNorm(s.t); }).slice(0,10);
        if(!ents.length){ box.innerHTML = '<p class="empty" style="margin:0">Spotify didn\'t return similar songs for this one. Try the collection picks below.</p>'; return; }
        box.innerHTML = '<ul class="mlist">'+ents.map(function(e){
          var by = (e.creators||[]).map(function(c){ return c && c.name; }).filter(Boolean), alb = e.parent && e.parent.name ? String(e.parent.name) : "";
          var hit = alb ? ALBIDX[spNorm(alb)+"|"+spNorm(by[0]||"")] : null, u = spSafe(String(e.url||"").split("?")[0]);
          return '<li>'+(u ? '<a target="_blank" rel="noopener" href="'+esc(u)+'">▶ '+esc(e.name)+'</a>' : esc(e.name))+'<small>'+esc(by.join(", "))+(alb ? ' · '+esc(alb) : '')+
            (hit ? ' · <button class="slink" data-act="open" data-k="'+hit.k+'">in your collection</button>' : '')+'</small></li>';
        }).join("")+'</ul>';
      }, function(e){ if(mlCur===k) box.innerHTML = '<p class="empty err" style="margin:0"></p>', box.firstChild.textContent = spErrText(e); });
    });
  }
  mlBox.addEventListener("click", function(e){ var el = e.target.closest ? e.target.closest("[data-act]") : null; if(el && el.getAttribute("data-act")==="mlclose") hideDialog(mlBox); });
  mlBox.addEventListener("close", function(){ mlCur = null; });
  document.addEventListener("click", function(e){
    var b = e.target.closest ? e.target.closest("[data-sf],[data-act]") : null; if(!b || !b.closest("#v-songs")) return;
    var f = b.getAttribute("data-sf"), act = b.getAttribute("data-act");
    if(f){ sf[f] = b.getAttribute("data-v"); if(f==="genre") sf.style = "any"; sGenerate(); return; }
    if(act==="sgen"){ sGenerate(); }
    else if(act==="ssend"){ var list = sset.map(function(x){ return SBYK[x]; }).filter(Boolean); if(list.length) spOpenTracks(list, "10 songs from the Songs tab"); }
    else if(act==="scopy"){ copyText(sListText(), "Copied 10 songs"); }
    else if(act==="stgen"){ sf = {mood:"any", genre:"any", style:"any", era:"any", depth:"top", from:"any"}; sGenerate(); var ol = document.querySelector("#v-songs ol.songs"); if(ol && ol.scrollIntoView) ol.scrollIntoView({behavior:"smooth", block:"start"}); }
    else if(act==="stsend"){ if(TOPS.length) spOpenTracks(TOPS, "Rate Your Music's top "+TOPS.length+" songs of all time"); }
    else if(act==="stcopy"){ copyText(topsText(), "Copied the chart"); }
    else if(act==="spm"){ setPmode(b.getAttribute("data-v")==="easy" ? "easy" : (state.pmode==="easy" ? "album" : state.pmode), true); renderSongs(); }
    else if(act==="smore"){ openMore(b.getAttribute("data-s")); }
  });

  /* ---------- text, share, download ---------- */
  function describe(){
    var bits = [];
    if(state.mood!=="any") bits.push("Mood: "+cap(state.mood));
    if(state.styles.length) bits.push("Styles: "+state.styles.map(function(c){return STYLES[c].n;}).join(", "));
    if(state.genres.length) bits.push("Genres: "+state.genres.map(function(g){return GENRES[g];}).join(" + "));
    if(state.era!=="any") bits.push("Era: "+ERAS[state.era]);
    if(state.depth!=="any") bits.push(state.depth==="canon" ? "Canon only" : "Deep cuts only");
    if(state.len!=="any") bits.push("Length: "+LENS[state.len]);
    if(state.show==="new") bits.push("Not heard yet"); if(state.show==="loved") bits.push("Loved"); if(state.show==="vince") bits.push("Vincent recommends");
    return bits.length ? bits.join(" · ") : "No filters";
  }
  function pad36(n){ var s = n.toString(36); return s.length<2 ? "0"+s : s; }
  function setCode(){ return "mpg1-"+state.current.map(function(it){ return pad36(it.pi); }).join("")+"-"+state.current.map(function(it){ return it.r.k.slice(1); }).join("."); }
  function parseCode(txt){
    var m = /mpg1-([0-9a-z]+)-([0-9a-z.]+)/i.exec(txt||""); if(!m) return null;
    var ps = m[1].toLowerCase(), ks = m[2].toLowerCase().split(".").filter(Boolean), items = [];
    if(ps.length !== ks.length*2) return null;
    for(var i=0;i<ks.length;i++){
      var pi = parseInt(ps.substr(i*2,2),36), r = BYKEY["a"+ks[i]];
      if(!r || isNaN(pi) || (pi!==AP && !LISTEN[pi]) || (pi===AP && !r[10])) return null;
      items.push({pi:pi, r:r});
    }
    return items.length ? items : null;
  }
  function openCode(txt){
    var items = parseCode(txt);
    if(!items){ toast("That doesn't look like a set code"); return false; }
    state.current = items; state.set++; renderSet(); notice("Opened a shared set."); return true;
  }
  function setText(withCode){
    var lines = ["Music Prompt Generator: Set #"+state.set+" ("+new Date().toLocaleDateString()+")", describe(), ""];
    state.current.forEach(function(it, i){
      var r = it.r;
      lines.push((i+1)+". "+cardPrompt(it));
      if(easyOn() && promptOf(it)) lines.push("   Going deeper: "+promptOf(it));
      lines.push("   Put on: "+r[0]+" by "+r[1]+" ("+r[2]+") · "+GENRES[r[4]]+(r.s.length ? " / "+r.s.map(function(c){ return STYLES[c].n; }).join(", ") : "")+" · "+(r[7]?"Canon":"Deep cut")+" · "+LENS[r[8]]);
      if(r[5]) lines.push("   "+r[5]+" "+whenText(r[6]));
      lines.push("   Apple Music: "+amUrl(r));
      lines.push("");
    });
    if(withCode) lines.push("Set code: "+setCode()+"  (paste it into Music Prompt Generator under “Open a shared set” to see these cards)");
    return lines.join("\n");
  }
  function copyText(text, okMsg){
    function manual(){ document.getElementById("copyTa").value = text; showDialog(document.getElementById("copyBox")); var ta = document.getElementById("copyTa"); ta.focus(); ta.select(); }
    if(navigator.clipboard && navigator.clipboard.writeText){ navigator.clipboard.writeText(text).then(function(){ toast(okMsg); }, manual); } else manual();
  }
  function share(title, text){
    if(navigator.share){
      navigator.share({title:title, text:text}).catch(function(e){ if(!e || e.name!=="AbortError") copyText(text, "Copied, ready to paste"); });
    } else copyText(text, "Copied, ready to paste");
  }
  var downloads = null;
  function saveFile(name, data){
    if(downloads){
      downloads.save({filename:name, data:data}).then(function(){ toast("Saved "+name); }, function(e){
        var c = e && e.code;
        if(c==="declined") toast("Download cancelled");
        else if(c==="rate_limited") toast("One moment, then try again");
        else toast("Couldn't save the file here");
      });
      return;
    }
    try{
      var blob = new Blob([data], {type: /\.csv$/.test(name) ? "text/csv" : /\.html$/.test(name) ? "text/html" : "text/plain"});
      var a = document.createElement("a"); a.href = URL.createObjectURL(blob); a.download = name;
      document.body.appendChild(a); a.click(); setTimeout(function(){ URL.revokeObjectURL(a.href); a.remove(); }, 1000);
    }catch(e){ toast("Couldn't save the file here"); }
  }
  function inClaudeNoDownloads(){ return window.claude && typeof window.claude.use === "function" && !downloads; }
  function saveOrCopy(name, data, copyMsg){ if(inClaudeNoDownloads()) copyText(data, copyMsg); else saveFile(name, data); }
  function csvCell(v){ v = String(v==null?"":v); return /[",\n]/.test(v) ? '"'+v.replace(/"/g,'""')+'"' : v; }
  function csv(rows){ return rows.map(function(x){ return x.map(csvCell).join(","); }).join("\n"); }
  function listsCsv(){
    var rows = [["Title","Artist","Year","Genre","Styles","Mood","Canon or deep cut","Length","Heard","Loved","Rating","Times logged","Listening note","Note date","Apple Music","Not for me"]];
    RECS.forEach(function(r){
      var m = marks[r.k], n = logCount(r.k); if(!m && !n && !NFM[r.k]) return; m = m || {};
      rows.push([r[0], r[1], r[2], GENRES[r[4]], r.s.map(function(c){ return STYLES[c].n; }).join("; "), r[3], r[7]?"Canon":"Deep cut", LENS[r[8]], m.h?"Yes":"", m.l?"Yes":"", m.r||"", n||"", m.n||"", m.nt?new Date(m.nt).toISOString().slice(0,10):"", amUrl(r), NFM[r.k]?"Yes":""]);
    });
    return csv(rows);
  }
  function logCsv(){
    var rows = [["Date","Title","Artist","Year","Genre","Rating"]];
    logList().forEach(function(e){ var r = BYKEY[e.k]; rows.push([dayKey(e.t), r[0], r[1], r[2], GENRES[r[4]], rOf(e.k)||""]); });
    return csv(rows);
  }

  /* ---------- taste & recommendations ---------- */
  function likedSet(){
    var out = [];
    RECS.forEach(function(r){ var m = marks[r.k]; if(!m) return; var w = 0; if(m.l) w = 1; if(m.r>=3.5) w = Math.max(w, (m.r-3)/2); if(m.l && m.r>=4.5) w = 1.25; if(w) out.push([r, w]); });
    return out;
  }
  // Familiar <-> Adventurous setting for For You (0 = stay close to what you love, 1 = push into new genres and styles).
  var ADV = (function(){ var v = parseFloat(load("adv")); return isNaN(v) ? 0.5 : Math.max(0, Math.min(1, Math.round(v*4)/4)); })();
  var ADV_LABEL = {"0":"Familiar", "0.25":"Mostly familiar", "0.5":"Balanced", "0.75":"Mostly adventurous", "1":"Adventurous"};
  function lastLogged(){ var o = {}; for(var id in logs){ var e = logs[id]; if(!o[e.k] || e.t>o[e.k]) o[e.k] = e.t; } return o; }
  // With nothing loved or rated yet, the quiz answers stand in: albums named in the quiz, then start-here albums of its genres.
  function quizSeeds(){
    if(!QZ || !QZ.input) return [];
    var out = [], seen = {};
    (QZ.input.matches||[]).forEach(function(x){ var mt = qzLoad(x.m); if(!mt) return;
      var rs = mt.kind==="song" ? [mt.s.r] : mt.kind==="album" ? [mt.r] : mt.kind==="artist" ? ARTISTS[mt.a] : [];
      rs.forEach(function(r){ if(r && !r.single && !seen[r.k]){ seen[r.k] = 1; out.push([r, 0.9, "named"]); } }); });
    (QZ.top||[]).forEach(function(g){ if(GDATA[g]) startAlbums(g).forEach(function(r){ if(!seen[r.k]){ seen[r.k] = 1; out.push([r, 0.6, "quiz:"+g]); } }); });
    return out;
  }
  function recommend(opts){
    opts = opts || {};
    var mode=opts.mode||"balanced", adv = opts.adv!=null ? +opts.adv : ADV, cold = false, now = Date.now(), last = lastLogged();
    // Discovery modes tune the existing scorer rather than creating a separate recommendation system.
    if(opts.adv==null){ if(mode==="familiar") adv=0.08; else if(mode==="adventurous"||mode==="unexplored") adv=0.95; else if(mode==="balanced") adv=0.5; }
    var modeDepth=opts.depth||"any", modeLength=opts.length||"any";
    if(modeDepth==="any" && mode==="essentials") modeDepth="canon";
    if(modeDepth==="any" && mode==="deepcuts") modeDepth="deep";
    if(modeLength==="any" && mode==="short") modeLength="1";
    if(modeLength==="any" && mode==="long") modeLength="3";
    // Recently played favourites count a little more than ones last heard long ago.
    var positives = likedSet().map(function(x){ var t = last[x[0].k], f = !t ? 1 : now-t < 60*864e5 ? 1.2 : now-t < 365*864e5 ? 1.08 : 1; return [x[0], x[1]*f, "you"]; })
      .sort(function(a,b){ return b[1]-a[1]; }).slice(0,160);
    if(!positives.length){ positives = quizSeeds(); cold = positives.length>0; }
    if(!positives.length) return [];
    var seed = {}; positives.forEach(function(x){ seed[x[0].k] = 1; });
    var negatives = RECS.filter(function(r){ var m=marks[r.k]; return m && m.r && m.r<=2.5; }).map(function(r){ return [r, (3.5-rOf(r.k))*0.5]; })
      .concat(RECS.filter(function(r){ return NFM[r.k] && !rOf(r.k); }).map(function(r){ return [r, 0.9]; }));
    var profile = {g:{}, st:{}, mood:{}, era:{}, sound:{}};
    positives.forEach(function(x){ var r=x[0], w=x[1];
      (r.genreTags||[r[4]]).forEach(function(g, i){ profile.g[g]=(profile.g[g]||0)+(i ? w*0.5 : w); });
      profile.mood[r[3]]=(profile.mood[r[3]]||0)+w; var e=eraOf(r[2]); profile.era[e]=(profile.era[e]||0)+w;
      r.s.forEach(function(c){profile.st[c]=(profile.st[c]||0)+w;}); for(var t in r.t) profile.sound[t]=(profile.sound[t]||0)+w*idf(t); });
    // Recent listening-log behaviour adds a small, time-decayed affinity signal.
    var listenProfile={g:{},st:{},total:0}, recentLogs=logList().slice(0,240);
    recentLogs.forEach(function(e){var r=BYKEY[e.k];if(!r)return;var age=Math.max(0,(now-e.t)/(365*864e5)),w=Math.max(0.25,1-age*0.35);listenProfile.total+=w;(r.genreTags||[r[4]]).forEach(function(g){listenProfile.g[g]=(listenProfile.g[g]||0)+w;});r.s.forEach(function(c){listenProfile.st[c]=(listenProfile.st[c]||0)+w;});});
    var listenMax=Math.max.apply(null,Object.keys(listenProfile.g).map(function(k){return listenProfile.g[k];}).concat([1]));
    var maxG=Math.max.apply(null,Object.keys(profile.g).map(function(k){return profile.g[k];}).concat([1]));
    var out=[];
    for(var i=0;i<RECS.length;i++){
      var c=RECS[i], m=marks[c.k]||{}, tags=c.genreTags||[c[4]];
      if(m.l || m.r || NFM[c.k] || seed[c.k]) continue;
      if(!opts.heard && m.h) continue;
      if(opts.genre && opts.genre!=="any" && tags.indexOf(opts.genre)<0) continue;
      if(opts.style && opts.style!=="any" && c.s.indexOf(opts.style)<0) continue;
      if(opts.mood && opts.mood!=="any" && c[3]!==opts.mood) continue;
      if(opts.era && opts.era!=="any" && eraOf(c[2])!==opts.era) continue;
      if(modeDepth==="canon" && !c[7]) continue;
      if(modeDepth==="deep" && c[7]) continue;
      if(modeLength && modeLength!=="any" && String(c[8])!==String(modeLength)) continue;
      var total=0, best=null, bestV=0, bestSrc="";
      positives.forEach(function(x){ var v=sim(x[0],c); if(v<2.2) return; v=(v-2.2)*x[1]; total+=v; if(v>bestV){bestV=v;best=x[0];bestSrc=x[2];} });
      if(!best) continue;
      // Genre affinity counts crossover genres too (at 60% of a primary match).
      var gAff=0; tags.forEach(function(g, j){ gAff=Math.max(gAff, (profile.g[g]||0)/maxG*(j ? 0.6 : 1)); });
      var gBoost=gAff*1.15;
      var stBoost=0; c.s.forEach(function(k){ stBoost+=(profile.st[k]||0); }); stBoost=Math.min(2.2,stBoost*0.38);
      var moodBoost=(profile.mood[c[3]]||0)*0.18;
      var eraBoost=(profile.era[eraOf(c[2])]||0)*0.16;
      var soundBoost=0; for(var w in c.t) if(profile.sound[w]) soundBoost+=Math.min(0.35,profile.sound[w]*0.025);
      var sameArtist=positives.some(function(x){return x[0][1]===c[1];});
      var penalty=0; negatives.forEach(function(x){var v=sim(x[0],c); if(v>3) penalty+=Math.min(2.5,(v-3)*x[1]*0.35);});
      // One novelty term, scaled by the Familiar/Adventurous setting (v1.2 counted an unexplored genre twice).
      var newGenre=!tags.some(function(g){ return profile.g[g]; }), newStyles=c.s.filter(function(k){ return !profile.st[k]; }).length/(c.s.length||1);
      // Adventurous mode also gives a modest, capped nudge to artists not yet encountered in this profile.
      // Heard marks and explicit listening-log entries both count as an encounter; the collection itself does not.
      var artistRows=ARTISTS[c[1]]||[], artistKnown=artistRows.some(function(r){return isH(r.k)||logCount(r.k)>0;}), artistNovelty=artistKnown?0:0.45*adv;
      var novelty=2*adv*((newGenre?1.15:0)+newStyles*0.6)+artistNovelty;
      if(mode==="unexplored" && newGenre) novelty+=1.35;
      var familiar=2*(1-adv)*(gAff*0.45+(1-newStyles)*0.3);
      var canonNudge=c[7]?0.12:0; // tiny accessibility nudge, not a canon-only bias
      var historyBoost=Math.min(0.45, logCount(c.k)*0.12);
      var repeatGenre=0,repeatStyle=0; tags.forEach(function(g){repeatGenre=Math.max(repeatGenre,(listenProfile.g[g]||0)/listenMax);}); c.s.forEach(function(k){repeatStyle=Math.max(repeatStyle,(listenProfile.st[k]||0)/Math.max(1,listenProfile.total));});
      var listeningAffinity=Math.min(0.55,repeatGenre*0.32+repeatStyle*0.23);
      var score=total*0.58+gBoost+stBoost+moodBoost+eraBoost+soundBoost+canonNudge+novelty+familiar+historyBoost+listeningAffinity-penalty-(sameArtist?1.0:0);
      if(score>0.7){
        var shared=c.s.filter(function(k){ return best.s.indexOf(k)>=0; });
        out.push({r:c, score:score, because:best, src:bestSrc, cold:cold, shared:shared, newGenre:newGenre, why:{genre:gBoost, styles:stBoost, mood:moodBoost, era:eraBoost, novelty:novelty, artistNovelty:artistNovelty, familiar:familiar, penalty:penalty, listening:listeningAffinity}});
      }
    }
    out.sort(function(a,b){return b.score-a.score;});
    // Diversify with maximal marginal relevance: each pick trades its score against how close it sits to the picks
    // already made, so the list doesn't fill with near-copies. Adventurous settings weigh variety more.
    var n=opts.n||30, pool=out.slice(0, Math.max(150, n*4)), res=[], artistN={}, genreN={}, lam=0.12+0.16*adv, gCap=Math.max(5,Math.ceil(n*0.35));
    // A taste centred on one big genre can fill the whole top of the list with that genre, leaving the genre cap
    // nothing else to choose from. So the pool also takes each other genre's best few candidates, more of them the
    // more adventurous the setting (none at Familiar, up to 6 per genre at Adventurous). Added in v1.5.0.
    var extraPerGenre=Math.round(6*adv);
    if(extraPerGenre){
      var inPool={}, perG={};
      pool.forEach(function(x){ inPool[x.r.k]=1; });
      for(var e=0;e<out.length;e++){ var xe=out[e], ge=xe.r[4]; if(inPool[xe.r.k]) continue; if((perG[ge]||0)<extraPerGenre){ perG[ge]=(perG[ge]||0)+1; pool.push(xe); } }
    }
    // Caps keep one genre from taking over: at most gCap per genre and one album per artist in the first 18. When the
    // caps would leave the list short (a taste centred on one genre), they are relaxed rather than ending the list.
    var relax=0;
    while(res.length<n && pool.length){
      var bi=-1, bv=-1e9;
      for(var j=0;j<pool.length;j++){
        var x=pool[j], a=x.r[1], g=x.r[4];
        if((artistN[a]||0)>=1 && (res.length<18 || relax<2)) continue;
        if(!relax && (genreN[g]||0)>=gCap) continue;
        var red=0; for(var q=0;q<res.length;q++){ var v=sim(res[q].r, x.r); if(v>red) red=v; }
        var mmr=x.score-lam*red; if(mmr>bv){ bv=mmr; bi=j; }
      }
      if(bi<0){ if(relax<2){ relax++; continue; } break; }
      var pick=pool.splice(bi,1)[0]; artistN[pick.r[1]]=(artistN[pick.r[1]]||0)+1; genreN[pick.r[4]]=(genreN[pick.r[4]]||0)+1; res.push(pick);
    }
    if(opts.sort==="year") res.sort(function(a,b){return b.r[2]-a.r[2];});
    else if(opts.sort==="artist") res.sort(function(a,b){return a.r[1].localeCompare(b.r[1]);});
    else if(opts.sort==="title") res.sort(function(a,b){return a.r[0].localeCompare(b.r[0]);});
    return res;
  }
  function becauseText(b){ var m = marks[b.k] || {}; return "Because you "+(m.l ? "loved" : "rated "+(m.r||0).toFixed(1)+"★")+" "+b[0]+" ("+b[1]+")"; }
  // A recommendation's reason in words: the album it is closest to, what they share, and whether it is a step somewhere new.
  function recWhy(x){
    var b = x.because, bits = [];
    if(x.src==="named") bits.push("Close to "+b[0]+" ("+b[1]+"), from your quiz answers");
    else if(x.src && x.src.indexOf("quiz:")===0) bits.push("Your quiz pointed to "+GENRES[x.src.slice(5)]+"; this sits near "+b[0]);
    else bits.push(becauseText(b));
    if(x.shared.length) bits.push("both "+x.shared.slice(0,2).map(function(c){ return STYLES[c].n; }).join(" and "));
    else if(x.r[4]===b[4]) bits.push("both "+GENRES[x.r[4]]);
    if(x.newGenre) bits.push("a step into "+GENRES[x.r[4]]);
    else if(x.r.secondaryGenres && x.r.secondaryGenres.length && x.r[4]!==b[4] && (x.r.genreTags||[]).indexOf(b[4])>=0) bits.push(GENRES[x.r[4]]+" with a "+GENRES[b[4]]+" crossover");
    if(eraOf(x.r[2])===eraOf(b[2])) bits.push("same era ("+ERA_SHORT[eraOf(x.r[2])]+")");
    if(x.r[3]===b[3]) bits.push("shares a "+x.r[3]+" mood");
    var freshStyles=x.r.s.filter(function(k){return !b.s.some(function(z){return z===k;});});
    if(freshStyles.length) bits.push("introduces "+STYLES[freshStyles[0]].n+(freshStyles.length>1?" and other new styles":""));
    if(x.why && x.why.novelty>0.7) bits.push("adds a less-familiar corner to your listening");
    if(x.why && x.why.artistNovelty>0.2) bits.push("introduces an artist you have not logged yet");
    if(x.why && x.why.penalty>0.5) bits.push("ranked lower because it resembles something you rated less favorably");
    if(x.why && x.why.listening>0.18) bits.push("fits genres or styles you have returned to in your listening log");
    return bits.join(" · ");
  }
  function countBy(arr, fn){ var o = {}; arr.forEach(function(x){ var ks = fn(x); (Array.isArray(ks)?ks:[ks]).forEach(function(k){ if(k!=null) o[k] = (o[k]||0)+1; }); }); return o; }
  function topOf(o, n){ return Object.keys(o).sort(function(a,b){ return o[b]-o[a]; }).slice(0,n||3); }
  function tasteHtml(){
    var liked = likedSet().map(function(x){ return x[0]; });
    var heard = RECS.filter(function(r){ return isH(r.k); });
    var base = liked.length>=3 ? liked : heard, baseName = liked.length>=3 ? "the albums you love or rate 4★ and up" : "the albums you've heard";
    if(base.length<3) return '<p>Mark a few albums Heard, Loved or give them stars and your taste summary will appear here. It reads your genres, styles, decades, moods, depth and ratings.</p>';
    var g = countBy(base, function(r){ return r[4]; }), st = countBy(base, function(r){ return r.s; }), er = countBy(base, function(r){ return eraOf(r[2]); }), mo = countBy(base, function(r){ return r[3]; });
    var tg = topOf(g,3), ts = topOf(st,4), te = topOf(er,2), tm = topOf(mo,1)[0];
    var canon = base.filter(function(r){ return r[7]; }).length, years = base.map(function(r){ return r[2]; }).sort(function(a,b){ return a-b; });
    var ratedRows = RECS.filter(function(r){ return rOf(r.k); }), avg = ratedRows.length ? ratedRows.reduce(function(s,r){ return s+rOf(r.k); },0)/ratedRows.length : 0;
    var gAvg = {}; ratedRows.forEach(function(r){ var x = gAvg[r[4]] = gAvg[r[4]] || [0,0]; x[0]+=rOf(r.k); x[1]++; });
    var bestG = Object.keys(gAvg).filter(function(k){ return gAvg[k][1]>=2; }).sort(function(a,b){ return gAvg[b][0]/gAvg[b][1]-gAvg[a][0]/gAvg[a][1]; })[0];
    var ac = countBy(base, function(r){ return r[1]; }), ta = topOf(ac,4).filter(function(a){ return ac[a]>=2; });
    // over-index: genre share in your list versus the collection
    var collG = countBy(RECS, function(r){ return r[4]; }), over = GORDER.map(function(k){ return [k, (g[k]||0)/base.length - collG[k]/RECS.length]; }).sort(function(a,b){ return b[1]-a[1]; })[0];
    var p = [];
    p.push('<p>Based on '+plural(base.length, "album")+' ('+baseName+'), your center of gravity is <b>'+tg.map(function(k){ return '<a href="#/genre/'+k+'">'+esc(GENRES[k])+'</a> ('+pct(g[k],base.length)+'%)'; }).join(", ")+'</b>.</p>');
    if(ts.length) p.push('<p>Styles you keep coming back to: '+ts.map(function(c){ return '<a href="'+styleHref(c)+'">'+esc(STYLES[c].n)+'</a> ('+st[c]+')'; }).join(", ")+'.</p>');
    p.push('<p>Your sweet spot is <b>'+te.map(function(e){ return ERAS[e]; }).join(" and ")+'</b>; the middle year of your list is '+years[Math.floor(years.length/2)]+', spanning '+years[0]+'–'+years[years.length-1]+'. '+
      'You lean <b>'+(canon/base.length>=0.55 ? "canon" : canon/base.length<=0.45 ? "deep cut" : "evenly between canon and deep cuts")+'</b> ('+pct(canon,base.length)+'% canon) and mostly reach for <b>'+tm+'</b> records.</p>');
    if(ratedRows.length) p.push('<p>You\'ve rated '+plural(ratedRows.length, "album")+' with an average of <b>'+fmt1(avg)+'★</b>, '+(avg>=3.8 ? "a generous rater" : avg<=2.8 ? "a tough grader" : "a fairly even-handed rater")+'.'+(bestG ? ' Your highest-rated genre is <b>'+esc(GENRES[bestG])+'</b> ('+fmt1(gAvg[bestG][0]/gAvg[bestG][1])+'★ over '+gAvg[bestG][1]+').' : '')+'</p>');
    if(ta.length) p.push('<p>Artists you return to: '+ta.map(function(a){ return '<a href="'+artistHref(a)+'">'+esc(a)+'</a>'; }).join(", ")+'.</p>');
    if(over && over[1]>0.04) p.push('<p>Compared with the whole collection, you over-index most on <b>'+esc(GENRES[over[0]])+'</b> (+'+Math.round(over[1]*100)+' points).</p>');
    return p.join("");
  }
  function blindSpots(){
    var heardG = countBy(RECS.filter(function(r){ return isH(r.k); }), function(r){ return r[4]; });
    var gTot = countBy(RECS, function(r){ return r[4]; });
    var gaps = GORDER.slice().sort(function(a,b){ return (heardG[a]||0)/gTot[a]-(heardG[b]||0)/gTot[b]; }).slice(0,4);
    var heardE = countBy(RECS.filter(function(r){ return isH(r.k); }), function(r){ return eraOf(r[2]); });
    var eGap = ERA_ORDER.slice().sort(function(a,b){ return (heardE[a]||0)-(heardE[b]||0); })[0];
    var picks = [];
    gaps.forEach(function(g){
      var starts = GDATA[g].start.map(function(s){ var p = s.split("|"); return ARTISTS[p[1]] && ARTISTS[p[1]].filter(function(r){ return r[0]===p[0]; })[0]; }).filter(function(r){ return r && !isH(r.k); });
      if(starts.length) picks.push([starts[0], "A start-here pick for "+GENRES[g]+", a genre you've barely explored"]);
    });
    var eraPick = RECS.filter(function(r){ return eraOf(r[2])===eGap && r[7] && !isH(r.k); });
    if(eraPick.length) picks.push([eraPick[fnv(eGap+"|"+dayKey(Date.now()))%eraPick.length], "A canon album from "+ERAS[eGap]+", your least-heard era"]);
    var styles = Object.keys(STYLES).filter(function(c){ return STYLE_N[c]>=5 && !RECS.some(function(r){ return isH(r.k) && r.s.indexOf(c)>=0; }); });
    shuffle(styles).slice(0,2).forEach(function(c){ var c1 = RECS.filter(function(r){ return r.s.indexOf(c)>=0 && r[7]; }); if(c1.length) picks.push([c1[0], "Your first "+STYLES[c].n+" album"]); });
    return picks;
  }

  /* ---------- views ---------- */
  var VIEWS = ["home","generate","songs","foryou","artists","pathways","import","start","genres","glossary","search","log","stats","artist","profile","connections"], cur = {v:"generate"};
  var fy = {genre:"any", style:"any", mood:"any", era:"any", depth:"any", length:"any", heard:false, sort:"relevance", mode:(function(){var saved=load("fy-mode"),valid=["balanced","familiar","adventurous","essentials","deepcuts","unexplored","short","long"];return valid.indexOf(saved)>=0?saved:"balanced";})()};
  function showView(v){
    VIEWS.forEach(function(x){ var el = document.getElementById("v-"+x); if(el) el.hidden = x!==v; });
    var tab = v==="artist" ? "" : v;
    Array.prototype.forEach.call(document.querySelectorAll(".tab"), function(a){ if(a.getAttribute("data-tab")===tab) a.setAttribute("aria-current","page"); else a.removeAttribute("aria-current"); });
    document.getElementById("kick").textContent = {home:"Your music discovery home", generate:"Today's set · 10 tracks", foryou:"Recommendations & taste", artists:"Artist explorer", pathways:"Guided genre journeys", import:"External music database", genres:"Genres & styles", search:"Search", log:"Listening log", stats:"Your numbers", artist:"Artist", profile:"Profile backup", connections:"Musical connections"}[v];
  }
  function renderHome(){
    var el=document.getElementById("v-home"); if(!el) return;
    var heard=RECS.filter(function(r){return isH(r.k);}).length;
    var loved=RECS.filter(function(r){return isL(r.k);}).length;
    var rated=RECS.filter(function(r){return rOf(r.k)>0;});
    var today=new Date(), dayKey=today.getFullYear()+"-"+(today.getMonth()+1)+"-"+today.getDate();
    var daily=RECS[fnv("home-daily|"+dayKey)%RECS.length];
    var nextPool=RECS.filter(function(r){return !isH(r.k)&&!isX(r.k);});
    nextPool.sort(function(a,b){return Number(b[7])-Number(a[7]) || a[2]-b[2];});
    var nextPick=nextPool.length?nextPool[fnv("home-next|"+PROFILE_ID+"|"+dayKey)%Math.min(nextPool.length,Math.max(1,Math.min(120,nextPool.length)))]:daily;
    var recent=logList().slice(0,5).map(function(x){return BYKEY[x.k];}).filter(Boolean);
    var topRated=rated.slice().sort(function(a,b){return rOf(b.k)-rOf(a.k)||a[0].localeCompare(b[0]);}).slice(0,4);
    var profileName=PROFILE_ID==="dad"?"Dad's":"Your";
    el.innerHTML='<section class="page"><p class="eyebrow">Welcome to Music Discovery</p><h2>'+profileName+' music home</h2><p class="tagline">A simple starting point for finding something new, picking up where you left off, and exploring the music behind what you enjoy.</p><div class="tiles" style="margin-top:16px"><div class="tile"><b>'+heard.toLocaleString()+'</b><span>albums heard</span></div><div class="tile"><b>'+loved.toLocaleString()+'</b><span>albums loved</span></div><div class="tile"><b>'+rated.length.toLocaleString()+'</b><span>albums rated</span></div><div class="tile"><b>'+RECS.length.toLocaleString()+'</b><span>albums to explore</span></div></div></section>'+
      '<div class="two"><section class="page"><p class="eyebrow">A place to start</p><h3>Today\'s album</h3><p class="empty">A daily pick from the shared collection. Open it to read its listening guide and explore related albums.</p>'+recHtml(daily,"Daily album pick",{ap:true})+'</section><section class="page"><p class="eyebrow">Keep exploring</p><h3>Your next listen</h3><p class="empty">A collection pick you have not marked as heard or set aside. It will stay the same for today.</p>'+recHtml(nextPick,"Suggested next listen",{ap:true})+'</section></div>'+
      '<section class="page"><div class="split"><div><p class="eyebrow">Pick up where you left off</p><h3>Recently logged albums</h3></div><a class="ghost sm" href="#/log">Open listening log</a></div>'+(recent.length?rowsHtml(recent,function(r){return "Recently logged · "+GENRES[r[4]]+" · "+r[2];}):'<p class="empty">Your listening log is empty. Open an album and mark it heard, or add a listening session to start building your history.</p>')+'</section>'+
      '<section class="page"><div class="split"><div><p class="eyebrow">Your collection</p><h3>Albums you have rated highly</h3></div><a class="ghost sm" href="#/stats">See statistics</a></div>'+(topRated.length?rowsHtml(topRated,function(r){return rOf(r.k).toFixed(1)+'★ · '+GENRES[r[4]];}):'<p class="empty">Rate a few albums and your favorites will appear here.</p>')+'</section>'+
      '<section class="page"><p class="eyebrow">Explore the collection</p><h3>Where would you like to go?</h3><div class="tiles"><a class="tile" href="#/foryou"><b>For You</b><span>Personalized album recommendations</span></a><a class="tile" href="#/genres"><b>Genres & styles</b><span>Explore musical styles and crossover connections</span></a><a class="tile" href="#/decades"><b>Decade Explorer</b><span>Browse albums by era</span></a><a class="tile" href="#/pathways"><b>Discover Pathways</b><span>Follow guided journeys through music history</span></a><a class="tile" href="#/artists"><b>Artist Explorer</b><span>Explore artists and their albums</span></a><a class="tile" href="#/search"><b>Search</b><span>Find an album, artist, genre or style</span></a><a class="tile" href="#/connections"><b>Musical Connections Map</b><span>Explore links between genres, styles and artists</span></a><a class="tile" href="#/profile"><b>Profile & backup</b><span>Export or restore your listening history</span></a></div></section>';
  }
  function route(){
    var h = location.hash || "";
    if(sheet.open) hideDialog(sheet);
    if(/^#mpg1-/i.test(h)){ showView("generate"); cur = {v:"generate"}; if(!openCode(h.slice(1)) && !state.current.length) generate(); return; }
    var p = h.replace(/^#\/?/,"").split("/").map(function(x){ try{ return decodeURIComponent(x); }catch(e){ return x; } });
    var v = p[0] || "home", prev = cur.v;
    if(v==="home"){ cur = {v:"home"}; showView("home"); renderHome(); }
    else if(v==="generate"){ cur = {v:"generate"}; showView("generate"); }
    else if(v==="genre"){ cur = {v:"genres", g:p[1], s:p[2]}; showView("genres"); renderGenres(); }
    else if(v==="genres"){ cur = {v:"genres"}; showView("genres"); renderGenres(); }
    else if(v==="decades"){ cur = {v:"genres", decade:p[1]||"any", decadeGenre:p[2]||"any"}; showView("genres"); renderDecades(cur.decade, cur.decadeGenre); }
    else if(v==="artist" && p[1]){ cur = {v:"artist", a:p.slice(1).join("/")}; showView("artist"); renderArtist(); }
    else if(v==="foryou"){ cur = {v:"foryou"}; showView("foryou"); renderForYou(); }
    else if(v==="artists"){ cur = {v:"artists"}; showView("artists"); renderArtists(); }
    else if(v==="pathways"){ cur = {v:"pathways", pathway:p[1]||null}; showView("pathways"); renderPathways(p[1]); }
    else if(v==="import"){ cur = {v:"import"}; showView("import"); renderImport(); }
    else if(v==="songs"){ cur = {v:"songs"}; showView("songs"); renderSongs(); }
    else if(v==="start" || v==="quiz"){ cur = {v:"start"}; showView("start"); renderStart(p[1]==="retake"); }
    else if(v==="glossary"){ cur = {v:"glossary", t:p[1]||""}; showView("glossary"); renderGlossary(cur.t); }
    else if(v==="search"){ cur = {v:"search"}; showView("search"); var q = p.slice(1).join("/"); var inp = document.getElementById("q"); if(q && inp.value!==q) inp.value = q; renderSearch(); setTimeout(function(){ try{ inp.focus(); }catch(e){} }, 30); }
    else if(v==="log"){ cur = {v:"log"}; showView("log"); renderLog(); }
    else if(v==="stats"){ cur = {v:"stats"}; showView("stats"); renderStats(); }
    else if(v==="profile"){ cur = {v:"profile"}; showView("profile"); renderProfile(); }
    else if(v==="connections"){ cur = {v:"connections"}; showView("connections"); renderConnections(p[1]||"rock",p.slice(2).join("/")||""); }
    else { cur = {v:"generate"}; showView("generate"); }
    if(prev!==cur.v || cur.v==="genres" || cur.v==="artist"){ try{ window.scrollTo(0,0); }catch(e){} }
  }
  var liveT = null;
  function liveRefresh(now){
    clearTimeout(liveT);
    liveT = setTimeout(function(){
      if(cur.v==="stats") renderStats();
      else if(cur.v==="log") renderLog(true);
      else if(cur.v==="foryou") renderTaste();
    }, now ? 0 : 250);
  }

  /* For You */
  function vinceHtml(){
    var vl = vList(); if(!vl.length) return '';
    var gc = countBy(vl, function(r){ return r[4]; }), hn = vl.filter(function(r){ return isH(r.k); }).length;
    return '<section class="page" id="vince"><p class="eyebrow">Vincent Recommends</p><h2>From Vincent\'s Favorite Albums</h2>'+
      '<p class="tagline">'+plural(vl.length,"album")+' from Vincent\'s Favorite Albums topster, in the order he placed them. '+hn+' of '+vl.length+' heard here.</p>'+
      '<div class="vgen">'+GORDER.filter(function(g){ return gc[g]; }).map(function(g){ return '<a class="chip sm" href="#/genre/'+g+'">'+esc(GENRES[g])+' <small>'+gc[g]+'</small></a>'; }).join("")+'</div>'+
      '<div class="btnrow"><button class="go inl" data-act="vincegen">Generate a Vincent set</button><button class="ghost" data-act="spvince">Save Vincent\'s picks to Spotify</button></div>'+
      rowsHtml(vl.slice(0,12), function(r){ return "#"+VINCE[r[0]+"|"+r[1]]+" on the topster"+(ktOf(r) ? " · KeyTracks: "+ktItems(r,2).map(function(p){ return p.t; }).join(", ") : ""); })+
      (vl.length>12 ? '<details style="margin-top:12px"><summary style="cursor:pointer;font-weight:600">All '+vl.length+' of Vincent\'s picks</summary>'+rowsHtml(vl.slice(12), function(r){ return "#"+VINCE[r[0]+"|"+r[1]]+" on the topster"; })+'</details>' : '')+
      vTasteHtml(vl)+vRecsHtml()+'</section>';
  }
  function vTasteHtml(vl){
    var ys = vl.map(function(r){ return r[2]; }).sort(function(a,b){ return a-b; }), med = ys[Math.floor(ys.length/2)];
    var recent = vl.filter(function(r){ return r[2]>=2010; }).length, deep = vl.filter(function(r){ return !r[7]; }).length;
    var ac = countBy(vl, function(r){ return r[1]; }), top = Object.keys(ac).filter(function(a){ return ac[a]>1; }).sort(function(a,b){ return ac[b]-ac[a] || (a<b?-1:1); });
    return '<div class="two" style="margin-top:16px"><div><h3>Vincent\'s taste in numbers</h3><p class="empty" style="margin:4px 0 8px">'+ys[0]+'–'+ys[ys.length-1]+' · median year '+med+' · '+pct(recent, vl.length)+'% from 2010 on · '+pct(deep, vl.length)+'% deep cuts</p>'+
      (top.length ? '<div class="chips">'+top.map(function(a){ return '<a class="chip sm" href="'+artistHref(a)+'">'+esc(a)+' <small>'+ac[a]+' picks</small></a>'; }).join("")+'</div>' : '')+'</div>'+
      '<div><h3>Picks per decade</h3>'+decadeBars(vl)+'</div></div>';
  }
  var VRECS = null;
  function vRecs(){
    if(VRECS) return VRECS;
    var seeds = vList(), out = [];
    RECS.forEach(function(c){
      if(isV(c)) return;
      var tot = 0, best = null, bestV = 0;
      seeds.forEach(function(s){ var v = sim(s, c); if(v<2.8) return; v -= 2.8; tot += v; if(v>bestV){ bestV = v; best = s; } });
      if(tot>0.5 && best) out.push({r:c, score:tot, because:best});
    });
    out.sort(function(a,b){ return b.score-a.score; });
    var res = [], per = {};
    out.forEach(function(x){ if(res.length>=24) return; var a = x.r[1]; if(per[a]) return; per[a] = 1; res.push(x); });
    return (VRECS = res);
  }
  function vRecsHtml(){
    var rs = vRecs().filter(function(x){ return !isH(x.r.k); }).slice(0,8);
    if(!rs.length) return '';
    return '<h3 style="margin-top:18px">More like Vincent\'s picks</h3><p class="empty" style="margin:4px 0 0">Albums he didn\'t chart that sit closest to his picks in sound, style and era. Heard albums drop off the list.</p>'+
      rowsHtml(rs.map(function(x){ return x.r; }), function(r){ var f = rs.filter(function(x){ return x.r===r; })[0]; return 'Close to '+f.because[0]+' by '+f.because[1]+' (#'+VINCE[f.because[0]+"|"+f.because[1]]+')'; });
  }
  function renderForYou(){
    var el = document.getElementById("v-foryou");
    el.innerHTML = qzCardHtml()+vinceHtml()+'<section class="page"><p class="eyebrow">For You</p><h2>Recommendations</h2>'+
      '<p class="tagline">Albums similar to what you love, scored on genre, style, mood, era and sound; the more albums you love or rate 4★ and up, the sharper this gets. Albums you rate 2★ or lower push similar records down.</p>'+
      '<details class="panel" open style="margin-top:12px"><summary>Fine-tune recommendations <span class="sum">Filters and sorting</span></summary>'+
      '<div class="row" style="margin-top:10px"><span class="label">Genre</span><span class="chips" id="fyG"></span></div>'+
      '<div class="row"><label class="label" for="fyStyle">Style</label><select class="txtIn" id="fyStyle"><option value="any">Any style</option>'+Object.keys(STYLES).sort(function(a,b){return STYLES[a].n.localeCompare(STYLES[b].n);}).map(function(k){return '<option value="'+k+'"'+(fy.style===k?' selected':'')+'>'+esc(STYLES[k].n)+'</option>';}).join('')+'</select></div>'+
      '<div class="row"><label class="label" for="fyMood">Mood</label><select class="txtIn" id="fyMood">'+['any','chill','energetic','moody','dreamy'].map(function(x){return '<option value="'+x+'"'+(fy.mood===x?' selected':'')+'>'+(x==='any'?'Any mood':cap(x))+'</option>';}).join('')+'</select>'+
      '<label class="label" for="fyEra">Era</label><select class="txtIn" id="fyEra"><option value="any">Any era</option>'+ERA_ORDER.map(function(x){return '<option value="'+x+'"'+(fy.era===x?' selected':'')+'>'+esc(ERA_SHORT[x])+'</option>';}).join('')+'</select></div>'+
      '<div class="row"><label class="label" for="fyDepth">Depth</label><select class="txtIn" id="fyDepth"><option value="any">Any</option><option value="canon"'+(fy.depth==='canon'?' selected':'')+'>Essentials / canon</option><option value="deep"'+(fy.depth==='deep'?' selected':'')+'>Deep cuts</option></select>'+
      '<label class="label" for="fyLength">Length</label><select class="txtIn" id="fyLength"><option value="any">Any length</option>'+Object.keys(LENS).map(function(x){return '<option value="'+x+'"'+(String(fy.length)===x?' selected':'')+'>'+LENS[x]+'</option>';}).join('')+'</select></div>'+
      '<div class="row"><label class="label" for="fyMode">Discovery mode</label><select class="txtIn" id="fyMode"><option value="balanced">Balanced discovery</option><option value="familiar">Familiar favorites</option><option value="adventurous">Outside my comfort zone</option><option value="essentials">Essential listening</option><option value="deepcuts">Hidden gems & deep cuts</option><option value="unexplored">Unexplored corners</option><option value="short">Short listens</option><option value="long">Long-form albums</option></select></div>'+
      '<div class="row"><label class="label" for="fySort">Sort</label><select class="txtIn" id="fySort"><option value="relevance">Best match</option><option value="year">Newest first</option><option value="artist">Artist A–Z</option><option value="title">Album A–Z</option></select>'+
      '<label class="check"><input type="checkbox" id="fyH"'+(fy.heard?' checked':'')+'> Include heard, unrated albums</label> <button class="ghost sm" id="fyR">Update results</button></div>'+
      '<div class="row advrow"><label class="label" for="fyAdv">Range</label><span class="advend">Familiar</span><input type="range" id="fyAdv" min="0" max="1" step="0.25" value="'+ADV+'" aria-valuetext="'+ADV_LABEL[String(ADV)]+'"><span class="advend">Adventurous</span> <b id="fyAdvL">'+ADV_LABEL[String(ADV)]+'</b></div>'+
      '<p class="empty" style="margin:6px 0 0">Familiar keeps close to the genres and styles you already love; Adventurous leans toward genres and styles you haven\'t explored. Use ✕ Not for me on any album to stop it being suggested.</p></details>'+
      '<div id="fyList" style="margin-top:12px"></div></section>'+
      '<div class="two"><section class="page taste"><h3>Your taste summary</h3><div id="taste"></div></section>'+
      '<section class="page"><h3>Blind spots</h3><p class="tagline" style="font-size:14px">Corners of the collection you haven\'t touched yet.</p><div id="blind"></div></section></div>';
    document.getElementById("fyG").innerHTML = ['any'].concat(GORDER).map(function(g){ return '<button class="chip sm" data-fyg="'+g+'" aria-pressed="'+(fy.genre===g)+'">'+(g==="any" ? "Any" : esc(GENRES[g]))+'</button>'; }).join("");
    document.getElementById("fyH").onchange = function(){ fy.heard = this.checked; renderRecs(); };
    ["Style","Mood","Era","Depth","Length","Sort"].forEach(function(k){var id="fy"+k, key=k.toLowerCase(), node=document.getElementById(id); if(node){node.value=fy[key]||"any"; node.onchange=function(){fy[key]=this.value; renderRecs();};}});
    var modeNode=document.getElementById("fyMode"); if(modeNode){modeNode.value=fy.mode||"balanced";modeNode.onchange=function(){fy.mode=this.value;store("fy-mode",fy.mode);renderRecs();};}
    document.getElementById("fyR").onclick = renderRecs;
    var adv = document.getElementById("fyAdv");
    adv.oninput = function(){ ADV = +this.value; store("adv", String(ADV)); document.getElementById("fyAdvL").textContent = ADV_LABEL[String(ADV)]; this.setAttribute("aria-valuetext", ADV_LABEL[String(ADV)]); };
    adv.onchange = function(){ adv.oninput.call(this); renderRecs(); };
    renderRecs(); renderTaste();
    var bs = blindSpots();
    document.getElementById("blind").innerHTML = bs.length ? rowsHtml(bs.map(function(x){ return x[0]; }), function(r){ var f = bs.filter(function(x){ return x[0]===r; })[0]; return f ? f[1] : ""; }) : '<p class="empty">You\'ve covered a lot of ground. Nothing obvious is missing.</p>';
  }
  function renderRecs(){
    var box = document.getElementById("fyList"); if(!box) return;
    var recs = recommend({genre:fy.genre, style:fy.style, mood:fy.mood, era:fy.era, depth:fy.depth, length:fy.length, sort:fy.sort, heard:fy.heard, mode:fy.mode, n:30});
    if(!recs.length){
      if(!likedSet().length && !quizSeeds().length){
        var picks = GORDER.map(function(g){ var s = GDATA[g].start[0].split("|"); return (ARTISTS[s[1]]||[]).filter(function(r){ return r[0]===s[0]; })[0]; }).filter(Boolean);
        box.innerHTML = '<p class="empty" style="margin-bottom:10px">Love a few albums (♥) or rate them 4★ or higher and your recommendations appear here, or <a href="#/start">take the quiz</a> to get started. Until then, here is one start-here album per genre.</p>'+rowsHtml(picks, function(r){ return "Start here for "+GENRES[r[4]]; });
      } else box.innerHTML = '<p class="empty">No close matches with these settings. Try another genre or include heard albums.</p>';
      return;
    }
    box.innerHTML = (recs[0].cold ? '<p class="empty" style="margin-bottom:10px">Starting from your quiz answers. Love or rate a few albums and these become your own.</p>' : '')+
      rowsHtml(recs.map(function(x){ return x.r; }), function(r){ var f = recs.filter(function(x){ return x.r===r; })[0]; return recWhy(f); });
  }
  function renderTaste(){ var t = document.getElementById("taste"); if(t) t.innerHTML = tasteHtml(); }

  /* Genres */
  function genreStats(g){
    var rs = RECS.filter(function(r){ return r[4]===g; });
    return {n:rs.length, h:rs.filter(function(r){ return isH(r.k); }).length, l:rs.filter(function(r){ return isL(r.k); }).length, rs:rs};
  }
  function chipLinkArtist(a){ return ARTISTS[a] ? '<a class="chip sm" href="'+artistHref(a)+'">'+esc(a)+' <small>'+ARTISTS[a].length+'</small></a>' : '<a class="chip sm" href="#/search/'+encodeURIComponent(a)+'">'+esc(a)+'</a>'; }
  function startAlbums(g){ return GDATA[g].start.map(function(s){ var p = s.split("|"); return (ARTISTS[p[1]]||[]).filter(function(r){ return r[0]===p[0]; })[0]; }).filter(Boolean); }
  function decadeBars(rs){
    var c = countBy(rs, function(r){ return eraOf(r[2]); }), mx = Math.max.apply(null, ERA_ORDER.map(function(e){ return c[e]||0; }).concat([1]));
    return '<div class="vbars" role="img" aria-label="Albums per decade">'+ERA_ORDER.map(function(e){ var n = c[e]||0; return '<div class="vbar" data-tip="'+ERA_SHORT[e]+': '+plural(n,"album")+'"><i style="height:'+(n/mx*100)+'%"></i></div>'; }).join("")+'</div>'+
      '<div class="vlabels">'+ERA_ORDER.map(function(e){ return '<span>'+ERA_SHORT[e]+'</span>'; }).join("")+'</div>';
  }
  function ktPick(g){
    var st = startAlbums(g), seen = {}; st.forEach(function(r){ seen[r.k] = 1; });
    var rest = RECS.filter(function(r){ return r[4]===g && !seen[r.k] && ktOf(r); }).sort(function(a,b){ return (b[7]-a[7]) || (a[2]-b[2]); });
    return st.filter(ktOf).concat(rest);
  }
  function soundsHtml(g){
    var ls = soundsIn(g); if(!ls.length) return '';
    return '<section class="page"><h3>The Sound of '+esc(GENRES[g])+' on Spotify</h3><p class="empty" style="margin:4px 0 0">Spotify\'s genre playlists (by thesoundsofspotify), each linked to its page here. <span class="badge">saved</span> = saved in the connected Spotify library.</p><ul class="pllist">'+
      ls.map(function(s){ return '<li>'+soundLink(s, "")+'<small>Page: '+soundTarget(s)+'</small></li>'; }).join("")+'</ul></section>';
  }
  function decadeTitle(e){ return e==="pre60" ? "Before 1960" : e==="any" ? "All decades" : "The "+e.slice(2)+"s"; }
  function decadeDescription(e){
    if(e==="pre60") return "Explore the collection's albums released before 1960, from early popular recordings through the foundations of modern recorded music.";
    if(e==="any") return "Move through the collection chronologically, or choose a decade to explore its albums, artists and genre mix.";
    var decade=Number(e); return "Explore albums released from "+decade+" to "+(decade+9)+", and see how the collection's genres and artists fit into that period.";
  }
  function decadeStats(e, genre){
    var rs=RECS.filter(function(r){ return (e==="any" || eraOf(r[2])===e) && (genre==="any" || r[4]===genre); });
    return {albums:rs.length, heard:rs.filter(function(r){return isH(r.k);}).length, loved:rs.filter(function(r){return isL(r.k);}).length, genres:countBy(rs,function(r){return r[4];}), artists:countBy(rs,function(r){return r[1];}), rows:rs};
  }
  function renderDecades(decade, genre){
    decade=ERA_ORDER.indexOf(decade)>=0?decade:"any"; genre=GDATA[genre]?genre:"any";
    var el=document.getElementById("v-genres"), overall=decadeStats(decade,genre), max=1;
    ERA_ORDER.forEach(function(e){max=Math.max(max,decadeStats(e,genre).albums);});
    var decadeCards=ERA_ORDER.map(function(e){
      var st=decadeStats(e,genre), pctValue=st.albums/max*100, active=decade===e;
      return '<a class="gcard" href="#/decades/'+e+(genre!=="any"?'/'+genre:'')+'"'+(active?' aria-current="page"':'')+'><strong>'+esc(decadeTitle(e))+'</strong><span>'+st.albums+' albums · '+Object.keys(st.genres).length+' genres</span><span>'+st.heard+' heard · '+st.loved+' loved</span><span class="track" role="img" aria-label="'+st.albums+' albums"><span class="fill" style="width:'+pctValue+'%"></span></span></a>';
    }).join("");
    var genreCounts=Object.keys(overall.genres).sort(function(a,b){return overall.genres[b]-overall.genres[a];});
    var artistCounts=Object.keys(overall.artists).sort(function(a,b){return overall.artists[b]-overall.artists[a];});
    var rows=overall.rows.slice().sort(function(a,b){return a[2]-b[2] || a[1].localeCompare(b[1]) || a[0].localeCompare(b[0]);});
    el.innerHTML='<section class="page"><p class="crumbs"><a href="#/genres">Genres & styles</a> › Decades</p><p class="eyebrow">Decade Explorer</p><h2>'+esc(decadeTitle(decade))+'</h2><p class="tagline">'+esc(decadeDescription(decade))+'</p><div class="row" style="margin-top:14px"><label>Genre <select id="decadeGenre"><option value="any">All genres</option>'+GORDER.map(function(g){return '<option value="'+g+'"'+(genre===g?' selected':'')+'>'+esc(GENRES[g])+'</option>';}).join('')+'</select></label><a class="ghost" href="#/decades">Clear filters</a></div><div class="tiles" style="margin-top:14px"><div class="tile"><b>'+overall.albums+'</b><span>albums in collection</span></div><div class="tile"><b>'+overall.heard+'</b><span>heard in this profile</span></div><div class="tile"><b>'+overall.loved+'</b><span>loved in this profile</span></div><div class="tile"><b>'+genreCounts.length+'</b><span>genres represented</span></div></div></section>'+
      '<section class="page"><div class="split"><h3>Browse the timeline</h3><span class="empty">'+(genre==="any"?'All genres':esc(GENRES[genre]))+'</span></div><div class="ggrid">'+decadeCards+'</div></section>'+
      (decade!=="any"?'<section class="page"><h3>Genre mix</h3><div class="chips">'+genreCounts.map(function(g){return '<a class="chip sm" href="#/decades/'+decade+'/'+g+'">'+esc(GENRES[g])+' <small>'+overall.genres[g]+'</small></a>';}).join('')+'</div>'+(artistCounts.length?'<h3 style="margin-top:16px">Artists in this period</h3><div class="chips">'+artistCounts.slice(0,18).map(function(a){return '<a class="chip sm" href="'+artistHref(a)+'">'+esc(a)+' <small>'+overall.artists[a]+' albums</small></a>';}).join('')+'</div>':'')+'</section>':'')+
      '<section class="page"><div class="split"><h3>'+(decade==='any'?'Albums across the collection': 'Albums from '+decadeTitle(decade))+'</h3><span class="empty">'+overall.albums+' results · chronological</span></div>'+rowsHtml(rows.slice(0,160),function(r){return 'Released '+r[2]+' · '+GENRES[r[4]];})+(rows.length>160?'<p class="empty">Showing the first 160 albums in chronological order. Narrow the decade or genre to see a smaller selection.</p>':'')+'</section>';
    var select=document.getElementById('decadeGenre'); if(select) select.addEventListener('change',function(){location.hash='#/decades/'+decade+'/'+this.value;});
  }

  function renderGenres(){
    var el = document.getElementById("v-genres"), g = cur.g, s = cur.s;
    if(g && GDATA[g] && s && STYLES[s]) return renderStylePage(el, g, s);
    if(g && GDATA[g]) return renderGenrePage(el, g);
    el.innerHTML = '<section class="page"><p class="eyebrow">Genres & exploration</p><h2>Fifteen genres, '+Object.keys(STYLES).length+' styles</h2><p class="tagline">Explore genre homepages, follow connections between styles, or browse the collection chronologically.</p><div class="chips" style="margin-top:12px"><a class="chip" href="#/decades">Decade Explorer <small>browse by era</small></a>'+GORDER.map(function(k){var n=crossoverAlbums(k).length;return n?'<a class="chip sm" href="#/genre/'+k+'">'+esc(GENRES[k])+' crossovers <small>'+n+'</small></a>':'';}).join('')+'</div><p class="plain" style="margin-top:12px">Not sure where to begin? <a href="#/start">Take the one-minute quiz</a> and get the two or three genres that fit you best.</p></section>'+
      '<div class="ggrid">'+GORDER.map(function(k){
        var st = genreStats(k), p = pct(st.h, st.n);
        return '<a class="gcard" href="#/genre/'+k+'"><strong>'+esc(GDATA[k].name)+'</strong><span>'+esc(GDATA[k].tag)+'</span><span>'+st.n+' albums · '+SORDER[k].length+' styles</span>'+
          '<span class="track" role="img" aria-label="'+st.h+' of '+st.n+' heard"><span class="fill" style="width:'+p+'%"></span></span><span>'+st.h+' heard ('+p+'%) · '+st.l+' loved</span></a>';
      }).join("")+'</div>'+
      '<section class="page"><div class="split"><h3>The Sound of ___ playlists</h3><span class="empty" style="margin:0">'+plural(SOUNDS.length,"playlist")+' · '+SOUNDS.filter(function(s){ return s[2]; }).length+' saved in the connected Spotify library</span></div>'+
      '<p class="empty" style="margin:4px 0 0">Every Spotify "The Sound of" playlist found for this collection, with the genre or style page it belongs to. Styles that only existed as a playlist now have their own pages.</p>'+
      GORDER.map(function(g){ var ls = SOUNDS.filter(function(s){ return s[3].split("/")[0]===g; }); return ls.length ? '<h4 style="margin:14px 0 0">'+esc(GENRES[g])+'</h4><ul class="pllist">'+ls.map(function(s){ return '<li>'+soundLink(s, "")+'<small>Page: '+soundTarget(s)+'</small></li>'; }).join("")+'</ul>' : ''; }).join("")+
      (soundsAt("").length ? '<h4 style="margin:14px 0 0">Everything</h4><ul class="pllist">'+soundsAt("").map(function(s){ return '<li>'+soundLink(s, "")+'<small>All genres at once</small></li>'; }).join("")+'</ul>' : '')+'</section>';
  }
  var XO_STATE = {};
  function xoState(g){ return XO_STATE[g] || (XO_STATE[g] = {partner:"any", heard:"all", sort:"canon", query:""}); }
  function crossoverAlbums(g){ return RECS.filter(function(r){ return r[4]!==g && r.secondaryGenres.indexOf(g)>=0; }); }
  function renderXoResults(g){
    var box=document.getElementById("xoResults"), count=document.getElementById("xoCount"); if(!box||!count) return;
    var st=xoState(g), all=crossoverAlbums(g), xs=all.filter(function(r){
      if(st.partner!=="any" && r[4]!==st.partner) return false;
      if(st.heard==="heard" && !isH(r.k)) return false;
      if(st.heard==="unheard" && isH(r.k)) return false;
      if(st.query){ var q=norm(st.query), hay=norm(r[0]+" "+r[1]+" "+r[2]+" "+GENRES[r[4]]+" "+r.s.map(function(c){return STYLES[c].n;}).join(" ")); if(hay.indexOf(q)<0) return false; }
      return true;
    });
    xs.sort(function(a,b){
      if(st.sort==="newest") return b[2]-a[2] || a[0].localeCompare(b[0]);
      if(st.sort==="oldest") return a[2]-b[2] || a[0].localeCompare(b[0]);
      if(st.sort==="title") return a[0].localeCompare(b[0]);
      if(st.sort==="artist") return a[1].localeCompare(b[1]) || a[2]-b[2];
      if(st.sort==="heard") return (Number(isH(b.k))-Number(isH(a.k))) || a[0].localeCompare(b[0]);
      return (Number(b[7])-Number(a[7])) || a[2]-b[2];
    });
    count.textContent=xs.length+" of "+all.length+" crossover albums";
    box.innerHTML=rowsHtml(xs,function(r){return "Primary genre: "+GENRES[r[4]]+" · "+(r[7]?"Canon":"Deep cut")+" · "+(isH(r.k)?"Heard":"Not heard");});
  }
  function crossoverExplorerHtml(g){
    var all=crossoverAlbums(g), partners={}; all.forEach(function(r){partners[r[4]]=(partners[r[4]]||0)+1;});
    var opts=GORDER.filter(function(x){return partners[x];}).sort(function(a,b){return partners[b]-partners[a] || GENRES[a].localeCompare(GENRES[b]);}), st=xoState(g);
    if(!all.length) return "";
    var heardN=all.filter(function(r){return isH(r.k);}).length, lovedN=all.filter(function(r){return isL(r.k);}).length;
    var bridgeStyles=countBy(all,function(r){return r.s;});
    var topBridgeStyles=topOf(bridgeStyles,4).filter(function(c){return STYLES[c];});
    var bridgeSummary='<div class="tiles" style="margin-top:12px">'+tile(all.length,"Bridge albums",plural(opts.length,"partner genre"))+tile(heardN,"Already heard",pct(heardN,all.length)+"% of bridges")+tile(lovedN,"Loved",pct(lovedN,all.length)+"% of bridges")+'</div>'+
      '<h4 style="margin:14px 0 6px">Strongest genre connections</h4><div class="chips">'+opts.slice(0,5).map(function(x){return '<button class="chip sm" type="button" data-xo-partner="'+x+'">'+esc(GENRES[x])+' <small>'+partners[x]+' albums</small></button>';}).join("")+'</div>'+
      (topBridgeStyles.length?'<p class="empty" style="margin-top:10px">Common styles across these bridges: '+topBridgeStyles.map(function(c){return '<a href="'+styleHref(c)+'">'+esc(STYLES[c].n)+'</a> ('+bridgeStyles[c]+')';}).join(' · ')+'.</p>':'');
    return '<section class="page" id="xoExplorer"><div class="split"><div><p class="eyebrow">Genre crossover explorer</p><h3>Where '+esc(GENRES[g])+' meets other genres</h3></div></div>'+ 
      '<p class="empty" style="margin:4px 0 0">Explore albums whose primary home is another genre but whose classification also connects them to '+esc(GENRES[g])+'. The overview highlights the most represented partner genres and shared styles; filters narrow the actual album list.</p>'+bridgeSummary+
      '<div class="xo-pairs">'+opts.map(function(x){return '<button class="chip sm" type="button" data-xo-partner="'+x+'">'+esc(GENRES[x])+' <small>'+partners[x]+'</small></button>';}).join("")+'</div>'+
      '<div class="xo-tools"><label>Primary genre<select data-xo-filter="partner"><option value="any">All crossover genres</option>'+opts.map(function(x){return '<option value="'+x+'"'+(st.partner===x?' selected':'')+'>'+esc(GENRES[x])+' ('+partners[x]+')</option>';}).join("")+'</select></label>'+
      '<label>Listening progress<select data-xo-filter="heard"><option value="all"'+(st.heard==="all"?' selected':'')+'>All albums</option><option value="unheard"'+(st.heard==="unheard"?' selected':'')+'>Not heard yet</option><option value="heard"'+(st.heard==="heard"?' selected':'')+'>Already heard</option></select></label>'+
      '<label>Sort by<select data-xo-filter="sort"><option value="canon"'+(st.sort==="canon"?' selected':'')+'>Canon first · oldest</option><option value="newest"'+(st.sort==="newest"?' selected':'')+'>Newest first</option><option value="oldest"'+(st.sort==="oldest"?' selected':'')+'>Oldest first</option><option value="title"'+(st.sort==="title"?' selected':'')+'>Album title A–Z</option><option value="artist"'+(st.sort==="artist"?' selected':'')+'>Artist A–Z</option><option value="heard"'+(st.sort==="heard"?' selected':'')+'>Heard first</option></select></label>'+
      '<label>Find an album<input type="search" data-xo-filter="query" value="'+esc(st.query)+'" placeholder="Album, artist, style or year"></label></div>'+
      '<div class="xo-summary"><span class="empty" id="xoCount" style="margin:0">'+plural(all.length,"crossover album")+'</span><button class="ghost sm" type="button" data-act="xo-reset" data-g="'+g+'">Reset filters</button></div>'+
      '<div id="xoResults">'+rowsHtml(all.slice().sort(function(a,b){return (Number(b[7])-Number(a[7])) || a[2]-b[2];}),function(r){return "Primary genre: "+GENRES[r[4]]+" · "+(r[7]?"Canon":"Deep cut")+" · "+(isH(r.k)?"Heard":"Not heard");})+'</div></section>';
  }
  var GENRE_HISTORY = window.MPG_GENRE_HISTORY || [];
  function genreHistoricalResearchHtml(g){
    var h=GENRE_HISTORY.find(function(x){return x.genre===g;}); if(!h) return '';
    var related=GDATA[g]&&GDATA[g].related||[], picks=[], representatives=[];
    related.forEach(function(rg){var pick=RECS.filter(function(r){return r[4]===rg&&r[7];}).sort(function(a,b){return a[2]-b[2];})[0];if(pick)picks.push(pick);});
    (GDATA[g]&&GDATA[g].start||[]).forEach(function(v){var bits=String(v).split('|'),r=RECS.find(function(a){return a[0]===bits[0]&&a[1]===bits[1];});if(r&&representatives.indexOf(r)<0)representatives.push(r);});
    return '<section class="page" id="genre-history"><p class="eyebrow">Curated historical research</p><h3>'+esc(h.title)+'</h3><h4>Historical context</h4><p>'+esc(h.context)+'</p><h4>Connections &amp; influences</h4><p>'+esc(h.connections)+'</p><h4>Guided listening</h4><p>'+esc(h.listen)+'</p>'+(h.timeline&&h.timeline.length?'<h4>Historical timeline</h4><ol class="tl">'+h.timeline.map(function(t){return '<li><b>'+esc(t[0])+'</b><span>'+esc(t[1])+'</span></li>';}).join('')+'</ol>':'')+(picks.length?'<h4>Comparative listening · where to go next</h4><p class="empty">These are editorial cross-genre listening suggestions chosen from the Canon collection. They invite comparison; they are not claims that one album directly influenced another.</p><div class="chips">'+picks.slice(0,4).map(function(r){return '<button class="slink" data-act="open" data-k="'+r.k+'">'+esc(r[0])+' · '+esc(r[1])+'</button>';}).join('')+'</div>':'')+(representatives.length?'<h4>Representative albums · curated starting points</h4><p class="empty">These are the genre page’s selected listening entry points from the current collection, not an objective ranking or a claim that these are the only essential records.</p><div class="chips">'+representatives.map(function(r){return '<button class="slink" data-act="open" data-k="'+r.k+'">'+esc(r[0])+' · '+esc(r[1])+' <small>'+r[2]+'</small></button>';}).join('')+'</div>':'')+'<h4>Sources &amp; further reading</h4><ul>'+h.sources.map(function(x){return '<li><a href="'+esc(x.url)+'" target="_blank" rel="noopener">'+esc(x.name)+' ↗</a></li>';}).join('')+'</ul><p class="empty">Research notes distinguish documented relationships from broader interpretation. A source supports the specific claim it is cited for; it does not automatically verify every statement about a genre.</p></section>';
  }
  function renderGenrePage(el, g){
    var G = GDATA[g], st = genreStats(g), p = pct(st.h, st.n);
    var canon = st.rs.filter(function(r){ return r[7]; }).sort(function(a,b){ return a[2]-b[2]; });
    var all = st.rs.slice().sort(function(a,b){ return a[2]-b[2]; });
    var rated = st.rs.filter(function(r){ return rOf(r.k); }), avg = rated.length ? rated.reduce(function(s,r){ return s+rOf(r.k); },0)/rated.length : 0;
    el.innerHTML = '<section class="page"><p class="crumbs"><a href="#/genres">Genres</a> ›</p><h2>'+esc(G.name)+'</h2><p class="tagline">'+esc(G.tag)+'</p>'+
      (plainGenre(g) ? '<p class="plain"><b>In plain English:</b> '+esc(plainGenre(g))+'</p>' : '')+
      '<p class="lede">'+esc(G.blurb)+'</p>'+
      '<dl class="facts">'+G.facts.map(function(f){ return '<div><dt>'+esc(f[0])+'</dt><dd>'+esc(f[1])+'</dd></div>'; }).join("")+'</dl>'+
      '<div class="btnrow"><button class="go inl" data-act="gengen" data-g="'+g+'">Generate '+aAn(G.name)+' '+esc(G.name)+' set</button><a class="ghost" href="#/search/'+encodeURIComponent(G.name)+'">Search '+esc(G.name)+'</a>'+soundsAt(g).map(function(s){ return soundLink(s, "ghost"); }).join("")+'</div></section>'+
      deepGenreHtml(g)+genreHistoricalResearchHtml(g)+genreConnectionsHtml(g)+
      '<div class="two"><section class="page"><h3>Start here</h3>'+rowsHtml(startAlbums(g))+
      (vList().filter(function(r){ return r[4]===g; }).length ? '<h3 style="margin-top:18px">Vincent recommends</h3>'+rowsHtml(vList().filter(function(r){ return r[4]===g; })) : '')+'</section>'+
      '<section class="page"><h3>Essential artists</h3><div class="chips">'+G.artists.map(chipLinkArtist).join("")+'</div>'+
      '<h3 style="margin-top:18px">Your '+esc(G.name)+'</h3><p class="empty" style="margin:0 0 6px">'+st.h+' of '+st.n+' heard ('+p+'%) · '+st.l+' loved · '+rated.length+' rated'+(rated.length ? ', averaging '+fmt1(avg)+'★' : '')+'</p>'+
      '<span class="track" role="img" aria-label="'+p+'% heard"><span class="fill" style="width:'+p+'%"></span></span>'+
      '<h3 style="margin-top:18px">Albums per decade</h3>'+decadeBars(st.rs)+'</section></div>'+
      ktBlock(ktPick(g), {max:6, n:3, intro:'The songs to hear first from '+esc(G.name)+'\'s key albums. Open an album for its full KeyTracks list.'})+
      soundsHtml(g)+
      '<section class="page"><h3>Styles in '+esc(G.name)+'</h3><div class="sgrid">'+SORDER[g].map(function(c){
        var S = STYLES[c], n = STYLE_N[c]||0, hn = RECS.filter(function(r){ return r.s.indexOf(c)>=0 && isH(r.k); }).length;
        return '<a class="scard" href="'+styleHref(c)+'"><b>'+esc(S.n)+'</b><span>'+esc(easyOn() && plainStyle(c) ? plainStyle(c) : S.d)+'</span><span>'+plural(n,"album")+' · '+hn+' heard'+(soundsAt(g+"/"+c).length ? ' · ▶ Spotify playlist' : '')+'</span></a>';
      }).join("")+'</div></section>'+
      '<section class="page"><div class="split"><h3>Essential albums</h3><span class="empty" style="margin:0">'+canon.length+' canon albums, oldest first</span></div>'+rowsHtml(canon)+
      '<details style="margin-top:12px"><summary style="cursor:pointer;font-weight:600">All '+st.n+' '+esc(G.name)+' albums, oldest first</summary>'+rowsHtml(all)+'</details></section>'+
      crossoverExplorerHtml(g)+
      '<section class="page"><h3>Related genres</h3><div class="chips">'+G.related.map(function(x){ return '<a class="chip" href="#/genre/'+x+'">'+esc(GENRES[x])+'</a>'; }).join("")+'</div></section>';
  }
  function styleRepresentativeHtml(rs,c){
    if(!rs.length)return '';
    var canon=rs.filter(function(r){return r[7];}).sort(function(a,b){return a[2]-b[2];}), pool=canon.length?canon:rs.slice().sort(function(a,b){return a[2]-b[2];});
    var chosen=[];[pool[0],pool[Math.floor((pool.length-1)/2)],pool[pool.length-1]].forEach(function(r){if(r&&chosen.indexOf(r)<0)chosen.push(r);});
    return '<section class="page" id="style-representatives"><h3>Representative albums from this collection</h3><p class="empty">A small listening sampler selected from the style-tagged collection, spread across its available release years. This is an editorial entry point, not a definitive canon or a substitute for the full album list.</p><div class="chips">'+chosen.map(function(r){return '<button class="slink" data-act="open" data-k="'+r.k+'">'+esc(r[0])+' · '+esc(r[1])+' <small>'+r[2]+'</small></button>';}).join('')+'</div></section>';
  }
  function renderStylePage(el, g, c){
    var S = STYLES[c], rs = RECS.filter(function(r){ return r.s.indexOf(c)>=0; }).sort(function(a,b){ return a[2]-b[2]; });
    var hn = rs.filter(function(r){ return isH(r.k); }).length, other = rs.filter(function(r){ return r[4]!==g; }).length;
    var sibs = SORDER[g].filter(function(x){ return x!==c; });
    el.innerHTML = '<section class="page"><p class="crumbs"><a href="#/genres">Genres</a> › <a href="#/genre/'+g+'">'+esc(GENRES[g])+'</a> ›</p><h2>'+esc(S.n)+'</h2>'+
      (plainStyle(c) ? '<p class="plain"><b>In plain English:</b> '+esc(plainStyle(c))+'</p>' : '')+
      '<p class="lede">'+esc(S.d)+'</p>'+
      '<p class="empty">'+plural(rs.length,"album")+(other ? ' ('+other+' filed under other genres)' : '')+' · '+hn+' heard ('+pct(hn,rs.length)+'%)</p>'+
      (S.a.length ? '<h3 style="margin-top:14px">Key artists</h3><div class="chips">'+S.a.map(chipLinkArtist).join("")+'</div>' : '')+
      '<div class="btnrow"><button class="go inl" data-act="stylegen" data-s="'+c+'">Generate '+aAn(S.n)+' '+esc(S.n)+' set</button><a class="ghost" href="#/genre/'+g+'">Back to '+esc(GENRES[g])+'</a>'+soundsAt(g+"/"+c).map(function(s){ return soundLink(s, "ghost"); }).join("")+'</div></section>'+
      deepStyleHtml(c)+styleComparisonHtml(c,g)+styleRepresentativeHtml(rs,c)+styleConnectionsHtml(c,g)+
      ktBlock(rs.slice().sort(function(a,b){ return (b[7]-a[7]) || (a[2]-b[2]); }), {max:4, n:3})+
      '<section class="page"><div class="split"><h3>Albums</h3><span class="empty" style="margin:0">Oldest first</span></div>'+rowsHtml(rs)+'</section>'+
      '<section class="page"><h3>More '+esc(GENRES[g])+' styles</h3><div class="chips">'+sibs.map(function(x){ return '<a class="chip sm" href="'+styleHref(x)+'">'+esc(STYLES[x].n)+' <small>'+(STYLE_N[x]||0)+'</small></a>'; }).join("")+'</div></section>';
  }

  /* ---------- Find your sound: onboarding quiz ---------- */
  var MOODS4 = ["chill","energetic","moody","dreamy"];
  var GMOOD = {}, MALL = {chill:0, energetic:0, moody:0, dreamy:0};
  GORDER.forEach(function(g){ GMOOD[g] = {n:0, chill:0, energetic:0, moody:0, dreamy:0}; });
  RECS.forEach(function(r){ var m = GMOOD[r[4]]; if(m){ m.n++; if(m[r[3]]!=null){ m[r[3]]++; MALL[r[3]]++; } } });
  var QZ = null; try{ QZ = JSON.parse(load("quiz") || "null"); }catch(e){ QZ = null; }
  var qzD = {songs:["","",""], moods:[], era:"both", sounds:[]}, qzBusy = false, QZI = null;
  function qn(x){ return " "+norm(String(x==null?"":x)).replace(/&/g," and ").replace(/[^a-z0-9]+/g," ").trim()+" "; }
  function qzIndex(){
    if(QZI) return QZI;
    QZI = {songs: SONGS.map(function(s){ return {s:s, t:qn(s.t), t2:qn(s.t.replace(/\([^)]*\)|\[[^\]]*\]/g,"")), a:qn(s.a), ra:qn(s.r[1])}; }),
      arts: Object.keys(ARTISTS).map(function(a){ return {a:a, n:qn(a)}; }).filter(function(x){ return x.n.length>4; }).sort(function(x,y){ return y.n.length-x.n.length; }),
      albums: RECS.map(function(r){ return {r:r, t:qn(r[0])}; })};
    return QZI;
  }
  function qzBestSong(list){ return list.slice().sort(function(x,y){ return ((y.s.top?1:0)-(x.s.top?1:0)) || (y.s.r[7]-x.s.r[7]) || (x.s.i-y.s.i); })[0]; }
  // Turn one typed answer into a song, album or artist from the collection, or null.
  function qzMatch(text){
    var raw = String(text||"").trim(); if(!raw) return null;
    var I = qzIndex(), all = qn(raw), tries = [], m = raw.match(/^(.*\S)\s+(?:by|-|–|—)\s+(.+)$/i);
    if(m){ tries.push({t:qn(m[1]), a:qn(m[2])}); tries.push({t:qn(m[2]), a:qn(m[1])}); }
    tries.push({t:all, a:""});
    var artHit = null;
    for(var i=0;i<tries.length;i++){
      var T = tries[i], art = null;
      if(T.a.length>3){ for(var j=0;j<I.arts.length;j++){ var x = I.arts[j]; if(T.a===x.n || (x.n.length>=8 && T.a.indexOf(x.n)>=0)){ art = x.a; break; } } }
      if(T.t.length>3){
        var ss = I.songs.filter(function(o){ return o.t===T.t || o.t2===T.t; });
        if(art){ var sa = ss.filter(function(o){ return o.s.a===art || o.s.r[1]===art; }); if(sa.length) return {kind:"song", s:qzBestSong(sa).s}; }
        else if(ss.length && (!T.a || T.a.length<=3)) return {kind:"song", s:qzBestSong(ss).s};
        if(art || !T.a){ var al = I.albums.filter(function(o){ return o.t===T.t && (!art || o.r[1]===art); }); if(al.length) return {kind:"album", r:al[0].r}; }
      }
      if(art && !artHit) artHit = art;
    }
    if(artHit) return {kind:"artist", a:artHit};
    for(var k=0;k<I.arts.length;k++){ var y = I.arts[k]; if(all===y.n || (y.n.length>=9 && all.indexOf(y.n)>=0)) return {kind:"artist", a:y.a}; }
    var cs = I.songs.filter(function(o){ return o.t.length>=13 && all.indexOf(o.t)>=0; });
    if(cs.length) return {kind:"song", s:qzBestSong(cs).s};
    return null;
  }
  function qzLabel(mt){
    if(!mt) return "";
    if(mt.kind==="song") return "“"+mt.s.t+"” by "+mt.s.a+(mt.s.r.single ? "" : ", from "+mt.s.r[0]);
    if(mt.kind==="album") return mt.r[0]+" by "+mt.r[1];
    if(mt.kind==="artist") return mt.a+" ("+plural(ARTISTS[mt.a].length,"album")+" here)";
    if(mt.kind==="similar") return "artists like "+mt.via+": "+mt.arts.slice(0,3).join(", ");
    return "";
  }
  function qzStyleText(r){ return GENRES[r[4]]+(r.s.length ? " · "+STYLES[r.s[0]].n : ""); }
  // Ask Spotify (when connected) who made a song we couldn't place, then match that artist or similar artists.
  function qzSpotify(text){
    return spMcp().then(function(m){
      if(!m) return null;
      var opt = {cache:{staleTime:24*36e5, gcTime:7*864e5}};
      return m.callTool("Spotify", "search", {prompt:String(text).slice(0,300), language:"en-US", limit:5}, opt).then(function(res){
        var es = ((spPayload(res)||{}).entities) || [], tr = es.filter(function(e){ return e && e.entity_type==="MUSIC" && e.creators && e.creators.length; })[0];
        var who = tr ? String(tr.creators[0].name||"") : ((es.filter(function(e){ return e && e.entity_type==="CREATOR"; })[0]||{}).name || "");
        if(!who) return null;
        var direct = qzMatch((tr ? tr.name+" — " : "")+who); if(direct) return direct;
        return m.callTool("Spotify", "search", {prompt:"artists similar to "+who.slice(0,200), language:"en-US", limit:12}, opt).then(function(r2){
          var names = (((spPayload(r2)||{}).entities) || []).filter(function(e){ return e && e.entity_type==="CREATOR"; }).map(function(e){ return String(e.name||""); });
          var I = qzIndex(), arts = [];
          names.forEach(function(n){ var q = qn(n), hit = I.arts.filter(function(x){ return x.n===q; })[0]; if(hit && arts.indexOf(hit.a)<0) arts.push(hit.a); });
          return arts.length ? {kind:"similar", via:who, arts:arts.slice(0,6)} : null;
        });
      });
    }).catch(function(){ return null; });
  }
  function qzSave(mt){ return !mt ? null : mt.kind==="song" ? {kind:"song", k:mt.s.k} : mt.kind==="album" ? {kind:"album", k:mt.r.k} : mt.kind==="artist" ? {kind:"artist", a:mt.a} : {kind:"similar", via:mt.via, arts:mt.arts}; }
  function qzLoad(x){
    if(!x) return null;
    if(x.kind==="song" && SBYK[x.k]) return {kind:"song", s:SBYK[x.k]};
    if(x.kind==="album" && BYKEY[x.k]) return {kind:"album", r:BYKEY[x.k]};
    if(x.kind==="artist" && ARTISTS[x.a]) return {kind:"artist", a:x.a};
    if(x.kind==="similar"){ var arts = (x.arts||[]).filter(function(a){ return ARTISTS[a]; }); return arts.length ? {kind:"similar", via:String(x.via||""), arts:arts} : null; }
    return null;
  }
  function qzScore(inp){
    var G = {}, S = {}, why = {}, known = {};
    GORDER.forEach(function(g){ G[g] = 0; why[g] = []; });
    function addRec(r, w, reason){
      if(!GDATA[r[4]]) return; G[r[4]] += 3*w;
      r.s.forEach(function(c){ S[c] = (S[c]||0)+2*w; var sg = STYLES[c].g; if(sg!==r[4]) G[sg] += w; });
      if(reason && why[r[4]].indexOf(reason)<0) why[r[4]].push(reason);
    }
    inp.matches.forEach(function(x){
      var mt = x.m; if(!mt) return;
      var reason = "n:"+(mt.kind==="song" ? "“"+mt.s.t+"” by "+mt.s.a : mt.kind==="album" ? mt.r[0] : mt.kind==="artist" ? mt.a : x.text);
      if(mt.kind==="song"){ addRec(mt.s.r, 1, reason); known[mt.s.r.k] = 1; }
      else if(mt.kind==="album"){ addRec(mt.r, 1, reason); known[mt.r.k] = 1; }
      else if(mt.kind==="artist"){ var rs = ARTISTS[mt.a]; rs.forEach(function(r){ addRec(r, 1/rs.length, reason); known[r.k] = 1; }); }
      else if(mt.kind==="similar"){ mt.arts.forEach(function(a){ var rs = ARTISTS[a]; rs.forEach(function(r){ addRec(r, 0.7/(mt.arts.length*rs.length), "c:“"+x.text+"”, which sits close to "+listJoin(mt.arts.slice(0,2))); }); }); }
    });
    var base = {}; Object.keys(S).forEach(function(c){ base[c] = S[c]; });
    Object.keys(base).forEach(function(c){ var y = DEEP.s && DEEP.s[c]; if(y) arr(y.from).concat(arr(y.to)).forEach(function(z){ if(STYLES[z]) S[z] = (S[z]||0)+0.2*base[c]; }); });
    var NALL = RECS.length || 1;
    inp.moods.forEach(function(m){
      if(!MALL[m]) return;
      GORDER.forEach(function(g){
        var M = GMOOD[g]; if(!M.n) return;
        var lift = (M[m]/M.n)/(MALL[m]/NALL); G[g] += Math.max(-1, Math.min(1.5, 1.5*(lift-1)));
        if(lift>1.15 && why[g].indexOf("m:"+m)<0) why[g].push("m:"+m);
      });
    });
    inp.sounds.forEach(function(g){ if(G[g]!=null){ G[g] += 4; why[g].push("s:"); } });
    var ranked = GORDER.slice().sort(function(a,b){ return (G[b]-G[a]) || (GMOOD[b].n-GMOOD[a].n); });
    return {G:G, S:S, why:why, known:known, top:ranked.slice(0,3).filter(function(g){ return G[g]>0; })};
  }
  function qzStyles(res, g, inp){
    var cs = SORDER[g].filter(function(c){ return STYLE_N[c]; });
    var fit = function(c){ var rs = RECS.filter(function(r){ return r.s.indexOf(c)>=0; }), n = rs.length || 1, mm = inp.moods.length ? rs.filter(function(r){ return inp.moods.indexOf(r[3])>=0; }).length/n : 0;
      var era = inp.era==="old" ? rs.filter(function(r){ return r[2]<1990; }).length/n : inp.era==="new" ? rs.filter(function(r){ return r[2]>=2000; }).length/n : 0;
      return (res.S[c]||0)*3 + mm + era + Math.min(STYLE_N[c],40)/200; };
    return cs.sort(function(a,b){ return fit(b)-fit(a); }).slice(0,2);
  }
  function qzAlbums(res, g, styles, inp){
    var starts = {}; startAlbums(g).forEach(function(r){ starts[r.k] = 1; });
    var sc = function(r){ return (starts[r.k]?3:0) + (r[7]?2:0) + (r.s.some(function(c){ return styles.indexOf(c)>=0; })?2.5:0) + (inp.moods.indexOf(r[3])>=0?1:0) +
      (inp.era==="old" ? (r[2]<1990?1.5:0) : inp.era==="new" ? (r[2]>=2000?1.5:0) : 0) - (isH(r.k)?2:0) - (res.known[r.k]?5:0) + (fnv("qz"+r.k)%100)/1000; };
    return RECS.filter(function(r){ return r[4]===g || r.s.some(function(c){ return styles.indexOf(c)>=0; }); }).sort(function(a,b){ return sc(b)-sc(a); }).slice(0,3);
  }
  function qzSongs(res, top, albs){
    var out = [], seen = {};
    top.forEach(function(g, gi){
      var pool = TOPS.filter(function(s){ return !s.r.single && s.r[4]===g && !res.known[s.r.k]; }).slice(0, 2);
      if(pool.length<2) albs[gi].forEach(function(r){ var s = SBYK[r.k+".0"]; if(s && pool.length<2 && pool.indexOf(s)<0) pool.push(s); });
      pool.forEach(function(s){ if(!seen[s.k]){ seen[s.k] = 1; out.push(s); } });
    });
    return out.slice(0, 6);
  }
  function aAn(w){ return /^(a|e|i|o|u(?!k)|r&b|idm|ecm)/i.test(String(w).replace(/^[^A-Za-z]+/,"")) && !/^['0-9]/.test(String(w)) ? "an" : "a"; }
  function listJoin(a){ return a.length<2 ? (a[0]||"") : a.slice(0,-1).join(", ")+" and "+a[a.length-1]; }
  function qzWhy(res, g, inp){
    var named = [], close = [], moods = [], sound = false, bits = [];
    res.why[g].forEach(function(w){ var k = w.slice(0,2), v = w.slice(2); if(k==="n:") named.push(v); else if(k==="c:") close.push(v); else if(k==="m:") moods.push(v); else if(k==="s:") sound = true; });
    if(named.length) bits.push("you named "+listJoin(named));
    if(close.length) bits.push("you named "+listJoin(close));
    if(sound) bits.push("you picked its description");
    if(moods.length) bits.push("it leans "+listJoin(moods)+", the way you like music to feel");
    return bits.length ? "Because "+listJoin(bits)+"." : "A close fit for your answers.";
  }
  function qzCardHtml(){
    if(QZ && QZ.top && QZ.top.length) return '<section class="page qzcard"><div class="split"><h3>Your starting genres</h3><span class="empty" style="margin:0">From the quiz</span></div><div class="chips">'+
      QZ.top.filter(function(g){ return GDATA[g]; }).map(function(g){ return '<a class="chip" href="#/genre/'+g+'" title="'+esc(plainGenre(g))+'">'+esc(GENRES[g])+'</a>'; }).join("")+'</div>'+
      '<div class="btnrow"><a class="ghost sm" href="#/start">See my results</a><a class="ghost sm" href="#/start/retake">Retake the quiz</a></div></section>';
    return '<section class="page qzcard"><h3>New here?</h3><p style="margin:0">Take the one-minute quiz: name a few songs you love and get the two or three genres that fit you best, with albums and songs to start with.</p><div class="btnrow"><a class="go inl" href="#/start">Find my genres</a></div></section>';
  }
  function qzOptions(){
    if(document.getElementById("qzList")) return;
    var dl = document.createElement("datalist"); dl.id = "qzList";
    var seen = {}, html = [];
    SONGS.forEach(function(s){ var v = s.t+" — "+s.a; if(!seen[v]){ seen[v] = 1; html.push('<option value="'+esc(v)+'"></option>'); } });
    Object.keys(ARTISTS).sort().forEach(function(a){ if(!seen[a]){ seen[a] = 1; html.push('<option value="'+esc(a)+'"></option>'); } });
    dl.innerHTML = html.join(""); document.body.appendChild(dl);
  }
  function renderStart(retake){
    var el = document.getElementById("v-start");
    if(QZ && QZ.input && !retake){ renderQzResults(); return; }
    if(retake && QZ && QZ.input){ qzD = {songs:(QZ.input.songs||["","",""]).slice(0,3), moods:(QZ.input.moods||[]).slice(), era:QZ.input.era||"both", sounds:(QZ.input.sounds||[]).slice()}; while(qzD.songs.length<3) qzD.songs.push(""); }
    qzOptions();
    var order = GORDER.slice().sort(function(a,b){ return fnv("qzs"+a)-fnv("qzs"+b); });
    el.innerHTML = '<section class="page"><p class="eyebrow">Start here</p><h2>Find your sound</h2><p class="tagline">Three quick questions, about a minute. Instead of fifteen genres at once, you get the two or three that fit you best, with albums and songs to start with. Answer as much or as little as you like.</p></section>'+
      '<form class="page qz" id="qzForm" novalidate>'+
        '<fieldset><legend><span class="qzn">1</span> Name up to three songs you love</legend><p class="empty">Any songs at all. Adding the artist helps, like “Smells Like Teen Spirit by Nirvana”. Suggestions from the collection appear as you type, and an artist\'s name on its own works too.</p>'+
          [0,1,2].map(function(i){ return '<label class="qzin"><span>Song '+(i+1)+'</span><input type="text" list="qzList" autocomplete="off" data-qz="song" data-i="'+i+'" value="'+esc(qzD.songs[i]||"")+'" placeholder="'+["e.g. Billie Jean by Michael Jackson","e.g. Dreams by Fleetwood Mac","e.g. an artist you love"][i]+'"></label>'; }).join("")+'</fieldset>'+
        '<fieldset><legend><span class="qzn">2</span> How do you like music to feel?</legend><p class="empty">Pick any.</p><div class="chips">'+
          MOODS4.map(function(m){ return '<button type="button" class="chip" data-act="qzmood" data-v="'+m+'" aria-pressed="'+(qzD.moods.indexOf(m)>=0)+'">'+cap(m)+'</button>'; }).join("")+'</div>'+
          '<p class="empty" style="margin-top:12px">Older classics or newer music?</p><div class="chips">'+[["old","Older classics"],["new","Newer music"],["both","Both"]].map(function(o){ return '<button type="button" class="chip" data-act="qzera" data-v="'+o[0]+'" aria-pressed="'+(qzD.era===o[0])+'">'+o[1]+'</button>'; }).join("")+'</div></fieldset>'+
        '<fieldset><legend><span class="qzn">3</span> Which of these sound good to you?</legend><p class="empty">Pick any. You don\'t need to know the names yet; they\'re revealed in your results.</p><div class="qzsounds">'+
          order.map(function(g){ return '<button type="button" class="qzs" data-act="qzsound" data-v="'+g+'" aria-pressed="'+(qzD.sounds.indexOf(g)>=0)+'">'+esc(plainGenre(g) || GDATA[g].tag)+'</button>'; }).join("")+'</div></fieldset>'+
        '<div class="btnrow"><button type="submit" class="go inl" id="qzGo">Show my genres</button>'+(QZ && QZ.input ? '<a class="ghost sm" href="#/start">Back to my results</a>' : '')+'</div>'+
        '<p class="empty" id="qzMsg" aria-live="polite"></p></form>';
    Array.prototype.forEach.call(el.querySelectorAll('input[data-qz="song"]'), function(inp){ inp.addEventListener("input", function(){ qzD.songs[+inp.getAttribute("data-i")] = inp.value; }); });
    document.getElementById("qzForm").addEventListener("submit", function(e){ e.preventDefault(); qzSubmit(); });
  }
  function qzSubmit(){
    if(qzBusy) return;
    var msg = document.getElementById("qzMsg"), songs = qzD.songs.map(function(x){ return String(x||"").trim(); });
    if(!songs.some(Boolean) && !qzD.moods.length && !qzD.sounds.length){ msg.textContent = "Answer at least one question: a song, a feeling or a sound."; return; }
    var matches = songs.map(function(t){ return {text:t, m:t ? qzMatch(t) : null}; });
    var missing = matches.filter(function(x){ return x.text && !x.m; });
    var finish = function(){
      qzBusy = false;
      QZ = {at:Date.now(), input:{songs:songs, moods:qzD.moods.slice(), era:qzD.era, sounds:qzD.sounds.slice(), matches:matches.map(function(x){ return {text:x.text, m:qzSave(x.m)}; })}};
      var res = qzScore({matches:matches, moods:QZ.input.moods, era:QZ.input.era, sounds:QZ.input.sounds});
      QZ.top = res.top; store("quiz", JSON.stringify(QZ));
      if(location.hash!=="#/start") location.hash = "#/start"; else renderQzResults();
      try{ window.scrollTo(0,0); }catch(e){}
    };
    if(missing.length && !OFFLINE && window.claude && typeof window.claude.use==="function"){
      qzBusy = true; var go = document.getElementById("qzGo"); if(go) go.disabled = true;
      msg.textContent = "Looking up "+plural(missing.length,"song")+" on Spotify that "+(missing.length===1?"isn't":"aren't")+" in the collection…";
      Promise.all(missing.map(function(x){ return qzSpotify(x.text).then(function(mt){ x.m = mt; }); })).then(finish, finish);
    } else finish();
  }
  function renderQzResults(){
    var el = document.getElementById("v-start"), inp = QZ.input;
    var matches = (inp.matches||[]).map(function(x){ return {text:String(x.text||""), m:qzLoad(x.m)}; });
    var res = qzScore({matches:matches, moods:inp.moods||[], era:inp.era||"both", sounds:inp.sounds||[]});
    if(!res.top.length){ el.innerHTML = '<section class="page"><h2>Find your sound</h2><p>Your answers didn\'t point anywhere yet. Try naming a song or picking a feeling or two.</p><div class="btnrow"><a class="go inl" href="#/start/retake">Try again</a></div></section>'; return; }
    var info = {moods:inp.moods||[], era:inp.era||"both"};
    var styles = res.top.map(function(g){ return qzStyles(res, g, info); }), albs = res.top.map(function(g, i){ return qzAlbums(res, g, styles[i], info); }), songs = qzSongs(res, res.top, albs);
    var heard = matches.filter(function(x){ return x.text; });
    el.innerHTML = '<section class="page"><p class="eyebrow">Your results</p><h2>Start with '+res.top.map(function(g){ return esc(GENRES[g]); }).join(res.top.length===2 ? " and " : ", ").replace(/, ([^,]*)$/, ", and $1")+'</h2>'+
        '<p class="tagline">Out of fifteen genres, these fit your answers best. Each comes with two styles to explore, three albums to start with, and songs you can play right now.</p>'+
        (heard.length ? '<h4 style="margin:14px 0 6px">What we heard</h4><ul class="qzheard">'+heard.map(function(x){ return '<li><b>'+esc(x.text)+'</b> → '+(x.m ? esc(qzLabel(x.m))+(x.m.kind==="song"||x.m.kind==="album" ? ' <small>('+esc(qzStyleText(x.m.kind==="song" ? x.m.s.r : x.m.r))+')</small>' : '') : '<span class="empty">not in the collection'+(OFFLINE ? '' : ' or on Spotify')+'. Try adding the artist\'s name.</span>')+'</li>'; }).join("")+'</ul>' : '')+
        '<div class="btnrow"><a class="ghost sm" href="#/start/retake">Change my answers</a>'+(easyOn() ? '' : '<button class="ghost sm" data-act="tipeasy">Turn on beginner prompts</button>')+'<a class="ghost sm" href="#/glossary">Glossary</a></div></section>'+
      res.top.map(function(g, i){
        return '<section class="page qzres"><div class="split"><h3><span class="qzn">'+(i+1)+'</span> '+esc(GENRES[g])+'</h3><a class="ghost sm" href="#/genre/'+g+'">Open the '+esc(GENRES[g])+' page</a></div>'+
          '<p class="plain"><b>In plain English:</b> '+esc(plainGenre(g))+'</p><p class="qzwhy">'+esc(qzWhy(res, g, info))+'</p>'+
          '<h4>Styles to explore</h4><div class="qzst">'+styles[i].map(function(c){ return '<a class="scard" href="'+styleHref(c)+'"><b>'+esc(STYLES[c].n)+'</b><span>'+esc(plainStyle(c) || STYLES[c].d)+'</span></a>'; }).join("")+'</div>'+
          '<h4>Start with these albums</h4>'+rowsHtml(albs[i])+
          '<div class="btnrow"><button class="go inl" data-act="gengen" data-g="'+g+'">Generate '+aAn(GENRES[g])+' '+esc(GENRES[g])+' set</button>'+(styles[i][0] ? '<button class="ghost" data-act="stylegen" data-s="'+styles[i][0]+'">Generate '+aAn(STYLES[styles[i][0]].n)+' '+esc(STYLES[styles[i][0]].n)+' set</button>' : '')+'</div></section>';
      }).join("")+
      (songs.length ? '<section class="page"><h3>Songs to play right now</h3><p class="empty" style="margin-top:0">One quick way in: a few songs from your genres. Each opens on Spotify; the album name opens the full record here.</p><ol class="toplist">'+songs.map(function(s, i){
        return '<li><span class="trk">'+(i+1)+'</span><div><a class="ttl" target="_blank" rel="noopener" href="'+esc(spTrackUrl(s.t, s.a))+'">▶ '+esc(s.t)+'</a>'+topBadge(s.top)+'<small>'+esc(s.a)+' · '+srcHtml(s.r)+' · '+s.r[2]+' · '+esc(GENRES[s.r[4]])+'</small></div></li>'; }).join("")+'</ol></section>' : '');
  }
  /* Glossary */
  var glSeq = 0;
  var RELK = null;
  function relByKey(k){
    if(!RELK){ RELK = {}; RECS.forEach(function(r){ RELK[r[0]+"|"+r[1]] = r; }); (typeof SINGLES!=="undefined" && SINGLES ? SINGLES : []).forEach(function(r){ RELK[r[0]+"|"+r[1]] = r; }); }
    return RELK[k] || null;
  }
  function exHtml(ex){
    var r = ex && relByKey(ex[0]); if(!r) return '';
    return ' <span class="hear">Hear it: '+(r.single ? '<i>'+esc(r[0])+'</i>' : '<button class="slink" data-act="open" data-k="'+r.k+'">'+esc(r[0])+'</button>')+' by '+esc(r[1])+(ex[1] ? ' ('+esc(ex[1])+')' : '')+'</span>';
  }
  function glClose(box){
    if(!box) return; var b = document.querySelector('.gl[aria-controls="'+box.id+'"]'); if(b){ b.setAttribute("aria-expanded","false"); try{ b.focus(); }catch(e){} }
    box.parentNode.removeChild(box);
  }
  function glToggle(btn){
    var T = GTERMS[btn.getAttribute("data-g")]; if(!T) return;
    var host = btn.closest("p, dd, li, div") || btn.parentNode, open = btn.getAttribute("aria-expanded")==="true";
    var box = host.nextElementSibling && host.nextElementSibling.classList.contains("gldef") ? host.nextElementSibling : null;
    Array.prototype.forEach.call(host.querySelectorAll('.gl[aria-expanded="true"]'), function(b){ b.setAttribute("aria-expanded","false"); });
    if(open){ if(box) box.parentNode.removeChild(box); return; }
    if(!box){ box = document.createElement("div"); box.className = "gldef"; box.setAttribute("role","note"); box.id = "gldef"+(++glSeq); host.parentNode.insertBefore(box, host.nextSibling); }
    box.innerHTML = '<b>'+esc(T.n)+':</b> '+esc(T.d)+exHtml(T.ex)+' <a href="#/glossary/'+encodeURIComponent(T.id)+'">More words</a> <button type="button" class="ghost xs" data-act="glx" aria-label="Close the definition of '+esc(T.n)+'">✕</button>';
    btn.setAttribute("aria-expanded","true"); btn.setAttribute("aria-controls", box.id);
  }
  function glItem(id, name, def, extra){
    return '<div class="gli" id="'+id+'" data-q="'+esc(norm(name+" "+def))+'"><dt>'+name+'</dt><dd>'+esc(def)+(extra||'')+'</dd></div>';
  }
  function renderGlossary(focus){
    var el = document.getElementById("v-glossary");
    el.innerHTML = '<section class="page"><p class="eyebrow">Glossary</p><h2>Music words in plain English</h2>'+
      '<p class="tagline">'+GLIST.length+' music words, all '+GORDER.length+' genres and all '+Object.keys(STYLES).length+' styles, each explained in a sentence.</p>'+
      '<p class="lede">Anywhere in the generator, a word with a <span class="gl" aria-hidden="true">dotted underline</span> can be tapped to show its meaning right where you are.</p>'+
      '<div class="btnrow"><button class="'+(easyOn() ? 'ghost' : 'go inl')+'" data-act="glpm">'+(easyOn() ? 'Beginner prompts are on · switch back to standard' : 'Turn on beginner prompts')+'</button></div>'+
      '<label class="glsearch"><span class="label">Find a word</span><input id="glq" type="search" autocomplete="off" placeholder="e.g. reverb, shoegaze, boom bap" aria-describedby="glinfo"></label>'+
      '<p class="empty" id="glinfo" aria-live="polite"></p>'+
      '<div class="chips"><button class="chip sm" data-act="gljump" data-t="gl-words">Music words</button><button class="chip sm" data-act="gljump" data-t="gl-genres">Genres</button><button class="chip sm" data-act="gljump" data-t="gl-styles">Styles</button></div></section>'+
      '<section class="page glsec" id="gl-words"><h3>Music words</h3><dl class="gloss">'+GLIST.map(function(T){ return glItem("g-"+T.id, esc(T.n), T.d, exHtml(T.ex)); }).join("")+'</dl></section>'+
      '<section class="page glsec" id="gl-genres"><h3>Genres</h3><dl class="gloss">'+GORDER.map(function(g){ return glItem("g-genre-"+g, '<a href="#/genre/'+g+'">'+esc(GENRES[g])+'</a>', plainGenre(g) || GDATA[g].tag); }).join("")+'</dl></section>'+
      '<section class="page glsec" id="gl-styles"><h3>Styles</h3>'+GORDER.map(function(g){
        return '<div class="glgrp"><h4>'+esc(GENRES[g])+'</h4><dl class="gloss">'+SORDER[g].map(function(c){ return glItem("g-style-"+c, '<a href="'+styleHref(c)+'">'+esc(STYLES[c].n)+'</a>', plainStyle(c) || STYLES[c].d); }).join("")+'</dl></div>';
      }).join("")+'</section>';
    var inp = document.getElementById("glq");
    inp.addEventListener("input", function(){ glFilter(inp.value); });
    glFilter("");
    if(focus){
      var t = document.getElementById("g-"+focus) || document.getElementById("g-style-"+focus) || document.getElementById("g-genre-"+focus);
      if(t){ t.classList.add("hit"); setTimeout(function(){ try{ t.scrollIntoView({block:"center"}); }catch(e){} }, 30); }
    }
  }
  function glFilter(raw){
    var q = norm(raw||"").replace(/[^a-z0-9]+/g," ").trim(), words = q ? q.split(" ") : [], n = 0;
    var el = document.getElementById("v-glossary");
    Array.prototype.forEach.call(el.querySelectorAll(".gli"), function(it){ var d = it.getAttribute("data-q"), ok = words.every(function(w){ return d.indexOf(w)>=0; }); it.hidden = !ok; if(ok) n++; });
    Array.prototype.forEach.call(el.querySelectorAll(".glgrp, .glsec"), function(g){ g.hidden = !g.querySelector(".gli:not([hidden])"); });
    document.getElementById("glinfo").textContent = q ? (n ? plural(n,"entry","entries")+" match “"+raw.trim()+"”." : "Nothing matches “"+raw.trim()+"”. Try a shorter word.") : plural(n,"entry","entries")+" in all.";
  }

  /* Search */
  function renderSearch(){
    var raw = document.getElementById("q").value, q = norm(raw).replace(/[^a-z0-9]+/g," ").trim(), info = document.getElementById("qinfo"), box = document.getElementById("qres");
    if(!q){ info.textContent = RECS.length+" albums, "+Object.keys(ARTISTS).length+" artists, "+GORDER.length+" genres and "+Object.keys(STYLES).length+" styles to search, plus "+TIDX.length+" KeyTracks. Matching ignores accents and case."; box.innerHTML = ""; return; }
    var words = q.split(" ");
    var hits = RECS.filter(function(r){ return words.every(function(w){ return r.q.indexOf(w)>=0; }); });
    hits.sort(function(a,b){ var at = norm(a[0]).indexOf(q)===0 || norm(a[1]).indexOf(q)===0, bt = norm(b[0]).indexOf(q)===0 || norm(b[1]).indexOf(q)===0; return (bt-at) || (b[7]-a[7]) || (a[2]-b[2]); });
    var arts = Object.keys(ARTISTS).filter(function(a){ var n = norm(a); return words.every(function(w){ return n.indexOf(w)>=0; }); }).sort(function(a,b){ return ARTISTS[b].length-ARTISTS[a].length; }).slice(0,16);
    var sts = Object.keys(STYLES).filter(function(c){ var n = norm(STYLES[c].n+" "+GENRES[STYLES[c].g]); return words.every(function(w){ return n.indexOf(w)>=0; }); }).slice(0,16);
    var gens = GORDER.filter(function(g){ var n = norm(GENRES[g]); return words.every(function(w){ return n.indexOf(w)>=0; }); });
    var trk = TIDX.filter(function(x){ return words.every(function(w){ return x.q.indexOf(w)>=0; }); }).slice(0,40);
    info.textContent = plural(hits.length, "album")+", "+plural(arts.length, "artist")+" and "+plural(sts.length+gens.length, "genre or style", "genres or styles")+" match “"+raw.trim()+"”"+(trk.length ? ", plus "+plural(trk.length,"KeyTrack")+(trk.length===40?" (first 40)":"") : "")+"."+(hits.length>150 ? " Showing the first 150 albums." : "");
    box.innerHTML = (arts.length||sts.length||gens.length ? '<section class="page">'+
        (arts.length ? '<h3>Artists</h3><div class="chips">'+arts.map(chipLinkArtist).join("")+'</div>' : '')+
        (gens.length||sts.length ? '<h3 style="margin-top:'+(arts.length?16:0)+'px">Genres &amp; styles</h3><div class="chips">'+gens.map(function(g){ return '<a class="chip sm" href="#/genre/'+g+'">'+esc(GENRES[g])+'</a>'; }).join("")+sts.map(function(c){ return '<a class="chip sm" href="'+styleHref(c)+'">'+esc(STYLES[c].n)+' <small>'+esc(GENRES[STYLES[c].g])+'</small></a>'; }).join("")+'</div>' : '')+
      '</section>' : '')+
      (trk.length ? '<section class="page"><h3>KeyTracks</h3><ul class="alist">'+trk.map(function(x){ var r = x.r; return '<li class="arow"><div>'+ktLink(x.p, r)+'<div class="aa">from <button class="rl" style="display:inline;padding:0" data-act="open" data-k="'+r.k+'"><b>'+esc(r[0])+'</b></button> · <a href="'+artistHref(r[1])+'">'+esc(r[1])+'</a> · '+r[2]+'</div></div><span class="mks" data-role="mks" data-k="'+r.k+'">'+mksHtml(r.k)+'</span></li>'; }).join("")+'</ul></section>' : '')+
      (hits.length ? '<section class="page"><h3>Albums</h3>'+rowsHtml(hits.slice(0,150))+'</section>' : trk.length ? '' : '<section class="page"><p class="empty">No albums match. Try fewer words, a year like 1994, or a style like “shoegaze”.</p></section>');
  }

  /* Artist explorer: discover artists through the collection, not just a known-name search. */
  function renderArtists(){
    var el=document.getElementById("v-artists");
    el.innerHTML='<section class="page"><p class="eyebrow">Artist exploration</p><h2>Find your next artist</h2><p class="tagline">Browse artists represented in this collection. Start with a genre, decade or name; open an artist to see their albums, collaborations and nearby artists.</p><div class="row"><input class="txtIn big" id="artistQ" type="search" placeholder="Search artists…" aria-label="Search artists"><select class="txtIn" id="artistGenre"><option value="any">Every genre</option>'+GORDER.map(function(g){return '<option value="'+g+'">'+esc(GENRES[g])+'</option>';}).join('')+'</select><select class="txtIn" id="artistSort"><option value="albums">Most albums</option><option value="az">Name A–Z</option><option value="heard">Most heard</option><option value="rated">Highest rated</option></select></div><p class="empty" id="artistInfo"></p><div id="artistResults" class="chips"></div></section>';
    function draw(){var q=norm(document.getElementById("artistQ").value),g=document.getElementById("artistGenre").value,sort=document.getElementById("artistSort").value;
      var arr=Object.keys(ARTISTS).map(function(a){var rs=ARTISTS[a], filtered=g==="any"?rs:rs.filter(function(r){return r[4]===g;}); if(!filtered.length || (q && norm(a).indexOf(q)<0)) return null; var rated=filtered.filter(function(r){return rOf(r.k)>0;}),avg=rated.length?rated.reduce(function(n,r){return n+rOf(r.k);},0)/rated.length:0; return {a:a,n:filtered.length,h:filtered.filter(function(r){return isH(r.k);}).length,avg:avg};}).filter(Boolean);
      arr.sort(sort==="az"?function(a,b){return a.a.localeCompare(b.a);}:sort==="heard"?function(a,b){return b.h-a.h||b.n-a.n;}:sort==="rated"?function(a,b){return b.avg-a.avg||b.n-a.n;}:function(a,b){return b.n-a.n||a.a.localeCompare(b.a);});
      document.getElementById("artistInfo").textContent=plural(arr.length,"artist")+" in this view · " + Object.keys(ARTISTS).length+" artists in the full collection.";
      document.getElementById("artistResults").innerHTML=arr.slice(0,120).map(function(x){return '<a class="chip" href="'+artistHref(x.a)+'">'+esc(x.a)+' <small>'+x.n+' albums'+(x.h?' · '+x.h+' heard':'')+(x.avg?' · '+fmt1(x.avg)+'★':'')+'</small></a>';}).join("")+(arr.length>120?'<p class="empty">Showing first 120. Narrow your search to see more.</p>':'');
    }
    ["artistQ","artistGenre","artistSort"].forEach(function(id){document.getElementById(id).addEventListener(id==="artistQ"?"input":"change",draw);}); draw();
  }

  /* ---------- Discover Pathways ---------- */
  var PATHWAYS = [
    {n:"Understanding Rock",d:"Trace rock from its blues foundations through arena-sized guitar music, punk’s reaction and the many alternative branches that followed.",steps:["Blues Rock","British Invasion & '60s Rock","Classic Rock","Hard Rock","Punk Rock","Alternative Rock","Indie Rock"],styles:["brock","brinv","classic","hrclass","p77","altrock","irock"],intro:"Rock is not one fixed sound: it is a family of guitar-led styles shaped by blues, rhythm and blues, folk, psychedelia, punk and studio experimentation.",prompts:["How do blues phrasing and call-and-response enter the guitar parts?","Notice the backbeat, vocal hooks and compact song structures.","Listen for the move toward longer arrangements, studio ambition and recognizable guitar tones.","Compare the weight of the riffs, distortion and rhythm-section attack.","Notice speed, brevity, rawness and the rejection of polish.","Listen for how alternative bands reshape melody, texture and dynamics.","Compare intimate songwriting and independent production with arena-scale rock."]},
    {n:"Exploring Hip-Hop",d:"Move from hip-hop’s block-party foundations through regional identities, jazz-informed production, Southern innovation and experimental rap.",steps:["Old School & Golden Age","Boom Bap","East Coast Hip-Hop","West Coast Hip-Hop","Southern Hip-Hop","Jazz Rap","Conscious Hip-Hop","Experimental Hip-Hop"],styles:["old","boom","ec","wc","south","jazzrap","conscious","abst"],intro:"Hip-hop is a broad musical culture built around rhythm, sampling, MCing and regional innovation. Follow how production and flow change across eras and places.",prompts:["Listen for breakbeats, DJ techniques, call-and-response and early MC styles.","Notice the hard, dusty drums, chopped samples and dense, internal rhymes.","Compare New York's gritty, sample-heavy production and intricate lyricism with what came before.","Listen for funk basslines, synth leads, laid-back grooves and regional slang.","Notice regional rhythmic identities, deep bass and distinctive vocal cadences.","Follow the relationship between jazz harmony, live instrumentation and sampled loops.","Listen for storytelling, social observation and how the beat frames the message.","Notice unusual structures, abrasive textures and unconventional approaches to rhythm."]},
    {n:"Exploring Soul",d:"Follow soul from gospel and blues roots through Motown, Southern soul, funk, disco, neo-soul and contemporary R&B.",steps:["Gospel Roots","Motown","Southern Soul","Funk","Philly Soul","Disco","Neo-Soul","Contemporary R&B"],styles:["gospel","soul60","deep","funk","sweet","disco","neo","modern"],intro:"Soul places expressive vocals at the center, drawing on gospel, blues, rhythm and blues, and increasingly adventurous studio arrangements.",prompts:["Listen for gospel phrasing, call-and-response and blues-inflected vocal expression.","Notice tight backing vocals, melodic bass lines and polished arrangements.","Compare grittier vocal performances, horn sections and rhythmic looseness.","Follow how bass and drums become central melodic and rhythmic voices.","Hear lush strings, sweet layered harmonies and smooth, orchestrated arrangements.","Notice the four-on-the-floor beat, string swells and extended dance grooves.","Notice the return to live instrumentation, extended grooves and intimate songwriting.","Compare contemporary vocal production, electronic textures and rhythmic influences."]},
    {n:"The Evolution of Pop",d:"Explore how popular songwriting moves from traditional standards and rock & roll through synth-pop, dance-pop, electropop and hyperpop.",steps:["Traditional Pop","'60s Pop & Girl Groups","'70s Singer-Songwriter Pop","Synth-Pop","Dance-Pop","Electropop","Alternative Pop","Hyperpop"],styles:["vocal","s60","piano","synth","dpop","epop","altpop","hyper"],intro:"Pop is defined less by one instrument than by its focus on memorable songs, strong hooks and changing production ideas. Its history absorbs sounds from rock, soul, disco and electronic music.",prompts:["Listen for orchestral arrangements, standards and the craft of the vocal performance.","Notice the girl-group harmonies, big studio production and bright, compact songs.","Follow the piano-led songwriting craft, personal lyrics and carefully arranged studio sound.","Hear synthesizers move from novelty to the center of the arrangement.","Notice how rhythm, repetition and production are designed for movement.","Listen for electronic timbres, digital production and bright hooks.","Compare pop structures with more unusual textures, moods and songwriting choices.","Notice extreme processing, rapid stylistic shifts and deliberately exaggerated digital sounds."]},
    {n:"Atmospheric Music",d:"Explore music that emphasizes texture, space, repetition and immersive sound.",steps:["Dream Pop","Shoegaze","Post-Rock"],styles:["dream","shoe","postrock"]},
    {n:"Electronic Music",d:"Move from synthesizer-led pop toward club forms and machine-driven rhythm.",steps:["Synth Pioneers","Synth-Pop","House","Techno"],styles:["pioneer","synth","house","techno"]},
    {n:"Punk & Its Descendants",d:"Follow punk’s stripped-down urgency into harder and more atmospheric offshoots.",steps:["Proto-Punk","Punk Rock","Hardcore Punk","Post-Punk"],styles:["proto","p77","hc","post"]},
    {n:"The Evolution of Metal",d:"Explore metal’s growing intensity, technical ambition and stylistic range.",steps:["Heavy Metal","Thrash Metal","Death Metal","Progressive Metal"],styles:["heavy","thrash","death","progm"]},
    {n:"Experimental Sounds",d:"Discover artists who challenge conventional song structures, timbres and studio techniques.",steps:["Krautrock","Industrial","IDM","Experimental Club"],styles:["kraut","ebm","idm","expclub"]},
    {n:"Jazz Exploration",d:"Move from small-group improvisation into modal harmony and electric fusion.",steps:["Bebop","Cool Jazz","Modal Jazz","Jazz Fusion"],styles:["bebop","cool","modal","fusion"]},
    {n:"Folk & Its Descendants",d:"Hear traditional storytelling meet electric instruments, psychedelia and indie songwriting.",steps:["Traditional Folk","Folk Revival","Folk Rock","Psychedelic Folk","Indie Folk"],styles:["trad","revival","folkrock","psyfolk","indfolk"]},
    {n:"The Blues Connection",d:"Follow the blues from soul-blues singers into amplified rock, heavy boogie, the American South and punk.",steps:["Blues & Soul-Blues","Blues Rock","Heavy Blues & Boogie","Southern Rock","Punk Blues"],styles:["sblues","brock","hblues","srock","punkblues"]},
    {n:"Alternative R&B",d:"Explore contemporary R&B’s connections to soul, electronic music and art-pop experimentation.",steps:["Neo-Soul","Contemporary R&B","Alternative R&B","Art Pop"],styles:["neo","modern","altrnb","artpop"]},
    {n:"Chicago House to Detroit Techno",d:"Trace two closely connected Midwestern dance-music movements, from Chicago’s club culture to Detroit’s futuristic machine funk and its echoing descendants.",region:"Chicago & Detroit, United States",period:"Late 1970s–1990s",steps:["Chicago House","Detroit Techno","Dub Techno & Hypnotic Techno"],styles:["house","techno","dubtech"],eras:["Early 1980s","Mid-to-late 1980s","1990s onward"],intro:"These scenes were distinct but in conversation. Chicago house grew from Black, Latino and queer club communities; Detroit artists developed techno through local dance culture, funk, disco and electronic music. The pathway is a connected history, not a simple one-way evolution.",prompts:["Listen for the four-on-the-floor pulse, soulful vocal fragments and the way DJs extend a groove for dancers.","Compare Detroit’s more machine-driven patterns and futuristic synth timbres with Chicago house. What carries across, and what changes?","Notice how echo, delay and space become compositional tools rather than decoration."]},
    {n:"The Bristol Sound",d:"Explore the Bristol scenes that brought hip-hop, dub, reggae, punk, soul and sampling into a distinctive 1990s sound.",region:"Bristol, England",period:"1980s–1990s",steps:["Post-Punk & Dub Foundations","Trip-Hop / Bristol Sound","Jungle & Drum and Bass"],styles:["post","trip","dnb"],eras:["Late 1970s–1980s","Late 1980s–1990s","1990s onward"],intro:"Bristol’s musical identity grew through overlapping local communities and parties, including the Wild Bunch. ‘Trip-hop’ became a widely used label, though ‘Bristol sound’ better signals the scene’s local roots and stylistic range.",prompts:["Listen for dub bass, punk’s angularity and the use of space. Which details seem to anticipate later Bristol records?","Notice the slower hip-hop pulse, sampling, atmospheric production and emotionally direct vocals. How do the tracks combine influences without simply copying them?","Hear how breakbeats, bass weight and sound-system culture take on a faster, more kinetic form."]},
    {n:"Jamaican Reggae & Dub",d:"Follow the development of reggae and the studio experimentation that made dub a creative musical form in its own right.",region:"Jamaica, especially Kingston",period:"1960s–early 1980s",steps:["Reggae & Sound-System Culture","Dub as Studio Composition","Dub’s Wider Musical Legacy"],styles:["reggae","reggae","reggae"],eras:["1960s–early 1970s","Early 1970s onward","Late 1970s onward"],intro:"This pathway centers Jamaican musicians, selectors, engineers and producers. Dub emerged from reggae’s recording and sound-system practices; it should be understood as a Jamaican innovation, not merely as a later effect used by other genres.",prompts:["Listen for the relationship between bass, drums, rhythm guitar, vocals and the sound-system setting.","Notice how mixing decisions—dropping parts in and out, echo, reverb and emphasis on the rhythm—reshape the original recording.","As you encounter dub-influenced music elsewhere, ask what has been carried forward and what has been transformed in the new context."]}
  ];
  // Short researched notes with further-reading links; other steps retain the careful generic context until researched.
  var PATHWAY_NOTES = {
    brock:{context:"Blues rock grew as musicians amplified electric blues vocabulary in 1960s rock. Listen for blues-derived bends and riffs carried by louder guitar tones and rock-band dynamics.",question:"Compare a blues performance with blues rock: what changes when amplification and the rock backbeat become central?",source:"Rock & Roll Hall of Fame — Cities and Sounds",url:"https://rockhall.com/exhibitions/cities-and-sounds/"},
    kraut:{context:"Krautrock is a broad label for experimental West German rock around the late 1960s and 1970s. Motorik pulse, studio experimentation and links to electronic music recur, but the scene was never one uniform sound.",question:"Listen for repetition that creates forward motion, and compare it with song-based structures elsewhere in this pathway.",source:"Oxford University Press — Music-Machines",url:"https://academic.oup.com/book/63077"},
    synth:{context:"Synth-pop brought synthesizers into the centre of concise pop songwriting across late-1970s and 1980s scenes. Regional approaches differed in melody, rhythm and technology.",question:"Notice whether the synthesizer supplies melody, bass, atmosphere or all three—and how that shapes the song.",source:"Rock & Roll Hall of Fame — Kraftwerk library",url:"https://library.rockhall.com/kraftwerk"},
    boom:{context:"Boom bap is a production approach strongly associated with East Coast hip-hop: hard kick-and-snare patterns, sampled breaks and loop-based arrangements. It describes a sound rather than one era or city-exclusive movement.",question:"Follow the kick, snare and sample loop. How does the MC's phrasing sit inside or push against that cycle?",source:"Smithsonian National Museum of African American History and Culture",url:"https://nmaahc.si.edu/"},
    jazzrap:{context:"Jazz rap connects hip-hop sampling and MC traditions with jazz recordings, harmony, instrumentation and improvisational ideas. Artists approach that connection in different ways, from loops to live ensembles.",question:"Identify what comes from the jazz source—harmony, timbre, rhythm or a sampled phrase—and what the producer or MC transforms.",source:"Smithsonian National Museum of African American History and Culture",url:"https://nmaahc.si.edu/"},
    p77:{context:"Punk's late-1970s emergence drew on several earlier scenes and had no single origin. Urgency, stripped-down arrangements and resistance to perceived mainstream-rock excess are recurring traits.",question:"Compare song length, arrangement density and performance energy with preceding rock styles. Which conventions are challenged?",source:"Rock & Roll Hall of Fame — Cities and Sounds",url:"https://rockhall.com/exhibitions/cities-and-sounds/"},
    house:{context:"House music developed in early-1980s Chicago club culture, drawing on disco, soul and electronic drum-machine production. Its history is inseparable from Black, Latino and queer dance communities.",question:"Track the kick pattern, bass movement and repeated hooks. What changes over the course of an extended mix?",source:"Smithsonian National Museum of African American History and Culture",url:"https://nmaahc.si.edu/"},
    old:{context:"Hip-hop emerged as a wider cultural practice in the Bronx, drawing on Black, Afro-Caribbean and Afro-Latino traditions. DJs extended instrumental breaks for dancers; MCing, breaking and graffiti developed alongside the music. The early scene was local, collaborative and technologically inventive rather than a genre that appeared fully formed.",question:"Listen for the relationship between the DJ's break, the MC's role and the crowd. Which parts of the performance feel inherited from funk, disco or Jamaican sound-system traditions, and which are being newly shaped?",source:"Smithsonian — How Hip-Hop Was Born 50 Years Ago at a Block Party in the Bronx",url:"https://www.smithsonianmag.com/smithsonian-institution/how-the-block-party-became-an-urban-phenomenon-180980560/"},
    ec:{context:"East Coast hip-hop grew from the Bronx and wider New York scene, where MCing and DJing drew on funk, disco, spoken-word traditions and Jamaican toasting. As recordings spread, artists developed distinct approaches to production, lyricism and local identity; no single sound represents the whole region.",question:"Listen for how the beat is constructed and how the MC uses rhythm, internal rhyme and storytelling. Which details feel tied to a particular city or scene?",source:"National Museum of African American History and Culture — Hip-Hop Origins",url:"https://www.searchablemuseum.com/hip-hop-origins/"},
    fusion:{context:"Jazz-rock fusion developed as musicians brought electric instruments and ideas from rock and other popular styles into jazz. Miles Davis's electric-era work became a major turning point, while artists such as Herbie Hancock, Chick Corea and Weather Report developed different approaches. Fusion was a set of overlapping experiments, not one uniform sound.",question:"Compare the roles of electric bass, keyboards and drums with an acoustic jazz recording. Where do you hear improvisation interacting with rock-derived volume, groove or repetition?",source:"Oxford University Press — The History of Jazz, 'Freedom and Fusion'",url:"https://academic.oup.com/book/39631/chapter-abstract/339588013"},
    post:{context:"Post-punk describes a broad set of experiments that followed punk's first wave. Artists retained punk's independence and urgency while exploring dub, funk, electronic music, art-school ideas and more unusual song structures. The result was a network of scenes rather than a single sound.",question:"Notice what remains from punk's directness and what is transformed: bass-led grooves, space, repetition, studio effects or unconventional structures.",source:"Oxford University Press — The Oxford Handbook of Punk Rock",url:"https://academic.oup.com/edited-volume/38573/chapter/512416617"},
    techno:{context:"Detroit techno emerged in the 1980s through a network of Black American artists, including Juan Atkins, Derrick May and Kevin Saunderson. Its sound drew on funk, disco and electronic music, while developing a distinctive futuristic identity. Chicago house and Detroit techno influenced one another, but they are not interchangeable scenes.",question:"Compare the groove and arrangement with Chicago house: how do repetition, machine rhythm, synth timbre and space work differently?",source:"Pitchfork — From the Autobahn to I-94: The Origins of Detroit Techno and Chicago House",url:"https://pitchfork.com/features/article/6204-from-the-autobahn-to-i-94/"},
    trip:{context:"The Bristol sound grew from local networks and parties in a diverse port city. The Wild Bunch and related musicians brought together hip-hop, reggae and dub, soul, punk and sampling. Massive Attack, Portishead and Tricky became internationally recognized, but the scene was broader than the later media label ‘trip-hop’.",question:"Listen for how sampled breaks, dub-influenced bass, soul vocals and cinematic atmosphere coexist. Which element leads each track?",source:"British Council — The story of the Bristol Sound",url:"https://www.britishcouncil.org.il/en/rewind-bristol"},
    dnb:{context:"Jungle and drum and bass developed in the UK in the early-to-mid 1990s from breakbeat hardcore, sound-system culture, reggae and dub, and electronic dance music. The style is not simply ‘faster trip-hop’: it has its own club histories, production techniques and regional scenes.",question:"Follow the breakbeat as it is chopped and rearranged. How do the bass and rhythmic edits change the track’s momentum?",source:"British Council — The story of the Bristol Sound",url:"https://www.britishcouncil.org.il/en/rewind-bristol"},
    reggae:{context:"Reggae and dub developed within Jamaica’s sound-system, recording and production cultures. In early-1970s Kingston, engineers and producers including King Tubby and Lee ‘Scratch’ Perry turned remixing, muting, echo and reverb into central creative techniques. Dub’s history is collective and complex, not the invention of one person alone.",question:"Compare a vocal-led reggae recording with a dub version. Notice what happens when the mix changes the role of voice, bass, drums and studio effects.",source:"Wesleyan University Press — Dub: Soundscapes and Shattered Songs in Jamaican Reggae",url:"https://www.weslpress.org/9780819565723/dub/"}
  };
  // Representative albums for a pathway step: albums filed under the style's own genre first, then canon, key tracks
  // and tightly tagged records; one album per artist and, where possible, from different decades.
  function pathwayAlbums(path, idx){
    var code = path.styles[idx]; if(!STYLES[code]) return [];
    var home = STYLES[code].g, pool = RECS.filter(function(r){ return r.s.indexOf(code)>=0; });
    var sc = function(r){ return (r[4]===home?3:0) + (r[7]?2:0) + (ktOf(r)?1:0) + 1/r.s.length + (r.s[0]===code?0.5:0) + (fnv("pw"+code+r.k)%100)/1000; };
    pool.sort(function(a,b){ return sc(b)-sc(a); });
    var out = [], artists = {}, decades = {};
    [true, false].forEach(function(spread){ pool.forEach(function(r){
      if(out.length>=3 || out.indexOf(r)>=0 || artists[r[1]]) return;
      var d = Math.floor(r[2]/10); if(spread && decades[d]) return;
      out.push(r); artists[r[1]] = 1; decades[d] = 1;
    }); });
    return out.sort(function(a,b){ return a[2]-b[2]; });
  }
  function pathwayProgress(){try{return JSON.parse(load("path-progress")||"{}");}catch(e){return {};}}
  function pathwayStepId(pi,si){return "p"+pi+"s"+si;}
  function setPathwayStep(pi,si,done){var progress=pathwayProgress(),id=pathwayStepId(pi,si);if(done)progress[id]=Date.now();else delete progress[id];store("path-progress",JSON.stringify(progress));}
  function renderPathways(selected){
    var el=document.getElementById('v-pathways'), progress=pathwayProgress(), completed=Object.keys(progress).length, total=PATHWAYS.reduce(function(n,p){return n+p.steps.length;},0);
    var chosen=selected!==undefined&&selected!==null&&selected!==""?Number(selected):-1;
    if(chosen>=0&&chosen<PATHWAYS.length){
      var path=PATHWAYS[chosen],doneCount=path.steps.filter(function(st,i){return !!progress[pathwayStepId(chosen,i)];}).length;
      el.innerHTML='<section class="page"><p class="eyebrow"><a href="#/pathways">← All pathways</a> · Pathway '+(chosen+1)+' of '+PATHWAYS.length+'</p><h2>'+esc(path.n)+'</h2>'+(path.region||path.period?'<p class="chips">'+(path.region?'<span class="chip sm">'+esc(path.region)+'</span>':'')+(path.period?'<span class="chip sm">'+esc(path.period)+'</span>':'')+'</p>':'')+'<div class="track" aria-label="'+doneCount+' of '+path.steps.length+' steps explored"><span class="fill" style="width:'+pct(doneCount,path.steps.length)+'%"></span></div><p class="empty">'+doneCount+' of '+path.steps.length+' steps explored</p><p>'+esc(path.d)+'</p>'+(path.intro?'<p class="tagline">'+esc(path.intro)+'</p>':'')+'<div class="chips">'+path.steps.map(function(st,i){return '<span class="chip sm">'+(i+1)+'. '+esc(st)+'</span>';}).join('<span aria-hidden="true">→</span>')+'</div>'+path.steps.map(function(st,i){var picks=pathwayAlbums(path,i),pid=pathwayStepId(chosen,i),done=!!progress[pid];return '<div class="panel" style="margin-top:12px"><div class="split"><h3>Step '+(i+1)+': '+esc(st)+(path.eras&&path.eras[i]?' <small>· '+esc(path.eras[i])+'</small>':'')+'</h3><button class="ghost sm" type="button" data-act="path-step" data-pi="'+chosen+'" data-si="'+i+'" aria-pressed="'+done+'">'+(done?'✓ Explored · Mark again':'Mark explored')+'</button></div><details style="margin:8px 0"><summary style="cursor:pointer;font-weight:600">Historical context &amp; focused listening</summary>'+(PATHWAY_NOTES[path.styles&&path.styles[i]]?'<p>'+esc(PATHWAY_NOTES[path.styles[i]].context)+'</p><p><b>Listening question:</b> '+esc(PATHWAY_NOTES[path.styles[i]].question)+'</p><p class="empty">Further reading: <a href="'+PATHWAY_NOTES[path.styles[i]].url+'" target="_blank" rel="noopener">'+esc(PATHWAY_NOTES[path.styles[i]].source)+' ↗</a></p>':'<p class="empty">Place '+esc(st)+' in the wider pathway. Styles overlap, develop unevenly across regions and rarely have one simple origin. Compare its musical vocabulary with the preceding and following steps rather than treating the sequence as a strict timeline.</p><p><b>Listening exercise:</b> identify one rhythmic feature, one arrangement or timbral feature, and one songwriting or production choice. Decide which element feels inherited and which feels newly emphasized.</p>')+'</details>'+(path.styles&&path.styles[i]&&STYLES[path.styles[i]]?'<p><a class="chip sm" href="'+styleHref(path.styles[i])+'">Open '+esc(STYLES[path.styles[i]].n)+' style guide ↗</a></p>':'')+(path.styles&&path.styles[i]&&DEEP.s[path.styles[i]]&&DEEP.s[path.styles[i]].h?'<p>'+gl(DEEP.s[path.styles[i]].h,3)+'</p>':'')+(picks.length?rowsHtml(picks,function(){return 'A starting point for '+st;}):'<p class="empty">There are no confidently tagged starting albums for this step in the current collection yet. Use Search or the Genres tab to explore it.</p>')+'<p><b>Listening prompt:</b> '+esc(path.prompts&&path.prompts[i]?path.prompts[i]:'What stands out most: rhythm, instrumentation, vocal approach, production or atmosphere?')+'</p>'+(i<path.steps.length-1?'<p class="empty"><b>Bridge to next step:</b> Which musical element seems to continue, and which changes most noticeably?</p>':'')+'</div>';}).join('')+'<p><a class="ghost sm" href="#/pathways">← Back to all pathways</a></p></section>';
      return;
    }
    el.innerHTML='<section class="page"><p class="eyebrow">Guided exploration</p><h2>Discover Pathways</h2><p class="tagline">Choose a guided journey to explore its history, albums and listening prompts. Each pathway opens on its own page, keeping the overview simple and easy to browse.</p><div class="tiles" style="margin-top:12px">'+tile(completed+" / "+total,"Steps explored",pct(completed,total)+"% complete")+tile(PATHWAYS.length,"Pathways","Guided musical journeys")+'</div></section><section class="page"><h3>Choose a pathway</h3><div class="pathway-grid">'+PATHWAYS.map(function(path,pi){var n=path.steps.filter(function(st,i){return !!progress[pathwayStepId(pi,i)];}).length;return '<a class="tile pathway-card" href="#/pathways/'+pi+'"><span class="eyebrow">Pathway '+(pi+1)+' · '+n+'/'+path.steps.length+' explored</span><b>'+esc(path.n)+'</b><span>'+esc(path.d)+'</span><span class="chips">'+(path.region?'<span class="chip sm">'+esc(path.region)+'</span>':'')+(path.period?'<span class="chip sm">'+esc(path.period)+'</span>':'')+'</span><span class="pathway-open">Explore pathway →</span></a>';}).join('')+'</div></section>';
  }

  /* ---------- MusicBrainz import workflow ---------- */
  function externalMetaHtml(k){
    var m=EXT_META[k];if(!m)return '<p class="empty">No external record imported yet. Use Import to search MusicBrainz and review a match.</p>';
    var labels=(m.labels||[]).length?m.labels.map(function(x){return esc(x);}).join(' · '):'Not listed';
    var tracks=(m.tracks||[]).length?'<ol style="margin:6px 0 0;padding-left:22px">'+m.tracks.slice(0,60).map(function(t,i){var title=t.title||t.recording&&t.recording.title||'Title unavailable';return '<li>'+esc(title)+(t.length?' <small>('+esc(t.length)+')</small>':'')+'</li>';}).join('')+'</ol>':'Track listing not imported';
    var group=m.releaseGroup||{}, rg=group.title?'<p><b>Album identity (release group):</b> '+esc(group.title)+(group.type?' · '+esc(group.type):'')+(group.id?' · <a target="_blank" rel="noopener" href="https://musicbrainz.org/release-group/'+esc(group.id)+'">MusicBrainz release group ↗</a>':'')+'</p>':'';
    var credits=(m.artistCredits||[]).length?m.artistCredits.map(function(a){return a.id?'<a target="_blank" rel="noopener" href="https://musicbrainz.org/artist/'+esc(a.id)+'">'+esc(a.name)+'</a>':esc(a.name);}).join(''):'';
    var artistLine=credits?'<p><b>Artist information:</b> '+credits+'</p>':'<p><b>Artist credit:</b> '+esc(m.artist||'Not listed')+'</p>';
    var history=(group.releases||[]).slice().sort(function(a,b){return String(a.date||'9999').localeCompare(String(b.date||'9999'));});
    var historyHtml=history.length?'<details style="margin-top:8px"><summary style="cursor:pointer;font-weight:600">Release history ('+history.length+' editions)</summary><p class="empty">These are individual releases grouped under the same MusicBrainz album identity. The earliest dated entry is not guaranteed to be the first-ever issue.</p><ol>'+history.slice(0,40).map(function(x){return '<li>'+(x.id?'<a target="_blank" rel="noopener" href="https://musicbrainz.org/release/'+esc(x.id)+'">'+esc(x.title||group.title||'Untitled release')+'</a>':esc(x.title||'Untitled release'))+' · '+esc(x.date||'Date unavailable')+' · '+esc(x.country||'Country unavailable')+' · '+esc(x.status||'Status unavailable')+'</li>';}).join('')+'</ol></details>':'<p class="empty">'+(group.historyUnavailable?'Release history could not be retrieved.'+(group.historyError?' ('+esc(group.historyError)+')':''):'No release history was returned for this release group.')+'</p>';
    return '<p class="empty"><b>Album in this collection:</b> '+esc(BYKEY[k][0])+' by '+esc(BYKEY[k][1])+' ('+esc(BYKEY[k][2])+'). This is the app’s curated album identity; the record below is one particular MusicBrainz release or edition.</p><p><b>Metadata source:</b> MusicBrainz · <a target="_blank" rel="noopener" href="'+esc(m.url)+'">Open selected release ↗</a></p><p><b>Selected release:</b> '+esc(m.title||'')+' · '+esc(m.date||'Date unavailable')+' · '+esc(m.country||'Country unavailable')+' · '+esc(m.status||'Status unavailable')+'</p>'+artistLine+rg+'<p><b>Label(s):</b> '+labels+'</p><p><b>Release MBID:</b> '+esc(m.id)+'</p>'+historyHtml+'<details style="margin-top:8px"><summary style="cursor:pointer;font-weight:600">Track listing ('+(m.trackCount||m.tracks&&m.tracks.length||0)+')</summary>'+tracks+'</details><p class="empty">Imported '+esc(m.importedAt||'')+'. Release-specific metadata from MusicBrainz is stored separately from editorial descriptions, classifications, ratings and notes.</p>';
  }
  var MB_RESULTS=[], MB_TARGET_KEY=null;
  function renderImport(){
    var el=document.getElementById('v-import');
    el.innerHTML='<section class="page"><p class="eyebrow">External metadata</p><h2>MusicBrainz import</h2><p>Search the MusicBrainz release catalogue, compare possible matches and explicitly import the selected release. Imported records are saved locally and retain their MusicBrainz ID and source link. This first integration adds release-level metadata; it does not silently overwrite your existing album descriptions or ratings.</p><p class="empty">Use this online in a browser with internet access. MusicBrainz requests are rate-limited, so search deliberately rather than repeatedly refreshing.</p><div class="row"><input class="txtIn" id="mbAlbum" placeholder="Album title" aria-label="Album title"><input class="txtIn" id="mbArtist" placeholder="Artist" aria-label="Artist"><button class="go inl" id="mbSearch">Search MusicBrainz</button></div><p id="mbStatus" class="empty" aria-live="polite"></p><div id="mbResults"></div></section>';
    var album=document.getElementById('mbAlbum'), artist=document.getElementById('mbArtist');
    if(MB_TARGET_KEY && BYKEY[MB_TARGET_KEY]){album.value=BYKEY[MB_TARGET_KEY][0];artist.value=BYKEY[MB_TARGET_KEY][1];}
    document.getElementById('mbSearch').onclick=function(){searchMusicBrainz(album.value.trim(),artist.value.trim());};
  }
  function searchMusicBrainz(title,artist){
    var status=document.getElementById('mbStatus'), box=document.getElementById('mbResults');
    if(!title||!artist){status.textContent='Enter both an album title and artist.';return;}
    status.textContent='Searching MusicBrainz…';box.innerHTML='';
    var q='release:"'+title.replace(/["\\]/g,' ')+'" AND artist:"'+artist.replace(/["\\]/g,' ')+'"';
    fetch('http://127.0.0.1:3031/api/musicbrainz/releases?query='+encodeURIComponent(q),{headers:{'Accept':'application/json'}}).then(function(r){if(!r.ok)throw new Error('MusicBrainz returned '+r.status);return r.json();}).then(function(data){
      MB_RESULTS=(data.releases||[]);status.textContent=MB_RESULTS.length?'Review the candidates below. Check title, artist and release date before importing.':'No matching releases found. Try a simpler title or artist spelling.';
      box.innerHTML=MB_RESULTS.map(function(x,i){var ac=(x['artist-credit']||[]).map(function(a){return a.name||a.artist&&a.artist.name||'';}).join('');return '<div class="panel" style="margin-top:10px"><h3>'+esc(x.title)+'</h3><p>'+esc(ac)+' · '+esc(x.date||'Date unavailable')+' · '+esc(x.country||'Country unavailable')+' · '+esc(x.status||'Status unavailable')+'</p><p class="empty">Release ID: '+esc(x.id)+'</p><button class="go inl" data-mb-import="'+i+'">Import this release</button></div>';}).join('');
    }).catch(function(err){status.textContent='Could not reach the local MusicBrainz helper. Start it with npm run metadata-server, keep that terminal open, and try again. ('+err.message+')';});
  }
  function importMB(i){
    var x=MB_RESULTS[i];if(!x)return;var key=MB_TARGET_KEY;
    if(!key){var matches=RECS.filter(function(r){return norm(r[0])===norm(x.title)&&norm(r[1])===norm((x['artist-credit']||[]).map(function(a){return a.name||a.artist&&a.artist.name||'';}).join(''));});if(matches.length===1)key=matches[0].k;}
    var status=document.getElementById('mbStatus');if(status)status.textContent='Getting the full release record (labels and track listing)…';
    fetch('http://127.0.0.1:3031/api/musicbrainz/releases/'+encodeURIComponent(x.id),{headers:{'Accept':'application/json'}}).then(function(r){if(!r.ok)throw new Error('MusicBrainz returned '+r.status);return r.json();}).then(function(d){
      var artist=(d['artist-credit']||x['artist-credit']||[]).map(function(a){return a.name||a.artist&&a.artist.name||'';}).join('');
      var labels=(d['label-info']||[]).map(function(v){return v.label&&v.label.name||'';}).filter(Boolean);
      var tracks=[];(d.media||[]).forEach(function(m){(m.tracks||[]).forEach(function(t){tracks.push({title:t.title||(t.recording&&t.recording.title)||'Title unavailable',length:t.length||''});});});
      var group=d['release-group']||{}, credits=(d['artist-credit']||x['artist-credit']||[]).map(function(a){return {name:a.name||a.artist&&a.artist.name||'',id:a.artist&&a.artist.id||''};});
      var rec={id:d.id||x.id,title:d.title||x.title,artist:artist,artistCredits:credits,date:d.date||x.date||'',country:d.country||x.country||'',status:d.status||x.status||'',labels:labels,tracks:tracks,trackCount:(d.media||[]).reduce(function(n,m){return n+(+m['track-count']||m.tracks&&m.tracks.length||0);},0),releaseGroup:{id:group.id||'',title:group.title||'',type:group['primary-type']||'',releases:[]},url:'https://musicbrainz.org/release/'+(d.id||x.id),source:'MusicBrainz',importedAt:new Date().toISOString().slice(0,10)};
      var groupRequest=rec.releaseGroup.id?fetch('http://127.0.0.1:3031/api/musicbrainz/release-groups/'+encodeURIComponent(rec.releaseGroup.id),{headers:{'Accept':'application/json'}}).then(function(r){if(!r.ok)throw new Error('Release history lookup returned '+r.status);return r.json();}).then(function(g){rec.releaseGroup.releases=(g.releases||[]).map(function(v){return {id:v.id||'',title:v.title||'',date:v.date||'',country:v.country||'',status:v.status||''};});}).catch(function(err){rec.releaseGroup.historyUnavailable=true;rec.releaseGroup.historyError=err.message||'Unknown lookup error';}):Promise.resolve();
      groupRequest.then(function(){
        if(key&&BYKEY[key]){EXT_META[key]=rec;saveExternalMeta();toast('MusicBrainz release and album history imported');renderSheet(key);if(status)status.textContent='Imported. The overview now separates the curated album from this release edition and shows the release-group history when available.';}
        else{saveFile('musicbrainz-release-'+rec.id+'.json',JSON.stringify(rec,null,2));toast('No unique local album match; exported the reviewed metadata as JSON');if(status)status.textContent='Full release record retrieved and exported. No local album was changed.';}
      });
    }).catch(function(err){if(status)status.textContent='Could not retrieve the full release record. No album data was changed. Try again in a moment. ('+err.message+')';});
  }

  /* Source-backed artist relationships. Similarity is deliberately kept separate. */
  var ARTIST_PROFILES = window.MPG_ARTIST_PROFILES || [];
  var ALBUM_HISTORY = window.MPG_ALBUM_HISTORY || [];
  function artistProfileFor(name){return ARTIST_PROFILES.find(function(x){return x.artist===name;})||null;}
  function albumHistoryFor(r){return ALBUM_HISTORY.find(function(x){return x.title===r[0] && x.artist===r[1] && x.year===r[2];})||null;}
  var ARTIST_RELATIONSHIPS = (window.MPG_ARTIST_RELATIONSHIPS || []).filter(function(x){return x && x.from && x.to && x.type && x.sourceUrl;});
  var MUSIC_ENTITIES = window.MPG_MUSIC_HISTORY_ENTITIES || [];
  var MUSIC_ENTITY_EDGES = window.MPG_MUSIC_HISTORY_ENTITY_EDGES || [];
  var MUSIC_ENTITY_BY_ID = {}; MUSIC_ENTITIES.forEach(function(x){MUSIC_ENTITY_BY_ID[x.id]=x;});
  // Normalize sourced artist-to-ecosystem links into the same graph edge stream while
  // retaining entity metadata so they are never mistaken for artist-to-artist claims.
  MUSIC_ENTITY_EDGES.forEach(function(x){var e=MUSIC_ENTITY_BY_ID[x.entity];if(!e)return;ARTIST_RELATIONSHIPS.push({from:x.from,to:e.name,type:x.type,note:x.note,sourceName:x.sourceName,sourceUrl:x.sourceUrl,toEntity:true,entityId:e.id,entityType:e.type,entityUrl:e.url});});
  function relationshipHref(x, other){return x.type==='movement' && x.targetCode && STYLES[x.targetCode] ? styleHref(x.targetCode) : artistHref(other);}
  function artistRelationshipHtml(name){
    var rows=ARTIST_RELATIONSHIPS.filter(function(x){return !x.toEntity && (x.from===name || x.to===name);});
    if(!rows.length) return '';
    var groups={influence:[],collaboration:[],membership:[],side_project:[],movement:[]};
    rows.forEach(function(x){if(groups[x.type])groups[x.type].push(x);});
    var labels={influence:'Documented influence',collaboration:'Documented collaborations',membership:'Documented group membership',side_project:'Related projects',movement:'Movement connections'};
    return '<section class="page"><h3>Documented musical relationships</h3><p class="empty">Curated connections with a named source. Influence, collaboration and related projects are distinct relationship types; these are not algorithmic similarity claims.</p>'+Object.keys(groups).filter(function(k){return groups[k].length;}).map(function(k){return '<div style="margin-top:12px"><h4>'+labels[k]+'</h4><div class="chips">'+groups[k].map(function(x){var other=x.from===name?x.to:x.from,verb=k==='influence'?(x.from===name?'influenced':'was influenced by'):k==='movement'?'associated with movement':'connected with';return '<span class="chip sm">'+verb+' <a href="'+relationshipHref(x,other)+'">'+esc(other)+'</a></span>';}).join('')+'</div>'+groups[k].map(function(x){return '<p class="empty">'+esc(x.note)+' <a href="'+esc(x.sourceUrl)+'" target="_blank" rel="noopener">'+esc(x.sourceName)+' ↗</a></p>';}).join('')+'</div>';}).join('')+'</section>';
  }

  /* Shared artist/album knowledge views: every view points back to the same RECS/BYKEY records. */
  // Career across the collection: a data-derived timeline, not a full biography.
  function artistCareerTimelineHtml(albums){
    var years={}; albums.forEach(function(r){(years[r[2]]||(years[r[2]]=[])).push(r);});
    var keys=Object.keys(years).map(Number).sort(function(a,b){return a-b;});
    return '<section class="page" id="artist-timeline"><h3>Career timeline represented in this collection · career across the collection</h3><p class="empty">A collection-based chronology, not a complete biography. Years reflect the album records currently held by Music Discovery.</p>'+(keys.length?'<ol class="artist-timeline">'+keys.map(function(y){return '<li><b>'+y+'</b><div>'+years[y].map(function(r){return '<button class="slink" data-act="open" data-k="'+r.k+'">'+esc(r[0])+'</button> <small>'+esc(GENRES[r[4]])+(r.s.length?' · '+r.s.slice(0,2).map(function(c){return STYLES[c].n;}).join(', '):'')+'</small>';}).join('')+'</div></li>';}).join('')+'</ol>':'<p class="empty">No dated albums available.</p>')+'</section>';
  }
  function artistMusicalIdentityHtml(albums, genres, styles){
    var byEra={}; albums.forEach(function(r){var e=eraOf(r[2]);(byEra[e]||(byEra[e]=[])).push(r);});
    return '<section class="page" id="artist-identity"><h3>Musical identity &amp; evolution</h3><p class="empty">Genres and styles below are derived from the collection’s reviewed album classifications. They describe this collection’s coverage, not a definitive biography of the artist.</p><h4>Genres represented</h4><div class="chips">'+genres.map(function(g){return '<a class="chip sm" href="#/genre/'+g+'">'+esc(GENRES[g])+' <small>'+albums.filter(function(r){return r.genreTags.indexOf(g)>=0;}).length+' albums</small></a>';}).join('')+'</div><h4 style="margin-top:12px">Styles represented</h4><div class="chips">'+styles.map(function(x){return styleChip(x);}).join('')+'</div><h4 style="margin-top:12px">By period</h4><div class="chips">'+ERA_ORDER.filter(function(e){return byEra[e];}).map(function(e){return '<span class="chip sm">'+esc(ERA_SHORT[e])+' <small>'+byEra[e].length+' albums</small></span>';}).join('')+'</div></section>';
  }
  // Suggested starting album and alternative entry points come from the same canonical album records.
  function artistEssentialHtml(albums){
    if(!albums.length)return '';
    var canon=albums.filter(function(r){return r[7];}), start=(canon.length?canon:albums).slice().sort(function(a,b){return a[2]-b[2];})[0];
    var latest=albums.slice().sort(function(a,b){return b[2]-a[2];})[0], deep=albums.filter(function(r){return !r[7];}).sort(function(a,b){return a[2]-b[2];})[0];
    return '<section class="page" id="artist-essential"><h3>Essential listening &amp; starting points</h3><p class="empty">Suggested entry points selected from the albums represented in this collection, not an objective ranking of the complete discography.</p><div class="two"><div><h4>Start here</h4>'+recHtml(start,'Collection starting point',{ap:true})+'</div><div><h4>Explore a deeper cut</h4>'+ (deep?recHtml(deep,'Deep-cut entry point',{ap:true}):'<p class="empty">No deep cuts in this artist’s collection subset.</p>')+'</div></div><h4>Latest represented release</h4>'+recHtml(latest,'Latest album in this collection',{ap:true})+'</section>';
  }
  function artistPersonalHtml(albums, all){
    var heard=all.filter(function(r){return isH(r.k);}), rated=all.filter(function(r){return rOf(r.k)>0;}), loved=all.filter(function(r){return isL(r.k);});
    var first=logList().filter(function(x){return all.some(function(r){return r.k===x.k;});}).sort(function(a,b){return a.t-b.t;})[0];
    return '<section class="page" id="artist-personal"><h3>Your relationship with this artist · '+(PROFILE_ID==='dad'?'Dad':'You')+'</h3><div class="tiles">'+tile(heard.length+' / '+all.length,'Albums heard')+tile(loved.length,'Loved albums')+tile(rated.length,'Albums rated')+tile(rated.length?fmt1(rated.reduce(function(n,r){return n+rOf(r.k);},0)/rated.length)+'★':'—','Average rating')+'</div><p class="empty">'+(first?'First logged encounter in this collection: '+esc(fmtDate(first.t))+'. ':'')+'Progress is calculated from this profile’s existing Heard, Loved, rating and listening-log records. The other profile remains separate.</p></section>';
  }
  function artistBiographyHtml(name){
    var p=artistProfileFor(name); if(!p) return '<p class="empty">A sourced biography, origin and active years have not yet been verified for this artist. Album dates are not used to infer career dates.</p>';
    var bioParts=String(p.bio).split(/(?<=[.!?])\s+(?=[A-Z])/).reduce(function(out,sent){if(!out.length||out[out.length-1].split(/\s+/).length>=38)out.push(sent);else out[out.length-1]+=' '+sent;return out;},[]);return bioParts.map(function(part){return '<p>'+esc(part)+'</p>';}).join('')+'<div class="chips"><span class="chip sm">Origin · '+esc(p.origin)+'</span><span class="chip sm">Active · '+esc(p.activeYears)+'</span></div><p class="empty">Biography and career facts are sourced; collection timelines remain a separate view.</p><ul>'+p.sources.map(function(x){return '<li><a target="_blank" rel="noopener" href="'+esc(x.url)+'">'+esc(x.name)+' ↗</a></li>';}).join('')+'</ul>';
  }
  function artistResearchHtml(name){
    var p=artistProfileFor(name), r=p&&p.research; if(!r) return '';
    var sections=[['musicalDevelopment','Musical development'],['songwriting','Songwriting & vocal approach'],['production','Production & recording approach'],['influencesAndCollaborators','Influences & collaborators'],['careerTransitions','Important career transitions']];
    return '<section class="page" id="artist-research"><h3>Deeper artist research</h3><p class="empty">A focused guide to how the artist’s sound, writing, production and career changed. The linked profile sources are further-reading entry points; not every interpretive sentence has a separate footnote. Documented artist-to-artist relationship claims are separately sourced in the relationship network.</p>'+sections.map(function(x){return '<div class="research-block"><h4>'+esc(x[1])+'</h4><p>'+gl(r[x[0]]||'',3)+'</p></div>';}).join('')+'<p class="empty">'+esc(p.researchNote||'')+'</p><h4>Profile sources &amp; further reading</h4><ul>'+p.sources.map(function(x){return '<li><a target="_blank" rel="noopener" href="'+esc(x.url)+'">'+esc(x.name)+' ↗</a></li>';}).join('')+'</ul></section>';
  }
  function artistDossierHtml(name){
    var p=artistProfileFor(name), d=p&&p.dossier; if(!d) return '';
    var periods=d.careerPeriods||[], questions=d.listeningQuestions||[];
    return '<section class="page" id="artist-dossier"><h3>Comprehensive artist dossier</h3><p class="empty">An expanded guide to the artist’s musical identity, creative method and major career periods. Interpretive descriptions are editorial synthesis; linked sources provide biographical and historical grounding.</p><div class="research-block"><h4>Artistic identity &amp; historical significance</h4><p>'+gl(d.overview||'',3)+'</p></div><div class="research-block"><h4>Musical language &amp; performance</h4><p>'+gl(d.musicalLanguage||'',3)+'</p></div><div class="research-block"><h4>Creative method &amp; collaborators</h4><p>'+gl(d.creativeMethod||'',3)+'</p></div><h4>Career periods &amp; essential recordings</h4>'+periods.map(function(x){return '<div class="research-block"><h4>'+esc(x.period)+'</h4><p>'+gl(x.detail||'',3)+'</p><div class="chips">'+(x.recordings||[]).map(function(t){return '<span class="chip sm">'+esc(t)+'</span>';}).join('')+'</div></div>';}).join('')+(d.historicalContext?'<div class="research-block"><h4>Scenes, movements &amp; historical connections</h4><p>'+gl(d.historicalContext,3)+'</p></div>':'')+(d.listeningPathways&&d.listeningPathways.length?'<h4>Guided discography pathways</h4>'+d.listeningPathways.map(function(x){return '<div class="research-block"><h4>'+esc(x.title)+'</h4><p>'+gl(x.purpose||'',3)+'</p><ol class="tips">'+(x.sequence||[]).map(function(t){return '<li>'+esc(t)+'</li>';}).join('')+'</ol></div>';}).join(''):'')+'<h4>Active listening questions</h4><ul class="tips">'+questions.map(function(q){return '<li>'+esc(q)+'</li>';}).join('')+'</ul><h4>Research sources</h4><ul>'+(p.sources||[]).map(function(x){return '<li><a target="_blank" rel="noopener" href="'+esc(x.url)+'">'+esc(x.name)+' ↗</a></li>';}).join('')+'</ul></section>';
  }
  function artistMilestonesHtml(name){
    var p=artistProfileFor(name); if(!p||!p.milestones||!p.milestones.length) return '';
    return '<section class="page" id="artist-milestones"><h3>Career milestones</h3><p class="empty">Selected sourced milestones, not an exhaustive biography.</p><ol class="artist-timeline">'+p.milestones.map(function(m){return '<li><b>'+m.year+'</b><div>'+esc(m.event)+'</div></li>';}).join('')+'</ol></section>';
  }
  function artistSoundFingerprintHtml(albums){
    var genres={},styles={},notes=[];
    albums.forEach(function(r){(r.genreTags||[r[4]]).forEach(function(g){genres[g]=(genres[g]||0)+1;});(r.s||[]).forEach(function(c){styles[c]=(styles[c]||0)+1;});if(r[5]&&notes.length<5&&!notes.some(function(x){return x.text===r[5];}))notes.push({title:r[0],text:r[5]});});
    var topG=Object.keys(genres).sort(function(a,b){return genres[b]-genres[a];}).slice(0,4),topS=Object.keys(styles).sort(function(a,b){return styles[b]-styles[a];}).slice(0,6);
    return '<section class="page" id="artist-sound"><h3>Signature sound &amp; listening guide</h3><p class="empty">This fingerprint is calculated from the albums represented in Music Discovery. It is a guide to this collection’s coverage, not a definitive description of the artist’s entire output.</p><h4>Most represented genres</h4><div class="chips">'+topG.map(function(g){return '<a class="chip sm" href="#/genre/'+g+'">'+esc(GENRES[g])+' <small>'+genres[g]+'</small></a>';}).join('')+'</div><h4>Recurring styles</h4><div class="chips">'+topS.map(function(c){return styleChip(c)+' <small>'+styles[c]+'</small>';}).join('')+'</div>'+(notes.length?'<h4>Sound notes from representative albums</h4><ul class="tips">'+notes.map(function(x){return '<li><b>'+esc(x.title)+':</b> '+esc(x.text)+'</li>';}).join('')+'</ul>':'')+'</section>';
  }
  function artistDevelopmentHtml(name, albums){
    var periods={}; albums.slice().sort(function(a,b){return a[2]-b[2];}).forEach(function(r){var era=eraOf(r[2]);(periods[era]||(periods[era]=[])).push(r);});
    var keys=ERA_ORDER.filter(function(e){return periods[e]&&periods[e].length;});
    var researched=ALBUM_HISTORY.filter(function(h){return h.artist===name;}).sort(function(a,b){return a.year-b.year;});
    var researchedHtml=researched.length?'<h4 style="margin-top:18px">Album-by-album historical notes</h4><p class="empty">These entries are drawn from the project’s separately researched album histories. They provide sourced snapshots of specific releases represented in the Canon; gaps do not imply that an album or career period was unimportant.</p>'+researched.map(function(h){var r=albums.find(function(a){return a[0]===h.title&&a[1]===h.artist&&a[2]===h.year;});return '<div class="research-block"><h4>'+(r?'<button class="slink" data-act="open" data-k="'+r.k+'">'+esc(h.title)+'</button>':' '+esc(h.title))+' · '+h.year+'</h4><p>'+esc(h.context)+'</p><p><b>Legacy:</b> '+esc(h.legacy)+'</p><div class="chips">'+(h.sources||[]).map(function(z){return '<a class="chip sm" target="_blank" rel="noopener" href="'+esc(z.url)+'">'+esc(z.name)+' ↗</a>';}).join('')+'</div></div>';}).join(''):'<p class="empty">No album-specific history entries are currently linked to this exact artist credit. The collection chronology above remains available; no album-level historical claims are inferred from dates or genre tags.</p>';
    return '<section class="page" id="artist-development"><h3>Artistic development across the collection</h3><p class="empty">A listening-oriented view built from the albums and classifications represented here. It highlights documented changes in the collection rather than claiming to cover the artist’s complete career.</p>'+(keys.length?keys.map(function(e){var rs=periods[e], gs={}, ss={};rs.forEach(function(r){(r.genreTags||[r[4]]).forEach(function(g){gs[g]=1;});(r.s||[]).forEach(function(c){ss[c]=1;});});return '<div style="margin-top:12px"><h4>'+esc(ERA_SHORT[e])+' · '+rs.length+' represented '+(rs.length===1?'album':'albums')+'</h4><div class="chips">'+Object.keys(gs).map(function(g){return '<a class="chip sm" href="#/genre/'+g+'">'+esc(GENRES[g])+'</a>';}).join('')+Object.keys(ss).map(styleChip).join('')+'</div><div class="chips">'+rs.map(function(r){return '<button class="slink" data-act="open" data-k="'+r.k+'">'+esc(r[0])+' <small>'+r[2]+'</small></button>';}).join('')+'</div></div>';}).join(''):'<p class="empty">No dated albums are represented.</p>')+researchedHtml+'</section>';
  }
  function artistEcosystemHtml(name){
    var rows=MUSIC_ENTITY_EDGES.filter(function(x){return x.from===name;}); if(!rows.length)return '';
    var labels={label:'Record labels',producer:'Producers & production teams',studio:'Studios',scene:'Scenes & communities',collective:'Collectives',collaboration:'Studio collaborations'};
    var groups={}; rows.forEach(function(x){var e=MUSIC_ENTITY_BY_ID[x.entity];if(!e)return;(groups[x.type]||(groups[x.type]=[])).push({edge:x,entity:e});});
    return '<section class="page" id="artist-ecosystem"><h3>Labels, producers &amp; musical ecosystems</h3><p class="empty">These are individually sourced links to the organizations, people and scenes involved in the artist’s recorded work or historical setting. They are not inferred from genre similarity.</p>'+Object.keys(groups).map(function(k){return '<h4>'+esc(labels[k]||k)+'</h4>'+groups[k].map(function(z){return '<div class="research-block"><b><a target="_blank" rel="noopener" href="'+esc(z.entity.url)+'">'+esc(z.entity.name)+' ↗</a></b><p>'+esc(z.entity.description)+'</p><p class="empty">'+esc(z.edge.note)+' <a target="_blank" rel="noopener" href="'+esc(z.edge.sourceUrl)+'">'+esc(z.edge.sourceName)+' ↗</a></p></div>';}).join('');}).join('')+'</section>';
  }
  function genreEcosystemHtml(g){
    var names=arr(GDATA[g]&&GDATA[g].artists),rows=MUSIC_ENTITY_EDGES.filter(function(x){return names.indexOf(x.from)>=0;});
    var seen={}; rows=rows.filter(function(x){var k=x.entity+'|'+x.type;if(seen[k])return false;seen[k]=1;return true;});
    if(!rows.length)return '<p class="empty">No label, producer or scene links have been individually sourced for this genre’s current key-artist list yet.</p>';
    return '<div class="chips">'+rows.map(function(x){var e=MUSIC_ENTITY_BY_ID[x.entity];return e?'<a class="chip sm" target="_blank" rel="noopener" href="'+esc(e.url)+'">'+esc(e.name)+' <small>'+esc(e.type)+'</small> ↗</a>':'';}).join('')+'</div><ul class="tips">'+rows.slice(0,12).map(function(x){var e=MUSIC_ENTITY_BY_ID[x.entity];return e?'<li><b>'+esc(x.from)+' → '+esc(e.name)+'</b> · '+esc(x.note)+' <a target="_blank" rel="noopener" href="'+esc(x.sourceUrl)+'">Source ↗</a></li>':'';}).join('')+'</ul>';
  }
  function artistHistoricalHtml(name){
    var rows=ARTIST_RELATIONSHIPS.filter(function(x){return x.from===name||x.to===name;});
    var movements=rows.filter(function(x){return x.type==='movement';});
    var types={influence:'Influence',collaboration:'Collaboration',membership:'Group membership',side_project:'Related project',movement:'Movement',label:'Record labels',producer:'Producers',studio:'Studios',scene:'Scenes'};
    return '<section class="page" id="artist-history"><h3>Historical significance &amp; musical legacy</h3><p>This section summarizes documented connections rather than making unsourced claims about an artist’s importance. Connections below are individually sourced and distinguish influence, collaboration, membership, side projects and movement associations. They are not inferred from shared genre tags.</p>'+(movements.length?'<h4>Movement associations</h4><ul>'+movements.map(function(x){return '<li>'+esc(x.note)+' <a target="_blank" rel="noopener" href="'+esc(x.sourceUrl)+'">'+esc(x.sourceName)+' ↗</a></li>';}).join('')+'</ul>':'<p class="empty">No specific movement association has been documented for this artist in the current relationship dataset yet.</p>')+'<div class="tiles">'+Object.keys(types).map(function(k){return tile(rows.filter(function(x){return x.type===k;}).length,types[k]);}).join('')+'</div><p><a href="#/connections/rock/'+encodeURIComponent(name)+'">Explore the wider musical network ↗</a></p></section>';
  }
  function connectedArtistHistoryHtml(names, heading, limit){
    var pool={};(names||[]).forEach(function(n){pool[n]=1;});
    var rows=ARTIST_RELATIONSHIPS.filter(function(x){return pool[x.from]||pool[x.to];}).slice(0,limit||12);
    if(!rows.length)return '<p class="empty">No source-backed artist relationship edges are currently attached to this set of artists. The page’s genre, style and artist links remain useful discovery routes.</p>';
    return '<ul class="tips">'+rows.map(function(x){var left=ARTISTS[x.from]?'<a href="'+artistHref(x.from)+'">'+esc(x.from)+'</a>':esc(x.from),right=x.toEntity?'<a target="_blank" rel="noopener" href="'+esc(x.entityUrl)+'">'+esc(x.to)+'</a>':(ARTISTS[x.to]?'<a href="'+artistHref(x.to)+'">'+esc(x.to)+'</a>':esc(x.to));return '<li>'+left+' · '+esc(x.type.replace(/_/g,' '))+' · '+right+' — '+esc(x.note)+' <a target="_blank" rel="noopener" href="'+esc(x.sourceUrl)+'">Source ↗</a></li>';}).join('')+'</ul>';
  }
  function genreConnectionsHtml(g){
    var G=GDATA[g]||{}, names=arr(G.artists), styles=Object.keys(G.styles||{}), edges=ARTIST_RELATIONSHIPS.filter(function(x){return names.indexOf(x.from)>=0||names.indexOf(x.to)>=0;});
    var connected=[];edges.forEach(function(x){[x.from,x.to].forEach(function(n){if(names.indexOf(n)<0&&ARTISTS[n]&&connected.indexOf(n)<0)connected.push(n);});});
    return '<section class="page" id="genre-connections"><h3>People, scenes &amp; historical connections</h3><p class="empty">Artist-to-artist links in this section are source-backed records. Genre and style membership describes the taxonomy and collection; it is not itself proof of influence.</p><h4>Artists connected to this scene</h4><div class="chips">'+names.map(chipLinkArtist).join('')+'</div>'+(connected.length?'<h4>Related artists through documented links</h4><div class="chips">'+connected.slice(0,18).map(chipLinkArtist).join('')+'</div>':'')+'<h4>Verified relationship evidence</h4>'+connectedArtistHistoryHtml(names,'',14)+'<h4>Labels, producers &amp; scenes</h4>'+genreEcosystemHtml(g)+'<h4>Style pathways</h4><div class="chips">'+styles.map(function(c){return styleChip(c);}).join('')+'</div></section>';
  }
  function styleComparisonHtml(c,g){
    var y=DEEP.s&&DEEP.s[c]||{}, peers=arr(y.comparisons).filter(function(x){return x&&STYLES[x.code];});
    if(!peers.length)return '';
    return '<section class="page" id="style-comparison"><h3>Distinguishing nearby styles</h3><p class="empty">These are explicit comparison prompts based on the project’s style descriptions, representative artists and editorial lineage map. They help identify differences without pretending that genre boundaries are absolute.</p>'+peers.map(function(x){var st=STYLES[x.code];return '<div class="research-block"><h4><a href="'+styleHref(x.code)+'">'+esc(st.n)+' ↗</a></h4><p class="empty">'+esc(x.relation)+'</p><p>'+esc(x.contrast)+'</p><p><b>Try this comparison:</b> '+esc(x.prompt)+'</p></div>';}).join('')+'</section>';
  }
  function styleConnectionsHtml(c, g){
    var y=DEEP.s&&DEEP.s[c]||{}, names=(STYLES[c]&&STYLES[c].a)||[], from=arr(y.from),to=arr(y.to);
    return '<section class="page" id="style-connections"><h3>Artists &amp; style relationships</h3><p class="empty">Representative artists are entry points, not an exhaustive membership list. The lineage links below reflect the style taxonomy’s editorial map rather than a claim that every artist fits neatly into one category.</p><h4>Representative artists</h4><div class="chips">'+names.map(chipLinkArtist).join('')+'</div><h4>Documented artist relationships around these artists</h4>'+connectedArtistHistoryHtml(names,'',10)+(from.length?'<h4>Related roots</h4><div class="chips">'+from.map(styleChip).join('')+'</div>':'')+(to.length?'<h4>Related developments</h4><div class="chips">'+to.map(styleChip).join('')+'</div>':'')+'<p><a href="#/genre/'+g+'">Explore the wider '+esc(GENRES[g])+' history ↗</a></p></section>';
  }

  /* Artist */
  function renderArtist(){
    var el = document.getElementById("v-artist"), a = cur.a, main = (ARTISTS[a]||[]).slice().sort(function(x,y){ return x[2]-y[2]; });
    var also = []; (ALSO[a]||[]).forEach(function(n){ also = also.concat(ARTISTS[n]); });
    var parts = Object.keys(ARTISTS).filter(function(x){ return x!==a && (ALSO[x]||[]).indexOf(a)>=0; });
    if(!main.length && !also.length){ el.innerHTML = '<section class="page"><p class="eyebrow">Artist</p><h2>'+esc(a)+'</h2><p class="empty">This artist has no albums in the current collection. You can still explore documented relationships below, including historical ecosystem links.</p><a href="#/search/'+encodeURIComponent(a)+'">Search for related albums</a></section>'+artistRelationshipHtml(a)+artistEcosystemHtml(a); return; }
    var all = main.concat(also), hn = all.filter(function(r){ return isH(r.k); }).length;
    var rated = all.filter(function(r){ return rOf(r.k); }), avg = rated.length ? rated.reduce(function(s,r){ return s+rOf(r.k); },0)/rated.length : 0;
    var artistAlbums=main.length?main:also, genreCounts={}; artistAlbums.forEach(function(r){ r.genreTags.forEach(function(g){ genreCounts[g]=(genreCounts[g]||0)+1; }); }); var gs=topOf(genreCounts,6), ss=topOf(countBy(artistAlbums,function(r){ return r.s; }),5);
    var simA = {}, seen = {}; all.forEach(function(r){ seen[r[1]] = 1; });
    all.slice(0,8).forEach(function(r){ related(r, 8).forEach(function(x,i){ if(!seen[x[1]]) simA[x[1]] = (simA[x[1]]||0)+(8-i); }); });
    var sims = topOf(simA, 8);
    var ys = all.map(function(r){ return r[2]; });
    var decadeCounts=countBy(artistAlbums,function(r){return eraOf(r[2]);});
    var decadeKeys=ERA_ORDER.filter(function(e){return decadeCounts[e];});
    var startCandidates=artistAlbums.filter(function(r){return r[7];}).sort(function(x,y){return (rOf(y.k)||0)-(rOf(x.k)||0)||x[2]-y[2];});
    var startAlbum=startCandidates[0]||artistAlbums.slice().sort(function(x,y){return x[2]-y[2];})[0];
    var nav='<nav class="chips artist-jump" aria-label="Artist profile sections"><a class="chip sm" href="#artist-overview">Overview</a><a class="chip sm" href="#artist-identity">Musical identity</a><a class="chip sm" href="#artist-research">Deeper research</a><a class="chip sm" href="#artist-sound">Sound guide</a><a class="chip sm" href="#artist-development">Artistic development</a><a class="chip sm" href="#artist-milestones">Career milestones</a><a class="chip sm" href="#artist-timeline">Collection timeline</a><a class="chip sm" href="#artist-discography">Discography</a><a class="chip sm" href="#artist-essential">Start listening</a><a class="chip sm" href="#artist-history">History</a><a class="chip sm" href="#artist-ecosystem">Labels &amp; scenes</a><a class="chip sm" href="#artist-personal">Your record</a></nav>';
    var overview='<section class="page" id="artist-overview"><p class="eyebrow">Artist profile · collection overview</p><h2>'+esc(a)+'</h2><p class="tagline">'+plural(main.length,"primary album")+(also.length ? ' · '+also.length+' shared-credit album'+(also.length===1?'':'s') : '')+' represented in Music Discovery · '+Math.min.apply(null,ys)+'–'+Math.max.apply(null,ys)+'</p>'+artistBiographyHtml(a)+'<p class="empty">Collection discography and milestones are separate from sourced biography details.</p>'+ '<div class="chips" style="margin-top:10px">'+gs.map(function(g){return '<a class="chip sm" href="#/genre/'+g+'">'+esc(GENRES[g])+'</a>';}).join('')+ss.map(function(c){return styleChip(c);}).join('')+'</div><div class="tiles" style="margin-top:10px">'+tile(main.length,'Albums credited directly')+tile(also.length,'Shared-credit albums')+tile(parts.length,'Linked artist credits')+tile(sims.length,'Collection-similar artists')+'</div><div class="btnrow">'+(ARTIST_RELATIONSHIPS.some(function(x){return x.from===a||x.to===a;})?'<a class="go sm" href="#/connections/rock/'+encodeURIComponent(a)+'">Explore this artist’s network ↗</a>':'')+'<a class="ghost sm" target="_blank" rel="noopener" href="https://music.apple.com/us/search?term='+encodeURIComponent(a)+'">Apple Music ↗</a></div></section>';
    var discography='<section class="page" id="artist-discography"><div class="split"><h3>Discography in this collection</h3><span class="empty" style="margin:0">'+main.length+' primary · '+also.length+' shared-credit</span></div><p class="empty">This is the collection’s coverage, not a claim to be the artist’s complete discography. Album records open their detailed album profiles.</p>'+(main.length?rowsHtml(main):'<p class="empty">No primary albums in the collection.</p>')+(also.length?'<details style="margin-top:12px"><summary style="cursor:pointer;font-weight:600">Shared-credit appearances ('+also.length+')</summary>'+rowsHtml(also)+'</details>':'')+'</section>';
    el.innerHTML=overview+nav+artistDossierHtml(a)+artistResearchHtml(a)+artistMilestonesHtml(a)+artistMusicalIdentityHtml(artistAlbums,gs,ss)+artistSoundFingerprintHtml(artistAlbums)+artistDevelopmentHtml(a,artistAlbums)+artistCareerTimelineHtml(artistAlbums)+artistEssentialHtml(artistAlbums)+artistHistoricalHtml(a)+artistRelationshipHtml(a)+artistEcosystemHtml(a)+artistPersonalHtml(artistAlbums,all)+ktBlock(main.concat(also),{max:6})+discography+
      (parts.length?'<section class="page"><h3>Connected artist credits</h3><p class="empty">These are shared credit-name relationships, not necessarily formal collaborations or verified personal relationships.</p><div class="chips">'+parts.map(chipLinkArtist).join('')+'</div></section>':'')+
      (sims.length?'<section class="page"><h3>Similar artists</h3><p class="empty">Similarity is calculated from shared collection tags and related albums, not verified influence or collaboration credits.</p><div class="chips">'+sims.map(chipLinkArtist).join('')+'</div></section>':'');
  }

  /* ---------- profile backup and restoration ---------- */
  function profilePrefix(){ return PROFILE_ID === "you" ? "mpg-" : "mpg-dad-"; }
  function setProfileValue(k,v){ try{ localStorage.setItem(profileStorageKey(k),v); return localStorage.getItem(profileStorageKey(k))===String(v); }catch(e){ return false; } }
  function profileData(){
    var prefix=profilePrefix(), data={};
    try{ for(var i=0;i<localStorage.length;i++){ var k=localStorage.key(i); if(k && k.indexOf(prefix)===0 && k!=="mpg-active-profile" && !(PROFILE_ID==="you" && k.indexOf("mpg-dad-")===0)) data[k.slice(prefix.length)]=load(k.slice(prefix.length)); } }catch(e){}
    return data;
  }
  function makeBackup(){ return {app:"Music Discovery",format:1,profile:PROFILE_ID,exportedAt:new Date().toISOString(),data:profileData()}; }
  function downloadBackup(){
    var blob=new Blob([JSON.stringify(makeBackup(),null,2)],{type:"application/json"}), url=URL.createObjectURL(blob), a=document.createElement("a");
    a.href=url; a.download="music-discovery-"+PROFILE_ID+"-backup-"+new Date().toISOString().slice(0,10)+".json"; document.body.appendChild(a); a.click(); a.remove(); setTimeout(function(){URL.revokeObjectURL(url);},1000); toast("Profile backup downloaded");
  }
  function restoreBackup(file){
    if(!file) return; var reader=new FileReader();
    reader.onload=function(){ try{
      var obj=JSON.parse(reader.result); if(!obj || obj.app!=="Music Discovery" || obj.format!==1 || !obj.data || typeof obj.data!=="object" || Array.isArray(obj.data)) throw new Error("This is not a supported Music Discovery backup.");
      var keys=Object.keys(obj.data); if(keys.length>5000 || keys.some(function(k){return !/^[a-zA-Z0-9_-]{1,100}$/.test(k) || k==="active-profile" || (PROFILE_ID==="you" && k.indexOf("dad-")===0) || typeof obj.data[k]!=="string";})) throw new Error("The backup contains invalid profile data.");
      if(reader.result.length>5*1024*1024) throw new Error("This backup is larger than the 5 MB safety limit.");
      if(!confirm("Restore "+keys.length+" saved items into the "+(PROFILE_ID==="dad"?"Dad":"You")+" profile? Existing values with the same keys will be replaced. Export a backup of the current profile first.")) return;
      var old={},written=[];
      keys.forEach(function(k){old[k]=load(k);});
      try{keys.forEach(function(k){if(!setProfileValue(k,obj.data[k]))throw new Error("The browser could not save all restored data.");written.push(k);});}
      catch(writeErr){keys.forEach(function(k){try{if(old[k]===null)localStorage.removeItem(profileStorageKey(k));else localStorage.setItem(profileStorageKey(k),old[k]);}catch(rollbackErr){}});throw writeErr;}
      toast("Profile restored and verified. Reloading…"); setTimeout(function(){location.reload();},700);
    }catch(e){toast(e.message||"Could not read that backup");} };
    reader.readAsText(file);
  }
  function renderProfile(){
    var el=document.getElementById("v-profile"), data=profileData(), count=Object.keys(data).length, bytes=JSON.stringify(data).length;
    el.innerHTML='<section class="page"><p class="eyebrow">Profile management</p><h2>Back up your listening history</h2><p class="tagline">Your '+(PROFILE_ID==="dad"?"Dad":"You")+' profile is stored locally in this browser. Export a backup before changing devices or restoring older data.</p><div class="tiles">'+tile(count,"Saved items")+tile((bytes/1024).toFixed(1)+" KB","Approx. backup size")+tile(PROFILE_ID==="dad"?"Dad":"You","Active profile")+'</div><div class="btnrow" style="margin-top:16px"><button class="go" data-act="profile-export">Export profile backup (.json)</button><label class="ghost sm" for="profileImportFile" style="cursor:pointer">Restore from backup</label><input id="profileImportFile" type="file" accept="application/json,.json" hidden></div><p class="empty" style="margin-top:12px">Restoration merges saved keys into the currently selected profile. It does not overwrite the other profile. The app verifies writes and attempts to roll back a partial restore if the browser refuses a write.</p><div class="panel" style="margin-top:14px"><h3>Local saving status</h3><p id="storageHealthText" class="empty">Checking whether this browser can save data…</p><button class="ghost sm" type="button" data-act="storage-test">Test local saving now</button></div></section><section class="page"><h3>Profile separation</h3><p>You and Dad have separate local storage namespaces. Choose the active profile from the selector at the top of the app. Backups contain only the currently active profile.</p><p class="empty">Changes are saved automatically in this browser as you make them. They should survive refreshes and closing the browser, but they are not synced to another device. Browser privacy settings, clearing site data, private browsing, or opening a different browser/profile can remove or isolate this data. Export backups regularly.</p></section>';
    document.getElementById("profileImportFile").addEventListener("change",function(){restoreBackup(this.files&&this.files[0]);this.value="";});
    var h=checkStorage(), ht=document.getElementById("storageHealthText"); if(ht) ht.textContent=h.message;
  }
  /* ---------- musical connections explorer ---------- */
  function renderConnections(g, focus, relType, depth){
    var el=document.getElementById("v-connections"); if(!GENRES[g]) g=GORDER[0];
    focus=focus||""; relType=relType||"all"; depth=depth||"1";
    if(focus && !ARTIST_RELATIONSHIPS.some(function(x){return x.from===focus||(!x.toEntity&&x.to===focus);})) focus="";
    var genreAlbums=RECS.filter(function(r){return (r.genreTags||[r[4]]).indexOf(g)>=0;}), genreArtists=Object.keys(countBy(genreAlbums,function(r){return r[1];}));
    var allRel=ARTIST_RELATIONSHIPS.filter(function(x){return relType==="all"||x.type===relType;});
    var center=focus||genreArtists[0]||"Brian Eno";
    var direct=allRel.filter(function(x){return x.from===center||x.to===center;});
    var firstNames={}; direct.forEach(function(x){firstNames[x.from===center?x.to:x.from]=1;});
    var second=depth==="2"?allRel.filter(function(x){return firstNames[x.from]||firstNames[x.to];}):[];
    var edgeMap={},edges=[]; direct.concat(second).forEach(function(x){var id=x.from+"|"+x.to+"|"+x.type;if(!edgeMap[id]){edgeMap[id]=1;edges.push(x);}});
    var nodeMap={},nodes=[];
    function addNode(id,type,label,href){if(!nodeMap[id]){nodeMap[id]=1;nodes.push({id:id,type:type,label:label,href:href});}}
    addNode(center,"artist",center,artistHref(center));
    edges.forEach(function(x){addNode(x.from,"artist",x.from,artistHref(x.from));if(x.toEntity)addNode(x.to,"entity",x.to,x.entityUrl);else if(x.type==="movement"&&x.targetCode&&STYLES[x.targetCode])addNode(x.to,"movement",x.to,styleHref(x.targetCode));else addNode(x.to,"artist",x.to,artistHref(x.to));});
    // Attach collection albums, genres and styles to the focal artist where they exist.
    var focalAlbums=ARTISTS[center]||[]; focalAlbums.slice(0,7).forEach(function(r){addNode("album:"+r.k,"album",r[0],"#/search/"+encodeURIComponent(r[0]));});
    var fGenres={};focalAlbums.forEach(function(r){(r.genreTags||[r[4]]).forEach(function(x){fGenres[x]=1;});});
    Object.keys(fGenres).slice(0,4).forEach(function(x){addNode("genre:"+x,"genre",GENRES[x],"#/genre/"+x);});
    var fStyles={};focalAlbums.forEach(function(r){r.s.forEach(function(x){fStyles[x]=1;});});
    Object.keys(fStyles).slice(0,6).forEach(function(x){addNode("style:"+x,"style",STYLES[x].n,styleHref(x));});
    var positions={},cx=450,cy=300;positions[center]={x:cx,y:cy};
    var ring=nodes.filter(function(n){return n.id!==center;});
    ring.forEach(function(n,i){var a=2*Math.PI*i/Math.max(1,ring.length)-Math.PI/2;positions[n.id]={x:cx+Math.cos(a)*Math.min(330,120+ring.length*5),y:cy+Math.sin(a)*Math.min(235,95+ring.length*3)};});
    var svg='<svg viewBox="0 0 900 600" role="img" aria-label="Focused multi-hop music connections around '+esc(center)+'" style="width:100%;height:auto;min-width:620px;max-height:650px">';
    // Historical links are drawn first so they remain behind every label and node.
    var edgeStyles={influence:{color:'var(--accent)',dash:'',width:2.8},collaboration:{color:'var(--muted)',dash:'',width:2.5},membership:{color:'var(--ink)',dash:'7 4',width:2.4},side_project:{color:'var(--accent)',dash:'3 4',width:2.4},movement:{color:'var(--muted)',dash:'10 4 2 4',width:2.6},label:{color:'var(--accent)',dash:'2 5',width:2.4},producer:{color:'var(--ink)',dash:'',width:2.4},studio:{color:'var(--muted)',dash:'5 3',width:2.4},scene:{color:'var(--accent)',dash:'10 3',width:2.4}};
    edges.forEach(function(x){var a=positions[x.from],b=positions[x.to],st=edgeStyles[x.type]||edgeStyles.collaboration;if(!a||!b)return;svg+='<line x1="'+a.x+'" y1="'+a.y+'" x2="'+b.x+'" y2="'+b.y+'" stroke="'+st.color+'" opacity=".9" stroke-width="'+st.width+'"'+(st.dash?' stroke-dasharray="'+st.dash+'"':'')+' stroke-linecap="round" vector-effect="non-scaling-stroke"/>';});
    // Collection nodes are intentionally connected to the focal artist with quiet dotted spokes.
    ring.filter(function(n){return n.type==='album'||n.type==='genre'||n.type==='style';}).forEach(function(n){var a=positions[center],b=positions[n.id];if(!a||!b)return;svg+='<line x1="'+a.x+'" y1="'+a.y+'" x2="'+b.x+'" y2="'+b.y+'" stroke="var(--line)" opacity="1" stroke-width="2" stroke-dasharray="3 6" stroke-linecap="round" vector-effect="non-scaling-stroke"/>';});
    nodes.forEach(function(n){var q=positions[n.id],r=n.id===center?48:n.type==="album"?25:n.type==="artist"?33:27;var isCenter=n.id===center;var nodeFill=isCenter?'var(--accent)':'var(--surface)';var textFill=isCenter?'var(--accent-ink)':'var(--ink)';var label=n.label.length>16?n.label.slice(0,14)+'…':n.label;svg+='<a href="'+n.href+'"'+(n.type==='entity'?' target="_blank" rel="noopener"':'')+' aria-label="Open '+esc(n.label)+'"><circle cx="'+q.x+'" cy="'+q.y+'" r="'+r+'" fill="'+nodeFill+'" fill-opacity="1" stroke="var(--line)" stroke-width="2.2"/><text x="'+q.x+'" y="'+(q.y+4)+'" text-anchor="middle" font-size="'+(isCenter?12:9)+'" font-weight="650" fill="'+textFill+'" style="pointer-events:none">'+esc(label)+'</text></a>';});svg+='</svg>';
    var typeOptions=["all","influence","collaboration","membership","side_project","movement","label","producer","studio","scene"].map(function(t){return '<option value="'+t+'"'+(t===relType?' selected':'')+'>'+({all:"All documented links",influence:"Influence",collaboration:"Collaboration",membership:"Membership",side_project:"Related projects",movement:"Movement",label:"Record label",producer:"Producer",studio:"Studio",scene:"Scene"}[t])+'</option>';}).join('');
    var artistOptions=Array.from(new Set(genreArtists.concat(ARTIST_RELATIONSHIPS.reduce(function(a,x){if(!x.toEntity)a.push(x.to);a.push(x.from);return a;},[])))).sort().map(function(a){return '<option value="'+esc(a)+'"'+(a===focus?' selected':'')+'>'+esc(a)+'</option>';}).join('');
    var lineage=Object.keys(STYLES).filter(function(c){return STYLES[c].g===g;}).map(function(c){var d=DEEP.s[c]||{},from=arr(d.from).filter(function(x){return STYLES[x]&&x!==c;}),to=arr(d.to).filter(function(x){return STYLES[x]&&x!==c;});if(!from.length&&!to.length)return '';return '<div class="panel" style="margin-top:8px"><b>'+esc(STYLES[c].n)+'</b>'+(from.length?'<p class="empty">Grew out of: '+from.map(styleChip).join(' ')+'</p>':'')+(to.length?'<p class="empty">Led to: '+to.map(styleChip).join(' ')+'</p>':'')+'</div>';}).filter(Boolean).slice(0,10).join('');
    var edgeList=edges.filter(function(x){return x.from!==center||x.to!==center;}).map(function(x){var target=x.toEntity?'<a target="_blank" rel="noopener" href="'+esc(x.entityUrl)+'">'+esc(x.to)+'</a>':'<a href="'+(x.type==='movement'&&x.targetCode?styleHref(x.targetCode):artistHref(x.to))+'">'+esc(x.to)+'</a>';return '<div class="panel" style="margin-top:7px"><a href="'+artistHref(x.from)+'">'+esc(x.from)+'</a> · '+esc(x.type.replace('_',' '))+' · '+target+'<p class="empty">'+esc(x.note)+' <a href="'+esc(x.sourceUrl)+'" target="_blank" rel="noopener">'+esc(x.sourceName)+' ↗</a></p></div>';}).join('');
    var networkNames=Array.from(new Set(edges.reduce(function(a,x){if(x.from!==center&&ARTISTS[x.from])a.push(x.from);if(x.to!==center&&!x.toEntity&&x.type!=='movement'&&ARTISTS[x.to])a.push(x.to);return a;},[])));
    var timeline=networkNames.map(function(n){var rows=ARTISTS[n]||[],years=rows.map(function(r){return Number(r[2]);}).filter(function(y){return y>0;});return {name:n,year:years.length?Math.min.apply(null,years):null,count:rows.length};}).sort(function(a,b){if(a.year===null&&b.year!==null)return 1;if(b.year===null&&a.year!==null)return -1;return (a.year||0)-(b.year||0)||a.name.localeCompare(b.name);});
    var timelineHtml='<section class="page"><h3>Explore the network chronologically</h3><p class="empty">Connected artists are ordered by the earliest album year represented for them in this collection. This is a collection-based listening route, not a claim about when an artist formed or began their career.</p><div class="chips">'+timeline.map(function(x){return '<a class="chip sm" href="'+artistHref(x.name)+'">'+esc(x.name)+' <small>'+(x.year?x.year+' · '+x.count+' collection albums':'not represented in collection')+'</small></a>';}).join('')+'</div></section>';
    el.innerHTML='<section class="page"><p class="eyebrow">Focused, multi-hop exploration</p><h2>Musical Connections Map</h2><p class="tagline">Start with an artist, then follow documented influence, collaboration, membership, related projects, labels, producers and scene connections. Collection albums, genres and styles are attached separately; similarity is not presented as a historical fact.</p><div class="row"><label>Starting genre <select id="mapGenre">'+GORDER.map(function(x){return '<option value="'+x+'"'+(x===g?' selected':'')+'>'+esc(GENRES[x])+'</option>';}).join('')+'</select></label><label>Starting artist <select id="mapArtist"><option value="">Choose from genre</option>'+artistOptions+'</select></label><label>Relationship <select id="mapRel">'+typeOptions+'</select></label><label>Depth <select id="mapDepth"><option value="1"'+(depth==='1'?' selected':'')+'>1 hop</option><option value="2"'+(depth==='2'?' selected':'')+'>2 hops</option></select></label></div><div style="overflow:auto;margin-top:12px">'+svg+'</div><div class="chips" aria-label="Map connection legend" style="margin-top:8px"><span class="chip sm">━ Influence</span><span class="chip sm">━ Collaboration</span><span class="chip sm">┄ Membership</span><span class="chip sm">┄ Side project / movement</span><span class="chip sm">┈ Labels / producers / scenes</span><span class="chip sm">┈ Collection context</span></div><p class="empty">'+nodes.length+' nodes · '+edges.length+' sourced relationship edges · centered on '+esc(center)+'. Click a node to open its page. Two-hop view can be denser.</p></section><section class="page"><h3>Documented relationships</h3>'+ (edgeList||'<p class="empty">No sourced relationship edges match this artist and filter yet.</p>')+'</section>'+timelineHtml+'<section class="page"><h3>Genre and style context</h3><p class="empty">These taxonomy links describe how the collection classifies the music; they are not proof of direct artist influence.</p>'+lineage+'</section>';
    document.getElementById('mapGenre').addEventListener('change',function(){renderConnections(this.value,'',document.getElementById('mapRel').value,document.getElementById('mapDepth').value);});
    document.getElementById('mapArtist').addEventListener('change',function(){renderConnections(g,this.value,document.getElementById('mapRel').value,document.getElementById('mapDepth').value);});
    document.getElementById('mapRel').addEventListener('change',function(){renderConnections(g,document.getElementById('mapArtist').value,this.value,document.getElementById('mapDepth').value);});
    document.getElementById('mapDepth').addEventListener('change',function(){renderConnections(g,document.getElementById('mapArtist').value,document.getElementById('mapRel').value,this.value);});
  }

  /* Log */
  function renderLog(keepInput){
    var el = document.getElementById("v-log"), L = logList(), prevQ = keepInput && document.getElementById("lq") ? document.getElementById("lq").value : "";
    var now = new Date(), wk = Date.now()-7*864e5, mo = monthOf(Date.now()), yr = String(now.getFullYear());
    var nW = L.filter(function(e){ return e.t>=wk; }).length, nM = L.filter(function(e){ return monthOf(e.t)===mo; }).length, nY = L.filter(function(e){ return dayKey(e.t).slice(0,4)===yr; }).length;
    var groups = {}; L.forEach(function(e){ (groups[monthOf(e.t)] = groups[monthOf(e.t)] || []).push(e); });
    el.innerHTML = '<section class="page"><p class="eyebrow">Listening log</p><h2>Every listen, dated</h2>'+
      '<p class="tagline">Log a listen from any album card with ＋ Log listen, or add one here. Edit a date if you listened earlier.</p>'+
      '<div class="tiles" style="margin-top:14px"><div class="tile"><b>'+L.length+'</b><span>Listens logged</span></div><div class="tile"><b>'+nW+'</b><span>Last 7 days</span></div><div class="tile"><b>'+nM+'</b><span>This month</span></div><div class="tile"><b>'+nY+'</b><span>This year</span></div></div>'+
      '<div class="row" style="margin-top:14px"><input class="codeIn" id="lq" placeholder="Log a listen: type an album or artist" aria-label="Find an album to log" autocomplete="off" value="'+esc(prevQ)+'"></div><div id="lqres"></div>'+
      '<div class="row" style="margin-top:12px"><label class="check"><input type="checkbox" id="autolog"'+(autoLog()?' checked':'')+'> Log a listen automatically the first time I mark an album Heard</label></div>'+
      '<div class="btnrow"><button class="ghost sm" id="logCsv">'+(inClaudeNoDownloads() ? "Copy my log as CSV" : "Download my log (CSV)")+'</button></div></section>'+
      '<section class="page">'+(L.length ? Object.keys(groups).map(function(m){
        var d = new Date(groups[m][0].t);
        return '<p class="lmonth">'+esc(d.toLocaleDateString(undefined,{month:"long",year:"numeric"}))+' · '+plural(groups[m].length,"listen")+'</p>'+groups[m].map(function(e){
          var r = BYKEY[e.k];
          return '<div class="lrow"><span class="ldate"><input type="date" value="'+dayKey(e.t)+'" data-logdate="'+e.id+'" aria-label="Date for '+esc(r[0])+'"></span>'+
            '<div><button class="at" data-act="open" data-k="'+r.k+'">'+esc(r[0])+'</button><div class="aa"><a href="'+artistHref(r[1])+'">'+esc(r[1])+'</a> · '+r[2]+' · '+esc(GENRES[r[4]])+'</div></div>'+
            '<button class="ghost sm" data-act="unlog" data-id="'+e.id+'" aria-label="Remove this listen">Remove</button></div>';
        }).join("");
      }).join("") : '<p class="empty">No listens logged yet.</p>')+'</section>';
    document.getElementById("autolog").onchange = function(){ store("autolog", this.checked ? "1" : "0"); };
    document.getElementById("logCsv").onclick = function(){ if(!L.length){ toast("Log a listen first"); return; } saveOrCopy("my-listening-log.csv", logCsv(), "Copied your log, ready to paste into a spreadsheet"); };
    var lq = document.getElementById("lq");
    lq.oninput = function(){ logSearch(lq.value); };
    if(prevQ){ logSearch(prevQ); lq.focus(); }
  }
  function logSearch(raw){
    var q = norm(raw).replace(/[^a-z0-9]+/g," ").trim(), box = document.getElementById("lqres");
    if(!q){ box.innerHTML = ""; return; }
    var words = q.split(" "), hits = RECS.filter(function(r){ return words.every(function(w){ return r.q.indexOf(w)>=0; }); }).slice(0,6);
    box.innerHTML = hits.length ? '<ul class="alist" style="margin-top:8px">'+hits.map(function(r){ return '<li class="arow"><div><b>'+esc(r[0])+'</b><div class="aa">'+esc(r[1])+' · '+r[2]+'</div></div><button class="mk" data-act="log" data-k="'+r.k+'">＋ Log today</button></li>'; }).join("")+'</ul>' : '<p class="empty">No match.</p>';
  }

  /* Stats */
  function streaks(days){
    if(!days.length) return {cur:0, best:0};
    var set = {}; days.forEach(function(d){ set[d] = 1; });
    var sorted = Object.keys(set).sort(), best = 1, run = 1;
    for(var i=1;i<sorted.length;i++){ var a = new Date(sorted[i-1]+"T12:00:00"), b = new Date(sorted[i]+"T12:00:00"); if(Math.round((b-a)/864e5)===1){ run++; if(run>best) best = run; } else run = 1; }
    var c = 0, d = new Date(); d.setHours(12,0,0,0);
    if(!set[dayKey(d.getTime())]) d.setDate(d.getDate()-1);
    while(set[dayKey(d.getTime())]){ c++; d.setDate(d.getDate()-1); }
    return {cur:c, best:best};
  }
  function tile(v, label, sub){ return '<div class="tile"><b>'+v+'</b><span>'+esc(label)+'</span>'+(sub ? '<small>'+sub+'</small>' : '')+'</div>'; }
  function vbarsHtml(items, labelOf, valOf, tipOf){
    var mx = Math.max.apply(null, items.map(valOf).concat([1]));
    return '<div class="vbars" role="img" aria-label="'+esc(items.map(function(x){ return labelOf(x)+": "+valOf(x); }).join(", "))+'">'+items.map(function(x){ return '<div class="vbar" data-tip="'+esc(tipOf(x))+'"><i style="height:'+(valOf(x)/mx*100)+'%"></i></div>'; }).join("")+'</div>'+
      '<div class="vlabels">'+items.map(function(x){ return '<span>'+esc(labelOf(x))+'</span>'; }).join("")+'</div>';
  }
  function renderStats(){
    var el = document.getElementById("v-stats");
    var heard = RECS.filter(function(r){ return isH(r.k); }), loved = RECS.filter(function(r){ return isL(r.k); }), rated = RECS.filter(function(r){ return rOf(r.k); });
    var rv = rated.map(function(r){ return rOf(r.k); }).sort(function(a,b){ return a-b; });
    var avg = rv.length ? rv.reduce(function(s,x){ return s+x; },0)/rv.length : 0, med = rv.length ? (rv.length%2 ? rv[(rv.length-1)/2] : (rv[rv.length/2-1]+rv[rv.length/2])/2) : 0;
    var notes = Object.keys(marks).filter(function(k){ return marks[k].n && marks[k].n.trim(); }), words = notes.reduce(function(s,k){ return s+marks[k].n.trim().split(/\s+/).length; },0);
    var L = logList(), uniq = {}, days = [], dow = [0,0,0,0,0,0,0], mins = 0;
    L.forEach(function(e){ uniq[e.k] = (uniq[e.k]||0)+1; days.push(dayKey(e.t)); dow[new Date(e.t).getDay()]++; mins += LEN_MIN[BYKEY[e.k][8]]; });
    var nu = Object.keys(uniq).length, stk = streaks(days), activeDays = Object.keys(countBy(days, function(d){ return d; })).length;
    var most = topOf(uniq, 1)[0], first = L.length ? L[L.length-1].t : 0;
    var collMins = RECS.reduce(function(s,r){ return s+LEN_MIN[r[8]]; },0), heardMins = heard.reduce(function(s,r){ return s+LEN_MIN[r[8]]; },0);
    var now = new Date(), months = [];
    for(var i=11;i>=0;i--){ var d = new Date(now.getFullYear(), now.getMonth()-i, 1); months.push({k:d.getFullYear()+"-"+pad(d.getMonth()+1), lab:d.toLocaleDateString(undefined,{month:"short"}), full:d.toLocaleDateString(undefined,{month:"long",year:"numeric"})}); }
    var perM = countBy(L, function(e){ return monthOf(e.t); });
    var DOW = ["Sun","Mon","Tue","Wed","Thu","Fri","Sat"];
    var dist = []; for(var s=0.5;s<=5;s+=0.5) dist.push(s);
    var distC = countBy(rv, function(x){ return x.toFixed(1); });
    function tableBy(keys, nameOf, rowsOf, href){
      return '<div class="tscroll"><table class="st"><thead><tr><th>'+esc(nameOf.h)+'</th><th>Albums</th><th>Heard</th><th>% heard</th><th>Loved</th><th>Rated</th><th>Avg ★</th><th>Listens</th></tr></thead><tbody>'+keys.map(function(k){
        var rs = rowsOf(k), h = rs.filter(function(r){ return isH(r.k); }).length, rr = rs.filter(function(r){ return rOf(r.k); }), a = rr.length ? rr.reduce(function(s,r){ return s+rOf(r.k); },0)/rr.length : 0;
        var lis = rs.reduce(function(s,r){ return s+(uniq[r.k]||0); },0);
        return '<tr><td>'+(href ? '<a href="'+href(k)+'">'+esc(nameOf(k))+'</a>' : esc(nameOf(k)))+'</td><td>'+rs.length+'</td><td>'+h+'</td><td>'+pct(h,rs.length)+'%</td><td>'+rs.filter(function(r){ return isL(r.k); }).length+'</td><td>'+rr.length+'</td><td>'+(rr.length ? fmt1(a) : "–")+'</td><td>'+lis+'</td></tr>';
      }).join("")+'</tbody></table></div>';
    }
    var gName = function(g){ return GENRES[g]; }; gName.h = "Genre";
    var eName = function(e){ return ERA_SHORT[e]; }; eName.h = "Decade";
    var aCount = countBy(heard, function(r){ return r[1]; }), topA = topOf(aCount, 10).filter(function(a){ return aCount[a]>=1; });
    var sCount = countBy(heard, function(r){ return r.s; }), topS = topOf(sCount, 10);
    var moodC = countBy(heard, function(r){ return r[3]; }), canonH = heard.filter(function(r){ return r[7]; }).length, canonAll = RECS.filter(function(r){ return r[7]; }).length;
    el.innerHTML = '<section class="page"><p class="eyebrow">Stats</p><h2>Your numbers</h2><p class="tagline">Listening time is an estimate from each album\'s length band (35, 50 or 75 minutes).</p>'+
      '<h3 style="margin-top:16px">Collection</h3><div class="tiles">'+
        tile(RECS.length.toLocaleString(), "Albums")+tile(Object.keys(ARTISTS).length.toLocaleString(), "Artists")+tile(GORDER.length, "Genres")+tile(Object.keys(STYLES).length, "Styles")+
        tile(canonAll.toLocaleString(), "Canon albums", pct(canonAll,RECS.length)+"% of all")+tile((RECS.length-canonAll).toLocaleString(), "Deep cuts", pct(RECS.length-canonAll,RECS.length)+"% of all")+
        tile(Math.min.apply(null,RECS.map(function(r){ return r[2]; }))+"–"+Math.max.apply(null,RECS.map(function(r){ return r[2]; })), "Years covered")+tile(Math.round(collMins/60).toLocaleString()+" h", "To hear it all", "about "+Math.round(collMins/60/24)+" days nonstop")+'</div>'+
      '<h3 style="margin-top:18px">You</h3><div class="tiles">'+
        tile(heard.length, "Heard", pct(heard.length,RECS.length)+"% of the collection")+tile(loved.length, "Loved", pct(loved.length,heard.length)+"% of what you've heard")+
        tile(rated.length, "Rated", pct(rated.length,heard.length)+"% of what you've heard")+tile(rv.length ? fmt1(avg)+"★" : "–", "Average rating", rv.length ? "median "+fmt1(med)+"★" : "")+
        tile(notes.length, "Notes", words.toLocaleString()+" words"+(notes.length ? ", "+Math.round(words/notes.length)+" per note" : ""))+tile(Math.round(heardMins/60).toLocaleString()+" h", "Heard, estimated", pct(heardMins,collMins)+"% of all listening time")+
        tile(pct(canonH,heard.length)+"%", "Canon share", "of what you've heard")+tile(heard.length ? Object.keys(countBy(heard,function(r){ return r[4]; })).length+" / "+GORDER.length : "0 / "+GORDER.length, "Genres touched")+'</div>'+
      '<h3 style="margin-top:18px">Listening log</h3><div class="tiles">'+
        tile(L.length, "Listens")+tile(nu, "Different albums", L.length ? (L.length-nu)+" repeat listens" : "")+tile(activeDays, "Active days", activeDays ? fmt1(L.length/activeDays)+" listens per active day" : "")+
        tile(stk.cur, "Current streak", "days in a row")+tile(stk.best, "Longest streak", "days in a row")+tile(Math.round(mins/60)+" h", "Logged time", "estimated")+
        tile(first ? fmtDate(first) : "–", "First listen")+tile(most ? uniq[most]+"×" : "–", "Most played", most ? esc(BYKEY[most][0]) : "")+'</div></section>'+
      '<div class="two"><section class="page"><h3>Listens, last 12 months</h3>'+vbarsHtml(months, function(m){ return m.lab; }, function(m){ return perM[m.k]||0; }, function(m){ return m.full+": "+plural(perM[m.k]||0,"listen"); })+
        '<details style="margin-top:8px"><summary style="cursor:pointer;font-size:13px;color:var(--muted)">Show as a table</summary><table class="st"><tbody>'+months.map(function(m){ return '<tr><td>'+esc(m.full)+'</td><td>'+(perM[m.k]||0)+'</td></tr>'; }).join("")+'</tbody></table></details></section>'+
      '<section class="page"><h3>Day of the week</h3>'+vbarsHtml([0,1,2,3,4,5,6], function(i){ return DOW[i]; }, function(i){ return dow[i]; }, function(i){ return DOW[i]+": "+plural(dow[i],"listen"); })+
        '<p class="empty">'+(L.length ? "Busiest day: "+DOW[dow.indexOf(Math.max.apply(null,dow))]+"." : "Log a few listens to see your rhythm.")+'</p></section></div>'+
      '<div class="two"><section class="page"><h3>Rating distribution</h3>'+vbarsHtml(dist, function(x){ return x%1 ? "" : String(x); }, function(x){ return distC[x.toFixed(1)]||0; }, function(x){ return x.toFixed(1)+"★: "+plural(distC[x.toFixed(1)]||0,"album"); })+
        '<p class="empty">'+(rv.length ? plural(rv.length,"rating")+" · "+(distC["5.0"]||0)+" perfect fives · lowest "+rv[0].toFixed(1)+"★" : "No ratings yet.")+'</p></section>'+
      '<section class="page"><h3>Moods you\'ve heard</h3><div class="bars">'+["chill","energetic","moody","dreamy"].map(function(m){ var n = moodC[m]||0, p = pct(n,heard.length); return '<div class="bar-row" data-tip="'+cap(m)+': '+n+' albums ('+p+'%)"><span>'+cap(m)+'</span><span class="track"><span class="fill" style="width:'+p+'%"></span></span><span class="bn">'+n+' · '+p+'%</span></div>'; }).join("")+'</div></section></div>'+
      '<section class="page"><h3>By genre</h3>'+tableBy(GORDER, gName, function(g){ return RECS.filter(function(r){ return r[4]===g; }); }, function(g){ return "#/genre/"+g; })+'</section>'+
      '<section class="page"><h3>By decade</h3>'+tableBy(ERA_ORDER, eName, function(e){ return RECS.filter(function(r){ return eraOf(r[2])===e; }); })+'</section>'+'<section class="page"><h3>Listening history by year</h3><p class="empty">Based on the dates in your listening log. This shows listening activity over time, not album release years.</p>'+vbarsHtml((function(){var years={};L.forEach(function(e){var y=String(new Date(e.t).getFullYear());years[y]=(years[y]||0)+1;});return Object.keys(years).sort().map(function(y){return {y:y,n:years[y]};});})(),function(x){return x.y;},function(x){return x.n;},function(x){return x.y+": "+plural(x.n,"listen");})+'</section>'+
      '<section class="page"><h3>Year-over-year listening</h3><p class="empty">Calendar-year totals from your listening log. Partial years are not adjusted.</p><div class="tscroll"><table class="st"><thead><tr><th>Year</th><th>Listens</th><th>Unique albums</th><th>Repeat listens</th></tr></thead><tbody>'+ (function(){var yy={};L.forEach(function(e){var y=String(new Date(e.t).getFullYear());if(!yy[y])yy[y]={n:0,k:{}};yy[y].n++;yy[y].k[e.k]=1;});return Object.keys(yy).sort().reverse().map(function(y){var u=Object.keys(yy[y].k).length;return '<tr><td>'+y+'</td><td>'+yy[y].n+'</td><td>'+u+'</td><td>'+(yy[y].n-u)+'</td></tr>';}).join('')||'<tr><td colspan="4">No listening log entries yet.</td></tr>';})()+'</tbody></table></div></section>'+
      '<section class="page"><h3>Style exploration over time</h3><p class="empty">Logged listens grouped by album style tags. Albums can carry multiple styles, so a single listen may count in more than one column. This is a richer view of your listening history, not a claim about release chronology.</p><div class="tscroll"><table class="st"><thead><tr><th>Year</th>'+ (function(){var totals={};L.forEach(function(e){var r=BYKEY[e.k];if(r)r.s.forEach(function(c){totals[c]=(totals[c]||0)+1;});});return Object.keys(totals).sort(function(a,b){return totals[b]-totals[a];}).slice(0,8).map(function(c){return '<th>'+esc(STYLES[c].n)+'</th>';}).join('');})()+'</tr></thead><tbody>'+(function(){var totals={};L.forEach(function(e){var r=BYKEY[e.k];if(r)r.s.forEach(function(c){totals[c]=(totals[c]||0)+1;});});var cols=Object.keys(totals).sort(function(a,b){return totals[b]-totals[a];}).slice(0,8),ys={};L.forEach(function(e){var r=BYKEY[e.k];if(!r)return;var y=String(new Date(e.t).getFullYear());if(!ys[y])ys[y]={};r.s.forEach(function(c){if(cols.indexOf(c)>=0)ys[y][c]=(ys[y][c]||0)+1;});});return Object.keys(ys).sort().reverse().map(function(y){return '<tr><td>'+y+'</td>'+cols.map(function(c){return '<td>'+(ys[y][c]||0)+'</td>';}).join('')+'</tr>';}).join('')||'<tr><td colspan="9">No listening log entries yet.</td></tr>';})()+'</tbody></table></div></section>'+
      '<section class="page"><h3>Genre exploration over time</h3><p class="empty">Logged listens by calendar year and album primary genre. This describes listening activity, not release dates; incomplete years may be misleading.</p><div class="tscroll"><table class="st"><thead><tr><th>Year</th>'+GORDER.map(function(g){return '<th>'+esc(GENRES[g])+'</th>';}).join('')+'</tr></thead><tbody>'+(function(){var yg={};L.forEach(function(e){var r=BYKEY[e.k];if(!r)return;var y=String(new Date(e.t).getFullYear());if(!yg[y])yg[y]={};yg[y][r[4]]=(yg[y][r[4]]||0)+1;});return Object.keys(yg).sort().reverse().map(function(y){return '<tr><td>'+y+'</td>'+GORDER.map(function(g){return '<td>'+(yg[y][g]||0)+'</td>';}).join('')+'</tr>';}).join('')||'<tr><td colspan="'+(GORDER.length+1)+'">No listening log entries yet.</td></tr>';})()+'</tbody></table></div></section>'+
      '<section class="page"><h3>New artists discovered over time</h3><p class="empty">Each artist is counted in the calendar year of their first logged album listen in this profile. This measures first recorded encounters, not the first time you ever heard them.</p><div class="tscroll"><table class="st"><thead><tr><th>Year</th><th>Artists first encountered</th><th>Examples</th></tr></thead><tbody>'+(function(){var firstBy={};L.forEach(function(e){var r=BYKEY[e.k];if(!r)return;var a=r[1];if(!firstBy[a]||e.t<firstBy[a])firstBy[a]=e.t;});var years={};Object.keys(firstBy).forEach(function(a){var y=String(new Date(firstBy[a]).getFullYear());if(!years[y])years[y]=[];years[y].push(a);});return Object.keys(years).sort().reverse().map(function(y){return '<tr><td>'+y+'</td><td>'+years[y].length+'</td><td>'+years[y].sort().slice(0,5).map(function(a){return esc(a);}).join(', ')+(years[y].length>5?'…':'')+'</td></tr>';}).join('')||'<tr><td colspan="3">No listening log entries yet.</td></tr>';})()+'</tbody></table></div></section>'+
      '<section class="page"><h3>Your discovery profile</h3><p class="empty">A snapshot of what you have explored so far, based only on albums marked Heard in this profile.</p><div class="chips">'+topOf(countBy(heard,function(r){return r[4];}),6).map(function(g){var n=heard.filter(function(r){return r[4]===g;}).length;return '<a class="chip sm" href="#/genre/'+g+'">'+esc(GENRES[g])+' <small>'+n+' heard</small></a>';}).join('')+'</div><p class="empty" style="margin-top:10px">Most explored decade: '+(topOf(countBy(heard,function(r){return eraOf(r[2]);}),1)[0]?esc(ERA_SHORT[topOf(countBy(heard,function(r){return eraOf(r[2]);}),1)[0]]):'Not enough listening history yet')+'. Your profile and pathway progress are stored locally in this browser. <a href="#/profile">Back up this profile</a>.</p></section>'+
      '<div class="two"><section class="page"><h3>Top artists you\'ve heard</h3>'+(topA.length ? '<table class="st"><thead><tr><th>Artist</th><th>Heard</th><th>Avg ★</th></tr></thead><tbody>'+topA.map(function(a){ var rr = ARTISTS[a].filter(function(r){ return rOf(r.k); }); return '<tr><td><a href="'+artistHref(a)+'">'+esc(a)+'</a></td><td>'+aCount[a]+' / '+ARTISTS[a].length+'</td><td>'+(rr.length ? fmt1(rr.reduce(function(s,r){ return s+rOf(r.k); },0)/rr.length) : "–")+'</td></tr>'; }).join("")+'</tbody></table>' : '<p class="empty">Nothing heard yet.</p>')+'</section>'+
      '<section class="page"><h3>Top styles you\'ve heard</h3>'+(topS.length ? '<table class="st"><thead><tr><th>Style</th><th>Heard</th><th>% of style</th></tr></thead><tbody>'+topS.map(function(c){ return '<tr><td><a href="'+styleHref(c)+'">'+esc(STYLES[c].n)+'</a></td><td>'+sCount[c]+' / '+STYLE_N[c]+'</td><td>'+pct(sCount[c],STYLE_N[c])+'%</td></tr>'; }).join("")+'</tbody></table>' : '<p class="empty">Nothing heard yet.</p>')+'</section></div>';
  }

  /* ---------- desktop app ---------- */
  function drawIcon(){
    var c = document.createElement("canvas"); c.width = c.height = 256;
    var x = c.getContext && c.getContext("2d"); if(!x) return null;
    var r = 56;
    x.fillStyle = "#c4532d"; x.beginPath(); x.moveTo(r,0); x.arcTo(256,0,256,256,r); x.arcTo(256,256,0,256,r); x.arcTo(0,256,0,0,r); x.arcTo(0,0,256,0,r); x.closePath(); x.fill();
    x.fillStyle = "#2a1f17"; x.beginPath(); x.arc(128,128,94,0,Math.PI*2); x.fill();
    x.strokeStyle = "rgba(255,255,255,0.13)"; x.lineWidth = 2;
    [84,74,64,54].forEach(function(rr){ x.beginPath(); x.arc(128,128,rr,0,Math.PI*2); x.stroke(); });
    x.strokeStyle = "rgba(255,255,255,0.28)"; x.lineWidth = 6; x.lineCap = "round"; x.beginPath(); x.arc(128,128,76,-2.5,-1.7); x.stroke();
    x.fillStyle = "#f6efe4"; x.beginPath(); x.arc(128,128,34,0,Math.PI*2); x.fill();
    x.fillStyle = "#c4532d"; x.beginPath(); x.arc(128,128,7,0,Math.PI*2); x.fill();
    return c.toDataURL("image/png");
  }
  function go(h){ location.hash = h; }
  function initDesktop(){
    if(!window.claude || typeof window.claude.use !== "function") return;
    window.claude.use("desktop").then(function(desktop){
      if(!desktop) return;
      if(desktop.app && desktop.app.dock){
        var icon = drawIcon(); if(icon) desktop.app.dock.setIcon(icon).catch(function(){});
        if(desktop.Menu && desktop.Menu.setApplicationMenu){
          desktop.Menu.setApplicationMenu([
            {label:"Listen", submenu:[
              {label:"Generate 10 new", accelerator:"CmdOrCtrl+N", click:function(){ go("#/"); generate(); }},
              {label:"Share set", click:function(){ share("Music Prompt Generator set", setText(true)); }},
              {label:"Open a shared set", click:function(){ go("#/"); openRow.hidden = false; openToggle.setAttribute("aria-expanded","true"); document.getElementById("codeIn").focus(); }},
              {type:"separator"},
              {label:"Home", click:function(){ go("#/home"); }},
              {label:"For You", click:function(){ go("#/foryou"); }},
              {label:"Genres", click:function(){ go("#/genres"); }},
              {label:"Search", accelerator:"CmdOrCtrl+F", click:function(){ go("#/search"); }},
              {label:"Listening log", click:function(){ go("#/log"); }},
              {label:"Stats", click:function(){ go("#/stats"); }}
            ]},
            {role:"editMenu"}
          ]).catch(function(){});
        }
        return;
      }
      if(!desktop.install) return;
      var btn = document.getElementById("installApp");
      function offer(st){
        if(st==="opened" || st==="cancelled") return;
        var canOpen = st==="installed" && typeof desktop.install.open === "function";
        if(canOpen || st==="available"){
          btn.textContent = canOpen ? "Open the app" : "Install as app";
          btn.hidden = false;
          btn.onclick = function(){
            var p = canOpen ? desktop.install.open() : desktop.install.request();
            p.then(function(res){ if(res==="installed") toast("Installing… it will appear with your apps"); offer(res==="installed" ? "installed" : res); }, function(){ toast("Couldn't start the install here"); });
          };
        } else btn.hidden = true;
      }
      desktop.install.state().then(offer, function(){});
    }, function(){});
  }

  /* ---------- controls ---------- */
  function setPmode(v, rerender){
    state.pmode = v; press("data-pmode", v); store("pmode", v);
    if(v==="easy"){ store("tip1", "1"); var tb = document.getElementById("tipBox"); if(tb) tb.hidden = true; }
    if(rerender && state.current.length) renderSet();
  }
  function press(attr,val){ document.querySelectorAll("["+attr+"]").forEach(function(b){ b.setAttribute("aria-pressed", b.getAttribute(attr)===val ? "true":"false"); }); }
  function setSkin(s){ root.setAttribute("data-skin",s); press("data-skin",s); document.getElementById("skinName").textContent = SKINS[s]; store("skin",s); }
  function setLayout(l){ list.classList.toggle("list", l==="list"); press("data-layout",l); store("layout",l); }
  document.getElementById("genreRow").insertAdjacentHTML("beforeend", '<button class="chip" data-genre="any" aria-pressed="true">Any</button>'+GORDER.map(function(g){ return '<button class="chip" data-genre="'+g+'" aria-pressed="false" title="'+esc(plainGenre(g))+'">'+esc(GENRES[g])+'</button>'; }).join(""));
  function syncGenreState(){ state.genre = state.genres.length===1 ? state.genres[0] : "any"; state.style = state.styles.length===1 ? state.styles[0] : "any"; }
  function renderGenreControls(){
    document.querySelectorAll("#genreRow [data-genre]").forEach(function(b){ var g=b.getAttribute("data-genre"); b.setAttribute("aria-pressed", g==="any" ? String(state.genres.length===0) : String(state.genres.indexOf(g)>=0)); });
    renderStyleRow();
  }
  function renderStyleRow(){
    var row = document.getElementById("styleRow"), selectedGenres=state.genres;
    document.getElementById("xoRow").hidden = !selectedGenres.length; press("data-xo", state.xo);
    if(!selectedGenres.length){ row.hidden = true; document.getElementById("styleChips").innerHTML=""; return; }
    var codes=[]; selectedGenres.forEach(function(g){ (SORDER[g]||[]).forEach(function(c){ if(codes.indexOf(c)<0) codes.push(c); }); });
    row.hidden = false;
    document.getElementById("styleChips").innerHTML = '<button class="chip sm" data-style="any" aria-pressed="'+String(state.styles.length===0)+'">All styles</button>'+codes.map(function(c){ return '<button class="chip sm" data-style="'+c+'" aria-pressed="'+String(state.styles.indexOf(c)>=0)+'" title="'+esc(plainStyle(c))+'">'+esc(STYLES[c].n)+' <small>'+(STYLE_N[c]||0)+'</small></button>'; }).join("");
  }
  function toggleGenre(g){
    if(g==="any") state.genres=[];
    else { var i=state.genres.indexOf(g); if(i>=0) state.genres.splice(i,1); else state.genres.push(g); }
    state.styles=[]; syncGenreState(); renderGenreControls(); showCount(); generate();
  }
  function toggleStyle(c){
    if(c==="any") state.styles=[];
    else { var i=state.styles.indexOf(c); if(i>=0) state.styles.splice(i,1); else state.styles.push(c); }
    syncGenreState(); renderStyleRow(); showCount(); generate();
  }
  function setFilter(f, v){ state[f] = v; press("data-"+f, v); showCount(); generate(); }
  document.addEventListener("click", function(e){
    var b = e.target.closest ? e.target.closest("button") : null; if(!b) return;
    if(b.getAttribute("data-act")==="path-step"){
      var pi=+b.getAttribute("data-pi"),si=+b.getAttribute("data-si"),progress=pathwayProgress(),id=pathwayStepId(pi,si);
      setPathwayStep(pi,si,!progress[id]);renderPathways(location.hash.replace(/^#\/pathways\/?/,""));return;
    }
    var xp=b.getAttribute("data-xo-partner");
    if(xp){ var xst=xoState(cur.g); xst.partner=xp; var xsel=document.querySelector('#xoExplorer [data-xo-filter="partner"]'); if(xsel) xsel.value=xp; renderXoResults(cur.g); return; }
    if(b.closest("#v-generate")){
      var gv=b.getAttribute("data-genre"), sv=b.getAttribute("data-style");
      if(gv!==null){ toggleGenre(gv); return; }
      if(sv!==null){ toggleStyle(sv); return; }
      var xv=b.getAttribute("data-xo"); if(xv){ state.xo = xv; store("xo", xv); press("data-xo", xv); showCount(); generate(); return; }
    }
    ["mood","era","depth","len","show","pmode"].forEach(function(f){
      var v = b.getAttribute("data-"+f); if(v==null || b.closest("#v-generate")===null) return;
      if(f==="pmode"){ var was = state.pmode; setPmode(v); if(v==="easy" || (was==="easy" && v==="album")) renderSet(); else generate(); return; }
      setFilter(f, v);
    });
    var fg = b.getAttribute("data-fyg"); if(fg){ fy.genre = fg; press("data-fyg", fg); renderRecs(); }
    var mb=b.getAttribute("data-mb-import"); if(mb!==null) importMB(+mb);
    if(b.getAttribute("data-act")==="mbfind"){MB_TARGET_KEY=b.getAttribute("data-k");location.hash="#/import";}
  });
  document.querySelectorAll(".swatch").forEach(function(b){ b.onclick=function(){ setSkin(b.dataset.skin); }; });
  document.querySelectorAll("[data-layout]").forEach(function(b){ b.onclick=function(){ setLayout(b.dataset.layout); }; });
  document.getElementById("generate").onclick = generate;
  document.getElementById("copyAll").onclick = function(){ copyText(setText(false), "Copied all 10"); };
  document.getElementById("shareSet").onclick = function(){ share("Music Prompt Generator set", setText(true)); };
  document.getElementById("dlSet").onclick = function(){ saveFile("music-prompt-set-"+state.set+".txt", setText(true)); };
  document.getElementById("dlLists").onclick = function(){
    if(!Object.keys(marks).length && !Object.keys(logs).length){ toast("Mark, rate or log an album first"); return; }
    saveOrCopy("my-heard-loved-ratings-and-notes.csv", listsCsv(), "Copied your list, ready to paste into a spreadsheet");
  };
  document.getElementById("dlOffline").onclick = function(){
    if(OFFLINE){ toast("This is already the offline copy"); return; }
    fetch("offline-copy.txt").then(function(res){ if(!res.ok) throw 0; return res.text(); })
      .then(function(t){ saveFile("music-prompt-generator.html", t); }, function(){ toast("Couldn't fetch the offline copy"); });
  };
  var openToggle = document.getElementById("openToggle"), openRow = document.getElementById("openRow");
  openToggle.onclick = function(){ var show = openRow.hidden; openRow.hidden = !show; openToggle.setAttribute("aria-expanded", show); if(show) document.getElementById("codeIn").focus(); };
  document.getElementById("codeGo").onclick = function(){ var inp = document.getElementById("codeIn"); if(openCode(inp.value)){ inp.value=""; openRow.hidden = true; openToggle.setAttribute("aria-expanded","false"); } };
  document.getElementById("codeIn").addEventListener("keydown", function(e){ if(e.key==="Enter") document.getElementById("codeGo").click(); });
  var qT = null;
  document.getElementById("q").addEventListener("input", function(){ clearTimeout(qT); qT = setTimeout(function(){ renderSearch(); var v = document.getElementById("q").value.trim(); try{ history.replaceState(null, "", "#/search"+(v ? "/"+encodeURIComponent(v) : "")); }catch(e){} }, 140); });

  // stars: click halves, keyboard steps
  function starValue(el, ev){
    var s = ev.target.closest ? ev.target.closest(".star") : null; if(!s) return null;
    var i = +s.getAttribute("data-i"), rect = s.getBoundingClientRect(), x = ev.clientX - rect.left;
    return (rect.width && x < rect.width/2) ? i-0.5 : i;
  }
  document.addEventListener("click", function(e){
    var st = e.target.closest ? e.target.closest(".stars") : null; if(!st) return;
    var v = starValue(st, e); if(v==null) return;
    var k = st.getAttribute("data-k"); setRating(k, rOf(k)===v ? 0 : v);
  });
  document.addEventListener("keydown", function(e){
    var st = e.target; if(!st.classList || !st.classList.contains("stars")) return;
    var k = st.getAttribute("data-k"), r = rOf(k), n = null;
    if(e.key==="ArrowRight" || e.key==="ArrowUp") n = Math.min(5, r+0.5);
    else if(e.key==="ArrowLeft" || e.key==="ArrowDown") n = Math.max(0, r-0.5);
    else if(e.key==="Home" || e.key==="Delete" || e.key==="Backspace" || e.key==="0") n = 0;
    else if(e.key==="End") n = 5;
    else if(/^[1-5]$/.test(e.key)) n = +e.key;
    if(n!=null){ e.preventDefault(); setRating(k, n); }
  });

  document.addEventListener("click", function(e){
    var el = e.target.closest ? e.target.closest("[data-act]") : null; if(!el) return;
    var act = el.getAttribute("data-act"), k = el.getAttribute("data-k");
    if(act==="profile-export"){ downloadBackup(); }
    else if(act==="storage-test"){var h=checkStorage(),t=document.getElementById("storageHealthText");if(t)t.textContent=h.message;toast(h.ok?"Local saving test passed":"Local saving test failed");}
    else if(act==="xo-reset"){
      var xg=el.getAttribute("data-g"), stx=xoState(xg); stx.partner="any"; stx.heard="all"; stx.sort="canon"; stx.query="";
      var ex=document.getElementById("xoExplorer");
      if(ex){ ex.querySelector('[data-xo-filter="partner"]').value="any"; ex.querySelector('[data-xo-filter="heard"]').value="all"; ex.querySelector('[data-xo-filter="sort"]').value="canon"; ex.querySelector('[data-xo-filter="query"]').value=""; }
      renderXoResults(xg);
    }
    if(act==="h" || act==="l"){ toggle(k, act); }
    else if(act==="x"){ setNfm(k, !isX(k)); }
    else if(act==="note"){
      var ta = el.closest(".rec").querySelector('textarea.noteta[data-k="'+k+'"]');
      var show = ta.hidden; ta.hidden = !show; el.setAttribute("aria-expanded", show);
      if(show){ ta.value = noteOf(k); ta.focus(); }
    }
    else if(act==="log"){ addLog(k, Date.now()); }
    else if(act==="unlog"){ removeLog(el.getAttribute("data-id")); toast("Removed that listen"); }
    else if(act==="open"){ openAlbum(k); }
    else if(act==="gl"){ glToggle(el); }
    else if(act==="qzmood"){ var mv = el.getAttribute("data-v"), mi = qzD.moods.indexOf(mv); if(mi>=0) qzD.moods.splice(mi,1); else qzD.moods.push(mv); el.setAttribute("aria-pressed", mi<0); }
    else if(act==="qzera"){ qzD.era = el.getAttribute("data-v"); Array.prototype.forEach.call(document.querySelectorAll('[data-act="qzera"]'), function(b){ b.setAttribute("aria-pressed", b===el); }); }
    else if(act==="qzsound"){ var sv = el.getAttribute("data-v"), si = qzD.sounds.indexOf(sv); if(si>=0) qzD.sounds.splice(si,1); else qzD.sounds.push(sv); el.setAttribute("aria-pressed", si<0); }
    else if(act==="glx"){ glClose(el.closest(".gldef")); }
    else if(act==="gljump"){ var tg = document.getElementById(el.getAttribute("data-t")); if(tg && tg.scrollIntoView) tg.scrollIntoView({behavior:"smooth", block:"start"}); }
    else if(act==="tipeasy"){ setPmode("easy", true); toast("Beginner prompts are on. Switch back any time under Prompts."); }
    else if(act==="tipx"){ store("tip1", "1"); var tbx = document.getElementById("tipBox"); if(tbx) tbx.hidden = true; }
    else if(act==="glpm"){ setPmode(easyOn() ? "album" : "easy", true); renderGlossary(""); }
    else if(act==="back"){ var prev = sheetStack.pop(); if(prev) renderSheet(prev); }
    else if(act==="close"){ hideDialog(sheet); sheetStack = []; sheetCur = null; }
    else if(act==="closecopy"){ hideDialog(document.getElementById("copyBox")); }
    else if(act==="spvince"){ spOpen(vList(), "Vincent Recommends: "+plural(vList().length,"album")+" from his Favorite Albums topster"); }
    else if(act==="spalbum"){ var ra = BYKEY[k]; if(ra) spOpen([ra], ra[0]+" by "+ra[1]); }
    else if(act==="vincegen"){
      state.show = "vince"; press("data-show", "vince"); showCount(); go("#/"); generate();
    }
    else if(act==="gengen" || act==="stylegen"){
      var g = act==="gengen" ? el.getAttribute("data-g") : STYLES[el.getAttribute("data-s")].g;
      state.genres = [g]; state.styles = act==="stylegen" ? [el.getAttribute("data-s")] : []; syncGenreState();
      renderGenreControls(); showCount(); go("#/"); generate();
    }
    else if(act==="shareaotd"){
      var r = BYKEY[k];
      share("Album of the day", "Album of the day: "+r[0]+" by "+r[1]+" ("+r[2]+")\n"+r[5]+" "+whenText(r[6])+(r[10] ? "\n"+(easyOn() ? "Try this: "+easyPick(r) : "Listening prompt: "+r[10]) : "")+"\nApple Music: "+amUrl(r));
    }
  });
  document.addEventListener("change", function(e){
    var id = e.target.getAttribute && e.target.getAttribute("data-logdate"); if(!id || !e.target.value) return;
    var p = e.target.value.split("-"), t = new Date(+p[0], +p[1]-1, +p[2], 12, 0, 0).getTime();
    if(isNaN(t) || t>Date.now()+864e5){ toast("Pick a date that isn't in the future"); renderLog(); return; }
    moveLog(id, t); toast("Date updated");
  });
  document.addEventListener("change", function(e){
    var f=e.target && e.target.getAttribute && e.target.getAttribute("data-xo-filter"); if(!f || f==="query" || !e.target.closest("#xoExplorer")) return;
    var g=cur.g; xoState(g)[f]=e.target.value; renderXoResults(g);
  });
  document.addEventListener("input", function(e){
    if(!e.target || e.target.getAttribute("data-xo-filter")!=="query" || !e.target.closest("#xoExplorer")) return;
    var g=cur.g; xoState(g).query=e.target.value; renderXoResults(g);
  });
  document.addEventListener("input", function(e){
    var t = e.target; if(!t.classList || !t.classList.contains("noteta")) return;
    var k = t.getAttribute("data-k");
    Array.prototype.forEach.call(document.querySelectorAll('textarea.noteta[data-k="'+k+'"]'), function(o){ if(o!==t) o.value = t.value; });
    setNote(k, t.value);
  });
  document.addEventListener("keydown",function(e){ if(e.key===" " && e.target===document.body && cur.v==="generate"){ e.preventDefault(); generate(); } });
  // hover tips for charts and bars
  var tip = document.getElementById("tip");
  document.addEventListener("mouseover", function(e){ var el = e.target.closest ? e.target.closest("[data-tip]") : null; if(!el){ tip.classList.remove("on"); return; } tip.textContent = el.getAttribute("data-tip"); tip.classList.add("on"); });
  document.addEventListener("mousemove", function(e){ if(!tip.classList.contains("on")) return; var x = Math.min(e.clientX+12, window.innerWidth-tip.offsetWidth-8); tip.style.left = x+"px"; tip.style.top = (e.clientY+14)+"px"; });
  window.addEventListener("hashchange", route);

  /* ---------- start ---------- */
  var s = load("skin"); if(s && SKINS[s]) setSkin(s);
  var l = load("layout"); if(l) setLayout(l);
  if(load("xo")==="off") state.xo = "off";
  var pm = load("pmode"); if(pm==="general" || pm==="easy"){ state.pmode = pm; press("data-pmode", pm); }
  if(!load("tip1") && state.pmode!=="easy"){ var tipb = document.getElementById("tipBox"); if(tipb) tipb.hidden = false; }
  document.getElementById("footInfo").textContent = RECS.length.toLocaleString()+" albums in "+GORDER.length+" genres and "+Object.keys(STYLES).length+" styles, from RYM and AOTY charts (2026 releases included), your Topster charts and genre canons. Lengths are approximate.";
  var dlBtns = document.querySelectorAll(".dl");
  if(OFFLINE) document.getElementById("dlOffline").hidden = true;
  if(window.claude && typeof window.claude.use === "function"){
    dlBtns.forEach(function(b){ b.hidden = true; });
    window.claude.use("downloads").then(function(d){
      downloads = d;
      if(d) dlBtns.forEach(function(b){ if(!(OFFLINE && b.id==="dlOffline")) b.hidden = false; });
      else { var lb = document.getElementById("dlLists"); lb.textContent = "Copy my Heard, Loved, ratings & notes"; lb.hidden = false; }
    }, function(){});
  }
  showCount(); renderProgress(); renderNotes(); albumOfDay();
  if(!/^#mpg1-/i.test(location.hash || "")) generate();
  route();
  initRemote();
  initDesktop();
})();
