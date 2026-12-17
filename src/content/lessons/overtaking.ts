import { art, type Lesson } from "@/lib/learn/lesson-types";

/** Lesson 6: overtaking (art. 24 PoRD). */
export const overtaking: Lesson = {
  slug: "wyprzedzanie",
  title: "Wyprzedzanie",
  lead: "Co sprawdzić przed wyprzedzaniem, gdzie jest zabronione, kiedy wolno wyprzedzać z prawej i jak zachować się, gdy ktoś wyprzedza Ciebie.",
  minutes: 15,
  goals: [
    "wykonasz trzy sprawdzenia przed wyprzedzaniem",
    "znasz miejsca, w których nie wolno wyprzedzać",
    "wiesz, kiedy wolno wyprzedzać z prawej strony",
    "nie przyspieszysz, gdy jesteś wyprzedzany",
  ],
  parts: [
    {
      id: "zanim",
      title: "Zanim zaczniesz",
      blocks: [
        {
          kind: "rule",
          title: "Trzy sprawdzenia",
          text: "Przed wyprzedzaniem upewniasz się, że: masz dobrą widoczność i dość miejsca, żeby nikomu nie utrudnić ruchu; kierujący za Tobą nie zaczął już wyprzedzać; kierujący przed Tobą na tym samym pasie nie sygnalizuje wyprzedzania, skrętu ani zmiany pasa.",
          law: [art("24", "1")],
        },
        {
          kind: "rule",
          title: "Odstęp",
          text: "Wyprzedzając, zachowujesz szczególną ostrożność i bezpieczny odstęp. Przy rowerze, motocyklu, motorowerze, hulajnodze elektrycznej i kolumnie pieszych odstęp musi mieć co najmniej 1 m. Przy samochodzie przepisy nie podają liczby, odstęp ma być bezpieczny.",
          law: [art("24", "2")],
        },
        {
          kind: "rule",
          title: "Z lewej strony",
          text: "Wyprzedzasz z lewej strony. Wyjątki: tramwaj wyprzedzasz z prawej (z lewej tylko na jezdni jednokierunkowej albo gdy położenie torów nie pozwala z prawej), a pojazd sygnalizujący skręt w lewo też z prawej.",
          law: [art("24", "3"), art("24", "4"), art("24", "5")],
        },
      ],
    },
    {
      id: "zakazy",
      title: "Gdzie nie wolno wyprzedzać",
      blocks: [
        {
          kind: "rule",
          title: "Pojazdu silnikowego nie wyprzedzasz",
          text: "Przy dojeżdżaniu do wierzchołka wzniesienia, na zakręcie oznaczonym znakami ostrzegawczymi i na skrzyżowaniu. Wyjątek od skrzyżowania: rondo i skrzyżowanie, na którym ruch jest kierowany, np. światłami. Na każdym skrzyżowaniu wolno też wyprzedzić pojazd sygnalizujący skręt, jeśli nie wjeżdżasz przy tym na część jezdni dla przeciwnego kierunku.",
          law: [art("24", "7"), art("24", "9")],
        },
        {
          kind: "rule",
          title: "Kiedy wzniesienie i zakręt nie zabraniają",
          text: "Na jezdni jednokierunkowej oraz na jezdni dwukierunkowej z wyznaczonymi pasami ruchu, jeśli nie wjeżdżasz na część jezdni dla przeciwnego kierunku tam, gdzie zabraniają tego znaki poziome.",
          law: [art("24", "8")],
        },
        {
          kind: "rule",
          title: "Przejścia i przejazdy",
          text: "Nie wyprzedzasz żadnego pojazdu na przejściu dla pieszych i przejeździe dla rowerów ani bezpośrednio przed nimi, chyba że ruch jest tam kierowany. Na przejeździe kolejowym i bezpośrednio przed nim nie wyprzedzasz żadnego pojazdu, bez wyjątków.",
          law: [art("26", "3"), art("27", "4"), art("28", "3")],
        },
        {
          kind: "rule",
          title: "Pojazd uprzywilejowany",
          text: "W obszarze zabudowanym nie wolno wyprzedzać pojazdu uprzywilejowanego.",
          law: [art("24", "11")],
        },
      ],
    },
    {
      id: "z-prawej",
      title: "Wyprzedzanie z prawej i bycie wyprzedzanym",
      blocks: [
        {
          kind: "rule",
          title: "Z prawej na drogach z wyznaczonymi pasami",
          text: "Z prawej strony wolno wyprzedzać na jezdni jednokierunkowej oraz na jezdni dwukierunkowej, gdy w Twoim kierunku są co najmniej dwa pasy w obszarze zabudowanym albo trzy pasy poza nim.",
          law: [art("24", "10")],
        },
        {
          kind: "rule",
          title: "Gdy ktoś wyprzedza Ciebie",
          text: "W czasie wyprzedzania i zaraz po nim nie wolno Ci przyspieszać, nawet nieznacznie. Ciągnik, pojazd wolnobieżny lub bez silnika zjeżdża jak najbardziej w prawo, żeby ułatwić wyprzedzanie.",
          law: [art("24", "6")],
        },
      ],
    },
    {
      id: "schematy",
      title: "Schematy sytuacji",
      blocks: [
        {
          kind: "diagram",
          title: "Wyprzedzanie ciężarówki",
          diagram: {
            layout: "road",
            lanes: ["down", "up"],
            vehicles: [
              { at: { lane: 1, y: 150 }, kind: "truck" },
              {
                at: { lane: 1, y: 262 },
                you: true,
                move: "overtake",
                blink: "left",
              },
              { at: { lane: 0, y: 26 } },
            ],
          },
          text: "Zanim zjedziesz na lewy pas, patrzysz w lusterka, sprawdzasz, czy z przeciwka masz dość miejsca, i włączasz kierunkowskaz. Wracasz na prawy pas tak, żeby nie zajechać drogi ciężarówce.",
        },
        {
          kind: "diagram",
          title: "Pojazd przed Tobą skręca w lewo",
          diagram: {
            layout: "road",
            lanes: ["down", "up", "up"],
            vehicles: [
              { at: { lane: 1, y: 140 }, blink: "left" },
              { at: { lane: 2, y: 250 }, you: true, move: "straight" },
            ],
          },
          text: "Samochód przed Tobą sygnalizuje skręt w lewo. Takiego pojazdu nie wyprzedzasz z lewej. Mijasz go z prawej strony, gdy jest tam miejsce.",
        },
        {
          kind: "diagram",
          title: "Dwa pasy w mieście",
          diagram: {
            layout: "road",
            lanes: ["down", "down", "up", "up"],
            vehicles: [
              { at: { lane: 2, y: 130 } },
              { at: { lane: 3, y: 240 }, you: true, move: "straight" },
            ],
          },
          text: "W obszarze zabudowanym masz dwa pasy w swoim kierunku. Możesz wyprzedzić z prawej samochód jadący lewym pasem. Poza obszarem zabudowanym na takiej drodze byłoby to zabronione, bo potrzeba trzech pasów.",
        },
      ],
    },
  ],
  examples: [
    {
      question: 1090,
      watch: "Zanim odpowiesz, popatrz w lusterko.",
      commentary:
        "W lusterku widać, że kierujący za Tobą już wyprzedza. Gdybyś teraz zjechał na lewy pas, zajechałbyś mu drogę. Dlatego jednym z obowiązkowych sprawdzeń jest to, czy ktoś z tyłu nie rozpoczął wyprzedzania.",
      law: [art("24", "1")],
    },
    {
      question: 13500,
      watch: "Jaki znak stoi przy drodze?",
      commentary:
        "Znak ostrzega o niebezpiecznym zakręcie. Na zakręcie oznaczonym znakami ostrzegawczymi nie wolno wyprzedzać pojazdu silnikowego. Szczególna ostrożność tego zakazu nie znosi.",
      law: [art("24", "7")],
    },
    {
      question: 13663,
      watch:
        "Ile pasów jest w Twoim kierunku i gdzie jesteś: w mieście czy poza nim?",
      commentary:
        "W obszarze zabudowanym, przy co najmniej dwóch pasach w Twoim kierunku, wolno wyprzedzić z prawej pojazd jadący lewym pasem.",
      law: [art("24", "10")],
    },
    {
      question: 3563,
      watch: "Wyobraź sobie, że to Ciebie wyprzedzają.",
      commentary:
        "Wyprzedzanemu nie wolno przyspieszać w czasie wyprzedzania ani zaraz po nim. Przyspieszając, wydłużasz manewr i narażasz wyprzedzającego na czołowe zderzenie.",
      law: [art("24", "6")],
    },
  ],
  traps: [
    "Przed wyprzedzaniem patrzysz także w lusterko, czy ktoś za Tobą już nie wyprzedza.",
    "Na skrzyżowaniu bez świateł nie wyprzedzasz pojazdu silnikowego, nawet jadąc drogą z pierwszeństwem.",
    "Na rondzie i na skrzyżowaniu ze światłami wyprzedzać wolno.",
    "Pojazd sygnalizujący skręt w lewo i tramwaj wyprzedzasz z prawej.",
    "Z prawej w mieście: dwa pasy w Twoim kierunku. Poza miastem: trzy. Na jednokierunkowej zawsze przy wyznaczonych pasach.",
    "Rower i motocykl: co najmniej 1 m odstępu. Samochód: bezpieczny odstęp, bez konkretnej liczby.",
    "Gdy jesteś wyprzedzany, nie przyspieszasz.",
  ],
  quiz: [7777, 13505, 8186, 13429, 3629, 7403, 13502, 2270, 6369, 1127],
  summary: [
    "Trzy sprawdzenia: widoczność i miejsce, nikt z tyłu nie wyprzedza, nikt przed Tobą nie sygnalizuje manewru.",
    "Zakaz: wzniesienie, oznakowany zakręt, skrzyżowanie bez świateł, przejście i przejazd dla rowerów.",
    "Z prawej: tramwaj, pojazd skręcający w lewo, drogi z odpowiednią liczbą pasów.",
    "Odstęp co najmniej 1 m od roweru i motocykla.",
    "Wyprzedzany nie przyspiesza.",
  ],
  practice: "wyprzedzanie",
};
