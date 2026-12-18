const fs=require("fs");const dir=require("path").join(__dirname,"..","app")+"/";global.window={};
eval(fs.readFileSync(dir+"genres.js","utf8"));eval(fs.readFileSync(dir+"albums.js","utf8"));
const norm=s=>s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g,"").replace(/[^a-z0-9†]/g,"");
const have=new Map(MPG_ALBUMS.map(a=>[norm(a[0])+"|"+norm(a[1]),a]));
const T={};let miss=0,nt=0;
for(const line of fs.readFileSync(dir+"keytracks.txt","utf8").split("\n")){ if(!line.trim()||line.startsWith("#"))continue;
 const p=line.split("|"); if(p.length!==3){console.log("BAD",line);continue;}
 const a=have.get(norm(p[0])+"|"+norm(p[1])); if(!a){console.log("MISS",p[0],"|",p[1]);miss++;continue;}
 const k=a[0]+"|"+a[1]; if(T[k]) console.log("DUPKT",k);
 T[k]=p[2].split(";").map(s=>s.trim()).filter(Boolean); nt+=T[k].length;}
// playlists
const ids={};for(const l of fs.readFileSync(dir+"spotify/playlists.txt","utf8").split("\n")){ if(!l.trim()||l.startsWith("#"))continue; const [n,id,s]=l.split("|"); ids[n]=[id,s==="saved"?1:0]; }
const S=[];for(const l of fs.readFileSync(dir+"spotify/targets.txt","utf8").split("\n")){ if(!l.trim())continue; const [n,t]=l.split("="); if(!ids[n]){console.log("NO ID",n);continue;}
 if(t){const [g,c]=t.split("/"); if(!MPG_GENRES[g]||(c&&!MPG_GENRES[g].styles[c])) console.log("BAD TARGET",n,t);} S.push([n,ids[n][0],ids[n][1],t]); }
const unmapped=Object.keys(ids).filter(n=>!S.find(s=>s[0]===n)); console.log("unmapped playlists:",unmapped.join(", "));
// coverage
const low=[];for(const g in MPG_GENRES){ for(const c in MPG_GENRES[g].styles){ const n=MPG_ALBUMS.filter(a=>a[9].split(" ").includes(c)&&T[a[0]+"|"+a[1]]).length; if(n<2) low.push(c+":"+n);} 
 const gn=MPG_ALBUMS.filter(a=>a[4]===g&&T[a[0]+"|"+a[1]]).length; console.log("genre",g,gn);}
console.log("albums w/ tracks",Object.keys(T).length,"tracks",nt,"missing",miss);console.log("low styles",low.join(" "));
let out="// KeyTracks for the Music Prompt Generator.\n// MPG_SOUNDS: Spotify \"The Sound of ___\" playlists (thesoundsofspotify), [name, playlist id, 1 = saved in Vince's library when checked on 2026-12-14, page (genre or genre/style; empty = Genres index)].\n// MPG_TRACKS: a few key tracks per album, keyed \"Title|Artist\" exactly as in albums.js; \"Track@Artist\" names a different performer on a compilation.\n// MPG_TRACKIDS: Spotify track ids confirmed through the Spotify connector, keyed \"Track|Artist\".\n";
out+="var MPG_SOUNDS = [\n"+S.map(s=>"  "+JSON.stringify(s)).join(",\n")+"\n];\n";
out+="var MPG_TRACKS = {\n"+Object.entries(T).map(([k,v])=>"  "+JSON.stringify(k)+": "+JSON.stringify(v)).join(",\n")+"\n};\n";
const ID=fs.existsSync(dir+"spotify/trackids.json")?JSON.parse(fs.readFileSync(dir+"spotify/trackids.json","utf8")):{};
out+="var MPG_TRACKIDS = "+JSON.stringify(ID,null,1).replace(/\n\s*/g," ")+";\n";
const V=fs.readFileSync(dir+"vincent.txt","utf8").split("\n").filter(l=>l.trim()&&!l.startsWith("#"));
V.forEach(k=>{ if(!have.has(norm(k.split("|")[0])+"|"+norm(k.split("|")[1]))) console.log("VINCE MISSING",k); });
out+="// MPG_VINCENT: \"Vincent Recommends\", the albums on Vincent's Favorite Albums Remade topster, in grid order.\nvar MPG_VINCENT = "+JSON.stringify(V)+";\n";
// singles and compilation tracks (Songs tab only)
const SG=fs.readFileSync(dir+"singles.txt","utf8").split("\n").filter(l=>l.trim()&&!l.startsWith("#")).map(l=>{ const p=l.split("|"); if(p.length!==13) throw "bad single "+l;
  p[9].split(" ").forEach(c=>{ if(!Object.values(MPG_GENRES).some(g=>g.styles[c])) console.log("SINGLE STYLE?",c); }); if(!MPG_GENRES[p[4]]) console.log("SINGLE GENRE?",p[4]);
  return [p[0],p[1],+p[2],p[3],p[4],p[5],p[6],+p[7],+p[8],p[9],p[10],p[11],p[12].split(";")]; });
out+="// MPG_SINGLES: song-only releases for the Songs tab, shaped like album rows plus [kind, tracks].\nvar MPG_SINGLES = [\n"+SG.map(r=>"  "+JSON.stringify(r)).join(",\n")+"\n];\n";
const TS=fs.readFileSync(dir+"topsongs.txt","utf8").split("\n").filter(l=>l.trim()&&!l.startsWith("#")).map(l=>{ const p=l.split("|"); const k=p[1]+"|"+p[2];
  const tr=T[k]||((SG.find(r=>r[0]+"|"+r[1]===k)||[])[12]); if(!tr) console.log("TOP NO RELEASE",l); else if(!tr.some(x=>x.split("@")[0]===p[3])) console.log("TOP NO TRACK",l);
  return [+p[0],k,p[3],p[4]]; });
out+="// MPG_TOPSONGS: Rate Your Music's all-time top songs chart, ranks 1-"+TS.length+" as pasted on 2026-12-15: [rank, \"Release|Artist\", track, RYM genre].\nvar MPG_TOPSONGS = [\n"+TS.map(r=>"  "+JSON.stringify(r)).join(",\n")+"\n];\n";
console.log("singles",SG.length,"top songs",TS.length);
fs.writeFileSync(dir+"keytracks.js",out);console.log("bytes",out.length);
