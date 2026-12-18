"""Write the genre accuracy audit workbook from the current data.

Usage: python3 scripts/export_audit.py ["Music Discovery Genre Accuracy Audit v1.3.0.xlsx"]

Sheets:
  Album Genre Review  one row per album, with the v1.2.1 columns plus Proposed Style Codes, Confidence and Album Key.
                      Review Status, Genre Accuracy, Evidence and Reviewer Notes come from app/classifications.js;
                      the crossover column comes from the same rules the app uses (see app/classifications.js).
  Coverage Summary    album counts per genre and per style, with live COUNTIF/SUMPRODUCT formulas and coverage tiers.
  Crossover Rules     the curated style-to-genre crossover table.
  How to Review       instructions, including how to bring reviewed rows back with scripts/import_audit.py.
Run scripts/recalc (LibreOffice) or open in Excel to compute the formulas.
"""
import json, os, subprocess, sys
from openpyxl import Workbook
from openpyxl.styles import Font, PatternFill, Alignment
from openpyxl.worksheet.datavalidation import DataValidation
from openpyxl.utils import get_column_letter
from mpgdata import APP, ROOT

VERSION = open(os.path.join(ROOT, "VERSION")).read().strip()
OUT = sys.argv[1] if len(sys.argv) > 1 else os.path.join(ROOT, "Music Discovery Genre Accuracy Audit v%s.xlsx" % VERSION)

JS = r"""
global.window={}; const fs=require('fs'), d=process.argv[1];
for (const f of ['genres.js','albums.js','classifications.js']) eval(fs.readFileSync(d+'/'+f,'utf8'));
const G=(typeof MPG_GENRES!=='undefined')?MPG_GENRES:window.MPG_GENRES, A=(typeof MPG_ALBUMS!=='undefined')?MPG_ALBUMS:window.MPG_ALBUMS;
const TAX=window.MPG_TAXONOMY, CLS=window.MPG_CLASS, home={}; for(const g in G) for(const c in G[g].styles) home[c]=g;
const rows=A.map(r=>{ const k=r[0]+'|'+r[1], rec=CLS[k]||null, st=String(r[9]).split(/\s+/).filter(Boolean), sec=[], src={};
  const add=(g,how)=>{ if(G[g] && g!==r[4] && !sec.includes(g)){ sec.push(g); src[g]=how; } };
  if(rec && Array.isArray(rec.g2)) rec.g2.forEach(g=>add(g,'reviewed'));
  else { st.forEach(c=>add(home[c],'style')); st.forEach(c=>(TAX.cross[c]||[]).forEach(g=>add(g,'cross'))); }
  const fin=(rec&&rec.not)?sec.filter(g=>!rec.not.includes(g)):sec;
  return {row:r, key:k, rec, sec:fin, src}; });
process.stdout.write(JSON.stringify({G, rows, cross:TAX.cross, home}));
"""

def main():
    data = json.loads(subprocess.check_output(["node", "-e", JS, APP]))
    G, rows, cross, home = data["G"], data["rows"], data["cross"], data["home"]
    gname = {g: G[g]["name"] for g in G}
    sname = {c: G[home[c]]["styles"][c]["n"] for c in home}
    tri = os.path.join("/tmp", "mpg-triage.json")
    subprocess.check_call(["node", os.path.join(ROOT, "scripts", "triage.js"), "--all", "--json", tri], stdout=subprocess.DEVNULL)
    flags = {x["key"]: x["flags"] for x in json.load(open(tri))}

    F = "Arial"; head = Font(name=F, bold=True, color="FFFFFF"); body = Font(name=F); fill = PatternFill("solid", fgColor="26384A")
    inp = PatternFill("solid", fgColor="FFF7D6")
    wb = Workbook(); ws = wb.active; ws.title = "Album Genre Review"
    cols = ["Row", "Album", "Artist", "Year", "Current Primary Genre", "Primary Code", "Current Styles", "Style Codes",
            "Crossover Genres (derived)", "Mood", "Sound Description", "When to Play", "Collection Tier", "Length Code",
            "Review Status", "Genre Accuracy", "Proposed Primary Genre", "Proposed Secondary Genres", "Evidence / Chart Source",
            "Reviewer Notes", "Automated Triage Flags", "Proposed Style Codes", "Confidence", "Album Key", "Crossover Source"]
    ws.append(cols)
    STATUS = {"ai-reviewed": "Reviewed (AI editorial)", "source-checked": "Reviewed (source-checked)", "added": "Added in v%s" % VERSION}
    for i, x in enumerate(rows, 1):
        r, rec = x["row"], x["rec"] or {}
        st = r[9].split()
        xg = "; ".join(gname[g] for g in x["sec"])
        xs = "; ".join(gname[g] + ": " + {"style": "style tag", "cross": "crossover rule", "reviewed": "set by review"}[x["src"].get(g, "style")] for g in x["sec"])
        status = ("Added in v%s" % rec.get("ver", VERSION)) if rec.get("status") == "added" else STATUS.get(rec.get("status"), "Needs source review")
        if rec.get("status") == "added": acc = "New album"
        elif rec.get("was"): acc = "Corrected"
        elif rec: acc = "Accurate"
        else: acc = "Unreviewed"
        notes = rec.get("why", "")
        if rec.get("was"):
            w = rec["was"]; notes += (" " if notes else "") + "Previously: " + gname.get(w.get("p", r[4]), w.get("p", "")) + " / " + w.get("st", "") + "."
        fl = [f for f in flags.get(x["key"], [])]
        ws.append([i, r[0], r[1], r[2], gname[r[4]], r[4], "; ".join(sname[c] for c in st), r[9], xg, r[3], r[5], r[6],
                   "Canon" if r[7] else "Deep cut", r[8], status, acc, None, None, rec.get("ev") or None, notes or None,
                   "; ".join(fl) if fl else "No automated flag", None, rec.get("conf") or None, x["key"], xs or None])
    n = len(rows) + 1
    widths = [6, 30, 24, 7, 16, 11, 30, 18, 28, 10, 40, 22, 11, 8, 22, 16, 18, 22, 30, 40, 34, 18, 11, 36, 36]
    for j, w in enumerate(widths, 1): ws.column_dimensions[get_column_letter(j)].width = w
    for c in ws[1]: c.font = head; c.fill = fill; c.alignment = Alignment(wrap_text=True, vertical="center")
    for row in ws.iter_rows(min_row=2, max_row=n):
        for c in row: c.font = body
        for j in (15, 16, 17, 18, 19, 20, 22, 23): row[j - 1].fill = inp
    ws.freeze_panes = "C2"; ws.auto_filter.ref = "A1:%s%d" % (get_column_letter(len(cols)), n)
    added_vers = sorted({x["rec"].get("ver", VERSION) for x in rows if x["rec"] and x["rec"].get("status") == "added"})
    dvs = [("O", ["Needs source review", "Reviewed (AI editorial)", "Reviewed (source-checked)"] + ["Added in v%s" % v for v in added_vers]),
           ("P", ["Unreviewed", "Accurate", "Needs correction", "Corrected", "Ambiguous", "Needs more evidence", "New album"]),
           ("W", ["high", "medium", "low"])]
    for col, vals in dvs:
        dv = DataValidation(type="list", formula1='"' + ",".join(vals) + '"', allow_blank=True); dv.add("%s2:%s%d" % (col, col, n)); ws.add_data_validation(dv)

    cs = wb.create_sheet("Coverage Summary")
    cs.append(["Primary Genre", "Genre Code", "Album Count", "Albums incl. crossovers"])
    order = sorted(G, key=lambda g: -sum(1 for x in rows if x["row"][4] == g))
    for g in order:
        rr = cs.max_row + 1
        cs.append([gname[g], g, "=COUNTIF('Album Genre Review'!$F$2:$F$%d,B%d)" % (n, rr),
                   "=C%d+SUMPRODUCT(--ISNUMBER(SEARCH(\"; \"&A%d&\";\",\"; \"&'Album Genre Review'!$I$2:$I$%d&\";\")))" % (rr, rr, n)])
    cs.append([]); top = cs.max_row + 1
    cs.append(["Style", "Style Code", "Tagged Album Count", "Coverage Tier", "Home Genre"])
    styles = sorted(home, key=lambda c: (sum(1 for x in rows if c in x["row"][9].split()), c))
    for c in styles:
        rr = cs.max_row + 1
        cs.append([sname[c], c, "=SUMPRODUCT(--ISNUMBER(SEARCH(\" \"&B%d&\" \",\" \"&'Album Genre Review'!$H$2:$H$%d&\" \")))" % (rr, n),
                   '=IF(C{0}<=5,"Tier 1 critical (1-5)",IF(C{0}<=10,"Tier 2 low (6-10)",IF(C{0}<=20,"Tier 3 developing (11-20)",IF(C{0}<=40,"Tier 4 moderate (21-40)","Tier 5 strong (41+)"))))'.format(rr),
                   gname[home[c]]])
    for r in (1, top):
        for c in cs[r]: c.font = head; c.fill = fill
    for row in cs.iter_rows(min_row=2):
        for c in row:
            if c.row not in (1, top): c.font = body
    for j, w in enumerate([36, 12, 18, 26, 16], 1): cs.column_dimensions[get_column_letter(j)].width = w
    cs.freeze_panes = "A2"

    cr = wb.create_sheet("Crossover Rules")
    cr.append(["Style", "Style Code", "Home Genre", "Also counts as"])
    for c in sorted(cross, key=lambda c: (home[c], c)):
        cr.append([sname[c], c, gname[home[c]], "; ".join(gname[g] for g in cross[c])])
    for c in cr[1]: c.font = head; c.fill = fill
    for row in cr.iter_rows(min_row=2):
        for c in row: c.font = body
    for j, w in enumerate([36, 12, 16, 30], 1): cr.column_dimensions[get_column_letter(j)].width = w

    hw = wb.create_sheet("How to Review")
    reviewed = sum(1 for x in rows if x["rec"] and x["rec"].get("status") != "added")
    added = sum(1 for x in rows if x["rec"] and x["rec"].get("status") == "added")
    byver = {}
    for x in rows:
        if x["rec"] and x["rec"].get("status") == "added": byver[x["rec"].get("ver", VERSION)] = byver.get(x["rec"].get("ver", VERSION), 0) + 1
    added_txt = ", ".join("%d in v%s" % (byver[v], v) for v in sorted(byver))
    for k, v in [
        ("Purpose", "Source-backed review queue for the v%s dataset: %d albums, %d with a review record and %d added with a record (%s). Every other album is original curation and still needs review. Added albums without an Evidence URL are editorial picks: check the low-confidence ones first." % (VERSION, len(rows), reviewed, added, added_txt)),
        ("What review means here", "'Reviewed (AI editorial)' means an AI assistant checked the classification and wrote its reasons in Reviewer Notes; where Evidence has a URL, the decision was checked against that source. 'Reviewed (source-checked)' is for decisions a person confirmed against the source in Evidence."),
        ("Crossover genres", "Crossover Genres (derived) are what the app now shows (Crossover Source says where each one comes from): the home genre of each style tag outside the primary genre, plus the curated rules on the Crossover Rules sheet, or the genres a review set explicitly."),
        ("Cells to edit", "Shaded columns: Review Status, Genre Accuracy, Proposed Primary Genre, Proposed Secondary Genres, Evidence / Chart Source, Reviewer Notes, Proposed Style Codes and Confidence. Leave the other columns and Album Key unchanged."),
        ("Proposing a change", "Proposed Primary Genre takes a genre name or code. Proposed Secondary Genres takes names or codes separated by semicolons and replaces the derived crossovers. Proposed Style Codes takes the full new set of codes separated by spaces."),
        ("Example", "Reckoning (R.E.M.): Review Status 'Reviewed (source-checked)', Genre Accuracy 'Corrected', Proposed Primary Genre 'Indie', Evidence 'https://en.wikipedia.org/wiki/Reckoning_(R.E.M._album)', Reviewer Notes 'Jangle pop only; no post-punk tag.', Confidence 'high'."),
        ("Bringing it back", "python3 scripts/import_audit.py \"<this file>\" writes the reviewed rows that differ from the data to data/reviews/<date>-audit-import.json. Check that file, then run python3 scripts/apply_edits.py on it and npm run build && npm test."),
        ("Evidence", "Record the chart, list or source name and, where available, rank, date and URL. Automated Triage Flags are prompts for a look, not evidence."),
        ("Duplicates and additions", "New albums go through scripts/check_candidates.js and scripts/add_albums.py (see docs/TIER3_PLAN.md), not through this sheet."),
        ("Coverage", "Coverage Summary counts update from the Album Genre Review sheet. docs/TIER3_PLAN.md sets the expansion targets by tier; no Tier 3 batch has been added yet."),
    ]:
        hw.append([k, v])
    hw.column_dimensions["A"].width = 26; hw.column_dimensions["B"].width = 120
    for row in hw.iter_rows():
        row[0].font = Font(name=F, bold=True); row[1].font = body; row[1].alignment = Alignment(wrap_text=True, vertical="top"); row[0].alignment = Alignment(vertical="top")
    wb.save(OUT)
    print("wrote %s: %d albums, %d reviewed, %d added" % (OUT, len(rows), reviewed, added))

if __name__ == "__main__":
    main()
