"""Assigns every question of the official catalog to one learning section, by keywords in the
question and its answers. The first matching rule wins, so specific topics come before general ones.

Usage: python3 scripts/learn/sections.py data/questions-b.json  (writes "section" into the file)
"""
import json, re, sys

SECTIONS = [
    ("pierwsza-pomoc", "Pierwsza pomoc i wypadki",
     r"poszkodowan|bez pomocy|leżąc|resuscytac|uciskani|oddech|krwotok|opatrun|złamani|oparzeni|pierwszej pomocy|nieprzytomn|wypadku drogow|wypadek|pozycj[ai] bezpieczn|ofiar|112|pogotowi|apteczk|zawał|wstrząs|urazu|ran[ay]? "),
    ("kierowca", "Stan kierowcy: alkohol, leki, zmęczenie",
     r"alkohol|nietrzeźw|promil|środk(a|i|ów) odurzaj|narkotyk|lek(i|ów|ami)\b|zmęczen|senn|zasypia|koncentrac|emocj|agresj|stres|telefon"),
    ("kolej-tramwaj", "Przejazdy kolejowe i tramwaje",
     r"przejazd(?!ie dla rowerzystów)(u|em|ach|y)? kolejow|kolejow|tramwaj|szynow|torowisk|zapor|półzapor|rogatk"),
    ("autostrada", "Autostrady, drogi ekspresowe i tunele",
     r"autostrad|ekspresow|tunel|pas(ie|a)? (włączania|wyłączania)|węzł"),
    ("piesi", "Piesi, rowerzyści i inni niechronieni",
     r"piesz|przejści(e|a|u) dla|rower|hulajnog|urządzeni(a|e) transportu osobist|dziec|szkoln|niewidom|osob(a|y) niepełnospraw|jeźdźc|zwierz|wózek"),
    ("wyprzedzanie", "Wyprzedzanie, wymijanie i omijanie",
     r"wyprzedz|wymija|omija|omin"),
    ("postoj", "Zatrzymanie i postój",
     r"postoj|postój|zatrzyma(ć|nie|nia|sz)( pojazd(u)?| samochód| się)? (na|w) (pobocz|stref|chodnik|odległoś|tym miejscu|tunel|mości|moście|wiadukc|przystank)|zatrzyma\w*( pojazd| samochód)?( osobowy)? (na|w) |linią przystankow|wysiąść|wysiadani|zaparkow|parkow|unieruchomi"),
    ("swiatla", "Światła, sygnały ostrzegawcze i widoczność",
     r"świat(eł|ła|łami|łach)|mijani|przeciwmgłow|pozycyjn|kierunkowskaz|światła awaryjn|sygnał dźwiękow|oślepi|zmierzch|widoczności powietrza"),
    ("predkosc", "Prędkość, hamowanie i odstępy",
     r"prędkoś|km/h|hamowan|hamuj|odstęp|droga hamowania|czas reakcji|zwolnić|zwalni"),
    ("manewry", "Włączanie się do ruchu, skręcanie, zawracanie, cofanie, zmiana pasa",
     r"zawr[óa]c|cofa|skręc|skręt|włączając się do ruchu|zmieni(ć|asz) pas|zmiana pasa|zmiany pasa|pas(ie|a|em)? ruchu|włącza(sz|nie) się do ruchu|włączyć się do ruchu|rondo|ruch(u)? okrężn|jednokierunkow"),
    ("pierwszenstwo", "Pierwszeństwo i skrzyżowania",
     r"pierwszeństw|skrzyżowani|ustąpi|nadjeżdżając"),
    ("znaki", "Znaki, sygnalizacja i polecenia kierującego ruchem",
     r"znak|wypukłoś|progi? zwalniaj|sygnaliz|sygnał|tabliczk|lini(a|i|ę) |strzałk|polece|kierując(ego|y) ruchem|policjant|oznakowan"),
    ("dokumenty", "Dokumenty, uprawnienia i przepisy",
     r"dokument|prawo jazdy|prawa jazdy|uprawnie|dowód|ubezpiecz|okres próbny|punkt(ów|y) karn|mandat|kontrol(a|i) drogow|rejestrac|badani(a|e) technicz|kategori"),
    ("pojazd", "Pojazd, technika jazdy i ekojazda",
     r"opon|bieżnik|ciśnieni|hamulc|ABS|ESP|silnik|olej|paliw|ekonomicz|eko|poślizg|przyczepnoś|aquaplan|zakręt|kierownic|lusterk|pas(y|ów|ami)? bezpieczeństwa|fotelik|zagłów|ozdob|deszcz|ślisk|oblodz|gołoledz|śnieg|nawierzchni|mgł|noc|po zmroku|awari|poduszk|ładun|przyczep|holow|bagaż|wyposażeni|obowiązkow(e|ym) wyposaż|gaśnic|trójk|kamizel|wycieraczk|akumulator|łańcuch"),
]
# Phrases that decide the section on their own, checked before the rules above.
PRE_RULES = [
    ("piesi", r"pierwszeństw\w* (pieszym|pieszemu|pieszego|rowerzyst|osob)"),
    ("pojazd", r"wyposażeni|trójk[ąa]t|awari|usterk|lampk[ai] kontroln"),
    ("znaki", r"jesteś (ostrzegany|informowany)|ten znak|tego znaku|tablic(a|y|ę) "),
    ("pierwszenstwo", r"w celu ustąpienia pierwszeństwa|pierwszeństw"),
    ("dokumenty", r"prawo jazdy|prawa jazdy|pokwitowani|badani(e|a) techniczn|dowodzie rejestr"),
]
FALLBACK = ("inne", "Inne sytuacje w ruchu drogowym")


def classify(q):
    question = q.get("text") or ""
    for sid, pattern in PRE_RULES:
        if re.search(pattern, question, re.I):
            return sid
    # The question itself decides first; the answers only when the question says nothing.
    full = " ".join(str(q.get(k) or "") for k in ("text", "a", "b", "c"))
    for text in (question, full):
        for sid, _, pattern in SECTIONS:
            if re.search(pattern, text, re.I):
                return sid
    return FALLBACK[0]


def main(path):
    data = json.load(open(path, encoding="utf-8"))
    from collections import Counter
    for q in data["questions"]:
        q["section"] = classify(q)
    c = Counter(q["section"] for q in data["questions"])
    for sid, name, _ in SECTIONS + [FALLBACK + ("",)]:
        print(f"{c.get(sid, 0):5} {sid} {name}")
    json.dump(data, open(path, "w", encoding="utf-8"), ensure_ascii=False, separators=(",", ":"))
    meta = [{"id": sid, "name": name, "count": c.get(sid, 0)} for sid, name, _ in SECTIONS + [FALLBACK + ("",)]]
    json.dump(meta, open("src/content/sections.json", "w", encoding="utf-8"), ensure_ascii=False, indent=1)


if __name__ == "__main__":
    main(sys.argv[1])
