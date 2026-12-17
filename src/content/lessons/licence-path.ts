import type { Lesson, LawRef } from "@/lib/learn/lesson-types";

const ukp = (where: string): LawRef => ({
  label: `${where} ustawy o kierujących pojazdami`,
});
const docsReg = (where: string): LawRef => ({
  label: `${where} rozporządzenia w sprawie wydawania dokumentów stwierdzających uprawnienia do kierowania pojazdami`,
});
const trainingReg = (where: string): LawRef => ({
  label: `${where} rozporządzenia w sprawie szkolenia osób ubiegających się o uprawnienia do kierowania pojazdami`,
});
const examRegLabel = (where: string): LawRef => ({
  label: `${where} rozporządzenia o egzaminowaniu`,
});

/** Lesson: from medical check to collecting the licence (ustawa o kierujących pojazdami; Dz.U. 2025 poz. 1073 as amended by 2026 poz. 1162; Dz.U. 2018 poz. 1885; Dz.U. 2023 poz. 2659). */
export const licencePath: Lesson = {
  slug: "droga-do-prawa-jazdy",
  title: "Droga do prawa jazdy: od badania do odbioru",
  lead: "Co po kolei musisz załatwić: badanie lekarskie, profil kandydata na kierowcę, kurs, egzamin wewnętrzny, egzaminy w WORD i odbiór prawa jazdy. Z terminami i warunkami dla osób przed 18. urodzinami.",
  minutes: 10,
  goals: [
    "znasz kolejność kroków od badania do odbioru prawa jazdy",
    "wiesz, co zanieść do starostwa, żeby dostać numer profilu kandydata",
    "wiesz, ile godzin trwa kurs na kategorię B",
    "wiesz, kiedy możesz zacząć kurs i podejść do egzaminu, jeśli nie masz jeszcze 17 lat",
    "wiesz, od kiedy możesz jeździć po zdanym egzaminie",
  ],
  parts: [
    {
      id: "kroki",
      title: "Siedem kroków",
      blocks: [
        {
          kind: "text",
          text: "Tak wygląda droga od zera do prawa jazdy kategorii B, krok po kroku.",
        },
        {
          kind: "list",
          items: [
            "Badanie lekarskie u lekarza uprawnionego do badania kierowców. Dostajesz orzeczenie o braku przeciwwskazań. Badania psychologicznego na kategorię B nie robisz.",
            "Wniosek o wydanie prawa jazdy w wydziale komunikacji starostwa. Urząd tworzy profil kandydata na kierowcę i daje Ci jego numer, nazywany PKK.",
            "Kurs w ośrodku szkolenia kierowców: teoria, pierwsza pomoc i jazdy.",
            "Egzamin wewnętrzny w ośrodku: teoria i jazda.",
            "Egzamin teoretyczny w WORD.",
            "Egzamin praktyczny w WORD: plac manewrowy i jazda w ruchu drogowym.",
            "Odbiór prawa jazdy w starostwie albo pocztą.",
          ],
        },
        {
          kind: "rule",
          title: "Warunki wydania prawa jazdy",
          text: "Prawo jazdy kategorii B dostaje osoba, która ma co najmniej 17 lat, orzeczenie lekarskie o braku przeciwwskazań, ukończone szkolenie i zdany egzamin państwowy oraz mieszka w Polsce. Mieszkanie w Polsce potwierdzasz oświadczeniem.",
          law: [ukp("Art. 8 ust. 1 pkt 3"), ukp("Art. 11 ust. 1 i 1a")],
        },
      ],
    },
    {
      id: "pkk",
      title: "Profil kandydata na kierowcę",
      blocks: [
        {
          kind: "rule",
          title: "Co składasz w starostwie",
          text: "Przed kursem składasz wniosek o wydanie prawa jazdy, orzeczenie lekarskie, kolorowe zdjęcie 35 × 45 mm zrobione najwcześniej 6 miesięcy wcześniej, a jeśli nie masz 18 lat, pisemną zgodę rodzica lub opiekuna. Jeśli masz już prawo jazdy innej kategorii, dołączasz jego kopię. Urząd tworzy profil kandydata na kierowcę najpóźniej w ciągu 2 dni roboczych.",
          law: [docsReg("§ 5 ust. 1 i 2")],
        },
        {
          kind: "text",
          text: "Numer profilu podajesz w ośrodku szkolenia i w WORD. Na tej podstawie ośrodek i WORD widzą Twój profil, a WORD po zdanym egzaminie wpisuje do niego wynik.",
        },
      ],
    },
    {
      id: "kurs",
      title: "Kurs i egzamin wewnętrzny",
      blocks: [
        {
          kind: "rule",
          title: "Minimum godzin na kategorię B",
          text: "Teoria: co najmniej 26 godzin po 45 minut. Wykłady mogą być prowadzone zdalnie pod nadzorem ośrodka. Pierwsza pomoc: co najmniej 4 godziny zajęć z ćwiczeniami. Jazdy: co najmniej 30 godzin po 60 minut, na placu manewrowym, w mieście i poza obszarem zabudowanym. Instruktor może z Tobą ustalić więcej godzin, jeśli ich potrzebujesz.",
          law: [trainingReg("§ 9 ust. 1 i § 10"), ukp("Art. 23 ust. 2, 3 i 6")],
        },
        {
          kind: "rule",
          title: "Egzamin wewnętrzny",
          text: "Po teorii, pierwszej pomocy i jazdach zdajesz egzamin wewnętrzny w ośrodku. Część teoretyczna wygląda jak w WORD: ten sam rodzaj pytań, ich liczba, czas i sposób liczenia punktów. Część praktyczną zdajesz po zdanej teorii. Robisz wtedy wszystkie zadania z egzaminu państwowego, nawet jeśli popełnisz błędy, a instruktor omawia je z Tobą. Jeśli wynik jest negatywny, ustalacie, czego jeszcze się uczysz.",
          law: [ukp("Art. 23 ust. 4"), trainingReg("§ 19, § 20 ust. 1 i § 21")],
        },
        {
          kind: "text",
          text: "Jeśli zdasz egzamin teoretyczny w WORD wcześniej, nie musisz chodzić na zajęcia teoretyczne kursu ani zdawać teorii na egzaminie wewnętrznym. Pierwsza pomoc i jazdy zostają obowiązkowe.",
        },
      ],
    },
    {
      id: "word",
      title: "Egzaminy w WORD",
      blocks: [
        {
          kind: "rule",
          title: "Zapisy",
          text: "W WORD podajesz numer profilu kandydata i wnosisz opłatę za egzamin. WORD wyznacza termin w ciągu 30 dni. Jeśli nie możesz przyjść, informujesz WORD na piśmie albo elektronicznie najpóźniej 2 dni robocze przed egzaminem, a WORD wyznacza nowy termin. Po niezdanym egzaminie albo nieobecności bez uprzedzenia dostajesz pierwszy wolny termin po ponownej opłacie.",
          law: [
            examRegLabel("§ 10 ust. 2"),
            examRegLabel("§ 11 ust. 1, 5, 6 i 7"),
          ],
        },
        {
          kind: "rule",
          title: "Najpierw teoria, potem praktyka",
          text: "Do egzaminu teoretycznego możesz podejść przed ukończeniem kursu. Do praktycznego dopiero wtedy, gdy masz zdaną teorię w WORD i ukończony kurs. Na egzamin zabierasz ważny dokument tożsamości.",
          law: [ukp("Art. 50 ust. 2 pkt 5 i 6"), ukp("Art. 52 ust. 1")],
        },
        {
          kind: "text",
          text: "Egzamin teoretyczny przećwiczysz w symulatorze egzaminu w panelu kursanta, który działa tak jak w WORD. Przebieg egzaminu praktycznego opisują kolejne lekcje w tym dziale.",
        },
      ],
    },
    {
      id: "przed-18",
      title: "Przed 18. urodzinami",
      blocks: [
        {
          kind: "rule",
          title: "Terminy dla 16- i 17-latków",
          text: "Kurs możesz zacząć najwcześniej 3 miesiące przed 17. urodzinami, a egzamin państwowy zdawać najwcześniej miesiąc przed nimi. Do kursu, do egzaminu i do wydania prawa jazdy potrzebna jest pisemna zgoda rodzica lub opiekuna.",
          law: [
            ukp("Art. 21 ust. 1 i 2"),
            ukp("Art. 50 ust. 1 i ust. 2 pkt 8"),
            ukp("Art. 11 ust. 2"),
          ],
        },
        {
          kind: "text",
          text: "Do 18. urodzin prawo jazdy obowiązuje tylko w Polsce, a przez pierwsze 6 miesięcy jeździsz z pasażerem spełniającym warunki opiekuna. Szczegóły są w lekcji „Uprawnienia, dokumenty i obowiązki właściciela”.",
        },
      ],
    },
    {
      id: "odbior",
      title: "Po zdanym egzaminie",
      blocks: [
        {
          kind: "rule",
          title: "Tymczasowe elektroniczne prawo jazdy",
          text: "Po zdanym egzaminie praktycznym system sam tworzy tymczasowe elektroniczne prawo jazdy. Uprawnienie masz od dnia zdania egzaminu, a jeśli zdałeś przed 17. urodzinami, od dnia, w którym system wygeneruje dokument po urodzinach. Tymczasowe prawo jazdy obowiązuje tylko w Polsce, do dnia odbioru prawa jazdy, najdłużej 30 dni.",
          law: [ukp("Art. 4 ust. 1a"), ukp("Art. 5b")],
        },
        {
          kind: "rule",
          title: "Okres próbny od pierwszego dnia",
          text: "Od dnia, w którym dostajesz pierwsze prawo jazdy kategorii B, trwa okres próbny: 0,0 promila i surowsze skutki wykroczeń. Zasady opisuje lekcja „Uprawnienia, dokumenty i obowiązki właściciela”.",
          law: [ukp("Art. 91")],
        },
      ],
    },
  ],
  examples: [],
  traps: [
    "Na kategorię B nie robisz badania psychologicznego, tylko lekarskie.",
    "Numer profilu kandydata dostajesz w starostwie przed kursem. Bez niego ośrodek nie zapisze Cię do systemu, a WORD na egzamin.",
    "Egzamin teoretyczny w WORD możesz zdać przed końcem kursu, praktyczny dopiero po kursie i zdanej teorii.",
    "Tymczasowe elektroniczne prawo jazdy działa tylko w Polsce i najdłużej 30 dni.",
  ],
  quiz: [],
  checksIntro:
    "Tych pytań nie ma w bazie egzaminacyjnej. Dodaliśmy je, żeby łatwiej było zaplanować kurs. Odpowiedzi nie zapisują się w postępach.",
  checks: [
    {
      q: "Masz 16 lat i 10 miesięcy. Czy możesz już zacząć kurs na kategorię B?",
      options: [
        "Nie, dopiero po 17. urodzinach.",
        "Tak, za pisemną zgodą rodzica lub opiekuna.",
        "Tak, bez żadnej zgody.",
      ],
      correct: 1,
      why: "Szkolenie można zacząć najwcześniej 3 miesiące przed osiągnięciem minimalnego wieku (art. 21 ust. 1), a osoba poniżej 18 lat potrzebuje pisemnej zgody rodzica lub opiekuna (art. 21 ust. 2).",
    },
    {
      q: "Czy do egzaminu praktycznego w WORD możesz podejść przed zdaniem egzaminu teoretycznego?",
      options: [
        "Tak, kolejność jest dowolna.",
        "Tak, jeśli zdałeś teorię na egzaminie wewnętrznym.",
        "Nie, najpierw musisz zdać teorię w WORD.",
      ],
      correct: 2,
      why: "Warunkiem przystąpienia do części praktycznej egzaminu państwowego jest pozytywny wynik części teoretycznej (art. 52 ust. 1 ustawy o kierujących pojazdami).",
    },
    {
      q: "Ile co najmniej trwają jazdy na kursie kategorii B?",
      options: [
        "20 godzin po 45 minut.",
        "30 godzin po 60 minut.",
        "30 godzin po 45 minut.",
      ],
      correct: 1,
      why: "Część praktyczna szkolenia na kategorię B to co najmniej 30 godzin (§ 9 ust. 1 pkt 2 lit. e), a godzina zajęć praktycznych trwa 60 minut (§ 10).",
    },
    {
      q: "Zdałeś egzamin praktyczny. Prawa jazdy jeszcze nie odebrałeś. Czy możesz pojechać na wakacje autem do Czech?",
      options: [
        "Tak, tymczasowe elektroniczne prawo jazdy obowiązuje w całej Unii.",
        "Nie, tymczasowe elektroniczne prawo jazdy obowiązuje tylko w Polsce.",
        "Tak, wystarczy wydruk wyniku egzaminu.",
      ],
      correct: 1,
      why: "Tymczasowe elektroniczne prawo jazdy stwierdza uprawnienie na terytorium Rzeczypospolitej Polskiej (art. 5b ust. 1).",
    },
  ],
  summary: [
    "Kolejność: badanie lekarskie, profil kandydata w starostwie, kurs, egzamin wewnętrzny, teoria w WORD, praktyka w WORD, odbiór.",
    "Kurs B: co najmniej 26 godzin teorii, 4 godziny pierwszej pomocy i 30 godzin jazdy.",
    "Kurs od 3 miesięcy, egzamin od miesiąca przed 17. urodzinami, ze zgodą rodzica.",
    "Praktyka w WORD dopiero po zdanej teorii i ukończonym kursie.",
    "Po zdaniu: tymczasowe e-prawo jazdy, tylko w Polsce, najdłużej 30 dni.",
  ],
  practice: "dokumenty",
};
