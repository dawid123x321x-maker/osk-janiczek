import { art, type Lesson, type LawRef } from "@/lib/learn/lesson-types";

const technique: LawRef = { label: "Technika jazdy, bez przepisu wprost" };

/** Lesson: vehicle control, braking with and without ABS, assist systems and eco-driving. */
export const drivingTechnique: Lesson = {
  slug: "technika-jazdy-ekojazda",
  title: "Technika jazdy, hamowanie i ekojazda",
  lead: "Pozycja za kierownicą, ruszanie i zmiana biegów, hamowanie awaryjne z ABS i bez niego, do czego służą ASR i ESP oraz jak jeździć oszczędnie.",
  minutes: 12,
  goals: [
    "ustawisz fotel i ruszysz na właściwym biegu",
    "zahamujesz awaryjnie w aucie z ABS i bez ABS",
    "odróżnisz ABS, ASR i ESP",
    "pojedziesz płynnie i oszczędnie",
  ],
  parts: [
    {
      id: "pozycja",
      title: "Pozycja i ruszanie",
      blocks: [
        {
          kind: "list",
          items: [
            "Fotel ustawiasz tak, żeby swobodnie sięgać kierownicy, pedałów i przełączników. Plecy przylegają do oparcia, ręce na kierownicy są lekko ugięte w łokciach.",
            "Zagłówek ustawiasz na wysokości głowy, pasy zapinasz przed ruszeniem.",
            "Na suchej nawierzchni ruszasz na pierwszym biegu.",
            "Bieg zmieniasz na wyższy wtedy, gdy po zmianie silnik pracuje równo, bez szarpania i dławienia. Nie kręcisz silnika do maksimum.",
            "Z grząskiego śniegu wyjeżdżasz, kilka razy cofając i ruszając do przodu, bez wysokich obrotów i gwałtownego puszczania sprzęgła.",
          ],
        },
      ],
    },
    {
      id: "hamowanie",
      title: "Hamowanie",
      blocks: [
        {
          kind: "rule",
          title: "Z ABS: mocno i do końca",
          text: "W aucie z ABS hamujesz awaryjnie szybko i mocno, trzymając pedał wciśnięty do zatrzymania. Pulsowanie pedału oznacza, że ABS działa: nie zmniejszasz wtedy nacisku. ABS nie pozwala kołom się zablokować, więc możesz jednocześnie hamować i omijać przeszkodę.",
          law: [technique],
        },
        {
          kind: "rule",
          title: "Bez ABS lub gdy ABS nie działa: pulsacyjnie",
          text: "Zbyt mocne hamowanie bez ABS blokuje koła, a zablokowanymi kołami nie skręcisz. Na śliskiej nawierzchni hamujesz pulsacyjnie, na przemian wciskając i luzując pedał. Za słaby nacisk wydłuża drogę hamowania.",
          law: [technique],
        },
        {
          kind: "rule",
          title: "Sprzęgło na końcu",
          text: "Hamując z dużej prędkości, nie wciskasz sprzęgła od razu. Silnik pomaga wtedy hamować. Sprzęgło wciskasz, gdy prędkość spadnie do najniższej dla danego biegu. Hamujesz tak, żeby nie zagrażać innym ani nie utrudniać im jazdy.",
          law: [art("19", "2")],
        },
      ],
    },
    {
      id: "systemy",
      title: "ABS, ASR i ESP",
      blocks: [
        {
          kind: "list",
          items: [
            "ABS: zapobiega blokowaniu kół podczas hamowania, dzięki czemu zachowujesz sterowność. Nie zawsze skraca drogę hamowania i nie poprawia przyczepności na lodzie.",
            "ASR: zapobiega buksowaniu kół napędowych przy ruszaniu i przyspieszaniu, na przykład na śliskim podjeździe.",
            "ESP: stabilizuje tor jazdy na łuku, przyhamowując pojedyncze koła, gdy auto zaczyna wpadać w poślizg.",
            "Żaden system nie zmienia fizyki: na lodzie i mokrych liściach i tak musisz jechać wolniej.",
          ],
        },
      ],
    },
    {
      id: "ekojazda",
      title: "Jazda ekonomiczna",
      blocks: [
        {
          kind: "list",
          items: [
            "Jedziesz płynnie, bez gwałtownych przyspieszeń i hamowań, patrząc daleko przed siebie.",
            "Zwalniasz silnikiem: zdejmujesz nogę z gazu na biegu, zamiast od razu hamować.",
            "Jedziesz na możliwie wysokim biegu, przy niskich obrotach, ale tak, żeby silnik się nie dusił.",
            "Dbasz o właściwe ciśnienie w oponach, zdejmujesz pusty bagażnik dachowy i nie wozisz zbędnego ciężaru.",
            "Nie zostawiasz włączonego silnika na postoju.",
          ],
        },
      ],
    },
  ],
  examples: [
    {
      question: 6379,
      watch: "Co robisz, gdy pedał hamulca zacznie pulsować?",
      commentary:
        "Pulsowanie to praca ABS. Trzymasz pedał mocno wciśnięty i nie zmniejszasz nacisku. Zwolnienie pedału wydłużyłoby drogę hamowania.",
      law: [technique],
    },
    {
      question: 6352,
      watch: "Jaka jest nawierzchnia?",
      commentary:
        "Na śliskiej nawierzchni przyczepność kół jest mniejsza, więc gwałtowne hamowanie może skończyć się poślizgiem. Hamujesz wcześniej i łagodniej.",
      law: [art("19", "1")],
    },
    {
      question: 10079,
      watch: "Dlaczego koła buksują?",
      commentary:
        "Wysokie obroty i gwałtowne puszczanie sprzęgła tylko wykopią koła głębiej. Kilka razy cofasz i ruszasz do przodu, aż auto się rozkołysze i wyjedzie.",
      law: [technique],
    },
    {
      question: 10076,
      watch: "Jak zwalniasz przed skrzyżowaniem?",
      commentary:
        "Ekonomicznie zwalnia się silnikiem: zdejmujesz nogę z gazu na włączonym biegu. Oszczędzasz paliwo i hamulce.",
      law: [technique],
    },
  ],
  traps: [
    "Z ABS nie hamujesz pulsacyjnie, tylko mocno i do końca.",
    "ABS nie zawsze skraca drogę hamowania. Jego zadaniem jest utrzymanie sterowności.",
    "ASR działa przy ruszaniu i przyspieszaniu, nie przy hamowaniu.",
    "Ekojazda to nie częsta zmiana biegów ani wysokie obroty.",
  ],
  quiz: [3858, 3857, 10054, 4374, 2025, 2026, 6380, 10077, 6373, 6354],
  summary: [
    "Ruszasz na jedynce, bieg zmieniasz, gdy silnik nie będzie się dusił.",
    "Z ABS hamujesz mocno do końca, bez ABS pulsacyjnie.",
    "ABS przy hamowaniu, ASR przy ruszaniu, ESP na łuku.",
    "Płynna jazda i hamowanie silnikiem oszczędzają paliwo.",
  ],
  practice: "pojazd",
};
