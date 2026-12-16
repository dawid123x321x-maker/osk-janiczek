"""Assign every question of the official bank to a theory lesson and report the counts.

Each practice section has a default lesson; keyword rules move a question to a more
specific lesson. Run from the repo root: python3 -I scripts/learn/lesson_coverage.py
"""

import json
import re
import sys
from collections import Counter
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
QUESTIONS = json.loads((ROOT / "data/questions-b.json").read_text())["questions"]
_ex = json.loads((ROOT / "data/explanations.json").read_text())
EXPLANATIONS = {e["id"]: e["explanation"] for e in (_ex["explanations"] if isinstance(_ex, dict) else _ex)}
LESSON_DIR = ROOT / "src/content/lessons"

# (section or "*", regex on question, answers and explanation, lesson slug); first match wins.
RULES = [
    ("znaki", r"tablic\w* rejestr|innego państwa|lamp\w* kontroln", "stan-techniczny-auta"),
    ("znaki", r"pociąg|przejazd\w* kolej|na przejazd", "przejazdy-kolejowe"),
    ("znaki", r"holowan", "przewoz-osob-ladunku-holowanie"),
    ("znaki", r"zmęcz", "alkohol-leki-zmeczenie"),
    ("znaki", r"dźwięk|oznakowan\w* pojazd", "dzieci-rowerzysci-niepelnosprawni"),
    ("znaki", r"\bA-\d", "znaki-ostrzegawcze"),
    ("znaki", r"\bS-\d|[Ss]ygnał\w* (czerwon|żółt|zielon)|sygnalizator|robot\w* na drodze|kierując\w* ruchem|[Ss]ygnał\w* świetln|[Pp]ilot", "sygnalizacja-i-kierujacy-ruchem"),
    ("znaki", r"\bP-\d|[Ll]ini\w* (ciągł|przeryw|pojedyncz|podwójn)|znak\w* poziom|odblaskow\w* element|punktow\w* element|zmian\w* pasa|pas\w* ruchu", "znaki-poziome"),
    ("znaki", r"drog\w* wewnętrzn", "znaki-informacyjne"),
    ("znaki", r"\b[BC]-\d|zakaz|nakaz|„stop”|[Uu]stąp|zatrzyma", "znaki-zakazu-i-nakazu"),
    ("znaki", r"\b[DEFT]-\d|informuj|wskazuj|obszar\w* zabudowan|ekspresow|autostrad|stref|drog\w* wewnętrzn", "znaki-informacyjne"),
    ("znaki", r".", "znaki-ostrzegawcze"),
    ("pierwszenstwo", r"rond|C-12", "rondo"),
    ("pierwszenstwo", r"sygnaliz|sygnał|\bS-\d|policjant|kierując\w* ruchem|światł", "sygnalizacja-i-kierujacy-ruchem"),
    ("pierwszenstwo", r"pieszy|piesi|pieszych|przejści\w* dla", "piesi-i-rowerzysci"),
    ("pierwszenstwo", r"rowerzyst|hulajn", "dzieci-rowerzysci-niepelnosprawni"),
    ("pierwszenstwo", r"A-7|D-1|B-20|podporządkow|z pierwszeństwem|T-6", "droga-z-pierwszenstwem"),
    ("pierwszenstwo", r"uprzywilej", "uprzywilejowani-i-wypadek"),
    ("pierwszenstwo", r"włącza\w* się do ruchu|włączając się", "manewry"),
    ("pierwszenstwo", r".", "skrzyzowanie-rownorzedne"),
    ("manewry", r"wymija|omija|prawej krawędzi|pas\w* ruchu|jezdni\w* dwukierunk", "pozycja-na-drodze"),
    ("manewry", r".", "manewry"),
    ("piesi", r"rower|hulajn|dziec|niepełnospr|autobus|białą laską|sygnał\w* dźwięk", "dzieci-rowerzysci-niepelnosprawni"),
    ("piesi", r".", "piesi-i-rowerzysci"),
    ("wyprzedzanie", r"wymija|omija", "pozycja-na-drodze"),
    ("wyprzedzanie", r".", "wyprzedzanie"),
    ("predkosc", r"mgł|deszcz|śnieg|lód|oblodz|kału|noc|pole widzenia|liści|poślizg", "trudne-warunki-martwe-pole"),
    ("predkosc", r".", "predkosc-i-hamowanie"),
    ("kolej-tramwaj", r".", "przejazdy-kolejowe"),
    ("swiatla", r".", "swiatla-pojazdu"),
    ("postoj", r".", "zatrzymanie-i-postoj"),
    ("autostrada", r".", "autostrady-i-tunele"),
    ("dokumenty", r".", "dokumenty-uprawnienia"),
    ("kierowca", r".", "alkohol-leki-zmeczenie"),
    ("pierwsza-pomoc", r"uczestni\w* wypadk|usun\w* pojazd|dane personal|Policj|trójkąt", "uprzywilejowani-i-wypadek"),
    ("pierwsza-pomoc", r".", "pierwsza-pomoc"),
    ("pojazd", r"holow|ładun|przyczep|bagaż|pas\w* bezpiecz|fotelik|zagłów|poduszk|przewo\w* (osób|dziec)", "przewoz-osob-ladunku-holowanie"),
    ("pojazd", r"lusterk|martw\w* pol|mgł|deszcz|śnieg|oblodz|szyb|ozdob|noc", "trudne-warunki-martwe-pole"),
    ("pojazd", r"ABS|ASR|ESP|hamowa|bieg|ekonom|poślizg|fotel kierowcy|rusza|obrot", "technika-jazdy-ekojazda"),
    ("pojazd", r"trójkąt\w* .*odległ|awari\w* na|unieruchom|uprzywilej|korytarz", "uprzywilejowani-i-wypadek"),
    ("pojazd", r"włącza\w* się do ruchu|linia|P-1\d", "manewry"),
    ("pojazd", r".", "stan-techniczny-auta"),
    ("inne", r"uprzywilej|korytarz|wypad|awari|trójkąt|unieruchom", "uprzywilejowani-i-wypadek"),
    ("inne", r"holow|ładun|przyczep|pas\w* bezpiecz|fotelik|przewo", "przewoz-osob-ladunku-holowanie"),
    ("inne", r"rower|hulajn|dziec|niepełnospr|autobus\w* szkol|sygnał\w* dźwięk|klakson|ograniczon\w* zaufan", "dzieci-rowerzysci-niepelnosprawni"),
    ("inne", r"mgł|deszcz|śnieg|lód|oblodz|kału|lusterk|martw\w* pol|poślizg", "trudne-warunki-martwe-pole"),
    ("inne", r"alkohol|telefon|zmęcz|lek", "alkohol-leki-zmeczenie"),
    ("inne", r"pieszy|piesi|pieszych", "piesi-i-rowerzysci"),
    ("inne", r"tramwaj|kolej|przejazd", "przejazdy-kolejowe"),
    ("inne", r"zatrzyma|postój|parkow", "zatrzymanie-i-postoj"),
    ("inne", r"\bP-\d", "znaki-poziome"),
    ("inne", r"\b[BC]-\d", "znaki-zakazu-i-nakazu"),
    ("inne", r"\b[DEFT]-\d|obszar\w* zabudowan|stref", "znaki-informacyjne"),
    ("inne", r"\bA-\d", "znaki-ostrzegawcze"),
    ("inne", r".", "pozycja-na-drodze"),
]


def lesson_slugs():
    slugs = {}
    for f in sorted(LESSON_DIR.glob("*.ts")):
        m = re.search(r'slug: "([^"]+)"', f.read_text())
        if m:
            slugs[m.group(1)] = f.name
    return slugs


def assign(q):
    text = " ".join(str(q.get(k) or "") for k in ("text", "a", "b", "c"))
    text += " " + EXPLANATIONS.get(q["id"], "")
    for section, pattern, slug in RULES:
        if section in ("*", q["section"]) and re.search(pattern, text, re.I if section != "znaki" else 0):
            return slug
    return None


def main():
    slugs = lesson_slugs()
    unknown = {slug for _, _, slug in RULES} - set(slugs)
    if unknown:
        sys.exit(f"rules point at missing lessons: {sorted(unknown)}")
    counts = Counter()
    unassigned = []
    for q in QUESTIONS:
        slug = assign(q)
        (counts.update([slug]) if slug else unassigned.append(q["id"]))
    for slug in slugs:
        print(f"{counts[slug]:5}  {slug}")
    empty = [s for s in slugs if not counts[s]]
    print(f"{len(QUESTIONS)} questions, {len(unassigned)} without a lesson, {len(empty)} lessons without questions")
    if unassigned or empty:
        sys.exit(1)


if __name__ == "__main__":
    main()
