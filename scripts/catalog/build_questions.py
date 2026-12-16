"""Build data/questions-b.json from the official catalog XLSX (Ministerstwo Infrastruktury).

Usage: python3 -I scripts/catalog/build_questions.py <catalog.xlsx> <out.json>
Keeps question text and answers 1:1. Only normalises the scope column and media file names.
"""
import hashlib
import json
import re
import sys
import unicodedata

import openpyxl


def media_key(name: str) -> str | None:
    """Stable, URL-safe key for a media file: ASCII, lowercase, dashes; extension mapped to web formats."""
    if not name:
        return None
    stem, _, ext = name.rpartition(".")
    ascii_stem = unicodedata.normalize("NFKD", stem).encode("ascii", "ignore").decode()
    ascii_stem = re.sub(r"[^a-zA-Z0-9]+", "-", ascii_stem).strip("-").lower()
    kind = {"wmv": "mp4", "jpg": "webp", "jpeg": "webp", "png": "webp"}[ext.lower()]
    # Short hash of the original name keeps keys unique ("1C127.jpg" vs "1C127_.jpg").
    digest = hashlib.sha1(name.encode("utf-8")).hexdigest()[:6]
    return f"{ascii_stem}-{digest}.{kind}"


def scope_of(raw: str, answer: str) -> str:
    s = (raw or "").strip().lower()
    if s.startswith("pod"):
        return "basic"
    if s.startswith("spec"):
        return "specialist"
    return "specialist" if answer in ("A", "B", "C") else "basic"


def main(src: str, out: str) -> None:
    ws = openpyxl.load_workbook(src, read_only=True)["katalog"]
    rows = ws.iter_rows(values_only=True)
    next(rows)
    questions = []
    for r in rows:
        cats = [c.strip() for c in str(r[10] or "").split(",")]
        if "B" not in cats:
            continue
        correct = str(r[6]).strip().upper()
        qtype = "abc" if correct in ("A", "B", "C") else "yes_no"
        clean = lambda v: (str(v).strip() if v not in (None, "") else None)
        q = {
            "id": int(r[1]),
            "text": clean(r[2]),
            "a": clean(r[3]),
            "b": clean(r[4]),
            "c": clean(r[5]),
            "correct": correct,
            "type": qtype,
            "scope": scope_of(r[8], correct),
            "points": int(r[9]),
            "media_file": clean(r[7]),
            "media": media_key(clean(r[7]) or ""),
            "en": {"text": clean(r[15]), "a": clean(r[16]), "b": clean(r[17]), "c": clean(r[18])},
            "de": {"text": clean(r[19]), "a": clean(r[20]), "b": clean(r[21]), "c": clean(r[22])},
            "ua": {"text": clean(r[23]), "a": clean(r[24]), "b": clean(r[25]), "c": clean(r[26])},
        }
        questions.append(q)
    questions.sort(key=lambda q: q["id"])
    with open(out, "w", encoding="utf-8") as f:
        json.dump({"catalog": "072026", "questions": questions}, f, ensure_ascii=False, separators=(",", ":"))
    print(f"{len(questions)} questions -> {out}")


if __name__ == "__main__":
    main(sys.argv[1], sys.argv[2])
