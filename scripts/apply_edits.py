"""Apply a reviewed batch of classification edits to albums.js and record them in classifications.js.

Usage: python3 scripts/apply_edits.py data/reviews/<batch>.json [--dry-run]

The batch file is a JSON list. Each item:
  {"key": "Title|Artist",                 exact title and artist from albums.js
   "genre": "indie",                      optional new primary genre code
   "styles": "jangle ipop",               optional new style codes (space-separated, replaces the old set)
   "g2": ["country"], "not": ["rock"],    optional explicit / suppressed crossover genres
   "status": "ai-reviewed", "conf": "high", "why": "...", "ev": "https://...", "rev": "2026-12-15", "ver": "1.3.0"}
An item with no genre or styles records a review that kept the classification ("kept" decisions count as reviewed).
The script refuses unknown codes and missing albums, and keeps the previous values in the record's "was" field.
An album whose record has status "added" keeps that status, its evidence and version; the edit's why is appended.
Run node scripts/check_data.js afterwards (npm run build does it for you).
"""
import json, sys
from mpgdata import Albums, Classes, load_genres

def main():
    path = sys.argv[1]; dry = "--dry-run" in sys.argv
    edits = json.load(open(path, encoding="utf-8"))
    G = load_genres(); home = {c: g for g in G for c in G[g]["styles"]}
    A = Albums(); C = Classes(); changed = kept = 0; problems = []
    for e in edits:
        k = e["key"]; i, r = A.find(k)
        if i is None: problems.append("no album " + k); continue
        g = e.get("genre", r[4]); st = e.get("styles", r[9])
        if g not in G: problems.append(k + ": unknown genre " + g); continue
        bad = [c for c in st.split() if c not in home]
        if bad: problems.append(k + ": unknown styles " + " ".join(bad)); continue
        for x in e.get("g2", []) + e.get("not", []):
            if x not in G: problems.append(k + ": unknown genre " + x)
        rec = {x: e[x] for x in ("status", "conf", "g2", "not", "why", "ev", "rev", "ver") if x in e}
        rec.setdefault("status", "ai-reviewed")
        prev = C.recs.get(k, {})
        if g != r[4] or st.split() != r[9].split():
            was = dict(prev.get("was") or {})
            was.setdefault("p", r[4]); was.setdefault("st", r[9])
            rec["was"] = was; r[4] = g; r[9] = st; A.set(i, r); changed += 1
        else:
            if prev.get("was"): rec["was"] = prev["was"]
            kept += 1
        rec["p"] = g; rec["st"] = st
        if prev.get("status") == "added":
            # An album added in an earlier batch keeps its provenance (status, evidence, version, why);
            # the later edit is appended to its why so both decisions stay visible.
            keep = dict(prev); keep["p"] = g; keep["st"] = st
            if rec.get("why") and rec["why"] not in keep.get("why", ""):
                keep["why"] = (keep.get("why", "") + " Later edit (" + rec.get("rev", "") + "): " + rec["why"]).strip()
            if "was" in rec: keep["was"] = rec["was"]
            rec = keep
        C.recs[k] = rec
    if problems:
        print("\n".join("problem: " + p for p in problems)); sys.exit(1)
    if not dry:
        A.save(); C.save()
    print(("would apply" if dry else "applied") + ": %d changed, %d kept, %d records in total" % (changed, kept, len(C.recs)))

if __name__ == "__main__":
    main()
