// Automated triage for the genre accuracy review. These checks only point a reviewer at albums worth a look; a flag is
// not evidence that the classification is wrong.
//
// Usage: node scripts/triage.js [--all] [--json out.json]
//   Without --all, albums whose current genre and styles match a record in classifications.js (reviewed, or added after
//   the candidate and quality checks) are skipped.
// Checks: primary genre is not the home genre of any style; release year more than 4 years before the style's era
// (from deep.js); more than four style tags; the artist's other albums are mostly another genre (single-artist
// releases only); possible duplicate titles; sound note missing or very short (under 25 characters).
const fs = require("fs"), path = require("path"), dir = path.join(__dirname, "..", "app") + "/";
global.window = {};
for (const f of ["genres.js", "albums.js", "deep.js", "classifications.js"]) eval(fs.readFileSync(dir + f, "utf8"));
const G = (typeof MPG_GENRES !== "undefined") ? MPG_GENRES : window.MPG_GENRES, A = (typeof MPG_ALBUMS !== "undefined") ? MPG_ALBUMS : window.MPG_ALBUMS;
const D = window.MPG_DEEP, CLS = window.MPG_CLASS || {}, all = process.argv.includes("--all");
const ji = process.argv.indexOf("--json"), out = ji > 0 ? process.argv[ji + 1] : null;
const home = {}; for (const g in G) for (const c in G[g].styles) home[c] = g;
const start = {}; for (const c in D.s) { const m = String(D.s[c].era || "").match(/(\d{4})s?/); if (m) start[c] = +m[1]; }
const norm = s => s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/^the /, "").replace(/[^a-z0-9]/g, "");
const flags = {}, add = (r, kind, f) => { const k = r[0] + "|" + r[1]; (flags[k] = flags[k] || { r, f: [], kinds: [] }).f.push(f); flags[k].kinds.push(kind); };
const VA = /^various artists$/i, byArtist = {};
A.forEach(r => (byArtist[r[1]] = byArtist[r[1]] || []).push(r));
A.forEach(r => {
  const st = String(r[9]).split(/\s+/).filter(Boolean);
  if (!st.some(c => home[c] === r[4])) add(r, "genre", "primary genre is not the home genre of any of its styles");
  st.forEach(c => { if (start[c] && r[2] < start[c] - 4) add(r, "genre", "released " + r[2] + ", before " + G[home[c]].styles[c].n + " emerged (~" + start[c] + ")"); });
  if (st.length > 4) add(r, "genre", "more than four style tags");
  const mine = byArtist[r[1]];
  if (!VA.test(r[1]) && mine.length > 1) {
    const c = {}; mine.forEach(x => c[x[4]] = (c[x[4]] || 0) + 1);
    const top = Object.keys(c).sort((a, b) => c[b] - c[a])[0];
    if (top !== r[4] && c[top] > (c[r[4]] || 0)) add(r, "genre", "artist's other albums are mostly " + G[top].name);
  }
  if (!r[5] || String(r[5]).length < 25) add(r, "note", "sound description missing or very short");
});
const t2 = {};
A.forEach(r => { const k = norm(r[0].replace(/\(.*?\)|\[.*?\]|deluxe|remaster(ed)?|edition/gi, "")) + "|" + norm(r[1].replace(/&.*$/, "")); (t2[k] = t2[k] || []).push(r); });
Object.values(t2).filter(v => v.length > 1).forEach(v => v.forEach(r => add(r, "duplicate", "possible duplicate of " + v.filter(x => x !== r).map(x => x[0] + " (" + x[2] + ")").join(", "))));
let F = Object.entries(flags), skipped = 0;
if (!all) F = F.filter(([k, x]) => {
  const rec = CLS[k]; if (!rec) return true;
  const same = rec.p === x.r[4] && String(rec.st).split(" ").sort().join(" ") === String(x.r[9]).split(" ").sort().join(" ");
  if (same) { x.f = x.f.filter((f, i) => x.kinds[i] === "note"); x.kinds = x.kinds.filter(t => t === "note"); if (!x.f.length) { skipped++; return false; } }
  return true;
});
const cnt = {}; F.forEach(([, x]) => x.kinds.forEach(t => cnt[t] = (cnt[t] || 0) + 1));
console.log("flagged albums: " + F.length + (all ? "" : " (" + skipped + " reviewed albums skipped)") + " · flags by kind: " + JSON.stringify(cnt));
if (out) fs.writeFileSync(out, JSON.stringify(F.map(([k, x]) => ({ key: k, year: x.r[2], genre: x.r[4], styles: x.r[9], flags: x.f })), null, 1));
module.exports = { flagsFor: () => Object.fromEntries(F.map(([k, x]) => [k, x.f])) };
