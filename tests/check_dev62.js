const fs=require('fs'), path=require('path');
const root=path.join(__dirname,'..');
const profiles=JSON.parse(fs.readFileSync(path.join(root,'data/artist_profiles.json'),'utf8'));
const main=fs.readFileSync(path.join(root,'app/main.template.js'),'utf8');
const required=['David Bowie','Miles Davis','Kraftwerk','Nas','Kendrick Lamar'];
for(const name of required){
 const p=profiles.find(x=>x.artist===name);
 if(!p) throw new Error('Missing artist profile: '+name);
 const d=p.dossier;
 if(!d) throw new Error('Missing comprehensive dossier: '+name);
 for(const k of ['overview','musicalLanguage','creativeMethod']) if(typeof d[k]!=='string'||d[k].length<300) throw new Error(name+' dossier field too short: '+k);
 if(!Array.isArray(d.careerPeriods)||d.careerPeriods.length<3) throw new Error(name+' needs at least three career periods');
 if(d.careerPeriods.some(x=>!x.period||!x.detail||x.detail.length<150||!Array.isArray(x.recordings)||x.recordings.length<2)) throw new Error(name+' has incomplete career period');
 if(!Array.isArray(d.listeningQuestions)||d.listeningQuestions.length<3) throw new Error(name+' needs active listening prompts');
 if(!Array.isArray(p.sources)||p.sources.length<2||p.sources.some(x=>!/^https:\/\//.test(x.url))) throw new Error(name+' needs multiple HTTPS sources');
}
if(!main.includes('function artistDossierHtml(name)')||!main.includes('artistDossierHtml(a)+artistResearchHtml(a)')) throw new Error('Dossier renderer is not integrated into artist pages');
console.log('check_dev62: 5 comprehensive dossiers, 15+ career-period entries, source links and page integration passed.');
