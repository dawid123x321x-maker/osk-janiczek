import { art, reg, sign, type Lesson } from "@/lib/learn/lesson-types";

/** Lesson: horizontal road markings (group P). */
export const signsHorizontal: Lesson = {
  slug: "znaki-poziome",
  title: "Znaki poziome: linie, strzałki i linie zatrzymania",
  lead: "Przez które linie wolno przejechać, co znaczą strzałki na pasach, gdzie zatrzymać się przy znaku stop i ustąp pierwszeństwa oraz co robić, gdy na jezdni są białe i żółte znaki.",
  minutes: 15,
  goals: [
    "wiesz, przez które linie nie wolno przejeżdżać ani na nie najeżdżać",
    "wiesz, co wolno ze strzałką kierunkową na pasie",
    "rozróżnisz linie zatrzymania: stop, trójkąty, prostokąty",
    "wiesz, które znaki są ważniejsze: białe czy żółte",
  ],
  parts: [
    {
      id: "linie",
      title: "Linie na jezdni",
      blocks: [
        {
          kind: "rule",
          title: "Przerywana i ciągła",
          text: "Linię przerywaną możesz przekroczyć, sygnalizując zmianę pasa. Przez linię ciągłą nie wolno przejeżdżać ani na nią najeżdżać. Pojedyncza ciągła oddziela pasy w tym samym kierunku, podwójna ciągła pasy w przeciwnych kierunkach. Linia ostrzegawcza ma długie kreski i krótkie przerwy: zapowiada linię ciągłą albo niebezpieczne miejsce. Przerywana linia o podwójnej szerokości oddziela pas ruchu powolnego, pas zanikający albo pas tylko dla zjeżdżających na inną drogę.",
          law: [reg("§ 86 ust. 1, 3, 5 i 7"), art("22", "5")],
        },
        {
          kind: "rule",
          title: "Linia jednostronnie przekraczalna",
          text: "Linia ciągła obok przerywanej. Od strony linii przerywanej wolno ją przekroczyć, od strony ciągłej tylko wtedy, gdy wracasz po wyprzedzaniu na swój pas.",
          law: [reg("§ 86 ust. 4")],
        },
        {
          kind: "rule",
          title: "Krawędź jezdni",
          text: "Ciągła linia krawędziowa zakazuje wjazdu samochodem na pobocze. Obok niej nie wolno też zatrzymać się ani na jezdni, ani na poboczu.",
          law: [reg("§ 86 ust. 8"), art("49", "1", " pkt 5")],
        },
        {
          kind: "signs",
          codes: ["P-1", "P-2", "P-3", "P-4", "P-6", "P-7b"],
          text: "Kolejno: przerywana, pojedyncza ciągła, jednostronnie przekraczalna, podwójna ciągła, ostrzegawcza i ciągła linia krawędziowa.",
        },
      ],
    },
    {
      id: "strzalki",
      title: "Strzałki i powierzchnia wyłączona",
      blocks: [
        {
          kind: "rule",
          title: "Strzałki kierunkowe",
          text: "Z pasa ze strzałką kierunkową jedziesz tylko tam, gdzie pokazuje strzałka. Strzałka w lewo na skrajnym lewym pasie pozwala też zawrócić, chyba że zabrania tego znak B-23 albo ruch na tym pasie kieruje sygnalizator kierunkowy S-3 (światła w kształcie strzałek).",
          law: [reg("§ 87 ust. 1 i 2")],
        },
        {
          kind: "rule",
          title: "Strzałka naprowadzająca",
          text: "Ukośna strzałka między pasami nakazuje zjechać na sąsiedni pas, bo Twój się kończy.",
          law: [reg("§ 87 ust. 3")],
        },
        {
          kind: "rule",
          title: "Powierzchnia wyłączona",
          text: "Ukośne pasy otoczone linią to powierzchnia wyłączona z ruchu. Nie wolno na nią wjeżdżać ani się na niej zatrzymywać.",
          law: [reg("§ 90 ust. 5")],
        },
        {
          kind: "signs",
          codes: ["P-8b", "P-8c", "P-9", "P-21"],
          text: "Strzałka do skrętu, strzałka do zawracania, strzałka naprowadzająca i powierzchnia wyłączona.",
        },
      ],
    },
    {
      id: "zatrzymanie",
      title: "Linie zatrzymania i kolory",
      blocks: [
        {
          kind: "rule",
          title: "Stop, trójkąty, prostokąty",
          text: "Ciągła gruba linia przy znaku „stop” to linia bezwzględnego zatrzymania: stajesz przed nią zawsze. Linia z trójkątów przy znaku „ustąp pierwszeństwa” i linia z prostokątów (np. przed przejściem, sygnalizatorem, na skrzyżowaniu równorzędnym) to linie warunkowego zatrzymania: stajesz przed nimi, gdy musisz kogoś przepuścić albo zatrzymuje Cię sygnał.",
          law: [reg("§ 89")],
        },
        {
          kind: "signs",
          codes: ["P-12", "P-13", "P-14"],
          text: "Linia „stop”, linia z trójkątów i linia z prostokątów.",
        },
        {
          kind: "rule",
          title: "Żółte przed białymi",
          text: "Żółte znaki poziome są tymczasowe, np. przy robotach drogowych. Gdy białe i żółte znaki każą robić co innego, stosujesz się do żółtych.",
          law: [reg("§ 85 ust. 3")],
        },
        {
          kind: "rule",
          title: "Kolejność ważności",
          text: "Sygnały świetlne są ważniejsze od znaków, które ustalają pierwszeństwo. Gdy masz zielone, nie zatrzymujesz się przed linią „stop” ani przed linią z trójkątów.",
          law: [art("5", "3")],
        },
      ],
    },
  ],
  examples: [
    {
      question: 7301,
      watch: "Jaka linia biegnie środkiem jezdni?",
      commentary:
        "To podwójna linia ciągła. Oddziela pasy w przeciwnych kierunkach i zabrania zarówno przejeżdżania przez nią, jak i najeżdżania na nią.",
      law: [reg("§ 86 ust. 5"), sign("P-4", "linia podwójna ciągła")],
    },
    {
      question: 3443,
      watch: "Jakiego koloru są strzałki i linie na jezdni?",
      commentary:
        "Na jezdni są białe znaki i żółte znaki tymczasowe. Gdy wskazują co innego, obowiązują żółte, więc białych strzałek tu nie słuchasz.",
      law: [reg("§ 85 ust. 3")],
    },
    {
      question: 8448,
      watch: "Z czego składa się linia przed skrzyżowaniem?",
      commentary:
        "Linia z trójkątów to linia warunkowego zatrzymania. Zatrzymujesz się przed nią tylko wtedy, gdy musisz ustąpić pierwszeństwa. Gdy droga jest wolna, przejeżdżasz bez zatrzymania.",
      law: [
        reg("§ 89 ust. 2"),
        sign("P-13", "linia warunkowego zatrzymania złożona z trójkątów"),
      ],
    },
    {
      question: 6054,
      watch: "Jaki kształt ma strzałka na Twoim pasie?",
      commentary:
        "To strzałka do zawracania. Z tego pasa wolno zawrócić. Zwykła strzałka w lewo na skrajnym lewym pasie też pozwala zawrócić, jeśli nie zabrania tego znak.",
      law: [
        reg("§ 87 ust. 1 i 2"),
        sign("P-8c", "strzałka kierunkowa do zawracania"),
      ],
    },
  ],
  traps: [
    "Na linię ciągłą nie wolno nawet najechać.",
    "Linia z trójkątów nie każe zawsze stawać. Linia „stop” każe.",
    "Żółte znaki tymczasowe wygrywają z białymi.",
    "Z pasa ze strzałką w prawo nie pojedziesz prosto.",
  ],
  quiz: [595, 2882, 2914, 3060, 3742, 6064, 7316, 8501, 10190, 10223],
  summary: [
    "Przerywaną możesz przekroczyć, ciągłej nie.",
    "Strzałki kierunkowe wyznaczają, gdzie wolno pojechać z danego pasa.",
    "Linia „stop” zawsze, trójkąty i prostokąty tylko gdy trzeba.",
    "Żółte znaki poziome są ważniejsze od białych.",
  ],
  practice: "znaki",
};
