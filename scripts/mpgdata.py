"""Shared helpers for reading and writing the app's data files from Python.

albums.js keeps one album per line in a fixed format; classifications.js keeps one review record per line inside
window.MPG_CLASS. These helpers round-trip both files byte-for-byte, so a script that changes one album changes one line.

Used by scripts/apply_edits.py, scripts/import_audit.py and scripts/export_audit.py.
"""
import json, os, re, subprocess

ROOT = os.path.normpath(os.path.join(os.path.dirname(os.path.abspath(__file__)), ".."))
APP = os.path.join(ROOT, "app")
ALBUMS = os.path.join(APP, "albums.js")
CLASSES = os.path.join(APP, "classifications.js")
FIELDS = ["title", "artist", "year", "mood", "genre", "note", "when", "canon", "length", "styles", "prompt"]


def fmt_row(r, comma=True):
    s = "  [" + ", ".join(json.dumps(x, ensure_ascii=False) for x in r[:7]) + ", " + str(r[7]) + "," + str(r[8]) + ", " + \
        json.dumps(r[9], ensure_ascii=False) + ", " + json.dumps(r[10], ensure_ascii=False) + "]"
    return s + ("," if comma else "")


class Albums:
    """albums.js as a list of rows, keeping the header comments and line order."""

    def __init__(self, path=ALBUMS):
        self.path = path
        self.lines = open(path, encoding="utf-8").read().split("\n")
        self.idx = [i for i, l in enumerate(self.lines) if l.startswith("  [")]

    def rows(self):
        return [json.loads(self.lines[i].strip().rstrip(",")) for i in self.idx]

    def find(self, key):
        """key is 'Title|Artist' exactly as in the file. Returns (line index, row) or (None, None)."""
        for i in self.idx:
            r = json.loads(self.lines[i].strip().rstrip(","))
            if r[0] + "|" + r[1] == key:
                return i, r
        return None, None

    def set(self, i, r):
        self.lines[i] = fmt_row(r, self.lines[i].rstrip().endswith(","))

    def append(self, r):
        last = self.idx[-1]
        if not self.lines[last].rstrip().endswith(","):
            self.lines[last] = self.lines[last].rstrip() + ","
        self.lines.insert(last + 1, fmt_row(r, False))
        self.idx.append(last + 1)

    def save(self):
        open(self.path, "w", encoding="utf-8").write("\n".join(self.lines))


def load_js_object(path, name):
    """Evaluate a window.NAME = {...} file with node and return the object as Python data."""
    code = "global.window={};eval(require('fs').readFileSync(%s,'utf8'));process.stdout.write(JSON.stringify(window.%s))" % (json.dumps(path), name)
    return json.loads(subprocess.check_output(["node", "-e", code]))


def load_genres():
    code = "global.window={};eval(require('fs').readFileSync(%s,'utf8'));process.stdout.write(JSON.stringify(typeof MPG_GENRES!=='undefined'?MPG_GENRES:window.MPG_GENRES))" % json.dumps(os.path.join(APP, "genres.js"))
    return json.loads(subprocess.check_output(["node", "-e", code]))


REC_ORDER = ["status", "conf", "p", "st", "g2", "not", "was", "why", "ev", "rev", "ver"]


def fmt_record(key, rec):
    parts = []
    for k in REC_ORDER + sorted(k for k in rec if k not in REC_ORDER):
        if k in rec and rec[k] not in (None, "", []):
            parts.append(k + ": " + json.dumps(rec[k], ensure_ascii=False))
    return "  " + json.dumps(key, ensure_ascii=False) + ": {" + ", ".join(parts) + "}"


class Classes:
    """The MPG_CLASS block of classifications.js."""

    START = "window.MPG_CLASS = {"

    def __init__(self, path=CLASSES):
        self.path = path
        self.text = open(path, encoding="utf-8").read()
        self.recs = load_js_object(path, "MPG_CLASS")

    def save(self):
        a = self.text.index(self.START) + len(self.START)
        b = self.text.index("\n};", a)
        body = ",\n".join(fmt_record(k, self.recs[k]) for k in self.recs)
        self.text = self.text[:a] + ("\n" + body if body else "") + self.text[b:]
        open(self.path, "w", encoding="utf-8").write(self.text)
