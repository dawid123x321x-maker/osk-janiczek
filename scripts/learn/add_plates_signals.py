"""Adds plates (T) and traffic light signals (S) to src/content/signs.json.

Names: the annex list of Dz.U. 2019 poz. 2310 (T-1a and T-32 as amended by Dz.U. 2021 poz. 2065).
Meanings: the verbatim units already in signs.json that mention the plate, units from § 3 and § 15
that mention no other sign, and § 95-99 for the signals. Source data: plates_signals_source.json.
Images: public/znaki/<code>.svg (plates: Wikimedia Commons / @road-signs/pl; signals drawn locally).

Usage: python3 -I scripts/learn/add_plates_signals.py
"""
import json, re
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
SIGNS = ROOT / "src" / "content" / "signs.json"
SRC = Path(__file__).with_name("plates_signals_source.json")
IMAGES = ROOT / "public" / "znaki"


def key(code):
    n = re.findall(r"\d+", code)[0]
    return (int(n), code)


def main():
    data = json.loads(SIGNS.read_text(encoding="utf-8"))
    src = json.loads(SRC.read_text(encoding="utf-8"))
    signs = [s for s in data["signs"] if s["group"] not in ("T", "S")]
    units = {}
    for s in signs:
        for m in s["meaning"]:
            units.setdefault((m["ref"], m["text"]), None)
    units.update({(r, t): None for r, t in src["plateUnits"].items()})
    for code in sorted(src["plates"], key=key):
        pat = re.compile(r"\b" + re.escape(code) + r"(?![0-9a-z])")
        found = [{"ref": r, "text": t} for (r, t) in units if pat.search(t)]
        found.sort(key=lambda u: [int(x) for x in re.findall(r"\d+", u["ref"])])
        assert found, code
        signs.append({"code": code, "group": "T", "groupName": "Tabliczki do znaków drogowych",
                      "name": src["plates"][code], "meaning": found[:6],
                      "image": (IMAGES / f"{code}.svg").exists()})
    for code in sorted(src["signals"], key=key):
        signs.append({"code": code, "group": "S", "groupName": "Sygnały świetlne",
                      "name": src["signals"][code],
                      "meaning": [{"ref": r, "text": src["signalUnits"][r]} for r in src["signalRefs"][code]],
                      "image": (IMAGES / f"{code}.svg").exists()})
    data["signs"] = signs
    SIGNS.write_text(json.dumps(data, ensure_ascii=False), encoding="utf-8")
    print(len(signs), "signs;", sum(s["group"] == "T" for s in signs), "plates;",
          sum(s["group"] == "S" for s in signs), "signals; no image:",
          [s["code"] for s in signs if s["group"] in "TS" and not s["image"]])


if __name__ == "__main__":
    main()
