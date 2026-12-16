import { art, type Lesson } from "@/lib/learn/lesson-types";

/** Lesson 5: pedestrians and cyclists at crossings, turning and other special places. */
export const pedestrians: Lesson = {
  slug: "piesi-i-rowerzysci",
  title: "Piesi i rowerzyści na przejściach",
  lead: "Kiedy pieszy ma pierwszeństwo, kiedy trzeba się zatrzymać przed przejściem, a kiedy wystarczy zwolnić. Skręty, bramy i przystanki tramwajowe.",
  minutes: 15,
  goals: [
    "wiesz, któremu pieszemu ustępujesz przed przejściem",
    "nie wyprzedzisz ani nie ominiesz pojazdu przed przejściem",
    "przepuścisz pieszych i rowerzystów przy skręcie",
    "zachowasz się prawidłowo przy bramie i przystanku tramwajowym",
  ],
  parts: [
    {
      id: "przejscie",
      title: "Przejście dla pieszych",
      blocks: [
        {
          kind: "rule",
          title: "Ustępujesz pieszemu na przejściu i wchodzącemu na nie",
          text: "Zbliżając się do przejścia, zachowujesz szczególną ostrożność i zwalniasz tak, żeby nie narazić pieszego. Pierwszeństwo ma pieszy, który jest już na przejściu, i pieszy, który na nie wchodzi.",
          law: [art("26", "1"), art("13", "1a")],
        },
        {
          kind: "rule",
          title: "Nie zawsze musisz się zatrzymać",
          text: "Zatrzymujesz się, gdy ktoś jest na przejściu albo na nie wchodzi. Jeśli pieszy stoi na chodniku i nie wchodzi, a przy przejściu nikogo nie ma, przejeżdżasz ostrożnie bez zatrzymania. Obserwujesz przy tym otoczenie przejścia, bo pieszy może wyjść zza drzewa albo innego auta.",
          law: [art("26", "1")],
        },
        {
          kind: "rule",
          title: "Nie wyprzedzasz i nie omijasz przed przejściem",
          text: "Nie wolno wyprzedzać pojazdu na przejściu i bezpośrednio przed nim, chyba że ruch jest tam kierowany. Nie wolno też omijać pojazdu, który jechał w tym samym kierunku i zatrzymał się, żeby przepuścić pieszego.",
          law: [art("26", "3")],
        },
        {
          kind: "rule",
          title: "Osoba niepełnosprawna",
          text: "Gdy przez jezdnię przechodzi osoba niepełnosprawna ze specjalnym znakiem, np. z białą laską, albo osoba o widocznie ograniczonej sprawności ruchowej, zatrzymujesz się, żeby mogła przejść. Osoba na wózku inwalidzkim jest pieszym.",
          law: [art("26", "7")],
        },
      ],
    },
    {
      id: "skret",
      title: "Skręt, rowerzyści, bramy i przystanki",
      blocks: [
        {
          kind: "rule",
          title:
            "Skręcając, przepuszczasz pieszych na drodze, w którą wjeżdżasz",
          text: "Skręcając w drogę poprzeczną, w prawo albo w lewo, ustępujesz pierwszeństwa pieszym, którzy przechodzą przez jezdnię tej drogi. Także przy zielonym świetle.",
          law: [art("26", "2")],
        },
        {
          kind: "rule",
          title: "Rowerzyści",
          text: "Zbliżając się do przejazdu dla rowerów, ustępujesz rowerzystom, którzy na nim są. Skręcając, ustępujesz rowerzystom jadącym na wprost po jezdni, pasie lub drodze dla rowerów, którą przecinasz. Na przejeździe dla rowerów i tuż przed nim nie wyprzedzasz.",
          law: [art("27", "1"), art("27", "1a"), art("27", "4")],
        },
        {
          kind: "rule",
          title: "Wjazd do bramy lub na posesję przez chodnik",
          text: "Przejeżdżając przez chodnik lub drogę dla pieszych, jedziesz powoli i ustępujesz pieszym. To samo na placu, gdzie piesi i pojazdy jeżdżą po tej samej powierzchni.",
          law: [art("26", "4"), art("26", "5")],
        },
        {
          kind: "rule",
          title: "Przystanek tramwajowy bez wysepki",
          text: "Gdy tramwaj wjeżdża na przystanek bez wysepki albo na nim stoi, zatrzymujesz się i czekasz, aż piesi dojdą do tramwaju lub na chodnik. Przy przystanku z wysepką jedziesz ze szczególną ostrożnością.",
          law: [art("26", "6")],
        },
      ],
    },
    {
      id: "schematy",
      title: "Schematy sytuacji",
      blocks: [
        {
          kind: "diagram",
          title: "Pieszy wchodzi na przejście",
          diagram: {
            layout: "road",
            lanes: ["down", "up"],
            crossingY: 140,
            walkers: [{ at: { x: 186, y: 140 }, order: 1 }],
            vehicles: [{ at: { lane: 1, y: 240 }, you: true, order: 2 }],
          },
          text: "Pieszy już wszedł na przejście. Zatrzymujesz się przed nim i czekasz, aż przejdzie. Ruszasz, gdy Twoja jazda nie zmusi go do przyspieszenia ani zatrzymania.",
        },
        {
          kind: "diagram",
          title: "Skręt w prawo i pieszy",
          diagram: {
            layout: "cross",
            crossings: ["E"],
            walkers: [{ at: "E", offset: -1, order: 1 }],
            vehicles: [
              { at: "S", you: true, move: "right", order: 2, blink: "right" },
            ],
          },
          text: "Skręcasz w prawo, a pieszy przechodzi przez jezdnię, w którą wjeżdżasz. Przepuszczasz go, nawet jeśli nie ma tu znaków ani świateł.",
        },
        {
          kind: "diagram",
          title: "Samochód obok zatrzymał się przed przejściem",
          diagram: {
            layout: "road",
            lanes: ["up", "up"],
            crossingY: 110,
            walkers: [{ at: { x: 128, y: 110 }, order: 1 }],
            vehicles: [
              { at: { lane: 0, y: 150 } },
              { at: { lane: 1, y: 230 }, you: true, order: 2 },
            ],
          },
          text: "Samochód na lewym pasie stoi przed przejściem. Nie widzisz, kogo przepuszcza, a omijanie go jest zabronione. Zatrzymujesz się, bo pieszy zaraz wyjdzie przed Twoje auto.",
        },
      ],
    },
  ],
  examples: [
    {
      question: 7221,
      watch: "Dlaczego samochód przed Tobą stanął?",
      commentary:
        "Samochód zatrzymał się, żeby przepuścić pieszego. Ominięcie go jest zabronione, bo zasłania Ci pieszego, który może wyjść prosto przed Twoje auto. Zatrzymujesz się i czekasz.",
      law: [art("26", "3")],
    },
    {
      question: 6121,
      watch:
        "Gdzie idzie pieszy: wzdłuż drogi czy przez jezdnię, w którą skręcasz?",
      commentary:
        "Pieszy przechodzi przez jezdnię drogi, w którą skręcasz. Skręcając w drogę poprzeczną, ustępujesz mu pierwszeństwa.",
      law: [art("26", "2")],
    },
    {
      question: 10475,
      watch: "Czy ktoś jest na przejściu albo na nie wchodzi?",
      commentary:
        "Przed przejściem zawsze zachowujesz szczególną ostrożność i zwalniasz, ale zatrzymujesz się tylko wtedy, gdy trzeba przepuścić pieszego. Zatrzymanie przy pustym przejściu może zaskoczyć jadących za Tobą.",
      law: [art("26", "1")],
    },
    {
      question: 2395,
      watch:
        "Popatrz na tramwaj i przystanek: czy jest tam wysepka dla pasażerów?",
      commentary:
        "Tramwaj stoi na przystanku bez wysepki, więc piesi idą do niego przez jezdnię. Musisz się zatrzymać i poczekać, aż swobodnie przejdą. Powolna jazda obok nie wystarczy.",
      law: [art("26", "6")],
    },
  ],
  traps: [
    "Pierwszeństwo ma pieszy na przejściu i pieszy wchodzący. Pieszy stojący na chodniku jeszcze nie.",
    "Przy pustym przejściu nie musisz się zatrzymywać, ale zwalniasz i obserwujesz otoczenie.",
    "Nie omijasz auta, które stoi przed przejściem, i nie wyprzedzasz na przejściu ani tuż przed nim.",
    "Skręcając, przepuszczasz pieszych i rowerzystów na drodze, w którą wjeżdżasz, także przy zielonym.",
    "Wjazd do bramy przez chodnik: powoli i z pierwszeństwem dla pieszych.",
    "Tramwaj na przystanku bez wysepki: zatrzymujesz się.",
  ],
  quiz: [6251, 7157, 13132, 9554, 10455, 13156, 2375, 13113, 9330, 7372],
  summary: [
    "Przed przejściem: szczególna ostrożność i mniejsza prędkość.",
    "Ustępujesz pieszemu na przejściu i wchodzącemu na nie.",
    "Nie omijasz pojazdu, który przepuszcza pieszego, i nie wyprzedzasz przed przejściem.",
    "Przy skręcie przepuszczasz pieszych i rowerzystów na drodze, w którą wjeżdżasz.",
    "Brama, plac, przystanek bez wysepki: powoli albo stop, pierwszeństwo dla pieszych.",
  ],
  practice: "piesi",
};
