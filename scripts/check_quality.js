// Checks added albums against "What a finished album needs" (docs/TIER3_PLAN.md, section 3) and reports
// the balance of each style. Exits with code 1 if any added album fails a required check.
//
// Usage: node scripts/check_quality.js [--ver 1.4.0] [--styles code,code] [--json out.json]
//   --ver     only albums added in that release (default: every album with status "added")
//   --styles  only report balance for these styles (default: every style an added album carries)
//
// Required for every added album (FAIL):
//   full 11-field row with a sound note of 25+ characters, a when-to-play text and a listening prompt;
//   1-3 key tracks in app/keytracks.txt; a record with conf (high/medium/low) and why; ev, or a why that says the
//   album was not checked against a source; no duplicate after normalizing title and artist.
// Fit (WARN): a style tag whose era (deep.js) starts more than 4 years after the release needs a why that explains
//   the forerunner; the primary genre should be the home genre of at least one of the album's styles.
// Balance (reported per style): decades covered, canon/deep-cut mix, key artists covered, most albums by one artist.
const fs = require("fs"), path = require("path"), dir = path.join(__dirname, "..", "app") + "/";
global.window = {};
for (const f of ["genres.js", "albums.js", "deep.js", "classifications.js", "keytracks.js"]) eval(fs.readFileSync(dir + f, "utf8"));
const G = (typeof MPG_GENRES !== "undefined") ? MPG_GENRES : window.MPG_GENRES, A = (typeof MPG_ALBUMS !== "undefined") ? MPG_ALBUMS : window.MPG_ALBUMS;
const CLS = window.MPG_CLASS || {}, D = window.MPG_DEEP || { s: {} }, KT = (typeof MPG_TRACKS !== "undefined") ? MPG_TRACKS : {};
const arg = process.argv, opt = k => { const i = arg.indexOf(k); return i > 0 ? arg[i + 1] : null; };
const ver = opt("--ver"), only = (opt("--styles") || "").split(",").filter(Boolean), out = opt("--json");
const home = {}; for (const g in G) for (const c in G[g].styles) home[c] = g;
const start = {}; for (const c in D.s) { const m = String(D.s[c].era || "").match(/(\d{4})s?/); if (m) start[c] = +m[1]; }
const norm = s => String(s).toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/^the /, "").replace(/[^a-z0-9]/g, "");
const byKey = {}, seen = {}; A.forEach(r => { byKey[r[0] + "|" + r[1]] = r; const n = norm(r[0]) + "|" + norm(r[1]); seen[n] = (seen[n] || 0) + 1; });
const added = Object.keys(CLS).filter(k => CLS[k].status === "added" && (!ver || CLS[k].ver === ver));
const fails = [], warns = [];
for (const k of added) {
  const r = byKey[k], x = CLS[k], at = k.replace("|", " — ");
  if (!r) { fails.push(at + ": record has no album"); continue; }
  if (r.length !== 11) fails.push(at + ": row has " + r.length + " fields");
  if (String(r[5]).length < 25) fails.push(at + ": sound note under 25 characters");
  if (!String(r[6]).trim()) fails.push(at + ": no when-to-play text");
  if (String(r[10]).length < 20) fails.push(at + ": listening prompt missing or too short");
  const t = KT[k]; if (!t || !t.length || t.length > 3) fails.push(at + ": needs 1-3 key tracks (has " + (t ? t.length : 0) + ")");
  if (!["high", "medium", "low"].includes(x.conf)) fails.push(at + ": conf missing");
  if (!x.why) fails.push(at + ": why missing");
  if (!x.ev && !/not (individually )?checked against a source/i.test(x.why || "")) fails.push(at + ": no evidence and the why does not say it was unchecked");
  if (seen[norm(r[0]) + "|" + norm(r[1])] > 1) fails.push(at + ": duplicate after normalizing");
  const st = String(r[9]).split(/\s+/).filter(Boolean);
  if (!st.some(c => home[c] === r[4])) warns.push(at + ": primary genre " + r[4] + " is not the home genre of any of its styles (" + st.join(" ") + ")");
  st.forEach(c => { if (start[c] && r[2] < start[c] - 4 && !/forerunner|before it|lineage|key artist/i.test(x.why || "")) warns.push(at + ": released " + r[2] + ", before " + G[home[c]].styles[c].n + " (~" + start[c] + "), and the why doesn't explain the forerunner"); });
}
// balance
const styles = only.length ? only : [...new Set(added.flatMap(k => byKey[k] ? String(byKey[k][9]).split(/\s+/) : []))].filter(c => home[c]).sort();
const bal = styles.map(c => {
  const rs = A.filter(r => String(r[9]).split(/\s+/).includes(c)), S = G[home[c]].styles[c];
  const dec = [...new Set(rs.map(r => Math.floor(r[2] / 10) * 10))].sort();
  const artists = {}; rs.forEach(r => artists[r[1]] = (artists[r[1]] || 0) + 1);
  const top = Object.entries(artists).sort((a, b) => b[1] - a[1])[0] || ["", 0];
  const covered = (S.a || []).filter(a => rs.some(r => r[1].toLowerCase().includes(a.toLowerCase())));
  return { code: c, name: S.n, albums: rs.length, decades: dec.length, decadeList: dec.map(d => d + "s").join(" "), canon: rs.filter(r => r[7]).length,
    deep: rs.filter(r => !r[7]).length, keyArtists: covered.length + "/" + (S.a || []).length, mostByOneArtist: top[1] + " (" + top[0] + ")" };
});
const thin = bal.filter(b => b.decades < 2 || b.canon === 0 || b.deep === 0);
console.log("check_quality: " + added.length + " added albums" + (ver ? " in v" + ver : "") + ", " + fails.length + " failures, " + warns.length + " fit warnings, " +
  bal.length + " styles balanced-checked (" + thin.length + " with a single decade or no canon/deep-cut mix)");
fails.slice(0, 40).forEach(f => console.log("  FAIL " + f));
warns.slice(0, 40).forEach(w => console.log("  WARN " + w));
if (arg.includes("--balance")) bal.forEach(b => console.log("  " + b.code.padEnd(11) + String(b.albums).padStart(3) + " albums · " + b.decades + " decades [" + b.decadeList + "] · canon " + b.canon + " / deep " + b.deep + " · key artists " + b.keyArtists + " · most by one artist " + b.mostByOneArtist));
if (out) fs.writeFileSync(out, JSON.stringify({ fails, warns, balance: bal }, null, 1));
if (fails.length) process.exit(1);
