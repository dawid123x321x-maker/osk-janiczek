import { art, type Lesson } from "@/lib/learn/lesson-types";

/** Lesson: position on the road, passing oncoming vehicles and going around obstacles (art. 16, 23 PoRD). */
export const roadPosition: Lesson = {
  slug: "pozycja-na-drodze",
  title: "Pozycja na drodze, wymijanie i omijanie",
  lead: "Którym pasem jechać, jak ustawić się przed skrętem, czym różni się wymijanie od omijania i wyprzedzania oraz jaki odstęp zachować.",
  minutes: 12,
  goals: [
    "wiesz, którym pasem jechać, gdy kilka jest wolnych",
    "ustawisz się prawidłowo przed skrętem",
    "odróżnisz wymijanie, omijanie i wyprzedzanie",
    "wiesz, kiedy odstęp ma być bezpieczny, a kiedy co najmniej 1 m",
  ],
  parts: [
    {
      id: "pas",
      title: "Którym pasem",
      blocks: [
        {
          kind: "rule",
          title: "Blisko prawej krawędzi",
          text: "Obowiązuje ruch prawostronny. Jedziesz możliwie blisko prawej krawędzi jezdni, więc gdy prawy pas jest wolny, jedziesz nim, także na pustej drodze i w tunelu. Lewe pasy służą przede wszystkim do wyprzedzania i skrętu w lewo. Gdy pasy są wyznaczone, nie zajmujesz więcej niż jednego.",
          law: [art("16", "1"), art("16", "4")],
        },
        {
          kind: "rule",
          title: "Drogi z wieloma pasami",
          text: "Na drodze dwujezdniowej jedziesz prawą jezdnią. Na jezdni dwukierunkowej z co najmniej czterema pasami zajmujesz pasy na prawej połowie jezdni.",
          law: [art("16", "2"), art("16", "3")],
        },
        {
          kind: "rule",
          title: "Przed skrętem",
          text: "Skręcając w prawo, zbliżasz się do prawej krawędzi jezdni. Skręcając w lewo, zbliżasz się do środka jezdni, a na jezdni jednokierunkowej do jej lewej krawędzi. Gdy znaki pokazują kierunki na pasach, zmieniasz pas zawczasu, zanim zacznie się linia ciągła.",
          law: [art("22", "2")],
        },
      ],
    },
    {
      id: "manewry",
      title: "Wymijanie, omijanie, wyprzedzanie",
      blocks: [
        {
          kind: "list",
          items: [
            "Wymijanie: przejeżdżasz obok pojazdu lub uczestnika ruchu jadącego z przeciwka.",
            "Omijanie: przejeżdżasz obok czegoś, co stoi: zaparkowanego auta, autobusu na przystanku, przeszkody, stojącego rowerzysty.",
            "Wyprzedzanie: przejeżdżasz obok kogoś, kto jedzie w tym samym kierunku.",
          ],
        },
        {
          kind: "rule",
          title: "Wymijanie",
          text: "Zachowujesz bezpieczny odstęp, a w razie potrzeby zjeżdżasz w prawo, zwalniasz albo się zatrzymujesz. Nocą nie patrzysz w światła z przeciwka, tylko na prawą krawędź jezdni.",
          law: [art("23", "1", " pkt 1")],
        },
        {
          kind: "rule",
          title: "Omijanie",
          text: "Zachowujesz bezpieczny odstęp i w razie potrzeby zwalniasz. Przy zaparkowanych autach zwiększasz odstęp, bo ktoś może otworzyć drzwi. Pojazd sygnalizujący skręt w lewo omijasz tylko z prawej. Omijanie zwykle nie jest zmianą pasa, więc nie musisz trzymać włączonego kierunkowskazu.",
          law: [art("23", "1", " pkt 2")],
        },
        {
          kind: "rule",
          title: "Ile metrów",
          text: "Przy wymijaniu i omijaniu przepisy wymagają odstępu bezpiecznego, bez podawania liczby. Co najmniej 1 m obowiązuje przy wyprzedzaniu roweru, motocykla, motoroweru, hulajnogi elektrycznej i kolumny pieszych.",
          law: [art("23", "1"), art("24", "2")],
        },
      ],
    },
    {
      id: "schematy",
      title: "Schematy sytuacji",
      blocks: [
        {
          kind: "diagram",
          title: "Omijanie zaparkowanych aut",
          diagram: {
            layout: "road",
            lanes: ["down", "up"],
            vehicles: [
              { at: { lane: 1, y: 120, dx: 6 } },
              { at: { lane: 1, y: 262 }, you: true, move: "overtake" },
              { at: { lane: 0, y: 30 } },
            ],
          },
          text: "Auto stoi przy prawej krawędzi, więc je omijasz. Zostawiasz odstęp na otwarte drzwi i sprawdzasz, czy z przeciwka masz miejsce. Gdy nie masz, czekasz.",
        },
        {
          kind: "diagram",
          title: "Cztery pasy na jezdni dwukierunkowej",
          diagram: {
            layout: "road",
            lanes: ["down", "down", "up", "up"],
            vehicles: [
              { at: { lane: 3, y: 240 }, you: true, move: "straight" },
              { at: { lane: 1, y: 90 } },
            ],
          },
          text: "Jezdnia jest jedna, a pasów cztery. Zajmujesz pasy na prawej połowie, a gdy prawy jest wolny, jedziesz nim. Lewy pas Twojego kierunku zostawiasz do wyprzedzania i skrętu w lewo.",
        },
      ],
    },
  ],
  examples: [
    {
      question: 6194,
      watch: "W którą stronę jechał pojazd, obok którego przejechałeś?",
      commentary:
        "Pojazd jechał z przeciwka, więc to było wymijanie. Omija się to, co stoi, a wyprzedza to, co jedzie w tym samym kierunku.",
      law: [art("2", undefined, " pkt 26–28")],
    },
    {
      question: 1614,
      watch: "Czy prawy pas jest wolny?",
      commentary:
        "Prawy pas jest wolny, więc wracasz na niego. Obowiązuje jazda możliwie blisko prawej krawędzi jezdni.",
      law: [art("16", "4")],
    },
    {
      question: 3535,
      watch: "Co sygnalizuje pojazd przed Tobą?",
      commentary:
        "Pojazd przed Tobą stoi z włączonym lewym kierunkowskazem. Taki pojazd omijasz tylko z jego prawej strony, z bezpiecznym odstępem.",
      law: [art("23", "1", " pkt 2")],
    },
    {
      question: 7712,
      watch: "Co stoi przy krawędzi jezdni?",
      commentary:
        "Przy krawędzi stoją zaparkowane auta. Ktoś może otworzyć drzwi albo wyjść zza nich, dlatego omijając je zwiększasz odstęp.",
      law: [art("23", "1", " pkt 2")],
    },
  ],
  traps: [
    "Przejeżdżanie obok stojącego rowerzysty czy autobusu to omijanie.",
    "Przy omijaniu i wymijaniu odstęp ma być bezpieczny. Metr dotyczy wyprzedzania rowerów i jednośladów.",
    "Na pustej drodze nie wybierasz dowolnego pasa, jedziesz prawym.",
    "Pojazd sygnalizujący skręt w lewo omijasz z prawej.",
  ],
  quiz: [1603, 1676, 2255, 3158, 3159, 7385, 8213, 8214, 8992, 7128],
  summary: [
    "Jedziesz możliwie blisko prawej krawędzi, prawym wolnym pasem.",
    "Przed skrętem ustawiasz się przy prawej krawędzi lub przy środku jezdni.",
    "Wymijasz jadących z przeciwka, omijasz stojących, wyprzedzasz jadących w tę samą stronę.",
    "Przy wymijaniu i omijaniu odstęp ma być bezpieczny.",
  ],
  practice: "wyprzedzanie",
};
