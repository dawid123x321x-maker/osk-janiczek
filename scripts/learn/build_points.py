"""Builds data/points.json: penalty points per offence (annex 1 to the regulation on the register of
drivers who violate traffic rules, Dz.U. 2026 poz. 724).

Cells are rebuilt from the table's own border lines, column by column, so merged cells (one
qualification shared by several speed ranges, for example) reach every row they span.

Usage: python3 scripts/learn/build_points.py POINTS_PDF OUT_JSON
"""
import json, re, sys
import pdfplumber

COLS = {"code": (56, 90), "desc": (90, 325), "qual": (325, 400), "prov": (400, 483), "pts": (483, 543)}
CODE = re.compile(r"^([A-Z]) ?(\d) ?(\d)$")
SECTION = re.compile(r"^([A-J])\. (.+)")


def clean(t):
    t = re.sub(r"(\w)- (\w)", lambda m: m.group(1) + m.group(2) if m.group(2).islower() else m.group(0), t)
    return re.sub(r"\s+", " ", t).strip()


def col_of(w):
    c = (w["x0"] + w["x1"]) / 2
    return next((k for k, (a, b) in COLS.items() if a <= c < b), None)


def cells(page, words):
    out = {}
    for k, (a, b) in COLS.items():
        ys = sorted({round(r["top"]) for r in page.rects if r["height"] < 2 and r["x0"] <= a + 6 and r["x1"] >= b - 6})
        ys = sorted(set([60] + ys + [round(page.height)]))
        mine = [w for w in words if col_of(w) == k]
        out[k] = []
        for y0, y1 in zip(ys, ys[1:]):
            ws = sorted((w for w in mine if y0 <= (w["top"] + w["bottom"]) / 2 < y1), key=lambda w: (round(w["top"]), w["x0"]))
            out[k].append({"y0": y0, "y1": y1, "text": clean(" ".join(w["text"] for w in ws))})
    return out


def at(cs, y0, y1):
    """Text of the cell covering the band y0..y1 (merged cells cover several bands)."""
    return next((c["text"] for c in cs if c["y0"] <= y0 + 1 and c["y1"] >= y1 - 1), "")


def main(pdf_path, out_path):
    pdf = pdfplumber.open(pdf_path)
    rows, section, parent, pprefix = [], None, None, ""
    started = False
    for page in pdf.pages:
        text = page.extract_text() or ""
        if "LICZBA PUNKTÓW ODPOWIADAJĄCYCH" in text:
            started = True
        if not started:
            continue
        if "Załącznik nr 2" in text:
            break
        words = [w for w in page.extract_words() if 70 < w["top"] < page.height - 40]
        cs = cells(page, words)
        seen_band = False
        page_top, carry_q, carry_p = True, (rows[-1]["qualification"] if rows else ""), (rows[-1]["provision"] if rows else "")
        # Row bands come from the description column, the finest grid.
        for band in cs["desc"]:
            y0, y1 = band["y0"], band["y1"]
            ws = sorted((w for w in words if y0 <= (w["top"] + w["bottom"]) / 2 < y1), key=lambda w: (round(w["top"]), w["x0"]))
            full = clean(" ".join(w["text"] for w in ws))
            if not full:
                continue
            code = next((c["text"] for c in cs["code"] if c["y0"] <= y0 + 1 and c["y1"] >= y1 - 1 and CODE.match(c["text"])), "")
            # A code cell may be split from its description band only if the bands coincide.
            code = code if code and (y0, y1) == next(((c["y0"], c["y1"]) for c in cs["code"] if c["text"] == code), None) else ""
            m = CODE.match(code)
            desc = band["text"]
            if not m:
                if SECTION.match(full) and not re.search(r"\b\d+$", full):
                    section, parent = full, None
                elif desc.endswith(":"):
                    parent = desc
                    pprefix = at(cs["prov"], y0, y1) if at(cs["prov"], y0, y1).endswith(":") else ""
                elif desc and rows:
                    rows[-1]["description"] = clean(rows[-1]["description"] + " " + desc)
                continue
            is_child = desc.startswith("–") or desc[:1].islower()
            if not is_child:
                parent, pprefix = None, ""
            pts = at(cs["pts"], y0, y1)
            qual, prov = at(cs["qual"], y0, y1), at(cs["prov"], y0, y1)
            first_band = not seen_band
            seen_band = True
            if page_top:
                # Merged cells continued from the previous page.
                if not qual:
                    qual = carry_q
                else:
                    page_top = False
                if prov and prov[:1].islower() and not prov.startswith("art") and carry_p and first_band:
                    fixed = carry_p + " " + prov
                    for r in rows:
                        if r["provision"] == carry_p:
                            r["provision"] = fixed
                    carry_p, prov = fixed, fixed
                elif not prov and is_child:
                    prov = carry_p
            if pprefix and prov and not prov.startswith(pprefix):
                prov = pprefix + " " + prov
            rows.append({
                "code": f"{m.group(1)} {m.group(2)}{m.group(3)}", "section": section,
                "description": clean((parent + " " if is_child and parent else "") + desc),
                "qualification": qual, "provision": prov,
                "points": int(pts) if pts.isdigit() else None,
                "pointsText": None if pts.isdigit() else pts,
            })
    json.dump({"source": "Rozporządzenie MSWiA z dnia 29 maja 2026 r. w sprawie ewidencji kierujących pojazdami naruszających przepisy ruchu drogowego, załącznik nr 1 (Dz.U. 2026 poz. 724)",
               "rows": rows}, open(out_path, "w", encoding="utf-8"), ensure_ascii=False, indent=1)
    print(len(rows), "rows")


if __name__ == "__main__":
    main(*sys.argv[1:3])
