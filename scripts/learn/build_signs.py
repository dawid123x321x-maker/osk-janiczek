"""Builds data/signs.json: every road sign with its official name and the verbatim
paragraphs of the signs regulation (Dz.U. 2019 poz. 2310 as amended by Dz.U. 2026 poz. 133)
that define or mention it.

Usage: python3 scripts/learn/build_signs.py REGULATION_TXT SIGNS_CSV OUT_JSON
(REGULATION_TXT = `pdftotext -layout` of the consolidated text.)
"""
import csv, json, re, sys

CODE = re.compile(r"\b(AT|[A-GP])-(\d+[a-z]?)\b")
GROUPS = {
    "A": "Znaki ostrzegawcze", "AT": "Znaki ostrzegawcze (tramwaje)", "B": "Znaki zakazu", "C": "Znaki nakazu",
    "D": "Znaki informacyjne", "E": "Znaki kierunku i miejscowości", "F": "Znaki uzupełniające",
    "G": "Dodatkowe znaki przed przejazdami kolejowymi", "P": "Znaki poziome",
}
# Removed by Dz.U. 2026 poz. 133 (drawings deleted from the annex).
REPEALED = {"E-1b", "E-2c", "E-2e", "E-2f", "E-14a"}
# Paragraphs replaced or added by Dz.U. 2026 poz. 133, verbatim.
AMENDED = {
    "E-1c": [("§ 62 ust. 2a", "Znak E-1c „tablica przeddrogowskazowa na drodze ekspresowej” uprzedza o wyjeździe z drogi ekspresowej.")],
    "E-14": [("§ 64 ust. 2", "Znak E-14 „tablica szlaku drogowego” wskazuje numer drogi oraz odległości do głównych miejscowości położonych przy danym szlaku drogowym, a na autostradzie lub na drodze ekspresowej dodatkowo odległość do najbliższego węzła o określonym numerze.")],
    "E-20": [("§ 66 ust. 4", "Znak E-20 „tablica węzła drogowego” informuje o zbliżaniu się do wyjazdu z drogi. Liczba umieszczona na znaku z prawej strony wskazuje odległość tablicy do początku pasa wyłączania. Na autostradzie lub na drodze ekspresowej liczba umieszczona na znaku z lewej strony wskazuje numer węzła.")],
    "E-20a": [("§ 66 ust. 4a", "Znak E-20a „numer węzła drogowego na autostradzie lub na drodze ekspresowej” jest stosowany w celu uzupełnienia informacji dla kierujących o zbliżaniu się do wyjazdu z autostrady lub z drogi ekspresowej na węźle o określonym numerze.")],
    "F-23": [("§ 77a", "Znak F-23 „środkowy pas wielofunkcyjny” informuje o rozpoczęciu odcinka drogi, na którym zabronione jest wyprzedzanie innych pojazdów, który posiada wyznaczony środkowy pas wielofunkcyjny przeznaczony dla pojazdów wyjeżdżających z drogi lub wjeżdżających na drogę.")],
    "F-24": [("§ 77b", "Znak F-24 „zły kierunek” informuje o wyborze nieprawidłowego kierunku jazdy.")],
    "P-3": [("§ 86 ust. 4", "Znak P-3 „linia jednostronnie przekraczalna” oznacza zakaz przejeżdżania przez tę linię od strony linii ciągłej i najeżdżania na nią, z wyjątkiem powrotu po wyprzedzaniu na położony przy linii przerywanej pas ruchu zajmowany przed wyprzedzaniem na jezdni dwukierunkowej.")],
}
REPLACED_UNITS = {"§ 64 ust. 2", "§ 66 ust. 4", "§ 86 ust. 4", "§ 62 ust. 3"}


def units(text: str):
    lines = text.splitlines()
    start = next(i for i, l in enumerate(lines) if re.match(r"\s*§ 3\. 1\. Znaki ostrzegawcze", l))
    end = next(i for i, l in enumerate(lines) if "Załącznik do rozporządzenia" in l)
    body = []
    for l in lines[start:end]:
        l = l.replace("﻿", "").rstrip()
        if not l.strip() or re.match(r"\s*Dziennik Ustaw\s+–", l):
            continue
        body.append(l)
    par, ust, cur = None, None, []
    out = []

    def flush():
        if cur:
            t = " ".join(x.strip() for x in cur)
            t = re.sub(r"(\w)- (\w)", lambda m: m.group(1) + m.group(2) if m.group(2).islower() else m.group(0), t)
            t = re.sub(r"\s+", " ", t).strip()
            t = re.sub(r"\s*\d\)\s*$", "", t)
            out.append((f"§ {par}" + (f" ust. {ust}" if ust else ""), t))

    for l in body:
        m = re.match(r"\s*§ (\d+[a-z]?)\.(?:\d\))?\s*(?:(\d+[a-z]?)\.\s)?(.*)", l)
        m2 = re.match(r"\s{2,}(\d+[a-z]?)\.\s+(.*)", l)
        if m:
            flush(); cur = [m.group(3)]; par, ust = m.group(1), m.group(2)
        elif m2 and par:
            flush(); cur = [m2.group(2)]; ust = m2.group(1)
        else:
            cur.append(l)
    flush()
    return out


def main(reg_txt, csv_path, out_path):
    us = [u for u in units(open(reg_txt, encoding="utf-8").read()) if u[0] not in REPLACED_UNITS]
    signs = []
    for row in csv.DictReader(open(csv_path, encoding="utf-8")):
        code = row["kod"]
        if code in REPEALED:
            continue
        found = [(ref, t) for ref, t in us if any(f"{a}-{b}" == code for a, b in CODE.findall(t))]
        found = AMENDED.get(code, []) + found
        # Defining paragraph first.
        found.sort(key=lambda u: 0 if re.search(re.escape(code) + r"\s*„", u[1]) else 1)
        seen, meaning = set(), []
        for ref, t in found:
            if t not in seen:
                seen.add(t); meaning.append({"ref": ref, "text": t})
        prefix = code.split("-")[0]
        signs.append({"code": code, "group": prefix, "groupName": GROUPS[prefix], "name": row["nazwa"],
                      "meaning": meaning[:5]})
    for s in signs:
        if s["code"] in ("D-23b", "D-23c"):
            s["name"] = {"D-23b": "stacja paliwowa z punktem ładowania pojazdów elektrycznych lub hybrydowych",
                         "D-23c": "punkt ładowania pojazdów elektrycznych lub hybrydowych"}[s["code"]]
        if s["code"] == "E-2d":
            s["name"] = "drogowskaz tablicowy umieszczany nad jezdnią na autostradzie lub na drodze ekspresowej"
        if s["code"] == "E-20":
            s["name"] = "tablica węzła drogowego"
    json.dump({"source": "Rozporządzenie w sprawie znaków i sygnałów drogowych, Dz.U. 2019 poz. 2310 ze zm. (ost. Dz.U. 2026 poz. 133)",
               "signs": signs}, open(out_path, "w", encoding="utf-8"), ensure_ascii=False, indent=1)
    empty = [s["code"] for s in signs if not s["meaning"]]
    print(len(signs), "signs; without meaning:", empty)


if __name__ == "__main__":
    main(*sys.argv[1:4])
