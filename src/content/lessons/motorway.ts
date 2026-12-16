import { art, sign, type Lesson } from "@/lib/learn/lesson-types";

/** Lesson 8: motorways, expressways and tunnels. */
export const motorway: Lesson = {
  slug: "autostrady-i-tunele",
  title: "Autostrady, drogi ekspresowe i tunele",
  lead: "Którym pasem jechać, jak zjechać z autostrady, jakie są limity prędkości i odstępy oraz czego nie wolno robić na drodze szybkiego ruchu i w tunelu.",
  minutes: 15,
  goals: [
    "odróżnisz autostradę od drogi ekspresowej po znaku",
    "znasz limity prędkości dla samochodu osobowego",
    "wiesz, jaki odstęp trzymać na autostradzie i w tunelu",
    "wiesz, co zrobić, gdy auto zepsuje się na autostradzie",
  ],
  parts: [
    {
      id: "znaki",
      title: "Znaki i prędkość",
      blocks: [
        {
          kind: "signs",
          codes: ["D-9", "D-7"],
          text: "D-9 oznacza autostradę, D-7 drogę ekspresową. Na obu obowiązują te same zakazy zawracania, cofania i zatrzymywania się poza wyznaczonymi miejscami.",
        },
        {
          kind: "rule",
          title: "Limity dla samochodu osobowego",
          text: "Autostrada 140 km/h. Droga ekspresowa dwujezdniowa 120 km/h, jednojezdniowa 100 km/h. Z przyczepą najwyżej 80 km/h, także podczas wyprzedzania. Przepisy nie podają prędkości minimalnej, jedziesz tak, żeby nie utrudniać jazdy innym.",
          law: [art("20", "3"), art("19", "2", " pkt 1")],
        },
      ],
    },
    {
      id: "jazda",
      title: "Jazda i zjazd",
      blocks: [
        {
          kind: "rule",
          title: "Prawy pas",
          text: "Także na autostradzie jedziesz możliwie blisko prawej krawędzi jezdni, nawet gdy jest pusto. Lewe pasy służą do wyprzedzania. Na jezdni jednokierunkowej z wyznaczonymi pasami wolno wyprzedzać także z prawej strony.",
          law: [art("16", "4"), art("24", "10")],
        },
        {
          kind: "rule",
          title: "Odstęp: połowa prędkości w metrach",
          text: "Na autostradzie i drodze ekspresowej trzymasz odstęp od auta przed Tobą na tym samym pasie, w metrach co najmniej połowę Twojej prędkości w km/h. Przy 120 km/h to 60 m.",
          law: [art("19", "3a")],
        },
        {
          kind: "rule",
          title: "Zjazd",
          text: "Na prawy pas przechodzisz zawczasu, z kierunkowskazem. Hamujesz dopiero na pasie wyłączania, a nie na pasie ruchu, żeby nie zaskoczyć szybko jadących za Tobą.",
          law: [art("22", "5"), art("19", "2", " pkt 2")],
        },
        {
          kind: "rule",
          title: "Zakazy",
          text: "Na autostradzie nie wolno zawracać ani cofać. Na drodze ekspresowej nie wolno cofać, a zawracać można tylko na skrzyżowaniu lub w miejscu do tego przeznaczonym. Samochodem osobowym nie holujesz na autostradzie.",
          law: [art("22", "6"), art("23", "2"), art("31", "2", " pkt 5")],
        },
      ],
    },
    {
      id: "awaria",
      title: "Awaria i tunel",
      blocks: [
        {
          kind: "rule",
          title: "Awaria na autostradzie",
          text: "Zatrzymać się wolno tylko w miejscu wyznaczonym. Gdy auto się zepsuje, usuwasz je z jezdni i ostrzegasz innych: włączasz światła awaryjne i stawiasz trójkąt 100 m za pojazdem. Tak samo na drodze ekspresowej.",
          law: [art("49", "3"), art("50", "1"), art("50", "2")],
        },
        {
          kind: "rule",
          title: "Tunel",
          text: "W tunelu nie wolno się zatrzymywać, cofać ani zawracać, chyba że zatrzymuje Cię korek. Gdy stoisz w korku, zostawiasz co najmniej 5 m do auta przed Tobą. Poza obszarem zabudowanym w tunelu dłuższym niż 500 m samochodem osobowym trzymasz co najmniej 50 m odstępu.",
          law: [
            art("49", "1", " pkt 3"),
            art("23", "2"),
            art("22", "6"),
            art("47a"),
            art("19", "4"),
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
          title: "Odstęp na autostradzie",
          diagram: {
            layout: "road",
            lanes: ["down", "down", "up", "up"],
            solidAxis: true,
            vehicles: [
              { at: { lane: 3, y: 70 } },
              { at: { lane: 3, y: 250 }, you: true, move: "straight" },
              { at: { lane: 1, y: 120 } },
            ],
            dims: [{ y0: 90, y1: 230, text: "60 m", side: "right" }],
          },
          text: "Jedziesz 120 km/h prawym pasem. Odstęp od auta przed Tobą to co najmniej 60 m, czyli połowa prędkości w metrach.",
        },
        {
          kind: "diagram",
          title: "Awaria na poboczu",
          diagram: {
            layout: "road",
            lanes: ["down", "down", "up", "up"],
            solidAxis: true,
            shoulder: true,
            vehicles: [
              { at: { lane: 4, y: 70 }, you: true, hazard: true },
              { at: { lane: 2, y: 200 } },
            ],
            triangle: { lane: 4, y: 270 },
            dims: [{ y0: 92, y1: 262, text: "100 m", side: "right" }],
          },
          text: "Auto stoi poza pasami ruchu. Masz włączone światła awaryjne, a trójkąt stoi 100 m za pojazdem. Sygnalizujesz postój przez cały czas.",
        },
        {
          kind: "diagram",
          title: "Korek w tunelu",
          diagram: {
            layout: "road",
            lanes: ["up", "up"],
            vehicles: [
              { at: { lane: 0, y: 70 } },
              { at: { lane: 0, y: 150 }, you: true },
              { at: { lane: 1, y: 100 } },
              { at: { lane: 1, y: 190 } },
            ],
            dims: [{ y0: 88, y1: 132, text: "5 m", side: "left" }],
          },
          text: "Ruch w tunelu stanął. Zatrzymujesz się co najmniej 5 m za autem przed Tobą. Ten odstęp pozwala ominąć zepsuty pojazd i przepuścić służby.",
        },
      ],
    },
  ],
  examples: [
    {
      question: 4155,
      watch:
        "Co jest napisane na tablicy nad jezdnią i ile metrów zostało do zjazdu?",
      commentary:
        "Tablica 200 m przed pasem wyłączania to ostatni moment, żeby spokojnie przejść na prawy pas. Robisz to z kierunkowskazem, a zwalniasz dopiero na pasie wyłączania.",
      law: [art("22", "5")],
    },
    {
      question: 1452,
      watch: "Ile pasów jest w tunelu i czy coś przed Tobą jedzie?",
      commentary:
        "Pusty tunel nie zmienia zasady jazdy blisko prawej krawędzi. Jedziesz prawym pasem, a lewy zostawiasz do wyprzedzania.",
      law: [art("16", "4")],
    },
    {
      question: 7249,
      watch: "Jaki znak widzisz i ile jezdni ma droga?",
      commentary:
        "Znak D-7 oznacza drogę ekspresową. Ta ma jedną jezdnię, więc samochód osobowy może jechać najwyżej 100 km/h. Na dwujezdniowej byłoby to 120 km/h.",
      law: [art("20", "3"), sign("D-7", "droga ekspresowa")],
    },
    {
      question: 6302,
      watch: "Gdzie stoi auto i dlaczego?",
      commentary:
        "Na autostradzie postój po wypadku lub awarii sygnalizujesz zawsze: światłami awaryjnymi i trójkątem 100 m za pojazdem. Obowiązek trwa przez cały postój.",
      law: [art("50", "1"), art("50", "2")],
    },
  ],
  traps: [
    "Na autostradzie nie ma prędkości minimalnej 40 ani 60 km/h. Jedziesz tak, żeby nie utrudniać ruchu.",
    "Z przyczepą limit 80 km/h obowiązuje także podczas wyprzedzania.",
    "Światła awaryjne nie pozwalają cofać na autostradzie.",
    "Odstęp 50 m w tunelu dotyczy tunelu dłuższego niż 500 m poza obszarem zabudowanym.",
  ],
  quiz: [4613, 8876, 8891, 10060, 10080, 6203, 6347, 3650, 10499, 6165],
  summary: [
    "Jedziesz prawym pasem, lewe są do wyprzedzania.",
    "Odstęp na autostradzie i drodze ekspresowej to co najmniej połowa prędkości w metrach.",
    "Hamujesz dopiero na pasie wyłączania.",
    "Nie zawracasz, nie cofasz i nie zatrzymujesz się poza wyznaczonymi miejscami.",
    "Awaria: światła awaryjne i trójkąt 100 m za autem.",
    "W korku w tunelu zostawiasz 5 m odstępu.",
  ],
  practice: "autostrada",
};
