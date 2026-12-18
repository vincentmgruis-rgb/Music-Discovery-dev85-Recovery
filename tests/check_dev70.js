const fs=require('fs'),path=require('path');const root=path.join(__dirname,'..');
const read=f=>JSON.parse(fs.readFileSync(path.join(root,f),'utf8'));
const history=read('data/album_history.json');
const targets=[
['The Times They Are A-Changin’','Bob Dylan',1964],['Another Side of Bob Dylan','Bob Dylan',1964],
['First Impressions of Earth','The Strokes',2006],['The New Abnormal','The Strokes',2020],
['Blue','Joni Mitchell',1971],['Court and Spark','Joni Mitchell',1974],['Hejira','Joni Mitchell',1976],
['77','Talking Heads',1977],['Fear of Music','Talking Heads',1979],['The Clash','The Clash',1977],['London Calling','The Clash',1979],['Sandinista!','The Clash',1980],
['The Smiths','The Smiths',1984],['The Queen Is Dead','The Smiths',1986],['Talking Book','Stevie Wonder',1972],['Innervisions','Stevie Wonder',1973],['Songs in the Key of Life','Stevie Wonder',1976],
['Dirty Mind','Prince',1980],['Fleetwood Mac','Fleetwood Mac',1975],['Tusk','Fleetwood Mac',1979],['Selected Ambient Works 85–92','Aphex Twin',1992],['Richard D. James Album','Aphex Twin',1996],
['I Never Loved a Man the Way I Love You','Aretha Franklin',1967],['Lady Soul','Aretha Franklin',1968]
];
for(const [title,artist,year] of targets){const a=history.find(x=>x.title===title&&x.artist===artist&&x.year===year);if(!a)throw Error('Missing dev70 album '+artist+' — '+title);if((a.context||'').length<180||(a.legacy||'').length<100||(a.reception||'').length<80)throw Error('Incomplete history '+title);if((a.sources||[]).length<2||a.sources.some(s=>!s.url.startsWith('https://')))throw Error('Insufficient HTTPS sources '+title);}
const runtime=fs.readFileSync(path.join(root,'app/album_history.js'),'utf8');if(!runtime.includes('window.MPG_ALBUM_HISTORY = '+JSON.stringify(history)))throw Error('Album runtime out of sync');
if(history.length<349)throw Error('Album history total below dev70 minimum');
console.log(`check_dev70: ${targets.length} essential album histories, source coverage and runtime synchronization passed (${history.length} total).`);
