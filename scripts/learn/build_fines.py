"""Builds data/fines.json from the fines tariff (table B of the regulation on fines imposed
by penalty tickets, Dz.U. 2021 poz. 2484, with rows 101a and 154a added by Dz.U. 2023 poz. 1256).

The PDF table is printed rotated, so words are read with pdfplumber and placed into cells using the
table's own border lines: columns by the text position along the page height, rows by border positions.

Usage: python3 scripts/learn/build_fines.py TARIFF_PDF OUT_JSON
"""
import json, re, sys
import pdfplumber

# Column ranges in the PDF "top" coordinate (reading direction is bottom-to-top).
COLS = {"lp": (749, 783), "kw": (692, 748), "desc": (217, 691), "fine": (156, 216), "prov": (84, 155)}


def col_of(w):
    c = (w["top"] + w["bottom"]) / 2
    for k, (a, b) in COLS.items():
        if a <= c <= b:
            return k
    return None


def page_cells(page):
    words = [w for w in page.extract_words(char_dir_rotated="btt", extra_attrs=["upright"]) if not w["upright"]]
    # Row borders: thin rects across a column (thin along x, because the table is rotated).
    borders = {k: sorted({round(r["x0"]) for r in page.rects if r["width"] < 2.5 and r["top"] <= a + 3 and r["bottom"] >= b - 3})
               for k, (a, b) in COLS.items()}
    allx = [x for xs in borders.values() for x in xs]
    if allx:  # the first or last row on a page may lack its outer border in some columns
        borders = {k: sorted(set(xs) | {min(allx), max(allx)}) for k, xs in borders.items()}
    out = {k: [] for k in COLS}
    for k, xs in borders.items():
        spans = [(x0, x1) for x0, x1 in zip(xs, xs[1:]) if x1 - x0 >= 3]
        mine = [w for w in words if col_of(w) == k]
        # A word printed across a border belongs to a merged cell spanning both neighbours.
        for w in mine:
            c = (w["x0"] + w["x1"]) / 2
            if not any(x0 < c < x1 for x0, x1 in spans):
                i = next((i for i, (x0, x1) in enumerate(spans) if x0 >= c), None)
                if i:
                    a = spans.pop(i - 1)
                    b = spans.pop(i - 1)
                    spans.insert(i - 1, (a[0], b[1]))
        for x0, x1 in spans:
            ws = [w for w in mine if x0 < (w["x0"] + w["x1"]) / 2 < x1]
            # Visual lines = same x; within a line read in decreasing "top".
            ws.sort(key=lambda w: (round(w["x0"] / 3), -w["top"]))
            text = " ".join(w["text"] for w in ws).strip()
            if text:
                out[k].append({"x0": x0, "x1": x1, "text": text})
    out["words"] = words
    return out


def overlap(c, a, b):
    return min(c["x1"], b) - max(c["x0"], a) > 2


ENUM = re.compile(r"^(\d+)\)\s")
SUB = re.compile(r"^([a-z])\)\s")
PART = re.compile(r"^(I|II|III|IV|V|VI|VII|VIII|IX|X|XI|XII)\.\s")
SUBPART = re.compile(r"^([A-Z])\.\s")


# Superscripts of vehicle categories (M1, N1, N2, N3) end up as loose digits in the extracted text.
SUPERSCRIPT_FIXES = [
    (r"kategorii M N, N i N, o których mowa w załączniku nr 2 do ustawy z dnia 20 czerwca 1997 r\. – Prawo 1 1 2 3 o ruchu drogowym",
     "kategorii M1, N1, N2 i N3, o których mowa w załączniku nr 2 do ustawy z dnia 20 czerwca 1997 r. – Prawo o ruchu drogowym"),
    (r"kategorii M , N, N i N, o których mowa w załączniku nr 2 do ustawy z 1 1 2 3 dnia",
     "kategorii M1, N1, N2 i N3, o których mowa w załączniku nr 2 do ustawy z dnia"),
    (r"w pojeździe kategorii M i N na tylnym siedzeniu pojazdu trzeciego dziecka w wieku co najmniej 3 lat, 1 1 przytrzymywanego",
     "w pojeździe kategorii M1 i N1 na tylnym siedzeniu pojazdu trzeciego dziecka w wieku co najmniej 3 lat, przytrzymywanego"),
]


def fix_text(t):
    for a, b in SUPERSCRIPT_FIXES:
        t = re.sub(a, b, t)
    return t


def clean(t):
    t = re.sub(r"(\w)- (\w)", lambda m: m.group(1) + m.group(2) if m.group(2).islower() else m.group(0), t)
    return re.sub(r"\s+", " ", t).strip()


def main(pdf_path, out_path):
    pdf = pdfplumber.open(pdf_path)
    rows, part, subpart, parent, subparent = [], None, None, None, None
    pfine = pprov = pkw = None  # values printed in a parent's merged cell
    carry = last_prov = None
    for page in pdf.pages[1:]:
        if page.page_number > 2:
            last_prov = prev_cells_prov
        cells = page_cells(page)
        prev_cells_prov = max(cells["prov"], key=lambda c: c["x1"])["text"] if cells["prov"] else None
        bands = sorted({(c["x0"], c["x1"]) for c in cells["desc"]}
                       | {(c["x0"], c["x1"]) for c in cells["lp"] if re.match(r"^[A-Z]+\.", c["text"])})
        for c in cells["prov"]:  # provision cut by the page break, with no row of its own here
            if rows and not any(overlap(c, a, b) for a, b in bands):
                rows[-1]["provision"] = clean(rows[-1]["provision"] + " " + c["text"])
        first_on_page, page_fix = True, {}
        for bi, (a, b) in enumerate(bands):
            desc = clean(" ".join(c["text"] for c in cells["desc"] if c["x0"] == a and c["x1"] == b))
            lp = next((c["text"] for c in cells["lp"] if overlap(c, a, b) and re.fullmatch(r"\d+[a-z]?", c["text"])), None)
            fine = next((c["text"] for c in cells["fine"] if overlap(c, a, b)), None)
            prov = next((c["text"] for c in cells["prov"] if overlap(c, a, b)), None)
            kw = next((c["text"] for c in cells["kw"] if overlap(c, a, b)), None)
            if bi == 0 and prov and prov[:1].islower() and last_prov:
                page_fix[prov] = last_prov + " " + prov  # cell text broken by the page break
            prov = page_fix.get(prov, prov)
            if bi == 0 and carry and desc.endswith(":") and desc[:1].islower():
                desc, carry = carry + " " + desc, None
            if re.fullmatch(r"\d", desc) or desc in ("Naruszenie",):
                continue  # table header and its column numbers
            if lp and desc.endswith(":"):
                # A heading row; its number (merged cell) belongs to the first item below.
                if SUB.match(desc) or (ENUM.match(desc) and parent):
                    subparent = desc
                else:
                    parent, subparent = desc, None
                    pfine, pprov, pkw = (clean(fine) if fine else None), (clean(prov) if prov else None), kw
                continue
            if not lp:
                ws = sorted((w for w in cells["words"] if a < (w["x0"] + w["x1"]) / 2 < b), key=lambda w: (round(w["x0"] / 3), -w["top"]))
                full = clean(" ".join(w["text"] for w in ws))
                sm = SUBPART.match(full)
                expected = chr(ord(subpart[0]) + 1) if subpart else "A"
                if PART.match(full) and not (sm and sm.group(1) == expected and part):
                    part, subpart, parent, subparent = full, None, None, None
                    continue
                if sm and len(full) < 200:
                    subpart, parent, subparent = full, None, None
                    continue
                if desc.endswith(":"):
                    if SUB.match(desc) or (ENUM.match(desc) and parent):
                        subparent = desc
                    else:
                        parent, subparent = desc, None
                        pfine, pprov, pkw = (clean(fine) if fine else None), (clean(prov) if prov else None), kw
                elif desc and bi == len(bands) - 1 and desc[:1].isupper():
                    carry = desc  # a heading cut by the page break, finished on the next page
                elif rows and desc:
                    rows[-1]["desc_parts"][-1] += " " + desc  # continuation across a page break
                continue
            inherited = []
            if first_on_page and rows and not prov and rows[-1]["part"] == part and part and not part.startswith("VII."):
                prov = rows[-1]["provision"]  # merged cell continued from the previous page
            if first_on_page and rows and not kw and rows[-1]["part"] == part and not (ENUM.match(desc) or SUB.match(desc)):
                kw = rows[-1]["qualification"]
            first_on_page = False
            if ENUM.match(desc) or SUB.match(desc) or (parent and desc[:1].islower()):
                parts = [p for p in ((parent, subparent, desc) if SUB.match(desc) else (parent, desc)) if p]
                prev = rows[-1] if rows and rows[-1]["parent"] == parent and parent else None
                if not fine:
                    fine = pfine or (prev and prev["fine"]); inherited.append("fine")
                if not prov:
                    prov = pprov or (prev and prev["provision"]); inherited.append("provision")
                if not kw:
                    kw = pkw or (prev and prev["qualification"])
                if ENUM.match(desc) and desc.endswith(":"):
                    subparent = desc
            else:
                parent, subparent, pfine, pprov = None, None, None, None
                parts = [desc]
            rows.append({"lp": lp, "part": part, "subpart": subpart, "parent": parent, "desc_parts": parts, "fine": clean(fine or ""),
                         "provision": clean(prov or ""), "qualification": clean(kw or ""), "inherited": inherited})
    for r in rows:
        r["description"] = fix_text(" ".join(r.pop("desc_parts")))
        r.pop("parent")
    # Rows added by Dz.U. 2023 poz. 1256 (verbatim).
    def insert_after(lp, row):
        i = next(i for i, r in enumerate(rows) if r["lp"] == lp)
        rows.insert(i + 1, {**{k: rows[i][k] for k in ("part", "subpart")}, "inherited": [], **row})
    insert_after("101", {"lp": "101a", "qualification": "art. 92b", "fine": "1000 / 2000", "provision": "art. 24 ust. 13",
                         "description": "Naruszenie przez kierującego pojazdem kategorii N2 lub N3 zakazu wyprzedzania pojazdu samochodowego na autostradzie i drodze ekspresowej o wyłącznie dwóch pasach ruchu przeznaczonych dla danego kierunku jazdy"})
    insert_after("154", {"lp": "154a", "qualification": "art. 97", "fine": "500", "provision": "art. 16 ust. 2a",
                         "description": "Naruszenie przez kierującego pojazdem kategorii N2 lub N3 lub zespołem pojazdów o długości ponad 7 m na autostradzie lub drodze ekspresowej o trzech lub więcej wyznaczonych pasach ruchu na jezdni w jednym kierunku obowiązku korzystania wyłącznie z dwóch pasów ruchu przeznaczonych dla danego kierunku, znajdujących się najbliżej prawej krawędzi jezdni"})
    for r in rows:
        # "1500 / 3000": the second amount applies to a repeat offence within 2 years (art. 38 § 2 Kodeksu wykroczeń).
        m = re.fullmatch(r"(\d+) / (\d+)", r["fine"])
        r["amount"], r["repeatAmount"] = (int(m.group(1)), int(m.group(2))) if m else (int(r["fine"]) if r["fine"].isdigit() else None, None)
    json.dump({"source": "Rozporządzenie Prezesa Rady Ministrów w sprawie wysokości grzywien nakładanych w drodze mandatów karnych za wybrane rodzaje wykroczeń, tabela B (Dz.U. 2021 poz. 2484, zm. Dz.U. 2023 poz. 1256)",
               "rows": rows}, open(out_path, "w", encoding="utf-8"), ensure_ascii=False, indent=1)
    print(len(rows), "rows")


if __name__ == "__main__":
    main(*sys.argv[1:3])
