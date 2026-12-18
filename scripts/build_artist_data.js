const fs=require('fs');
const profiles=JSON.parse(fs.readFileSync('data/artist_profiles.json','utf8'));
const relationships=JSON.parse(fs.readFileSync('data/artist_relationships.json','utf8'));
fs.writeFileSync('app/artist_profiles.js','// Generated from data/artist_profiles.json; edit the JSON source instead.\nwindow.MPG_ARTIST_PROFILES = '+JSON.stringify(profiles)+';\n');
fs.writeFileSync('app/artist_relationships.js','// Generated from data/artist_relationships.json; edit the JSON source instead.\nwindow.MPG_ARTIST_RELATIONSHIPS = '+JSON.stringify(relationships)+';\n');
console.log(`Built runtime artist data: ${profiles.length} profiles, ${relationships.length} relationships.`);
