import { art, type Lesson } from "@/lib/learn/lesson-types";

/** Lesson 10: joining traffic, changing lanes, zipper merge, U-turns and reversing (art. 17, 22, 23 PoRD). */
export const maneuvers: Lesson = {
  slug: "manewry",
  title: "Włączanie się do ruchu, zmiana pasa, zawracanie i cofanie",
  lead: "Kiedy włączasz się do ruchu, jak zmienić pas i jechać na suwak, gdzie nie wolno zawracać i gdzie nie wolno cofać.",
  minutes: 15,
  goals: [
    "rozpoznasz sytuacje, w których włączasz się do ruchu",
    "wiesz, kto ma pierwszeństwo przy zmianie pasa i jak działa jazda na suwak",
    "znasz miejsca, w których nie wolno zawracać",
    "znasz miejsca, w których nie wolno cofać",
  ],
  parts: [
    {
      id: "wlaczanie",
      title: "Włączanie się do ruchu",
      blocks: [
        {
          kind: "rule",
          title: "Kiedy włączasz się do ruchu",
          text: "Gdy ruszasz po postoju lub zatrzymaniu, które nie wynikało z warunków ruchu, oraz gdy wjeżdżasz na drogę z posesji, stacji, drogi wewnętrznej, strefy zamieszkania, z pola lub z drogi gruntowej na utwardzoną, a także na jezdnię z pobocza lub chodnika.",
          law: [art("17", "1")],
        },
        {
          kind: "rule",
          title: "Co wtedy musisz",
          text: "Zachowujesz szczególną ostrożność i ustępujesz pierwszeństwa wszystkim innym pojazdom i uczestnikom ruchu, także pieszym.",
          law: [art("17", "2")],
        },
      ],
    },
    {
      id: "pas",
      title: "Zmiana pasa i jazda na suwak",
      blocks: [
        {
          kind: "rule",
          title: "Kierunkowskaz i pierwszeństwo",
          text: "Zmianę pasa lub kierunku sygnalizujesz zawczasu i wyraźnie, także gdy nikt za Tobą nie jedzie, i wyłączasz kierunkowskaz zaraz po manewrze. Zmieniając pas, ustępujesz pierwszeństwa jadącym po pasie, na który wjeżdżasz, i pojazdowi wjeżdżającemu na ten pas z prawej.",
          law: [art("22", "1"), art("22", "4"), art("22", "5")],
        },
        {
          kind: "rule",
          title: "Jazda na suwak",
          text: "Gdy ruch znacznie zwolnił, a pas się kończy albo stoi na nim przeszkoda, kierujący na sąsiednim pasie bezpośrednio przed tym miejscem wpuszcza jeden pojazd. Przy płynnym ruchu ta zasada nie działa i zmieniający pas ustępuje pierwszeństwa.",
          law: [art("22", "4a"), art("22", "4b")],
        },
      ],
    },
    {
      id: "zawracanie",
      title: "Zawracanie i cofanie",
      blocks: [
        {
          kind: "rule",
          title: "Gdzie nie wolno zawracać",
          text: "W tunelu, na moście, wiadukcie, na drodze jednokierunkowej i na autostradzie. Na drodze ekspresowej tylko na skrzyżowaniu lub w miejscu do tego przeznaczonym. Nigdzie tam, gdzie zawracanie zagrażałoby ruchowi lub go utrudniało.",
          law: [art("22", "6")],
        },
        {
          kind: "signs",
          codes: ["B-23", "D-3", "D-4a"],
          text: "B-23 zakazuje zawracania do najbliższego skrzyżowania włącznie, ale nie zakazuje skrętu w lewo. Na drodze jednokierunkowej D-3 zawracać nie wolno. Droga bez przejazdu D-4a nie jest jednokierunkowa, więc na niej zawrócisz.",
        },
        {
          kind: "rule",
          title: "Cofanie",
          text: "Cofając, ustępujesz pierwszeństwa wszystkim, zachowujesz szczególną ostrożność i upewniasz się, że za autem nie ma przeszkody. Gdy sam nie widzisz, prosisz kogoś o pomoc. Nie wolno cofać w tunelu, na moście, wiadukcie, autostradzie i drodze ekspresowej. Na drodze jednokierunkowej cofać wolno.",
          law: [art("23", "1", " pkt 3"), art("23", "2")],
        },
      ],
    },
    {
      id: "schematy",
      title: "Schematy sytuacji",
      blocks: [
        {
          kind: "diagram",
          title: "Jazda na suwak",
          diagram: {
            layout: "road",
            lanes: ["up", "up"],
            laneEndY: 150,
            vehicles: [
              { at: { lane: 1, y: 34 }, order: 1 },
              {
                at: { lane: 0, y: 160 },
                you: true,
                move: "merge-right",
                order: 2,
                blink: "right",
              },
              { at: { lane: 1, y: 150 }, order: 3 },
              { at: { lane: 0, y: 225 }, order: 4 },
              { at: { lane: 1, y: 225 }, order: 5 },
            ],
          },
          text: "Ruch prawie stoi, a Twój lewy pas się kończy. Jedziesz nim do końca. Tuż przed zwężeniem kierujący z prawego pasa wpuszcza jedno auto z Twojego pasa, potem jedzie sam, potem znów jedno auto z lewego pasa.",
        },
        {
          kind: "diagram",
          title: "Ruszasz z pobocza",
          diagram: {
            layout: "road",
            lanes: ["down", "up"],
            shoulder: true,
            vehicles: [
              {
                at: { lane: 2, y: 150 },
                you: true,
                move: "merge-left",
                blink: "left",
                order: 2,
              },
              { at: { lane: 1, y: 275 }, move: "straight", order: 1 },
            ],
          },
          text: "Stoisz na poboczu i chcesz ruszyć. To włączanie się do ruchu: włączasz kierunkowskaz i przepuszczasz samochód, który jedzie pasem ruchu.",
        },
        {
          kind: "diagram",
          title: "Cofanie",
          diagram: {
            layout: "road",
            lanes: ["down", "up"],
            vehicles: [{ at: { lane: 1, y: 120 }, you: true, move: "reverse" }],
            walkers: [{ at: { x: 178, y: 255 } }],
          },
          text: "Zanim zaczniesz cofać, sprawdzasz, czy za autem nikogo nie ma, i ustępujesz pierwszeństwa wszystkim, także pieszym. Jeśli nie widzisz, co jest za autem, prosisz kogoś o pomoc.",
        },
      ],
    },
  ],
  examples: [
    {
      question: 7336,
      watch: "Skąd wyjeżdżasz? Spójrz na znaki przy wyjeździe.",
      commentary:
        "Wyjazd z drogi wewnętrznej lub strefy zamieszkania na drogę poprzeczną to włączanie się do ruchu. Ustępujesz pierwszeństwa wszystkim, niezależnie od tego, z której strony jadą.",
      law: [art("17", "1", " pkt 1"), art("17", "2")],
    },
    {
      question: 10716,
      watch: "Który pas się kończy i jak szybko jedzie ruch?",
      commentary:
        "Twój pas zanika, a ruch jest mocno zwolniony. Kierujący na prawym pasie bezpośrednio przed miejscem zanikania ma obowiązek wpuścić jeden pojazd z Twojego pasa.",
      law: [art("22", "4a")],
    },
    {
      question: 8440,
      watch: "Z którego pasa chcesz zawrócić?",
      commentary:
        "Zawracanie to skręt o 180 stopni w lewo. Wykonujesz je z lewego pasa, który pozwala skręcić w lewo, a nie z prawego. Z prawego pasa przecinałbyś tor jazdy aut obok.",
      law: [art("22", "2", " pkt 2")],
    },
    {
      question: 6199,
      watch: "Na jakiej drodze jesteś?",
      commentary:
        "Na drodze jednokierunkowej nie wolno zawracać, ale cofać wolno, z zachowaniem szczególnej ostrożności. Zakaz cofania dotyczy tunelu, mostu, wiaduktu, autostrady i drogi ekspresowej.",
      law: [art("23", "2"), art("22", "6", " pkt 1")],
    },
  ],
  traps: [
    "Wyjazd z drogi wewnętrznej, posesji czy strefy zamieszkania to włączanie się do ruchu, nie skrzyżowanie.",
    "Kierunkowskaz włączasz zawsze, także gdy nikogo za Tobą nie ma.",
    "Jazda na suwak obowiązuje tylko przy znacznym zmniejszeniu prędkości i tuż przed zwężeniem.",
    "B-23 nie zakazuje skrętu w lewo.",
    "Na drodze jednokierunkowej: zawracać nie wolno, cofać wolno.",
  ],
  quiz: [2281, 1678, 1512, 352, 1490, 1517, 1518, 6034, 6201, 13453],
  summary: [
    "Włączając się do ruchu, ustępujesz pierwszeństwa wszystkim.",
    "Zmieniając pas, ustępujesz jadącym po tym pasie.",
    "Przy znacznym zwolnieniu ruchu wpuszczasz jedno auto z kończącego się pasa.",
    "Nie zawracasz w tunelu, na moście, wiadukcie, drodze jednokierunkowej i autostradzie.",
    "Nie cofasz w tunelu, na moście, wiadukcie, autostradzie i drodze ekspresowej.",
  ],
  practice: "manewry",
};
