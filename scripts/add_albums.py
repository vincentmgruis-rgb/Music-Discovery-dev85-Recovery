"""Add a reviewed batch of new albums to albums.js, keytracks.txt and classifications.js.

Usage: python3 scripts/add_albums.py data/additions/<batch>.json [--dry-run]

The batch file is a JSON list. Each item:
  {"row": [title, artist, year, mood, genre, sound note, when to play, canon 0/1, length 1/2/3, "style codes", listening prompt],
   "tracks": ["Track", "Track@Other Artist"],      key tracks for keytracks.txt (1-3)
   "conf": "high" | "medium" | "low",              confidence in the classification
   "why": "why it belongs in these styles",
   "ev": "source URL or name (empty if not checked against a source)"}
Checks before writing: 11 fields, known mood/genre/style codes, year range, and no duplicate title+artist
(also after normalizing case, accents, punctuation and a leading "The"). Writes nothing if any item fails.
"""
import json, re, sys, unicodedata
from mpgdata import Albums, Classes, load_genres, APP

MOODS = {"chill", "energetic", "moody", "dreamy"}

def norm(s):
    s = unicodedata.normalize("NFD", s.lower())
    s = "".join(c for c in s if unicodedata.category(c) != "Mn")
    return re.sub(r"[^a-z0-9]", "", re.sub(r"^the ", "", s))

def main():
    path = sys.argv[1]; dry = "--dry-run" in sys.argv
    items = json.load(open(path, encoding="utf-8"))
    G = load_genres(); home = {c: g for g in G for c in G[g]["styles"]}
    A = Albums(); C = Classes()
    seen = {norm(r[0]) + "|" + norm(r[1]) for r in A.rows()}
    problems, kt = [], []
    for it in items:
        r = it["row"]; at = (r[0] if r else "?") + " — " + (r[1] if len(r) > 1 else "?")
        if len(r) != 11: problems.append(at + ": needs 11 fields"); continue
        if r[3] not in MOODS: problems.append(at + ": bad mood " + str(r[3]))
        if r[4] not in G: problems.append(at + ": unknown genre " + str(r[4]))
        if not isinstance(r[2], int) or not 1000 < r[2] < 2031: problems.append(at + ": bad year")
        if r[7] not in (0, 1) or r[8] not in (1, 2, 3): problems.append(at + ": bad canon/length")
        bad = [c for c in r[9].split() if c not in home]
        if bad: problems.append(at + ": unknown styles " + " ".join(bad))
        if len(r[5]) < 25: problems.append(at + ": sound note under 25 characters")
        k = norm(r[0]) + "|" + norm(r[1])
        if k in seen: problems.append(at + ": already in the collection"); continue
        seen.add(k)
        if not it.get("tracks"): problems.append(at + ": add 1-3 key tracks")
        kt.append(r[0] + "|" + r[1] + "|" + ";".join(it.get("tracks", [])))
    if problems:
        print("\n".join("problem: " + p for p in problems)); sys.exit(1)
    if dry:
        print("would add %d albums" % len(items)); return
    for it in items:
        r = it["row"]; A.append(r)
        rec = {"status": "added", "conf": it.get("conf", "medium"), "p": r[4], "st": r[9], "why": it.get("why", ""), "ev": it.get("ev", ""),
               "rev": it.get("rev", ""), "ver": it.get("ver", "")}
        C.recs[r[0] + "|" + r[1]] = rec
    A.save(); C.save()
    label = items[0].get("ver", "")
    with open(APP + "/keytracks.txt", "a", encoding="utf-8") as f:
        f.write("\n# Added in v" + label + " (" + path.split("/")[-1] + ")\n" + "\n".join(kt) + "\n")
    print("added %d albums; %d classification records in total" % (len(items), len(C.recs)))

if __name__ == "__main__":
    main()
