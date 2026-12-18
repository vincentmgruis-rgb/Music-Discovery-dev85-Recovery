// Check candidate albums (for example a pasted RYM/AOTY chart) before they are added.
//
// Usage: node scripts/check_candidates.js candidates.csv [--style code] [--out data/additions/draft.json]
//   candidates.csv: a header row and then one album per row. Columns (any order; only title and artist are required):
//     title, artist, year, genre, styles, source, rank, rating
//   Tab-separated and JSON (a list of objects with the same keys) also work.
//   --style  the style the candidates are meant to fill; used when a row has no styles of its own.
//   --out    write the candidates that pass as a draft batch for scripts/add_albums.py. The draft leaves the sound
//            note, "when" and listening prompt empty, so add_albums.py refuses it until a person fills them in.
//
// Each candidate is reported as one of:
//   NEW          not in the collection
//   DUPLICATE    same title and artist after normalizing case, accents, punctuation, "The" and edition words
//   CHECK        possible duplicate (same artist with a similar title) or a problem to look at (unknown codes,
//                year far before the style's era, missing year)
// Chart data is treated as candidate evidence, not as a decision: a person still checks fit, year and provenance.
const fs = require("fs"), path = require("path"), dir = path.join(__dirname, "..", "app") + "/";
global.window = {};
for (const f of ["genres.js", "albums.js", "deep.js"]) eval(fs.readFileSync(dir + f, "utf8"));
const G = MPG_GENRES, A = MPG_ALBUMS, D = window.MPG_DEEP || { s: {} };
const home = {}; for (const g in G) for (const c in G[g].styles) home[c] = g;
const start = {}; for (const c in D.s) { const m = String(D.s[c].era || "").match(/(\d{4})s?/); if (m) start[c] = +m[1]; }
const norm = s => String(s || "").toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "")
  .replace(/\((deluxe|remaster(ed)?|expanded|anniversary)[^)]*\)|\[(deluxe|remaster(ed)?)[^\]]*\]/g, "").replace(/^the /, "").replace(/[^a-z0-9]/g, "");
const arg = process.argv, file = arg[2];
if (!file) { console.log("usage: node scripts/check_candidates.js candidates.csv [--style code] [--out draft.json]"); process.exit(1); }
const opt = k => { const i = arg.indexOf(k); return i > 0 ? arg[i + 1] : null; };
const forStyle = opt("--style"), out = opt("--out");
if (forStyle && !home[forStyle]) { console.log("unknown style code " + forStyle); process.exit(1); }
function parse(text) {
  if (/^\s*\[/.test(text)) return JSON.parse(text);
  const lines = text.split(/\r?\n/).filter(l => l.trim()), sep = lines[0].includes("\t") ? "\t" : ",";
  const split = l => { const o = []; let cur = "", q = false; for (const ch of l) { if (ch === '"') q = !q; else if (ch === sep && !q) { o.push(cur); cur = ""; } else cur += ch; } o.push(cur); return o.map(x => x.trim()); };
  const head = split(lines[0]).map(h => h.toLowerCase());
  return lines.slice(1).map(l => { const v = split(l), o = {}; head.forEach((h, i) => o[h] = v[i]); return o; });
}
const cands = parse(fs.readFileSync(file, "utf8"));
const byKey = {}, byArtist = {};
A.forEach(r => { byKey[norm(r[0]) + "|" + norm(r[1])] = r; (byArtist[norm(r[1])] = byArtist[norm(r[1])] || []).push(r); });
const seen = {}, draft = [], counts = { NEW: 0, DUPLICATE: 0, CHECK: 0 };
for (const c of cands) {
  const t = c.title, a = c.artist, y = parseInt(c.year, 10), notes = [];
  if (!t || !a) { console.log("SKIP   row without title or artist: " + JSON.stringify(c)); continue; }
  const k = norm(t) + "|" + norm(a);
  let status = "NEW";
  if (byKey[k]) { status = "DUPLICATE"; notes.push("already in the collection as " + byKey[k][0] + " (" + byKey[k][2] + ")"); }
  else if (seen[k]) { status = "DUPLICATE"; notes.push("listed twice in this file"); }
  else {
    const same = (byArtist[norm(a)] || []);
    const near = same.filter(r => norm(r[0]).includes(norm(t)) || norm(t).includes(norm(r[0])));
    if (near.length) { status = "CHECK"; notes.push("similar title by the same artist: " + near.map(r => r[0] + " (" + r[2] + ")").join(", ")); }
    if (same.length) notes.push("artist has " + same.length + " album(s) here, filed under " + [...new Set(same.map(r => G[r[4]].name))].join(", "));
  }
  seen[k] = 1;
  const st = String(c.styles || forStyle || "").split(/\s+/).filter(Boolean);
  const bad = st.filter(x => !home[x]); if (bad.length) { status = status === "DUPLICATE" ? status : "CHECK"; notes.push("unknown style codes " + bad.join(" ")); }
  if (c.genre && !G[c.genre]) { status = status === "DUPLICATE" ? status : "CHECK"; notes.push("unknown genre code " + c.genre); }
  if (!y) { if (status === "NEW") status = "CHECK"; notes.push("no year"); }
  st.filter(x => home[x] && start[x] && y && y < start[x] - 4).forEach(x => { if (status === "NEW") status = "CHECK"; notes.push("released " + y + ", before " + G[home[x]].styles[x].n + " emerged (~" + start[x] + "); fine for a forerunner, but say why"); });
  const genre = c.genre || (st.length && home[st[0]]) || "";
  counts[status]++;
  console.log(status.padEnd(10) + t + " — " + a + (y ? " (" + y + ")" : "") + (genre ? " [" + genre + (st.length ? ": " + st.join(" ") : "") + "]" : "") + (c.source ? " · " + c.source : "") + (notes.length ? "\n           " + notes.join("\n           ") : ""));
  if (status === "NEW" && out) draft.push({ row: [t, a, y || 0, "chill", genre, "", "", 0, 2, st.join(" "), ""], tracks: [], conf: "medium",
    why: "Candidate from " + (c.source || "a chart") + (c.rank ? " (rank " + c.rank + ")" : "") + "; fill in mood, canon, length, note, when, prompt and tracks.", ev: c.source || "", rev: "", ver: "" });
}
console.log("\n" + cands.length + " candidates: " + counts.NEW + " new, " + counts.CHECK + " to check, " + counts.DUPLICATE + " duplicates");
if (out) { fs.writeFileSync(out, JSON.stringify(draft, null, 1) + "\n"); console.log("wrote " + draft.length + " draft rows to " + out + " (fill the empty fields before running add_albums.py)"); }
