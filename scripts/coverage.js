// Style coverage report and expansion plan.
//
// Usage:
//   node scripts/coverage.js                 print a summary of coverage tiers
//   node scripts/coverage.js --tier 3        list the styles in one tier with their details
//   node scripts/coverage.js --plan [--out f] rewrite data/expansion_plan.json (or f) from the current data
//
// Tiers (by number of albums tagged with the style; an album counts for every style it carries):
//   Tier 1 "critical"   1-5 albums      Tier 2 "low"      6-10 albums
//   Tier 3 "developing" 11-20 albums    Tier 4 "moderate" 21-40      Tier 5 "strong" 41+
// The plan targets: Tier 1 and Tier 2 styles to at least 12 albums, Tier 3 styles +20 albums each (capped at 40),
// grouped into batches of about 100 albums (up to 10 styles in phase A, 5 in phase B), lowest coverage first. See docs/TIER3_PLAN.md.
const fs = require("fs"), path = require("path"), ROOT = path.join(__dirname, ".."), dir = ROOT + "/app/";
global.window = {};
for (const f of ["genres.js", "albums.js", "keytracks.js"]) eval(fs.readFileSync(dir + f, "utf8"));
const G = MPG_GENRES, A = MPG_ALBUMS, KT = (typeof MPG_TRACKS !== "undefined") ? MPG_TRACKS : {};
const TIERS = [[1, "critical", 1, 5], [2, "low", 6, 10], [3, "developing", 11, 20], [4, "moderate", 21, 40], [5, "strong", 41, 1e9]];
const tierOf = n => (TIERS.find(t => n >= t[2] && n <= t[3]) || [0, "empty"]);
const styles = [];
for (const g in G) for (const c in G[g].styles) {
  const rs = A.filter(r => String(r[9]).split(/\s+/).includes(c));
  const dec = {}; rs.forEach(r => { const d = Math.floor(r[2] / 10) * 10; dec[d] = (dec[d] || 0) + 1; });
  const t = tierOf(rs.length);
  styles.push({ code: c, name: G[g].styles[c].n, genre: g, albums: rs.length, tier: t[0], band: t[1],
    primaryHere: rs.filter(r => r[4] === g).length, canon: rs.filter(r => r[7] === 1).length,
    withKeyTracks: rs.filter(r => KT[r[0] + "|" + r[1]]).length, decades: Object.keys(dec).sort().map(d => d + "s:" + dec[d]).join(" "),
    keyArtists: G[g].styles[c].a || [], artistsCovered: (G[g].styles[c].a || []).filter(a => rs.some(r => r[1].toLowerCase().includes(a.toLowerCase()))) });
}
const arg = process.argv, ti = arg.indexOf("--tier");
if (ti > 0) {
  const t = +arg[ti + 1];
  styles.filter(s => s.tier === t).sort((a, b) => a.albums - b.albums || a.genre.localeCompare(b.genre)).forEach(s =>
    console.log(s.code.padEnd(11) + String(s.albums).padStart(3) + "  " + (s.genre + " / " + s.name).padEnd(52) + " canon " + s.canon + ", key tracks " + s.withKeyTracks + ", key artists covered " + s.artistsCovered.length + "/" + s.keyArtists.length + "  [" + s.decades + "]"));
} else if (arg.includes("--plan")) {
  const target = s => s.tier <= 2 ? Math.max(12, s.albums) : s.tier === 3 ? Math.min(40, s.albums + 20) : s.albums;
  const todo = styles.filter(s => s.tier >= 1 && s.tier <= 3).sort((a, b) => a.tier - b.tier || a.albums - b.albums || a.code.localeCompare(b.code));
  const batches = []; let cur = null;
  for (const s of todo) {
    const add = target(s) - s.albums; if (add <= 0) continue;
    const phase = s.tier <= 2 ? "A: lift Tier 1-2 styles to 12" : "B: Tier 3 +20";
    const maxStyles = s.tier <= 2 ? 10 : 5;
    if (!cur || cur.phase !== phase || cur.styles.length >= maxStyles || cur.albums + add > 105) { cur = { batch: batches.length + 1, phase, styles: [], albums: 0, status: "proposed" }; batches.push(cur); }
    cur.styles.push({ code: s.code, name: s.name, genre: s.genre, now: s.albums, target: target(s), add, missingKeyArtists: s.keyArtists.filter(a => !s.artistsCovered.includes(a)) });
    cur.albums += add;
  }
  const out = { generated: new Date().toISOString().slice(0, 10), rules: "Tier 1-2 styles to at least 12 albums (phase A), then Tier 3 styles +20 albums each, capped at 40 (phase B). Batches of about 100 albums (up to 10 styles in phase A, 5 in phase B), lowest coverage first. Every batch is proposed until the user approves it.",
    totals: { styles: todo.length, albumsToAdd: batches.reduce((n, b) => n + b.albums, 0), batches: batches.length }, batches };
  const oi = process.argv.indexOf("--out"), dest = oi > 0 ? process.argv[oi + 1] : ROOT + "/data/expansion_plan.json";
  fs.mkdirSync(path.dirname(dest), { recursive: true });
  fs.writeFileSync(dest, JSON.stringify(out, null, 1) + "\n");
  console.log("wrote " + path.relative(ROOT, dest) + ": " + out.totals.batches + " batches, " + out.totals.albumsToAdd + " albums across " + out.totals.styles + " styles");
} else {
  console.log(A.length + " albums, " + styles.length + " styles");
  for (const t of TIERS) {
    const s = styles.filter(x => x.tier === t[0]);
    console.log("Tier " + t[0] + " " + t[1].padEnd(10) + " (" + t[2] + (t[3] < 1e9 ? "-" + t[3] : "+") + "): " + String(s.length).padStart(3) + " styles" + (t[0] <= 2 ? "  " + s.sort((a, b) => a.albums - b.albums).map(x => x.code + " " + x.albums).join(", ") : ""));
  }
}
module.exports = { styles };
