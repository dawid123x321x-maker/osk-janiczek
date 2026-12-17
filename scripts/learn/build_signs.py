"""Builds data/signs.json: every road sign with its official name and the verbatim
paragraphs of the signs regulation (Dz.U. 2019 poz. 2310 as amended by Dz.U. 2021 poz. 433,
2021 poz. 2065, 2022 poz. 2372 and 2026 poz. 133) that define or mention it.

Usage: python3 scripts/learn/build_signs.py REGULATION_TXT SIGNS_CSV OUT_JSON
(REGULATION_TXT = `pdftotext -layout` of the consolidated text.)
"""
import csv, json, re, sys
from pathlib import Path

IMAGES = Path(__file__).resolve().parents[2] / "public" / "znaki"

CODE = re.compile(r"\b(AT|[A-GP])-(\d+[a-z]?)\b")
GROUPS = {
    "A": "Znaki ostrzegawcze", "AT": "Znaki ostrzegawcze (tramwaje)", "B": "Znaki zakazu", "C": "Znaki nakazu",
    "D": "Znaki informacyjne", "E": "Znaki kierunku i miejscowości", "F": "Znaki uzupełniające",
    "G": "Dodatkowe znaki przed przejazdami kolejowymi", "P": "Znaki poziome",
}
# Removed by Dz.U. 2021 poz. 433 (E-15e–h) and Dz.U. 2026 poz. 133 (drawings deleted from the annex).
REPEALED = {"E-1b", "E-2c", "E-2e", "E-2f", "E-14a", "E-15e", "E-15f", "E-15g", "E-15h"}
# Added by Dz.U. 2021 poz. 2065 and missing from the 2019 list: code -> (group, official name).
ADDED = {
    "D-34b": ("D", "zbiorcza tablica informacyjna"),
    "F-14d": ("F", "tablica wskaźnikowa na drodze ekspresowej umieszczana w odległości 300 m przed pasem wyłączania"),
    "F-14e": ("F", "tablica wskaźnikowa na drodze ekspresowej umieszczana w odległości 200 m przed pasem wyłączania"),
    "F-14f": ("F", "tablica wskaźnikowa na drodze ekspresowej umieszczana w odległości 100 m przed pasem wyłączania"),
}
# Official names changed by Dz.U. 2021 poz. 433 and 2065 (the CSV has the 2019 wording).
RENAMED = {
    "B-19": "zakaz wjazdu pojazdów o nacisku pojedynczej osi napędowej powyżej ..... t",
    "E-15a": "numer drogi krajowej",
    "E-15b": "numer drogi wojewódzkiej",
    "D-44": "strefa płatnego parkowania lub śródmiejska strefa płatnego parkowania",
    "D-45": "koniec strefy płatnego parkowania lub śródmiejskiej strefy płatnego parkowania",
}
_F14DEF = ("Znaki: 1) F-14d „tablica wskaźnikowa na drodze ekspresowej umieszczana w odległości 300 m przed pasem wyłączania”, "
           "2) F-14e „tablica wskaźnikowa na drodze ekspresowej umieszczana w odległości 200 m przed pasem wyłączania”, "
           "3) F-14f „tablica wskaźnikowa na drodze ekspresowej umieszczana w odległości 100 m przed pasem wyłączania” "
           "informują o zbliżaniu się do początku pasa prowadzącego do wyjazdu z drogi ekspresowej (pasa wyłączania).")
# Units added or replaced by Dz.U. 2021 poz. 433, 2021 poz. 2065 and 2022 poz. 2372, verbatim. They are
# matched to signs like the rest; a value of None removes the unit (repealed).
UNIT_PATCHES = {
    "§ 20 ust. 5": "Znak B-19 „zakaz wjazdu pojazdów o nacisku pojedynczej osi napędowej powyżej ..... t” oznacza zakaz ruchu pojazdów, których nacisk pojedynczej osi napędowej jest większy od dopuszczalnego nacisku odpowiadającego masie podanej na znaku; w przypadku grupy osi nacisk żadnej z osi składowych nie może odpowiadać masie większej niż 80% masy podanej na znaku.",
    "§ 20 ust. 6": "Jeżeli na znaku B-19 podano wartość 8 t lub 10 t, oznacza to dopuszczalny nacisk pojedynczej osi napędowej odpowiadający masie do 8 t lub 10 t, a grupy osi – odpowiednio większej masie, zgodnie z przepisami określającymi warunki techniczne pojazdów poruszających się po drogach.",
    "§ 20 ust. 7": "Znak B-19 nie dotyczy: 1) autobusów; 2) pojazdów biorących udział w akcjach ratowniczych oraz przy bezpośredniej likwidacji skutków klęsk żywiołowych; 3) pojazdów zarządców dróg publicznych oraz podmiotów wykonujących obowiązki zarządcy drogi na jego rzecz z zakresu utrzymania dróg; 4) pojazdów Policji, Inspekcji Transportu Drogowego, Służby Ochrony Państwa, Agencji Bezpieczeństwa Wewnętrznego, Agencji Wywiadu, Służby Kontrwywiadu Wojskowego, Służby Wywiadu Wojskowego, Centralnego Biura Antykorupcyjnego, Straży Granicznej, Służby Więziennej, Krajowej Administracji Skarbowej wykorzystywanych przez Służbę Celno-Skarbową oraz jednostek ochrony przeciwpożarowej, wykonujących zadania tych służb lub podmiotów; 5) pojazdów Sił Zbrojnych Rzeczypospolitej Polskiej i państw sojuszniczych; 6) pojazdów Państwowego Gospodarstwa Wodnego Wody Polskie oraz podmiotów wykonujących na jego rzecz zadania wynikające z ustawy z dnia 20 lipca 2017 r. – Prawo wodne; 7) pojazdów dostarczających do szpitali wyposażenie i zaopatrzenie niezbędne do zwalczania zakażeń i chorób zakaźnych w okresie obowiązywania stanu zagrożenia epidemicznego lub stanu epidemii.",
    "§ 47 ust. 4": None,
    "§ 52 ust. 7": "Umieszczona pod znakiem D-18, D-18a lub D-18b tabliczka z napisem: 1) „EV” – oznacza miejsce przeznaczone na postój pojazdów elektrycznych; 2) „EV ładowanie” – oznacza miejsce przeznaczone na postój pojazdów elektrycznych wyłącznie na czas ładowania; 3) „CNG”, „LNG”, „wodór (H2)” – oznacza odpowiednio miejsce przeznaczone na postój pojazdów napędzanych: sprężonym gazem ziemnym (CNG), skroplonym gazem ziemnym (LNG) lub wodorem.",
    "§ 53 ust. 1": "Znak D-19 „postój taksówek” oznacza miejsce na drodze przeznaczone tylko dla postoju taksówek, z wyjątkiem taksówek zajętych; znak D-19 obowiązuje do miejsca umieszczenia znaku D-20 „koniec postoju taksówek”; jeżeli na postoju taksówek nie umieszczono znaku D-20, znak D-19 obowiązuje w odległości do 20 m od miejsca jego umieszczenia.",
    "§ 53 ust. 2": "Znak D-20 „koniec postoju taksówek” oznacza miejsce, w którym kończy się odcinek drogi przeznaczony dla postoju taksówek.",
    "§ 54 ust. 2": "Umieszczony w dolnej części znaku D-23 lub D-23b napis: „LPG”, „CNG”, „LNG”, „wodór (H2)” informuje o punkcie tankowania gazu płynnego (LPG), sprężonego gazu ziemnego (CNG), skroplonego gazu ziemnego (LNG) lub wodoru do napędu pojazdów.",
    "§ 54 ust. 6": "Znak D-34b „zbiorcza tablica informacyjna” informuje o wskazanych na znaku obiektach znajdujących się przy drodze.",
    "§ 54 ust. 7": "Umieszczona pod znakiem D-34b tabliczka z odpowiednim symbolem ze znaków D-23, D-23b albo D-23c, miniaturą znaku E-15 z numerem drogi, napisem określającym odległość do kolejnej stacji paliwowej lub punktu ładowania pojazdów elektrycznych oraz strzałką wskazującą kierunek informuje o kolejnej lokalizacji stacji paliwowej lub punktu ładowania.",
    "§ 56 ust. 4": "Umieszczona pod znakiem D-37 tabliczka T-32 wskazuje minimalny odstęp od poprzedzającego pojazdu po zatrzymaniu.",
    "§ 58 ust. 4": "Znak D-44 „strefa płatnego parkowania lub śródmiejska strefa płatnego parkowania” oznacza wjazd do strefy płatnego parkowania lub śródmiejskiej strefy płatnego parkowania, w której za postój pojazdu samochodowego jest pobierana opłata. Znak D-45 „koniec strefy płatnego parkowania lub śródmiejskiej strefy płatnego parkowania” oznacza wyjazd ze strefy płatnego parkowania lub ze śródmiejskiej strefy płatnego parkowania.",
    "§ 60a ust. 1": "Znak D-50 „zatoka” oznacza miejsce na drodze przeznaczone na zatrzymanie albo postój pojazdu w razie wystąpienia niebezpieczeństwa lub awarii.",
    "§ 63 ust. 6": "Umieszczony na znaku E-9, E-10 lub E-11 symbol światowego dziedzictwa UNESCO wskazuje, że obiekty turystyczne znajdują się na liście światowego dziedzictwa UNESCO.",
    "§ 65 ust. 1": "Znaki: 1) E-15a „numer drogi krajowej”, 2) E-15b „numer drogi wojewódzkiej”, 3) E-15c „numer autostrady”, 4) E-15d „numer drogi ekspresowej”, 5) E-16 „numer szlaku międzynarodowego” wskazują numer i rodzaj (kategorię) drogi.",
    "§ 65 ust. 2": "Umieszczona pod znakiem E-15a, E-15c, E-15d tabliczka T-34 oznacza, że za przejazd odcinkiem drogi publicznej tak oznaczonym pobiera się opłatę elektroniczną.",
    "§ 65 ust. 3": None,
    "§ 67 ust. 4": "Umieszczony na znaku E-22b lub E-22c symbol światowego dziedzictwa UNESCO wskazuje, że obiekty turystyczne znajdują się na liście światowego dziedzictwa UNESCO.",
    "§ 74 ust. 2": _F14DEF,
    "§ 90 ust. 6": "Umieszczony wewnątrz znaku P-18 lub P-20 napis: „EV”, „CNG”, „LNG”, „H2” oznacza odpowiednio miejsce przeznaczone do postoju lub stanowisko postojowe przeznaczone do postoju pojazdów elektrycznych (EV), napędzanych sprężonym gazem ziemnym (CNG), skroplonym gazem ziemnym (LNG) lub wodorem (H2).",
}
# In-place text changes: § 54 ust. 1 pkt 5a–5b (2021 poz. 2065, wording of 2026 poz. 133), § 63 ust. 1 pkt 3–6
# (2026 poz. 133), § 74 numbered as ust. 1 (2021 poz. 2065).
TEXT_EDITS = {
    "§ 54 ust. 1": [("5) D-23a „stacja paliwowa tylko z gazem do napędu pojazdów”, ",
                     "5) D-23a „stacja paliwowa tylko z gazem do napędu pojazdów”, 5a) D-23b „stacja paliwowa z punktem ładowania pojazdów elektrycznych lub hybrydowych”, 5b) D-23c „punkt ładowania pojazdów elektrycznych lub hybrydowych”, ")],
    "§ 63 ust. 1": [("3) E-2c „drogowskaz tablicowy umieszczany obok jezdni na autostradzie”, 4) E-2d „drogowskaz tablicowy umieszczany nad jezdnią na autostradzie”, 5) E-2e „drogowskaz tablicowy umieszczany obok jezdni przed wjazdem na autostradę”, 6) E-2f „drogowskaz tablicowy umieszczany nad jezdnią przed wjazdem na autostradę”, ",
                     "4) E-2d „drogowskaz tablicowy umieszczany nad jezdnią na autostradzie lub na drodze ekspresowej”, ")],
}
RENUMBERED = {"§ 74": "§ 74 ust. 1"}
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


def patched_units(text: str):
    out = []
    for ref, t in units(text):
        if ref in REPLACED_UNITS:
            continue
        ref = RENUMBERED.get(ref, ref)
        for old, new in TEXT_EDITS.get(ref, []):
            assert old in t, (ref, old)
            t = t.replace(old, new)
        if ref in UNIT_PATCHES:
            t = UNIT_PATCHES[ref]
            if t is None:
                continue
        out.append((ref, t))
    have = {ref for ref, _ in out}
    out += [(ref, t) for ref, t in UNIT_PATCHES.items() if t is not None and ref not in have]
    return out


def main(reg_txt, csv_path, out_path):
    us = patched_units(open(reg_txt, encoding="utf-8").read())
    rows = list(csv.DictReader(open(csv_path, encoding="utf-8")))
    for code, (group, name) in ADDED.items():
        # Right after the sign it follows in the regulation's list (D-34a, F-14c, …).
        prev = {"D-34b": "D-34a", "F-14d": "F-14c", "F-14e": "F-14d", "F-14f": "F-14e"}[code]
        i = next(i for i, r in enumerate(rows) if r["kod"] == prev)
        rows.insert(i + 1, {"kod": code, "nazwa": name})
    signs = []
    for row in rows:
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
        signs.append({"code": code, "group": prefix, "groupName": GROUPS[prefix], "name": RENAMED.get(code, row["nazwa"]),
                      "meaning": meaning[:6], "image": (IMAGES / f"{code}.svg").exists()})
    for s in signs:
        if s["code"] in ("D-23b", "D-23c"):
            s["name"] = {"D-23b": "stacja paliwowa z punktem ładowania pojazdów elektrycznych lub hybrydowych",
                         "D-23c": "punkt ładowania pojazdów elektrycznych lub hybrydowych"}[s["code"]]
        if s["code"] == "E-2d":
            s["name"] = "drogowskaz tablicowy umieszczany nad jezdnią na autostradzie lub na drodze ekspresowej"
        if s["code"] == "E-20":
            s["name"] = "tablica węzła drogowego"
    json.dump({"source": "Rozporządzenie w sprawie znaków i sygnałów drogowych, Dz.U. 2019 poz. 2310 ze zm. (zmiany: 2021 poz. 433 i 2065, 2022 poz. 2372, 2026 poz. 133)",
               "signs": signs}, open(out_path, "w", encoding="utf-8"), ensure_ascii=False)
    empty = [s["code"] for s in signs if not s["meaning"]]
    print(len(signs), "signs; without meaning:", empty)


if __name__ == "__main__":
    main(*sys.argv[1:4])
