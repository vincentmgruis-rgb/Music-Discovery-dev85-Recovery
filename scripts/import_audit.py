"""Turn reviewed rows of the audit workbook into a batch for scripts/apply_edits.py.

Usage: python3 scripts/import_audit.py "Music Discovery Genre Accuracy Audit v1.3.0.xlsx" [out.json]

Reads the "Album Genre Review" sheet. A row is imported when its Review Status starts with "Reviewed" and either
it proposes a change (Proposed Primary Genre, Proposed Secondary Genres or Proposed Style Codes) or it has no review
record in app/classifications.js yet. Rows are matched by Album Key (Title|Artist), so sorting or filtering the sheet
is safe. Genre names or codes are both accepted. Nothing is applied: check the output, then run
  python3 scripts/apply_edits.py <out.json>
Works with the v1.2.1 workbook too (it has no Album Key column; title and artist are used instead).
"""
import datetime, json, os, sys
from openpyxl import load_workbook
from mpgdata import Albums, Classes, load_genres, ROOT

def main():
    src = sys.argv[1]
    out = sys.argv[2] if len(sys.argv) > 2 else os.path.join(ROOT, "data", "reviews", datetime.date.today().isoformat() + "-audit-import.json")
    G = load_genres(); byname = {G[g]["name"].lower(): g for g in G}; byname.update({g: g for g in G})
    home = {c: g for g in G for c in G[g]["styles"]}
    ver = open(os.path.join(ROOT, "VERSION")).read().strip()
    A = Albums(); rows = {r[0] + "|" + r[1]: r for r in A.rows()}; C = Classes()
    ws = load_workbook(src, read_only=True)["Album Genre Review"]
    it = ws.iter_rows(values_only=True); head = [str(h or "").strip() for h in next(it)]
    col = {h: i for i, h in enumerate(head)}
    def get(r, h): i = col.get(h); return None if i is None or i >= len(r) else r[i]
    items, problems = [], []
    for r in it:
        status = str(get(r, "Review Status") or "")
        if not status.startswith("Reviewed"): continue
        key = get(r, "Album Key") or (str(get(r, "Album")) + "|" + str(get(r, "Artist")))
        if key not in rows: problems.append("no album " + key); continue
        e = {"key": key, "status": "source-checked" if "source" in status.lower() else "ai-reviewed",
             "conf": str(get(r, "Confidence") or "medium").lower(), "why": str(get(r, "Reviewer Notes") or "").strip(),
             "ev": str(get(r, "Evidence / Chart Source") or "").strip(), "rev": datetime.date.today().isoformat(), "ver": ver}
        pg = get(r, "Proposed Primary Genre")
        if pg:
            g = byname.get(str(pg).strip().lower())
            if not g: problems.append(key + ": unknown genre " + str(pg)); continue
            if g != rows[key][4]: e["genre"] = g
        sg = get(r, "Proposed Secondary Genres")
        if sg:
            gs = [byname.get(x.strip().lower()) for x in str(sg).split(";") if x.strip()]
            if None in gs: problems.append(key + ": unknown secondary genre in " + str(sg)); continue
            e["g2"] = gs
        ps = get(r, "Proposed Style Codes")
        if ps:
            st = " ".join(str(ps).split())
            bad = [c for c in st.split() if c not in home]
            if bad: problems.append(key + ": unknown style codes " + " ".join(bad)); continue
            if st.split() != rows[key][9].split(): e["styles"] = st
        changes = any(k in e for k in ("genre", "g2", "styles"))
        if not changes and key in C.recs: continue
        if e["status"] == "source-checked" and not e["ev"]: problems.append(key + ": source-checked needs Evidence"); continue
        if not e["why"]: problems.append(key + ": add Reviewer Notes"); continue
        items.append(e)
    for p in problems: print("problem: " + p)
    os.makedirs(os.path.dirname(out), exist_ok=True)
    json.dump(items, open(out, "w", encoding="utf-8"), ensure_ascii=False, indent=1)
    print("wrote %d reviewed rows to %s (%d problems). Next: python3 scripts/apply_edits.py %s" % (len(items), out, len(problems), out))

if __name__ == "__main__":
    main()
