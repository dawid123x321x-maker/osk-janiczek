import { art, sign, type Lesson } from "@/lib/learn/lesson-types";

/** Lesson 9: speed limits, braking and following distance (art. 19–20 PoRD). */
export const speed: Lesson = {
  slug: "predkosc-i-hamowanie",
  title: "Prędkość, hamowanie i odstęp",
  lead: "Jakie są limity prędkości, od czego zależy droga zatrzymania, jak hamować z ABS i bez niego oraz kiedy zwolnić, choć znak na to pozwala.",
  minutes: 15,
  goals: [
    "znasz limity prędkości dla samochodu osobowego",
    "wiesz, które znaki zmieniają limit, a które nie",
    "rozumiesz, dlaczego dwa razy szybciej to cztery razy dłuższe hamowanie",
    "wiesz, kiedy zwolnić mimo dozwolonej prędkości",
  ],
  parts: [
    {
      id: "limity",
      title: "Limity prędkości",
      blocks: [
        {
          kind: "rule",
          title: "Samochód osobowy",
          text: "Obszar zabudowany 50 km/h. Strefa zamieszkania 20 km/h. Poza obszarem zabudowanym: zwykła droga 90 km/h, droga dwujezdniowa z co najmniej dwoma pasami w każdą stronę i jednojezdniowa ekspresowa 100 km/h, dwujezdniowa ekspresowa 120 km/h, autostrada 140 km/h.",
          law: [art("20", "1"), art("20", "2"), art("20", "3")],
        },
        {
          kind: "signs",
          codes: ["D-40", "D-42", "D-43"],
          text: "D-40 zaczyna strefę zamieszkania, D-42 obszar zabudowany, a D-43 go kończy. Zielona tablica z nazwą miejscowości nie zmienia limitu, mówi tylko, że wjeżdżasz do miejscowości.",
        },
        {
          kind: "rule",
          title: "Limit to górna granica",
          text: "Jedziesz z prędkością, przy której panujesz nad autem, biorąc pod uwagę widoczność, stan drogi, pogodę, ładunek i ruch. Jednocześnie nie utrudniasz jazdy innym zbyt wolną jazdą.",
          law: [art("19", "1"), art("19", "2", " pkt 1")],
        },
        {
          kind: "text",
          text: "Przekroczenie prędkości o ponad 50 km/h w obszarze zabudowanym albo na jednojezdniowej drodze dwukierunkowej poza nim kończy się zatrzymaniem prawa jazdy na 3 miesiące. Więcej w lekcji o uprawnieniach i dokumentach.",
        },
      ],
    },
    {
      id: "hamowanie",
      title: "Hamowanie i odstęp",
      blocks: [
        {
          kind: "rule",
          title: "Droga zatrzymania",
          text: "To droga przejechana w czasie reakcji plus droga hamowania. Czas reakcji zależy od Ciebie: zmęczenie, telefon i alkohol go wydłużają. Droga hamowania rośnie z kwadratem prędkości, więc dwa razy szybciej to mniej więcej cztery razy dłuższe hamowanie. Na mokrej, oblodzonej lub zabrudzonej nawierzchni jest jeszcze dłuższa.",
          law: [],
        },
        {
          kind: "rule",
          title: "ABS",
          text: "W aucie z ABS w razie zagrożenia wciskasz hamulec szybko i do oporu i trzymasz. ABS nie dopuści do zablokowania kół, więc możesz jednocześnie omijać przeszkodę. Bez ABS zbyt mocne hamowanie blokuje koła i auto przestaje skręcać.",
          law: [],
        },
        {
          kind: "rule",
          title: "Odstęp",
          text: "Trzymasz odstęp, który pozwoli uniknąć zderzenia, gdy auto przed Tobą gwałtownie zahamuje. Zależy on przede wszystkim od prędkości. Hamujesz tak, żeby nie zaskoczyć jadących za Tobą.",
          law: [art("19", "2", " pkt 2"), art("19", "2", " pkt 3")],
        },
      ],
    },
    {
      id: "zwolnij",
      title: "Kiedy zwolnić",
      blocks: [
        {
          kind: "rule",
          title: "Zasada ograniczonego zaufania",
          text: "Możesz liczyć, że inni przestrzegają przepisów, chyba że okoliczności wskazują inaczej. Ciągnik, który wyjeżdża z bocznej drogi, dzieci przy autobusie szkolnym albo piesi na skraju jezdni to sygnał, żeby zwolnić i być gotowym do hamowania.",
          law: [art("4")],
        },
        {
          kind: "rule",
          title: "Autobus odjeżdża z przystanku",
          text: "Na obszarze zabudowanym, zbliżając się do przystanku, zwalniasz, a w razie potrzeby zatrzymujesz się, żeby autobus sygnalizujący odjazd mógł włączyć się do ruchu.",
          law: [art("18", "1")],
        },
      ],
    },
    {
      id: "schematy",
      title: "Schematy sytuacji",
      blocks: [
        {
          kind: "diagram",
          title: "50 i 100 km/h",
          diagram: {
            layout: "road",
            lanes: ["up", "up"],
            vehicles: [
              { at: { lane: 0, y: 290 } },
              { at: { lane: 1, y: 290 } },
            ],
            dims: [
              { y0: 192, y1: 270, text: "ok. 28 m", side: "left" },
              { y0: 34, y1: 270, text: "ok. 83 m", side: "right" },
            ],
          },
          text: "Przykładowa droga zatrzymania na suchym asfalcie, przy reakcji trwającej 1 s. Lewy samochód jedzie 50 km/h, prawy 100 km/h. Dwa razy większa prędkość daje prawie trzy razy dłuższą drogę zatrzymania, bo hamowanie wydłuża się czterokrotnie.",
        },
        {
          kind: "diagram",
          title: "Autobus rusza z przystanku",
          diagram: {
            layout: "road",
            lanes: ["down", "up"],
            vehicles: [
              { at: { lane: 1, y: 120 }, kind: "truck", blink: "left" },
              { at: { lane: 1, y: 260 }, you: true },
            ],
          },
          text: "W mieście autobus przed Tobą włącza lewy kierunkowskaz, żeby odjechać z przystanku. Zwalniasz, a gdy trzeba, zatrzymujesz się i pozwalasz mu włączyć się do ruchu.",
        },
      ],
    },
  ],
  examples: [
    {
      question: 6035,
      watch:
        "Jaki znak mijasz: zieloną tablicę czy biały znak z sylwetkami domów?",
      commentary:
        "Zielona tablica z nazwą miejscowości tylko informuje, gdzie jesteś. Limit 50 km/h zaczyna się dopiero od znaku D-42 „obszar zabudowany”.",
      law: [art("20", "1"), sign("D-42", "obszar zabudowany")],
    },
    {
      question: 4378,
      watch: "Co robi ciągnik z prawej strony?",
      commentary:
        "Masz pierwszeństwo, ale ciągnik wyjeżdża tak, jakby nie zamierzał go ustąpić. Zasada ograniczonego zaufania nakazuje w takiej sytuacji zacząć hamować, zamiast liczyć na to, że się zatrzyma.",
      law: [art("4")],
    },
    {
      question: 6352,
      watch: "Jak wygląda nawierzchnia?",
      commentary:
        "Na śliskiej nawierzchni koła mają mniejszą przyczepność. Gwałtowne hamowanie może skończyć się poślizgiem, a droga hamowania jest dłuższa. Dlatego zwalniasz wcześniej i zwiększasz odstęp.",
      law: [art("19", "1")],
    },
    {
      question: 1133,
      watch: "Co sygnalizuje autobus na przystanku?",
      commentary:
        "Autobus włącza kierunkowskaz, żeby odjechać. W obszarze zabudowanym masz obowiązek zwolnić, a w razie potrzeby zatrzymać się, żeby mógł włączyć się do ruchu.",
      law: [art("18", "1")],
    },
  ],
  traps: [
    "Tablica z nazwą miejscowości nie oznacza 50 km/h. Liczy się znak D-42.",
    "W strefie zamieszkania limit to 20 km/h, nie 30.",
    "Z ABS nie hamujesz pulsacyjnie. Wciskasz pedał mocno i trzymasz.",
    "Masa pasażerów czy moc silnika nie są tym, od czego przede wszystkim zależy odstęp. Liczy się prędkość.",
  ],
  quiz: [3617, 3618, 3620, 6030, 3634, 3651, 3858, 3857, 6351, 4201],
  summary: [
    "Miasto 50, strefa zamieszkania 20, poza miastem 90, 100, 120 lub 140 km/h zależnie od drogi.",
    "Limit to górna granica, prędkość dopasowujesz do warunków.",
    "Droga zatrzymania to reakcja plus hamowanie. Hamowanie rośnie z kwadratem prędkości.",
    "Z ABS hamujesz mocno i trzymasz pedał.",
    "Gdy ktoś może zachować się niezgodnie z przepisami, zwalniasz.",
  ],
  practice: "predkosc",
};
