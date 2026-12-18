const fs=require('fs'),path=require('path');const root=path.join(__dirname,'..');
const read=f=>JSON.parse(fs.readFileSync(path.join(root,f),'utf8'));
const history=read('data/album_history.json');
const targets=[
['Hunky Dory','David Bowie',1971],['Station to Station','David Bowie',1976],['Scary Monsters (and Super Creeps)','David Bowie',1980],
['The River','Bruce Springsteen',1980],['Tunnel of Love','Bruce Springsteen',1987],['The Rising','Bruce Springsteen',2002],
['Everybody Knows This Is Nowhere','Neil Young',1969],["Tonight’s the Night",'Neil Young',1975],['Rust Never Sleeps','Neil Young',1979],
['Reckoning','R.E.M.',1984],['Lifes Rich Pageant','R.E.M.',1986],['New Adventures in Hi-Fi','R.E.M.',1996],
['Seventeen Seconds','The Cure',1980],['The Head on the Door','The Cure',1985],['Wish','The Cure',1992],
['Horses','Patti Smith',1975],['Radio Ethiopia','Patti Smith',1976],['Easter','Patti Smith',1978],
['Slanted and Enchanted','Pavement',1992],['Crooked Rain, Crooked Rain','Pavement',1994],['Wowee Zowee','Pavement',1995],
['Goo','Sonic Youth',1990],['Washing Machine','Sonic Youth',1995],['MTV Unplugged No. 2.0','Lauryn Hill',2002],
['John Wesley Harding','Bob Dylan',1967],['Time Out of Mind','Bob Dylan',1997],['Angles','The Strokes',2011]
];
for(const [title,artist,year] of targets){const a=history.find(x=>x.title===title&&x.artist===artist&&x.year===year);if(!a)throw Error('Missing dev71 album '+artist+' — '+title);if((a.context||'').length<180||(a.legacy||'').length<100||(a.reception||'').length<80)throw Error('Incomplete history '+title);if((a.sources||[]).length<2||a.sources.some(s=>!/^https:\/\//.test(s.url)))throw Error('Insufficient HTTPS sources '+title);}
const runtime=fs.readFileSync(path.join(root,'app/album_history.js'),'utf8');if(!runtime.includes('window.MPG_ALBUM_HISTORY = '+JSON.stringify(history)))throw Error('Album runtime out of sync');
if(history.length<376)throw Error('Album history total below dev71 minimum');
console.log(`check_dev71: ${targets.length} essential album histories, source coverage and runtime synchronization passed (${history.length} total).`);
