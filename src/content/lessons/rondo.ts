import { art, sign, type Lesson } from "@/lib/learn/lesson-types";

/** Lesson 3: roundabouts, signs C-12 and A-7, overtaking and leaving. */
export const rondo: Lesson = {
  slug: "rondo",
  title: "Rondo, czyli skrzyżowanie o ruchu okrężnym",
  lead: "Kto ma pierwszeństwo na rondzie, kiedy działa zasada prawej ręki, wyprzedzanie i zjazd z kierunkowskazem.",
  minutes: 15,
  goals: [
    "rozpoznasz rondo po znakach C-12 i A-8",
    "wiesz, kto ma pierwszeństwo, gdy przed rondem stoi znak A-7, a kto, gdy go nie ma",
    "pamiętasz, że na rondzie wolno wyprzedzać",
    "prawidłowo zjedziesz z ronda",
  ],
  parts: [
    {
      id: "znaki",
      title: "Znaki ronda",
      blocks: [
        {
          kind: "signs",
          codes: ["A-8", "C-12", "A-7"],
          text: "A-8 ostrzega przed rondem. C-12 nakazuje jazdę dookoła wyspy. A-7 razem z C-12 ustala, kto ma pierwszeństwo.",
        },
        {
          kind: "rule",
          title: "C-12 „ruch okrężny”",
          text: "Na skrzyżowaniu ruch odbywa się dookoła wyspy lub placu w kierunku wskazanym strzałkami, czyli przeciwnie do ruchu wskazówek zegara. Jazda w drugą stronę jest zabroniona, nawet gdy do zjazdu jest blisko.",
          law: [sign("C-12", "ruch okrężny")],
        },
        {
          kind: "rule",
          title: "C-12 razem z A-7: pierwszeństwo ma ten, kto jest na rondzie",
          text: "Wjeżdżając, ustępujesz pojazdom, które już jadą po rondzie. Nadjeżdżają one z Twojej lewej strony. Kiedy sam jesteś na rondzie, wjeżdżający z prawej muszą ustąpić Tobie.",
          law: [sign("A-7", "ustąp pierwszeństwa")],
        },
        {
          kind: "rule",
          title: "Sam znak C-12, bez A-7: zasada prawej ręki",
          text: "Jeśli przed rondem stoi tylko C-12, pierwszeństwa nie ustalają znaki. Wtedy obowiązuje art. 25: pierwszeństwo ma pojazd z prawej, czyli ten, który wjeżdża na rondo. Takie ronda zdarzają się rzadko, ale pojawiają się w pytaniach.",
          law: [art("25", "1")],
        },
        {
          kind: "rule",
          title: "Zatrzymanie przed rondem",
          text: "Jeśli musisz ustąpić, zatrzymujesz się przed jezdnią ronda, w miejscu, z którego dobrze widzisz nadjeżdżających. Nie w dowolnym miejscu i nie na przejściu dla pieszych.",
          law: [sign("A-7", "ustąp pierwszeństwa")],
        },
      ],
    },
    {
      id: "jazda",
      title: "Jazda po rondzie",
      blocks: [
        {
          kind: "rule",
          title: "Wyprzedzanie jest dozwolone",
          text: "Na skrzyżowaniu nie wolno wyprzedzać pojazdu silnikowego. Wyjątkiem jest skrzyżowanie o ruchu okrężnym i skrzyżowanie, na którym ruch jest kierowany. Na rondzie wolno więc wyprzedzać pojazdy jadące innymi pasami.",
          law: [art("24", "7", " pkt 3")],
        },
        {
          kind: "rule",
          title: "Zmiana pasa",
          text: "Zmieniając pas na rondzie, ustępujesz pojazdowi, który jedzie pasem, na który chcesz wjechać. Zawsze z kierunkowskazem i ze szczególną ostrożnością.",
          law: [art("22", "4"), art("22", "1")],
        },
        {
          kind: "rule",
          title: "Zjazd z ronda",
          text: "Zjeżdżając z ronda, zmieniasz kierunek jazdy, więc zawczasu włączasz prawy kierunkowskaz i wyłączasz go zaraz po zjeździe. Uważaj na pieszych i rowerzystów na przejściach przy wylotach.",
          law: [art("22", "5"), art("26", "2")],
        },
      ],
    },
    {
      id: "schematy",
      title: "Schematy sytuacji",
      blocks: [
        {
          kind: "diagram",
          title: "Wjazd na rondo ze znakiem A-7",
          diagram: {
            layout: "roundabout",
            signs: [
              { at: "S", codes: ["A-7", "C-12"] },
              { at: "E", codes: ["A-7", "C-12"] },
            ],
            vehicles: [
              { at: "S", you: true, move: "straight", order: 2 },
              { at: { ring: 150 }, order: 1 },
            ],
          },
          text: "Chcesz wjechać na rondo. Z lewej, po rondzie, nadjeżdża samochód. Ma pierwszeństwo, bo jest już na skrzyżowaniu. Wjeżdżasz, gdy przejedzie.",
        },
        {
          kind: "diagram",
          title: "Jesteś na rondzie",
          diagram: {
            layout: "roundabout",
            signs: [{ at: "E", codes: ["A-7", "C-12"] }],
            vehicles: [
              { at: { ring: 50 }, you: true, move: "exit", order: 1 },
              { at: "E", order: 2, move: "straight" },
            ],
          },
          text: "Jedziesz po rondzie, z prawej chce wjechać samochód. Przy jego wjeździe stoi A-7, więc musi Ci ustąpić. Jedziesz dalej, do wylotu na górze schematu.",
        },
        {
          kind: "diagram",
          title: "Rondo bez znaku A-7",
          diagram: {
            layout: "roundabout",
            signs: [{ at: "E", codes: ["C-12"] }],
            vehicles: [
              { at: { ring: 50 }, you: true, move: "exit", order: 2 },
              { at: "E", order: 1, move: "straight" },
            ],
          },
          text: "Ta sama sytuacja, ale przy wjeździe stoi tylko C-12. Pierwszeństwa nie ustalają znaki, więc działa zasada prawej ręki. Samochód wjeżdżający jest po Twojej prawej i to Ty go przepuszczasz.",
        },
      ],
    },
  ],
  examples: [
    {
      question: 1163,
      watch: "Wypatrz znaki przy wjeździe na rondo i pojazdy na jezdni ronda.",
      commentary:
        "Przy wjeździe stoją znaki A-7 i C-12. To, że chcesz jechać na wprost, nic nie zmienia. Ustępujesz pojazdom, które są już na rondzie, czyli nadjeżdżającym z lewej.",
      law: [sign("C-12", "ruch okrężny"), sign("A-7", "ustąp pierwszeństwa")],
    },
    {
      question: 4458,
      watch:
        "Zamierzasz zjechać pierwszym wylotem w prawo. Czy to zwalnia z ustępowania?",
      commentary:
        "Nie zwalnia. Nawet jeśli od razu zjeżdżasz w prawo, przez chwilę jesteś na jezdni ronda. Przy znakach A-7 i C-12 ustępujesz pojazdom jadącym po rondzie z lewej.",
      law: [sign("A-7", "ustąp pierwszeństwa")],
    },
    {
      question: 7271,
      watch: "W którą stronę wskazują strzałki na znaku nakazu?",
      commentary:
        "Znak C-12 nakazuje jechać dookoła wyspy w kierunku strzałek. Jazda w przeciwną stronę jest zabroniona, nawet na krótkim odcinku i nawet gdy w ten sposób szybciej dojechałbyś do wylotu.",
      law: [sign("C-12", "ruch okrężny")],
    },
    {
      question: 13509,
      watch: "Jakie skrzyżowanie jest przed Tobą?",
      commentary:
        "Przed Tobą rondo. Zakaz wyprzedzania na skrzyżowaniu nie dotyczy skrzyżowań o ruchu okrężnym, więc zachowując szczególną ostrożność, możesz wyprzedzać.",
      law: [art("24", "7", " pkt 3")],
    },
  ],
  traps: [
    "C-12 z A-7: pierwszeństwo ma ten, kto jest na rondzie, czyli pojazd z lewej.",
    "Sam C-12 bez A-7: zasada prawej ręki, pierwszeństwo ma wjeżdżający.",
    "Kierunek, w którym zjedziesz, nie zmienia obowiązku ustąpienia przy wjeździe.",
    "Na rondzie wolno wyprzedzać, na zwykłym skrzyżowaniu pojazdów silnikowych nie.",
    "Jazda pod prąd na rondzie jest zabroniona, nawet przez krótki odcinek.",
    "Zjazd z ronda sygnalizujesz prawym kierunkowskazem.",
  ],
  quiz: [1107, 1143, 4358, 7341, 8559, 8576, 8587, 10156, 13510, 3567],
  summary: [
    "C-12 nakazuje jazdę dookoła wyspy w kierunku strzałek.",
    "C-12 z A-7: ustępujesz pojazdom na rondzie.",
    "Sam C-12: zasada prawej ręki.",
    "Na rondzie wolno wyprzedzać.",
    "Zjazd sygnalizujesz prawym kierunkowskazem i uważasz na pieszych.",
  ],
  practice: "pierwszenstwo",
};
