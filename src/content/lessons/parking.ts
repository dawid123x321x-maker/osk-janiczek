import { art, sign, type Lesson } from "@/lib/learn/lesson-types";

/** Lesson 11: stopping and parking (art. 46–50 PoRD). */
export const parking: Lesson = {
  slug: "zatrzymanie-i-postoj",
  title: "Zatrzymanie i postój",
  lead: "Czym różni się zatrzymanie od postoju, gdzie nie wolno stanąć nawet na chwilę, jak zabezpieczyć auto i jak oznaczyć postój po awarii.",
  minutes: 15,
  goals: [
    "odróżnisz zatrzymanie od postoju",
    "znasz odległości 10 m i 15 m oraz miejsca, w których nie wolno się zatrzymać",
    "wiesz, jak ustawić i zabezpieczyć auto",
    "wiesz, jak oznaczyć postój po awarii w mieście i poza nim",
  ],
  parts: [
    {
      id: "pojecia",
      title: "Zatrzymanie czy postój",
      blocks: [
        {
          kind: "rule",
          title: "Jedna minuta",
          text: "Zatrzymanie to unieruchomienie auta nie dłużej niż na 1 minutę, a także każde stanie wynikające z ruchu, np. w korku lub na czerwonym świetle. Postój to stanie dłużej niż 1 minutę z innego powodu niż warunki ruchu.",
          law: [art("2", undefined, " pkt 29 i 30")],
        },
        {
          kind: "signs",
          codes: ["B-36", "B-35"],
          text: "B-36 zakazuje każdego zatrzymania, także na chwilę, żeby wysadzić pasażera. B-35 zakazuje postoju, ale pozwala zatrzymać się na minutę. Oba dotyczą tej strony drogi, po której stoją.",
        },
        {
          kind: "rule",
          title: "Jak stanąć",
          text: "Zatrzymać się wolno tylko tam, gdzie auto jest dobrze widoczne i nikomu nie zagraża. Na jezdni stajesz jak najbliżej prawej krawędzi i równolegle do niej. Poza obszarem zabudowanym na postój zjeżdżasz, jeśli się da, poza jezdnię.",
          law: [art("46", "1"), art("46", "2"), art("46", "3")],
        },
      ],
    },
    {
      id: "zakazy",
      title: "Gdzie nie wolno się zatrzymać",
      blocks: [
        {
          kind: "rule",
          title: "10 metrów",
          text: "Na skrzyżowaniu, przejeździe kolejowym i tramwajowym oraz bliżej niż 10 m od nich. Na przejściu dla pieszych i przejeździe dla rowerów oraz bliżej niż 10 m przed nimi, a na drodze dwukierunkowej o dwóch pasach także 10 m za nimi. Bliżej niż 10 m przed znakiem, jeśli auto by go zasłoniło.",
          law: [art("49", "1", " pkt 1, 2 i 6")],
        },
        {
          kind: "rule",
          title: "15 metrów",
          text: "Bliżej niż 15 m od słupka lub tablicy przystanku, a na przystanku z zatoką na całej jej długości. Dotyczy to także chodnika przy przystanku.",
          law: [art("49", "1", " pkt 9")],
        },
        {
          kind: "rule",
          title: "Inne miejsca",
          text: "W tunelu, na moście i wiadukcie. Na jezdni wzdłuż linii ciągłej, jeśli inne auta musiałyby na nią najeżdżać, żeby Cię minąć. Obok linii ciągłej wyznaczającej krawędź jezdni ani na jezdni, ani na poboczu. Obok przerywanej linii krawędziowej nie na jezdni, ale na poboczu wolno. Na pasie między jezdniami. Bliżej niż 15 m od końca wysepki, gdy z jej prawej strony jest tylko jeden pas. Na drodze dla rowerów, drodze dla pieszych i rowerów oraz pasie dla rowerów. Na powierzchni wyłączonej z ruchu. Przy lewej krawędzi jezdni, chyba że jesteś w obszarze zabudowanym na drodze jednokierunkowej lub na jezdni dwukierunkowej o małym ruchu.",
          law: [
            art("49", "1", " pkt 3, 5, 7 i 8"),
            sign("P-21", "powierzchnia wyłączona"),
          ],
        },
        {
          kind: "rule",
          title: "Gdzie nie wolno postoju",
          text: "W miejscu, które utrudnia wjazd lub wyjazd z bramy, garażu czy parkingu albo wyjazd innego auta. Od przejazdu kolejowego do słupka z jedną kreską. W strefie zamieszkania poza wyznaczonymi miejscami.",
          law: [art("49", "2")],
        },
      ],
    },
    {
      id: "zabezpieczenie",
      title: "Zabezpieczenie i awaria",
      blocks: [
        {
          kind: "rule",
          title: "Zanim odejdziesz od auta",
          text: "Otwierasz drzwi i wysiadasz dopiero, gdy nie stworzysz zagrożenia. Nie oddalasz się od auta z pracującym silnikiem. Zabezpieczasz auto przed uruchomieniem przez obcą osobę: kluczyk zabierasz, drzwi zamykasz. W obszarze zabudowanym na postoju wyłączasz silnik.",
          law: [
            art("45", "1", " pkt 3"),
            art("60", "2", " pkt 1 i 3"),
            art("46", "5"),
          ],
        },
        {
          kind: "rule",
          title: "Światła na postoju",
          text: "W warunkach niedostatecznej widoczności, np. w nocy na nieoświetlonej drodze, na postoju używasz świateł pozycyjnych lub postojowych. W miejscu dobrze oświetlonym albo poza jezdnią i poboczem możesz wyłączyć wszystkie światła.",
          law: [art("52", "1"), art("52", "2")],
        },
        {
          kind: "rule",
          title: "Postój po awarii",
          text: "Poza obszarem zabudowanym, gdy stoisz na jezdni tam, gdzie postój jest zabroniony, albo na poboczu i auto słabo widać: światła awaryjne i trójkąt 30–50 m za autem. W obszarze zabudowanym, gdy stoisz w miejscu, gdzie zatrzymanie jest zabronione: światła awaryjne. Na autostradzie i drodze ekspresowej zawsze światła awaryjne i trójkąt 100 m za autem.",
          law: [art("50", "1"), art("50", "2")],
        },
      ],
    },
    {
      id: "schematy",
      title: "Schematy sytuacji",
      blocks: [
        {
          kind: "diagram",
          title: "Przed przejściem dla pieszych",
          diagram: {
            layout: "road",
            lanes: ["down", "up"],
            crossingY: 100,
            vehicles: [{ at: { lane: 1, y: 245 }, you: true }],
            dims: [{ y0: 110, y1: 200, text: "10 m", side: "right" }],
          },
          text: "Stoisz co najmniej 10 m przed przejściem. Bliżej auto zasłaniałoby pieszych wchodzących na pasy. Na takiej drodze dwukierunkowej z dwoma pasami nie zatrzymasz się też 10 m za przejściem.",
        },
        {
          kind: "diagram",
          title: "Awaria poza obszarem zabudowanym",
          diagram: {
            layout: "road",
            lanes: ["down", "up"],
            shoulder: true,
            vehicles: [
              { at: { lane: 2, y: 70 }, you: true, hazard: true },
              { at: { lane: 1, y: 230 } },
            ],
            triangle: { lane: 2, y: 260 },
            dims: [{ y0: 92, y1: 250, text: "30–50 m", side: "right" }],
          },
          text: "Auto zepsuło się na poboczu w miejscu, gdzie słabo je widać. Włączasz światła awaryjne i stawiasz trójkąt 30–50 m za autem. Sygnalizujesz postój przez cały czas.",
        },
        {
          kind: "diagram",
          title: "Lewa krawędź na drodze jednokierunkowej",
          diagram: {
            layout: "road",
            lanes: ["up", "up"],
            vehicles: [
              { at: { lane: 0, y: 140 }, you: true },
              { at: { lane: 1, y: 250 }, move: "straight" },
            ],
          },
          text: "W obszarze zabudowanym, na drodze jednokierunkowej, możesz zatrzymać się i zaparkować przy lewej krawędzi jezdni. Poza takimi miejscami stajesz przy prawej.",
        },
      ],
    },
  ],
  examples: [
    {
      question: 7374,
      watch: "Jak daleko jest znak przystanku?",
      commentary:
        "Zatrzymanie jest zabronione bliżej niż 15 m od słupka lub tablicy przystanku. 11 m to za blisko, a zakaz obejmuje też chodnik.",
      law: [art("49", "1", " pkt 9")],
    },
    {
      question: 1462,
      watch: "Jaką linią pobocze jest oddzielone od jezdni?",
      commentary:
        "Linia ciągła wyznacza krawędź jezdni. Obok niej nie wolno się zatrzymać ani na jezdni, ani na poboczu. Przy linii przerywanej na poboczu zatrzymać się wolno.",
      law: [art("49", "1", " pkt 5")],
    },
    {
      question: 7383,
      watch: "Ile ruchu jest na tej ulicy?",
      commentary:
        "W obszarze zabudowanym na jezdni dwukierunkowej o małym ruchu wolno zatrzymać się i parkować przy lewej krawędzi. Poza obszarem zabudowanym albo na ruchliwej jezdni byłoby to zabronione.",
      law: [art("49", "1", " pkt 7")],
    },
    {
      question: 4454,
      watch: "Co kierujący zostawił w aucie?",
      commentary:
        "Kluczyk w stacyjce i otwarte drzwi to brak zabezpieczenia przed uruchomieniem auta przez obcą osobę. Na postoju zabierasz kluczyk i zamykasz auto.",
      law: [art("46", "5")],
    },
  ],
  traps: [
    "B-36 nie pozwala nawet na chwilę wysadzić pasażera. B-35 na minutę pozwala.",
    "Stanie w korku czy na czerwonym to zatrzymanie, nawet gdy trwa dłużej niż minutę.",
    "Przystanek to 15 m, przejście dla pieszych i skrzyżowanie 10 m.",
    "Na moście, w tunelu i na wiadukcie nie zatrzymujesz się w ogóle.",
    "Postój po awarii poza miastem oznaczasz światłami awaryjnymi, nie światłami mijania.",
  ],
  quiz: [1459, 1460, 1541, 1578, 1585, 2402, 2909, 3417, 3548, 6218],
  summary: [
    "Zatrzymanie do 1 minuty, postój dłużej.",
    "10 m od skrzyżowania, przejścia i przejazdu, 15 m od przystanku.",
    "Nigdy w tunelu, na moście i wiadukcie.",
    "Na jezdni stajesz przy prawej krawędzi, równolegle do niej.",
    "Zabierasz kluczyk, zamykasz auto, nie zostawiasz pracującego silnika.",
    "Awaria poza miastem: światła awaryjne i trójkąt 30–50 m.",
  ],
  practice: "postoj",
};
