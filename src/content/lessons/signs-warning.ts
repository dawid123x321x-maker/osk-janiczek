import { reg, sign, type Lesson } from "@/lib/learn/lesson-types";

/** Lesson: warning signs (group A). */
export const signsWarning: Lesson = {
  slug: "znaki-ostrzegawcze",
  title: "Znaki ostrzegawcze",
  lead: "Jak wyglądają znaki ostrzegawcze, w jakiej odległości stoją przed niebezpieczeństwem, co znaczą tabliczki pod nimi i które znaki łatwo pomylić.",
  minutes: 12,
  goals: [
    "rozpoznasz znak ostrzegawczy i wiesz, czego od Ciebie wymaga",
    "wiesz, jak daleko przed niebezpiecznym miejscem stoi znak",
    "odczytasz tabliczki z odległością i długością odcinka",
    "nie pomylisz par znaków, o które pytają na egzaminie",
  ],
  parts: [
    {
      id: "zasady",
      title: "Co mówi znak ostrzegawczy",
      blocks: [
        {
          kind: "rule",
          title: "Szczególna ostrożność",
          text: "Znaki ostrzegawcze to żółte trójkąty z czerwonym obramowaniem. Uprzedzają o miejscu, w którym jest lub może być niebezpieczeństwo, i zobowiązują do zachowania szczególnej ostrożności. Same niczego nie zakazują ani nie nakazują.",
          law: [reg("§ 3 ust. 1")],
        },
        {
          kind: "rule",
          title: "Odległość od niebezpieczeństwa",
          text: "Na drogach, gdzie wolno jechać szybciej niż 60 km/h, znak stoi 150–300 m przed niebezpiecznym miejscem. Na pozostałych drogach do 100 m. Wyjątek: znak A-7 „ustąp pierwszeństwa” stoi blisko skrzyżowania: do 50 m przed nim na drogach, na których wolno jechać szybciej niż 60 km/h, i do 25 m na pozostałych.",
          law: [reg("§ 3 ust. 2 i 3")],
        },
        {
          kind: "rule",
          title: "Tabliczki pod znakiem",
          text: "Tabliczka z liczbą metrów podaje odległość do niebezpiecznego miejsca. Tabliczka ze strzałką w górę i długością mówi, na jakim odcinku niebezpieczeństwo występuje (gdy jest dłuższy niż 500 m), a napis „Koniec” zamyka ten odcinek. Tabliczka z liczbą zakrętów lub ze schematem drogi dopowiada, czego się spodziewać.",
          law: [reg("§ 3 ust. 4 i 5")],
        },
      ],
    },
    {
      id: "pary",
      title: "Znaki, które łatwo pomylić",
      blocks: [
        {
          kind: "signs",
          codes: ["A-1", "A-3", "A-5", "A-6a"],
          text: "A-1 i A-2 to jeden zakręt, A-3 i A-4 to dwa lub więcej zakrętów, a kierunek pierwszego pokazuje znak. A-5 zapowiada skrzyżowanie dróg równorzędnych, a A-6a do A-6e skrzyżowanie z drogą podporządkowaną, na którym masz pierwszeństwo.",
        },
        {
          kind: "signs",
          codes: ["A-16", "A-17", "A-11a", "A-32"],
          text: "A-16 zapowiada przejście dla pieszych, a A-17 miejsce, gdzie często są dzieci, np. szkołę. A-11 to nierówna droga, a A-11a próg zwalniający. A-32 ostrzega przed oszronieniem jezdni i gołoledzią, a nie przed opadami śniegu.",
        },
        {
          kind: "signs",
          codes: ["A-9", "A-10", "A-18b", "A-30"],
          text: "A-9 to przejazd kolejowy z zaporami, A-10 bez zapór. A-18b ostrzega przed dzikimi zwierzętami, a A-18a przed gospodarskimi. A-30 „inne niebezpieczeństwo” zawsze ma tabliczkę albo napis, który mówi, o co chodzi.",
        },
      ],
    },
  ],
  examples: [
    {
      question: 8073,
      watch: "Co jest na znaku: sylwetka pieszego na pasach czy dzieci?",
      commentary:
        "To znak A-17 „dzieci”. Ostrzega o miejscu często uczęszczanym przez dzieci, np. o szkole. Przejście dla pieszych zapowiada inny znak, A-16.",
      law: [sign("A-17", "dzieci"), sign("A-16", "przejście dla pieszych")],
    },
    {
      question: 3863,
      watch: "Jaka jest dopuszczalna prędkość na tej drodze?",
      commentary:
        "Gdy wolno jechać najwyżej 60 km/h, znak ostrzegawczy stoi do 100 m przed niebezpiecznym miejscem. Na szybszych drogach ta odległość wynosi 150–300 m.",
      law: [reg("§ 3 ust. 2")],
    },
    {
      question: 9138,
      watch: "Co przedstawia symbol na znaku?",
      commentary:
        "Płatek śniegu na znaku A-32 oznacza oszronienie jezdni lub gołoledź, czyli śliską nawierzchnię. Znak nie mówi nic o opadach śniegu.",
      law: [sign("A-32", "oszronienie jezdni")],
    },
    {
      question: 7132,
      watch: "Co pokazuje tabliczka pod znakiem?",
      commentary:
        "Znak A-30 „inne niebezpieczeństwo” z tabliczką ze schematem drogi ostrzega o nieoczekiwanej zmianie kierunku ruchu, takiej jak na tabliczce. Bez tabliczki A-30 nie powiedziałby, co Cię czeka.",
      law: [sign("A-30", "inne niebezpieczeństwo"), reg("§ 3 ust. 4 i 5")],
    },
  ],
  traps: [
    "A-17 to dzieci, nie przejście dla pieszych.",
    "A-32 to gołoledź, nie opady śniegu.",
    "A-3 i A-4 oznaczają co najmniej dwa zakręty. Więcej niż dwa pokazuje tabliczka.",
    "A-10 to przejazd bez zapór. Zapory zapowiada A-9.",
  ],
  quiz: [891, 892, 985, 986, 991, 992, 1018, 1028, 6355, 10063],
  summary: [
    "Znak ostrzegawczy nakazuje szczególną ostrożność.",
    "Stoi 150–300 m przed niebezpieczeństwem, a w mieście i na wolniejszych drogach do 100 m.",
    "Tabliczki podają odległość, długość odcinka albo szczegóły niebezpieczeństwa.",
  ],
  practice: "znaki",
};
