const fs=require('fs'),path=require('path');
const root=path.join(__dirname,'..');
const profiles=JSON.parse(fs.readFileSync(path.join(root,'data/artist_profiles.json'),'utf8'));
const rel=JSON.parse(fs.readFileSync(path.join(root,'data/artist_relationships.json'),'utf8'));
const required=["Lou Reed", "Patti Smith", "Neil Young", "Robert Plant", "Ronnie James Dio", "Rakim", "André 3000", "MF DOOM", "JAY-Z", "Pusha T", "Marvin Gaye", "Curtis Mayfield", "Sade", "D’Angelo", "Erykah Badu", "Aphex Twin", "Autechre", "The Chemical Brothers", "Burial", "Giorgio Moroder", "John Coltrane", "Thelonious Monk", "Alice Coltrane", "Youssou N’Dour", "King Sunny Adé"];
for(const name of required){
 const p=profiles.find(x=>x.artist===name); if(!p) throw new Error('Missing artist '+name);
 const d=p.dossier; if(!d) throw new Error('Missing dossier '+name);
 for(const k of ['overview','musicalLanguage','creativeMethod']) if(!d[k]||d[k].length<250) throw new Error(name+' insufficient '+k);
 if(!Array.isArray(d.careerPeriods)||d.careerPeriods.length!==3) throw new Error(name+' requires three career periods');
 if(d.careerPeriods.some(x=>!x.period||!x.detail||x.detail.length<150||!Array.isArray(x.recordings)||x.recordings.length<3)) throw new Error(name+' incomplete career period');
 if(!Array.isArray(d.listeningQuestions)||d.listeningQuestions.length<4) throw new Error(name+' requires four listening prompts');
 if(!Array.isArray(p.sources)||p.sources.length<3||p.sources.some(s=>!/^https:\/\//.test(s.url))) throw new Error(name+' requires three HTTPS sources');
}
const newEdges=[['Patti Smith','Lou Reed','influence'],['Robert Plant','Led Zeppelin','band_member'],['Ronnie James Dio','Black Sabbath','band_member'],['André 3000','OutKast','band_member'],['MF DOOM','Madlib','collaboration'],['JAY-Z','Roc-A-Fella Records','label_association'],['Pusha T','Clipse','band_member'],['Marvin Gaye','Motown','label_association'],['Curtis Mayfield','The Impressions','band_member'],['D’Angelo','The Soulquarians','collective_member'],['Erykah Badu','The Soulquarians','collective_member'],['Aphex Twin','Rephlex Records','label_association'],['Autechre','Warp Records','label_association'],['Burial','Hyperdub','label_association'],['Giorgio Moroder','Donna Summer','collaboration'],['John Coltrane','Thelonious Monk','collaboration'],['Alice Coltrane','John Coltrane','collaboration'],['Youssou N’Dour','Étoile de Dakar','band_member'],['King Sunny Adé','African Beats','band_member'],['Lou Reed','The Velvet Underground','band_member'],['Neil Young','Buffalo Springfield','band_member'],['Rakim','Eric B.','collaboration']];
for(const [a,b,t] of newEdges) if(!rel.some(e=>e.from===a&&e.to===b&&e.type===t&&/^https:\/\//.test(e.sourceUrl||''))) throw new Error('Missing sourced edge '+a+' -> '+b);
if(profiles.length<75) throw new Error('Expected at least 75 total artist profiles');
console.log('check_dev64: 25 extensive artist dossiers, 75 career periods, 100 listening prompts, 75+ HTTPS source links and 22 sourced relationships passed.');
