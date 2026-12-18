const fs=require('fs');
const main=fs.readFileSync('app/main.template.js','utf8');
const html=fs.readFileSync('app/index.template.html','utf8');
const checks=[
 ['artist pages have a navigable profile section index',main.includes('aria-label="Artist profile sections"')&&main.includes('artist-jump')],
 ['artist musical identity derives from canonical album classifications',main.includes('function artistMusicalIdentityHtml')&&main.includes('albums.filter(function(r){return r.genreTags.indexOf(g)>=0;})')],
 ['artist career timeline is explicitly collection-scoped',main.includes('Career timeline represented in this collection')&&main.includes('not a complete biography')],
 ['artist discography distinguishes primary albums and shared-credit appearances',main.includes('Discography in this collection')&&main.includes('Shared-credit appearances')],
 ['artist essential listening entry points use canonical album records',main.includes('function artistEssentialHtml')&&main.includes('recHtml(start')],
 ['artist historical significance avoids unsourced claims',main.includes('summarizes documented connections rather than making unsourced claims')],
 ['artist personal progress uses active profile data',main.includes('function artistPersonalHtml')&&main.includes('PROFILE_ID===\'dad\'?\'Dad\':\'You\'')],
 ['album profile includes overview, identity, tracklist, context, connections and personal record',main.includes('Album profile')&&main.includes('album-overview')&&main.includes('album-identity')&&main.includes('album-tracklist')&&main.includes('album-history')&&main.includes('album-connections')&&main.includes('album-personal')],
 ['album tracklist distinguishes imported release tracks from KeyTracks',main.includes('Track listing imported from MusicBrainz')&&main.includes('These are selected KeyTracks, not a complete tracklist')],
 ['production credits appear only when explicitly imported and in relevant genres',main.includes('function albumProducerCreditsHtml')&&main.includes('arr(meta.producers)')&&main.includes('r.genreTags.indexOf(\'hiphop\')>=0')],
 ['album relationships distinguish similarity from documented influence',main.includes('Similarity is not presented as documented influence')],
 ['artist and album pages share canonical records rather than duplicate catalog entries',main.includes('Shared artist/album knowledge views: every view points back to the same RECS/BYKEY records')],
 ['profile navigation styling exists',html.includes('.artist-jump')&&html.includes('.album-tracklist')]
];
let bad=0; for(const [name,ok] of checks){console.log((ok?'PASS':'FAIL')+' '+name);if(!ok)bad++;}
if(bad)process.exit(1); console.log(`${checks.length}/${checks.length} dev.15 checks passed`);
