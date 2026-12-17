import { art, type LawRef, type Lesson } from "@/lib/learn/lesson-types";

const kk: LawRef = { label: "Art. 162 § 1 Kodeksu karnego" };

/** Lesson 13: emergency vehicles, the emergency corridor and duties after an accident (art. 9, 44 PoRD). */
export const emergency: Lesson = {
  slug: "uprzywilejowani-i-wypadek",
  title: "Pojazd uprzywilejowany, korytarz życia i wypadek",
  lead: "Jak przepuścić karetkę i straż, jak utworzyć korytarz życia w korku, co musisz zrobić po wypadku i od czego zacząć pierwszą pomoc.",
  minutes: 15,
  goals: [
    "wiesz, jak ułatwić przejazd pojazdowi uprzywilejowanemu",
    "utworzysz korytarz życia na drodze z dwoma i z trzema pasami",
    "znasz obowiązki uczestnika wypadku z rannymi i bez rannych",
    "wiesz, pod jaki numer dzwonić i co powiedzieć dyspozytorowi",
  ],
  parts: [
    {
      id: "uprzywilejowany",
      title: "Pojazd uprzywilejowany",
      blocks: [
        {
          kind: "rule",
          title: "Usuń się z drogi",
          text: "Pojazd uprzywilejowany ma włączone niebieskie światła i sygnał dźwiękowy o zmiennym tonie. Ułatwiasz mu przejazd: niezwłocznie usuwasz się z jego drogi, np. zjeżdżasz do prawej krawędzi, a w razie potrzeby zatrzymujesz się. Dotyczy to także sytuacji, w której masz pierwszeństwo.",
          law: [art("9", "1")],
        },
        {
          kind: "rule",
          title: "Korytarz życia",
          text: "Gdy ruch jest gęsty i utrudnia przejazd, korytarz tworzysz już wtedy, gdy słyszysz lub widzisz pojazd uprzywilejowany. Przy dwóch pasach w jednym kierunku auta z lewego pasa zjeżdżają jak najbliżej lewej krawędzi swojego pasa, a z prawego jak najbliżej prawej. Przy trzech i więcej pasach skrajny lewy pas zjeżdża w lewo, a wszystkie pozostałe w prawo.",
          law: [art("9", "2")],
        },
        {
          kind: "rule",
          title: "Nie jedź korytarzem",
          text: "Z korytarza życia korzystają tylko pojazdy uprzywilejowane oraz pojazdy zarządcy drogi i pomocy drogowej biorące udział w akcji ratowniczej. Ty nie jedziesz za karetką. Po jej przejeździe wracasz na swój pas.",
          law: [art("9", "3"), art("9", "4")],
        },
      ],
    },
    {
      id: "wypadek",
      title: "Po wypadku",
      blocks: [
        {
          kind: "rule",
          title: "Zawsze",
          text: "Zatrzymujesz się, nie stwarzając zagrożenia, i zabezpieczasz miejsce: światła awaryjne, trójkąt. Na żądanie innego uczestnika podajesz swoje dane, dane właściciela auta i ubezpieczyciela OC.",
          law: [art("44", "1", " pkt 1, 2 i 4")],
        },
        {
          kind: "rule",
          title: "Nikt nie jest ranny",
          text: "Niezwłocznie usuwasz auto z miejsca zdarzenia, żeby nie tamowało ruchu. Wzywać Policji nie musisz.",
          law: [art("44", "1", " pkt 3")],
        },
        {
          kind: "rule",
          title: "Są ranni lub zabici",
          text: "Udzielasz niezbędnej pomocy, wzywasz pogotowie i Policję. Nie ruszasz aut i niczego, co utrudni ustalenie przebiegu wypadku. Zostajesz na miejscu do przyjazdu Policji, a jeśli musisz odejść, żeby wezwać pomoc, od razu wracasz. Do badania nie pijesz alkoholu.",
          law: [art("44", "2")],
        },
      ],
    },
    {
      id: "pomoc",
      title: "Pierwsza pomoc",
      blocks: [
        {
          kind: "rule",
          title: "Pomóc musi każdy",
          text: "Każdy, kto widzi człowieka w niebezpieczeństwie, musi mu pomóc, jeśli może to zrobić bez narażania siebie. Nie potrzeba wykształcenia medycznego: wystarczy zabezpieczyć miejsce, wezwać pomoc i zrobić to, co potrafisz. Nie zwalnia Cię założenie, że pomoże ktoś inny.",
          law: [kk],
        },
        {
          kind: "list",
          items: [
            "Najpierw Twoje bezpieczeństwo: zatrzymaj się bezpiecznie, włącz światła awaryjne, postaw trójkąt.",
            "Wezwij pomoc: 112 (lub 999 pogotowie, 998 straż, 997 Policja). Podaj ulicę i numer albo numer drogi, najbliższą miejscowość i słupek kilometrowy.",
            "Z dymiącego lub płonącego auta wyciągasz poszkodowanego szybko, jeśli nie narażasz siebie.",
            "Krwotok tamujesz opatrunkiem uciskowym. Gdy nie masz apteczki, używasz np. czystej odzieży.",
            "Nieprzytomnego, który oddycha, układasz w pozycji bocznej ustalonej, żeby drogi oddechowe były drożne.",
            "Gdy ktoś nie oddycha: wezwij pomoc i zacznij resuscytację. Prowadzisz ją do przyjazdu ratowników.",
          ],
        },
      ],
    },
    {
      id: "schematy",
      title: "Schematy sytuacji",
      blocks: [
        {
          kind: "diagram",
          title: "Korytarz życia na dwóch pasach",
          diagram: {
            layout: "road",
            lanes: ["up", "up"],
            vehicles: [
              { at: { lane: 0, y: 70, dx: -9 } },
              { at: { lane: 1, y: 80, dx: 9 } },
              { at: { lane: 0, y: 130, dx: -9 }, you: true },
              { at: { lane: 1, y: 140, dx: 9 } },
              {
                at: { lane: 0, y: 260, dx: 18 },
                kind: "emergency",
                move: "straight",
              },
            ],
          },
          text: "Stoisz w korku na lewym pasie. Słyszysz syrenę z tyłu, więc zjeżdżasz jak najbliżej lewej krawędzi. Auta z prawego pasa zjeżdżają w prawo. Karetka jedzie środkiem.",
        },
        {
          kind: "diagram",
          title: "Korytarz życia na trzech pasach",
          diagram: {
            layout: "road",
            lanes: ["up", "up", "up"],
            vehicles: [
              { at: { lane: 0, y: 90, dx: -9 } },
              { at: { lane: 1, y: 100, dx: 9 } },
              { at: { lane: 2, y: 95, dx: 9 } },
              { at: { lane: 0, y: 150, dx: -9 } },
              { at: { lane: 1, y: 160, dx: 9 }, you: true },
              { at: { lane: 2, y: 155, dx: 9 } },
              {
                at: { lane: 0, y: 270, dx: 18 },
                kind: "emergency",
                move: "straight",
              },
            ],
          },
          text: "Na trzech pasach w lewo zjeżdża tylko skrajny lewy pas. Ty jedziesz środkowym, więc zjeżdżasz w prawo, razem z prawym pasem. Korytarz powstaje między lewym a środkowym pasem.",
        },
      ],
    },
  ],
  examples: [
    {
      question: 7139,
      watch: "Kto skręca w lewo i kto ma pierwszeństwo?",
      commentary:
        "Jedziesz prosto i normalnie miałbyś pierwszeństwo przed skręcającym w lewo. Pojazd uprzywilejowany z włączonymi sygnałami musisz jednak przepuścić, w razie potrzeby zatrzymując się.",
      law: [art("9", "1")],
    },
    {
      question: 10719,
      watch: "Którym pasem jedzie biały samochód i w którą stronę zjeżdża?",
      commentary:
        "Przy dwóch pasach w jednym kierunku auta z lewego pasa zjeżdżają do lewej krawędzi, a z prawego do prawej. Biały samochód z lewego pasa zachowuje się więc prawidłowo.",
      law: [art("9", "2", " pkt 1")],
    },
    {
      question: 2455,
      watch: "Kto leży na drodze i czy ktoś mu pomaga?",
      commentary:
        "Osoba leżąca na drodze może być w niebezpieczeństwie. Masz obowiązek się zatrzymać i udzielić pomocy, choćby przez wezwanie służb. Odjechanie to nieudzielenie pomocy.",
      law: [kk],
    },
    {
      question: 6294,
      watch: "Czy w wypadku są ranni?",
      commentary:
        "Gdy są ranni, nie przestawiasz aut, nawet jeśli tamują ruch. Ich położenie pomaga ustalić przebieg wypadku. Auto usuwasz tylko po zdarzeniu bez rannych i zabitych.",
      law: [art("44", "1", " pkt 3"), art("44", "2", " pkt 2")],
    },
  ],
  traps: [
    "Pojazd uprzywilejowany przepuszczasz także wtedy, gdy masz pierwszeństwo.",
    "Na trzech pasach środkowy pas zjeżdża w prawo, nie w lewo.",
    "Za karetką korytarzem nie jedziesz. Może nim jechać pomoc drogowa biorąca udział w akcji.",
    "Bez rannych auto usuwasz od razu. Z rannymi zostawiasz je na miejscu.",
    "Wezwanie służb nie kończy obowiązków. Przy rannych zostajesz do przyjazdu Policji.",
  ],
  quiz: [6105, 10699, 10701, 10711, 3672, 6296, 6297, 6299, 6459, 6465],
  summary: [
    "Pojeździe uprzywilejowanemu ustępujesz zawsze, w razie potrzeby się zatrzymując.",
    "Korytarz życia: skrajny lewy pas w lewo, pozostałe w prawo.",
    "Po kolizji bez rannych usuwasz auto z drogi.",
    "Przy rannych pomagasz, wzywasz pogotowie i Policję, zostajesz na miejscu i nie ruszasz aut.",
    "Numer alarmowy 112. Podaj dokładne miejsce zdarzenia.",
  ],
  practice: "pierwsza-pomoc",
};
