// Validates the album dataset, taxonomy and classification records. Exits with code 1 on any error.
// Run on its own (node scripts/check_data.js) or as the first step of npm run build.
const fs = require("fs"), path = require("path");
const dir = path.join(__dirname, "..", "app") + "/";
global.window = {};
for (const f of ["genres.js", "albums.js", "classifications.js"]) eval(fs.readFileSync(dir + f, "utf8"));
const G = (typeof MPG_GENRES !== "undefined") ? MPG_GENRES : window.MPG_GENRES;
const A = (typeof MPG_ALBUMS !== "undefined") ? MPG_ALBUMS : window.MPG_ALBUMS;
const TAX = window.MPG_TAXONOMY || {}, CLS = window.MPG_CLASS || {};
const errors = [], warnings = [];
const home = {}; for (const g in G) for (const c in G[g].styles) home[c] = g;
const MOODS = ["chill", "energetic", "moody", "dreamy"];
const norm = s => String(s).toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/^the /, "").replace(/[^a-z0-9]/g, "");
const keys = {}, nkeys = {};
A.forEach((r, i) => {
  const at = "albums.js row " + (i + 1) + " (" + r[0] + " — " + r[1] + ")";
  if (!Array.isArray(r) || r.length !== 11) { errors.push(at + ": expected 11 fields, found " + (r && r.length)); return; }
  if (!r[0] || !r[1]) errors.push(at + ": missing title or artist");
  if (!Number.isInteger(r[2]) || r[2] < 1000 || r[2] > 2030) errors.push(at + ": bad year " + r[2]);
  if (!MOODS.includes(r[3])) errors.push(at + ": bad mood " + r[3]);
  if (!G[r[4]]) errors.push(at + ": unknown genre " + r[4]);
  if (r[7] !== 0 && r[7] !== 1) errors.push(at + ": canon must be 0 or 1");
  if (![1, 2, 3].includes(r[8])) errors.push(at + ": length must be 1, 2 or 3");
  const st = String(r[9]).split(/\s+/).filter(Boolean);
  if (!st.length) errors.push(at + ": no style codes");
  st.forEach(c => { if (!home[c]) errors.push(at + ": unknown style code " + c); });
  if (new Set(st).size !== st.length) warnings.push(at + ": repeated style code");
  const k = r[0] + "|" + r[1]; if (keys[k]) errors.push(at + ": duplicate title|artist"); keys[k] = r;
  const nk = norm(r[0]) + "|" + norm(r[1]); if (nkeys[nk] && nkeys[nk] !== r) errors.push(at + ": duplicate after normalizing title and artist"); nkeys[nk] = r;
});
for (const c in (TAX.cross || {})) {
  if (!home[c]) errors.push("classifications.js cross: unknown style code " + c);
  (TAX.cross[c] || []).forEach(g => { if (!G[g]) errors.push("classifications.js cross." + c + ": unknown genre " + g); if (g === home[c]) warnings.push("classifications.js cross." + c + ": " + g + " is already its home genre"); });
}
const STATUS = ["ai-reviewed", "source-checked", "added"], CONF = ["high", "medium", "low"];
for (const k in CLS) {
  const x = CLS[k], r = keys[k], at = "classifications.js " + k;
  if (!r) { errors.push(at + ": no album with this exact title|artist"); continue; }
  if (!STATUS.includes(x.status)) errors.push(at + ": status must be one of " + STATUS.join(", "));
  if (!CONF.includes(x.conf)) errors.push(at + ": conf must be one of " + CONF.join(", "));
  if (x.p && x.p !== r[4]) errors.push(at + ": p=" + x.p + " but albums.js has " + r[4]);
  if (x.st && x.st.split(/\s+/).sort().join(" ") !== String(r[9]).split(/\s+/).sort().join(" ")) errors.push(at + ": st does not match albums.js styles (" + r[9] + ")");
  (x.g2 || []).forEach(g => { if (!G[g]) errors.push(at + ": unknown crossover genre " + g); if (g === r[4]) errors.push(at + ": crossover equals primary"); });
  (x.not || []).forEach(g => { if (!G[g]) errors.push(at + ": unknown genre in not " + g); });
  if (x.was) { if (x.was.p && !G[x.was.p]) errors.push(at + ": was.p unknown genre"); (x.was.st || "").split(/\s+/).filter(Boolean).forEach(c => { if (!home[c]) errors.push(at + ": was.st unknown style " + c); }); }
  if (x.status !== "added" && !x.why) errors.push(at + ": reviewed records need a reason (why)");
  if (x.status === "source-checked" && !x.ev) errors.push(at + ": source-checked records need evidence (ev)");
}
const reviewed = Object.values(CLS).filter(x => x.status !== "added").length, added = Object.values(CLS).filter(x => x.status === "added").length;
console.log("check_data: " + A.length + " albums, " + Object.keys(home).length + " styles, " + Object.keys(TAX.cross || {}).length + " crossover rules, " + reviewed + " reviewed records, " + added + " added records, " + warnings.length + " warnings, " + errors.length + " errors");
warnings.slice(0, 20).forEach(w => console.log("  warning: " + w));
if (errors.length) { errors.slice(0, 50).forEach(e => console.log("  ERROR: " + e)); process.exit(1); }
