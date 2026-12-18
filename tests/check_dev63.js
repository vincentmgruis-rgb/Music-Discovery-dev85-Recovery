const fs=require('fs'),path=require('path');
const root=path.join(__dirname,'..');
const profiles=JSON.parse(fs.readFileSync(path.join(root,'data/artist_profiles.json'),'utf8'));
const rel=JSON.parse(fs.readFileSync(path.join(root,'data/artist_relationships.json'),'utf8'));
const main=fs.readFileSync(path.join(root,'app/main.template.js'),'utf8');
const required=['Aretha Franklin','Joni Mitchell','Prince','Stevie Wonder','Fela Kuti'];
for(const name of required){
 const p=profiles.find(x=>x.artist===name); if(!p) throw new Error('Missing profile '+name);
 const d=p.dossier; if(!d) throw new Error('Missing dossier '+name);
 for(const k of ['overview','musicalLanguage','creativeMethod']) if(!d[k]||d[k].length<300) throw new Error(name+' insufficient '+k);
 if(!Array.isArray(d.careerPeriods)||d.careerPeriods.length<3) throw new Error(name+' requires 3 career periods');
 if(d.careerPeriods.some(x=>!x.period||!x.detail||x.detail.length<150||!Array.isArray(x.recordings)||x.recordings.length<3)) throw new Error(name+' incomplete career period');
 if(!Array.isArray(d.listeningQuestions)||d.listeningQuestions.length<4) throw new Error(name+' requires 4 listening prompts');
 if(!Array.isArray(p.sources)||p.sources.length<3||p.sources.some(s=>!/^https:\/\//.test(s.url))) throw new Error(name+' requires 3 HTTPS sources');
}
const edges=[['Aretha Franklin','Stevie Wonder','collaboration'],['Joni Mitchell','Charles Mingus','collaboration'],['Prince','The Revolution','band_member'],['Stevie Wonder','Motown','label_association'],['Fela Kuti','Africa 70','band_member']];
for(const [a,b,t] of edges) if(!rel.some(e=>e.from===a&&e.to===b&&e.type===t&&/^https:\/\//.test(e.sourceUrl||''))) throw new Error('Missing sourced edge '+a+' -> '+b);
if(!main.includes('artistDossierHtml(name)')) throw new Error('Artist dossier renderer missing');
console.log('check_dev63: five extensive artist dossiers, 15 career periods, 20 listening prompts, 15+ source links and five cited relationships passed.');
