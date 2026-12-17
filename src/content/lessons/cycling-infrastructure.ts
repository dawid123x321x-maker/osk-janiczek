import { art, reg, sign, type Lesson } from "@/lib/learn/lesson-types";

/** Lesson: bike paths and lanes, advanced stop boxes, contraflow, bike crossings (art. 2, 16, 24, 27, 32, 33, 49 PoRD; § 89, 91 of the signs regulation). */
export const cyclingInfrastructure: Lesson = {
  slug: "rowerzysci-na-drodze",
  title: "Rowerzyści na drodze: pasy, śluzy, kontraruch i przejazdy",
  lead: "Jak jeździć obok infrastruktury rowerowej, której w mieście przybywa: pas ruchu dla rowerów, śluza przed światłami, rowerzyści jadący pod prąd ulicą jednokierunkową i przejazdy. Nieustąpienie rowerzyście kończy egzamin praktyczny.",
  minutes: 15,
  goals: [
    "rozróżnisz drogę dla rowerów, drogę dla pieszych i rowerów, pas ruchu dla rowerów i śluzę",
    "wiesz, gdzie zatrzymać auto przed śluzą dla rowerów",
    "spodziewasz się rowerzysty z przeciwka na ulicy jednokierunkowej",
    "wiesz, kiedy rowerzysta na przejeździe i przy skręcie ma pierwszeństwo",
  ],
  parts: [
    {
      id: "gdzie",
      title: "Gdzie jeżdżą rowery",
      blocks: [
        {
          kind: "list",
          items: [
            "Droga dla rowerów: osobna od jezdni, oznaczona znakiem C-13, a na nawierzchni często także symbolem roweru P-23. Mogą po niej jechać także hulajnogi elektryczne i urządzenia transportu osobistego.",
            "Znak z symbolami C-13 i C-16 na jednej tarczy. Kreska pozioma między nimi to droga dla pieszych i rowerów: piesi i rowerzyści korzystają z całej jej szerokości. Kreska pionowa to droga dla rowerów i droga dla pieszych położone obok siebie, po stronach pokazanych na znaku.",
            "Pas ruchu dla rowerów: część jezdni dla rowerów jadących w jednym kierunku, oznaczona symbolem P-23. Jest na tej samej jezdni co Ty, obok Twojego pasa.",
            "Śluza dla rowerów: część jezdni przed skrzyżowaniem, na całej szerokości jezdni albo pasa, w której rowerzyści czekają przed Tobą.",
            "Przejazd dla rowerów: miejsce, gdzie rowerzyści przecinają jezdnię, oznaczone znakiem D-6a albo D-6b i kwadratami P-11 na jezdni.",
          ],
        },
        {
          kind: "signs",
          codes: ["C-13", "C-16", "D-6a", "D-6b", "P-11", "P-23", "A-24"],
          text: "A-24 ostrzega przed miejscem, w którym rowerzyści wjeżdżają na jezdnię albo przez nią przejeżdżają, nawet gdy nie ma tam przejazdu.",
        },
        {
          kind: "rule",
          title: "Rowerzysta na jezdni to nic dziwnego",
          text: "Rowerzysta musi korzystać z drogi dla rowerów, drogi dla pieszych i rowerów albo pasa ruchu dla rowerów tylko wtedy, gdy są wyznaczone dla kierunku, w którym jedzie albo skręca. W innych miejscach jedzie poboczem, jeśli nadaje się do jazdy, a jeśli nie, jezdnią przy prawej krawędzi. Chodnikiem tylko wyjątkowo, na przykład z dzieckiem do 10 lat albo w ulewę. Hulajnoga elektryczna bez drogi albo pasa dla rowerów jedzie jezdnią, na której limit wynosi najwyżej 30 km/h, i sama może jechać najwyżej 20 km/h.",
          law: [
            art("33", "1"),
            art("16", "5"),
            art("33", "5"),
            art("33a", "1"),
            art("20", "6"),
          ],
        },
      ],
    },
    {
      id: "pas",
      title: "Pas ruchu dla rowerów",
      blocks: [
        {
          kind: "rule",
          title: "Nie jedziesz nim i nie stajesz na nim",
          text: "Pas ruchu dla rowerów jest przeznaczony dla rowerów, więc autem nim nie jedziesz. Linii ciągłej, która go oddziela, nie wolno przejeżdżać ani na nią najeżdżać. Przez linię przerywaną przejeżdżasz tylko wtedy, gdy musisz, na przykład skręcając albo parkując, i przepuszczasz rowerzystów. Na pasie ruchu dla rowerów nie wolno nawet się zatrzymać.",
          law: [
            art("2", undefined, " pkt 5a"),
            reg("§ 86 ust. 3"),
            art("49", "1", " pkt 11"),
          ],
        },
        {
          kind: "rule",
          title: "Skręt w prawo przez pas rowerowy",
          text: "Rowerzysta, który jedzie prosto pasem ruchu dla rowerów albo drogą dla rowerów obok jezdni, ma pierwszeństwo przed Tobą, gdy skręcasz. Zanim skręcisz w prawo, patrzysz w prawe lusterko i przez ramię w martwe pole. Rowerzysta jest szybszy, niż się wydaje, i często jest dokładnie tam, gdzie go nie widać.",
          law: [art("27", "1a")],
        },
        {
          kind: "figure",
          figure: "bike-right-turn",
          title: "Skręt w prawo, rowerzysta jedzie prosto",
          text: "Rowerzysta jedzie pasem dla rowerów prosto przez skrzyżowanie. Ty skręcasz w prawo, więc przepuszczasz go i dopiero potem przecinasz jego pas.",
        },
        {
          kind: "text",
          text: "Wyprzedzając rowerzystę, który jedzie pasem ruchu dla rowerów, też zachowujesz co najmniej 1 m odstępu, tak samo jak na zwykłej jezdni.",
        },
      ],
    },
    {
      id: "sluza",
      title: "Śluza dla rowerów",
      blocks: [
        {
          kind: "rule",
          title: "Stajesz przed śluzą, nie w niej",
          text: "Przed śluzą jest linia warunkowego zatrzymania P-14. Przy czerwonym świetle zatrzymujesz auto przed tą linią, a nie przy przejściu dla pieszych. W samej śluzie nie wolno się zatrzymać. Rowerzysta może wjechać do śluzy i stanąć w niej obok innych rowerzystów.",
          law: [
            reg("§ 89 ust. 3 pkt 6 i ust. 3a"),
            art("49", "1", " pkt 11"),
            art("33", "1a"),
          ],
        },
        {
          kind: "figure",
          figure: "bike-box",
          title: "Śluza przed światłami",
          text: "Rowerzyści czekają w śluzie przed Tobą. Po zmianie światła ruszają pierwsi i mogą skręcać w lewo albo w prawo. Ruszasz dopiero, gdy opuszczą śluzę.",
        },
      ],
    },
    {
      id: "kontraruch",
      title: "Rowerzyści pod prąd",
      blocks: [
        {
          kind: "rule",
          title: "D-3 z tabliczką „Nie dotyczy” i symbolem roweru",
          text: "Ulica jest jednokierunkowa dla aut, ale rowery jeżdżą nią w obu kierunkach. Zwykle mają wyznaczony pas z symbolem roweru, a na ulicy z limitem najwyżej 30 km/h mogą jechać pod prąd także bez pasa. Spodziewasz się rowerzystów jadących z przeciwka, trzymasz się prawej strony i wymijasz ich z bezpiecznym odstępem.",
          law: [
            sign("D-3", "droga jednokierunkowa"),
            reg("§ 44 ust. 2 i 3"),
            reg("§ 91 ust. 2"),
          ],
        },
        {
          kind: "figure",
          figure: "bike-contraflow",
          title: "Kontraruch na ulicy jednokierunkowej",
          text: "Ty jedziesz zgodnie z kierunkiem ulicy, rowerzysta z przeciwka swoim pasem. Ulica dalej jest dla Ciebie jednokierunkowa: nie zawracasz na niej i nie wjeżdżasz w nią od strony znaku zakazu wjazdu.",
        },
        {
          kind: "text",
          text: "Tak samo działa zakaz wjazdu B-2 z tabliczką „Nie dotyczy rowerów”: z tej strony do ulicy wjadą rowerzyści, choć Ty wjechać nie możesz. Wyjeżdżając z takiej ulicy na skrzyżowanie, rowerzysta jest zwykłym pojazdem i obowiązują go te same zasady pierwszeństwa.",
        },
      ],
    },
    {
      id: "przejazd",
      title: "Przejazd dla rowerów i droga dla rowerów w poprzek",
      blocks: [
        {
          kind: "rule",
          title: "Ustępujesz rowerzyście, który jest na przejeździe",
          text: "Zbliżając się do przejazdu dla rowerów, zachowujesz szczególną ostrożność i ustępujesz pierwszeństwa rowerzyście, osobie na hulajnodze elektrycznej albo na urządzeniu transportu osobistego, która jest na przejeździe. Nie musisz zatrzymywać się przed każdym rowerzystą, który dopiero dojeżdża, ale musisz być na to gotowy: zasada ograniczonego zaufania każe zwolnić, gdy widzisz, że nie zwolni.",
          law: [art("27", "1"), art("4")],
        },
        {
          kind: "rule",
          title: "Wjazd do bramy przez drogę dla rowerów",
          text: "Przejeżdżając przez drogę dla rowerów albo drogę dla pieszych i rowerów, na przykład wjeżdżając na posesję albo stację paliw, jedziesz powoli i ustępujesz pierwszeństwa rowerzystom, którzy nią jadą, a na drodze dla pieszych i rowerów także pieszym.",
          law: [art("27", "3"), art("26", "4")],
        },
        {
          kind: "rule",
          title: "Nie wyprzedzasz i nie stajesz",
          text: "Nie wolno wyprzedzać żadnego pojazdu na przejeździe dla rowerów ani bezpośrednio przed nim, chyba że ruch jest tam kierowany. Nie wolno też zatrzymać się na przejeździe i 10 m przed nim. Na jezdni dwukierunkowej z dwoma pasami ruchu ten zakaz obowiązuje również 10 m za przejazdem.",
          law: [art("27", "4"), art("49", "1", " pkt 2")],
        },
        {
          kind: "figure",
          figure: "bike-crossing",
          title: "Przejazd dla rowerów",
          text: "Rowerzysta na przejeździe jedzie pierwszy. Ten, który dopiero dojeżdża, jeszcze nie ma pierwszeństwa, ale jedziesz tak, żeby móc się zatrzymać, jeśli wjedzie.",
        },
      ],
    },
    {
      id: "zachowania",
      title: "Czego spodziewać się po rowerzyście",
      blocks: [
        {
          kind: "list",
          items: [
            "Na skrzyżowaniu i tuż przed nim rowerzysta może jechać środkiem pasa, jeśli z tego pasa można pojechać w więcej niż jednym kierunku.",
            "W korku rowerzysta może wyprzedzać powoli jadące auta z prawej strony. Zanim skręcisz w prawo albo otworzysz drzwi, sprawdzasz prawe lusterko.",
            "Wyjątkowo może jechać jezdnią obok drugiego roweru, jeśli nie utrudnia to ruchu.",
            "Zorganizowana kolumna rowerów może liczyć do 15 rowerów. Nie wjeżdżasz między jadące w niej rowery.",
            "Dziecko poniżej 16 lat na rowerze i hulajnodze elektrycznej musi mieć kask. Dziecko na rowerze przy chodniku traktujesz według zasady ograniczonego zaufania.",
          ],
        },
        {
          kind: "rule",
          title: "Przepisy",
          text: "Te zasady są w przepisach dla rowerzystów, ale kierowca musi je znać, żeby wiedzieć, gdzie może pojawić się rower. Odstęp przy wyprzedzaniu omawia lekcja „Dzieci, rowerzyści, hulajnogi i osoby niepełnosprawne”.",
          law: [
            art("16", "7"),
            art("24", "12"),
            art("33", "3a"),
            art("32", "1"),
            art("32", "6"),
            art("33", "1b"),
          ],
        },
      ],
    },
  ],
  examples: [
    {
      question: 589,
      watch:
        "Co jest pod znakiem D-3 po prawej i co jest namalowane na jezdni z lewej?",
      commentary:
        "Pod znakiem D-3 „droga jednokierunkowa” jest tabliczka „Nie dotyczy” z symbolem roweru, a przy lewej krawędzi jezdni wyznaczono pas z symbolem roweru. Dla aut ulica jest jednokierunkowa, ale rowerzyści jadą nią w obu kierunkach, więc musisz się spodziewać rowerzystów z przeciwka.",
      law: [
        sign("D-3", "droga jednokierunkowa"),
        reg("§ 44 ust. 2"),
        reg("§ 91 ust. 2"),
      ],
    },
    {
      question: 8282,
      watch: "Gdzie jest rowerzysta, kiedy kończysz skręt w prawo?",
      commentary:
        "Za skrętem jest przejazd dla rowerów, a rowerzysta już na nim jest. Rowerzyście na przejeździe ustępujesz pierwszeństwa, także zaraz po skręcie, więc nie masz pierwszeństwa. Na egzaminie praktycznym nieustąpienie rowerzyście kończy egzamin od razu.",
      law: [art("27", "1"), art("27", "1a")],
    },
  ],
  traps: [
    "Na przejeździe dla rowerów ustępujesz rowerzyście, który jest na przejeździe. Inaczej niż przy pieszych przepis nie mówi o rowerzyście „wjeżdżającym”, ale zasada ograniczonego zaufania i tak każe być gotowym do hamowania.",
    "Przy czerwonym świetle przed śluzą stajesz przed linią P-14, czyli przed śluzą, a nie przy przejściu. Stanięcie w śluzie to zatrzymanie w miejscu zabronionym.",
    "Ulica jednokierunkowa z tabliczką „Nie dotyczy” i rowerem pod znakiem D-3 nie przestaje być jednokierunkowa dla Ciebie. Zmienia się tylko to, że z przeciwka jadą rowerzyści.",
    "Na pasie ruchu dla rowerów nie wolno się zatrzymać nawet na chwilę, także „tylko żeby ktoś wysiadł”.",
  ],
  quiz: [
    9360, 9347, 13478, 7384, 8094, 9375, 6269, 8292, 6266, 13655, 9706, 13639,
    6098, 13485, 13786, 6264, 8288, 13530,
  ],
  checksIntro:
    "Te sytuacje baza pytań egzaminacyjnych pokazuje rzadko, więc dodaliśmy własne pytania, oparte na Prawie o ruchu drogowym i rozporządzeniu o znakach. Odpowiedzi nie zapisują się w postępach.",
  checks: [
    {
      q: "Czerwone światło. Przed Tobą jest śluza dla rowerów, a za nią przejście dla pieszych. Gdzie zatrzymujesz auto?",
      options: [
        "Przy przejściu dla pieszych, na śluzie.",
        "Przed linią P-14 przed śluzą.",
        "Tam, gdzie stoją rowerzyści.",
      ],
      correct: 1,
      why: "Linia warunkowego zatrzymania P-14 wskazuje miejsce zatrzymania przed śluzą dla rowerów (§ 89 ust. 3 pkt 6), a w samej śluzie zatrzymywać się nie wolno (art. 49 ust. 1 pkt 11).",
    },
    {
      q: "Pod znakiem D-3 „droga jednokierunkowa” jest tabliczka „Nie dotyczy” z symbolem roweru. Co to znaczy dla Ciebie?",
      options: [
        "Możesz jechać tą ulicą w obu kierunkach.",
        "Rowerzyści nie mogą wjeżdżać na tę ulicę.",
        "Ulica jest dla Ciebie jednokierunkowa, ale rowerzyści mogą jechać z przeciwka.",
      ],
      correct: 2,
      why: "Tabliczka „Nie dotyczy” z symbolem roweru oznacza, że ruch rowerów odbywa się w dwóch kierunkach. Dla aut ulica zostaje jednokierunkowa.",
    },
    {
      q: "Chcesz na chwilę zatrzymać się na pasie ruchu dla rowerów, żeby pasażer wysiadł. Czy wolno?",
      options: [
        "Nie, na pasie ruchu dla rowerów nie wolno się zatrzymać.",
        "Tak, jeśli trwa to mniej niż minutę.",
        "Tak, jeśli włączysz światła awaryjne.",
      ],
      correct: 0,
      why: "Zakaz zatrzymania obowiązuje na drodze dla rowerów, drodze dla pieszych i rowerów, pasie ruchu dla rowerów i w śluzie (art. 49 ust. 1 pkt 11).",
    },
    {
      q: "Skręcasz w prawo. Pasem ruchu dla rowerów obok Ciebie jedzie prosto rowerzysta. Kto jedzie pierwszy?",
      options: [
        "Ty, bo jesteś na jezdni.",
        "Rowerzysta.",
        "Ten, kto jest szybszy.",
      ],
      correct: 1,
      why: "Skręcając w drogę poprzeczną, ustępujesz rowerzyście jadącemu na wprost po jezdni, pasie ruchu dla rowerów lub drodze dla rowerów, którą opuszczasz (art. 27 ust. 1a).",
    },
    {
      q: "Chcesz zatrzymać auto przed przejazdem dla rowerów, żeby wysadzić pasażera. Jak blisko przejazdu wolno Ci stanąć?",
      options: [
        "Tuż przed nim.",
        "Nie bliżej niż 5 m.",
        "Nie bliżej niż 10 m.",
      ],
      correct: 2,
      why: "Zatrzymanie na przejeździe dla rowerów i w odległości mniejszej niż 10 m przed nim jest zabronione (art. 49 ust. 1 pkt 2). Zakaz nie dotyczy zatrzymania wynikającego z ruchu, na przykład przed czerwonym światłem albo żeby przepuścić rowerzystę (art. 49 ust. 4).",
    },
  ],
  summary: [
    "Pas ruchu dla rowerów jest na jezdni, droga dla rowerów obok niej. Na żadnym z nich ani w śluzie nie wolno się zatrzymać.",
    "Przed śluzą stajesz przy linii P-14 i ruszasz, gdy rowerzyści ją opuszczą.",
    "D-3 z tabliczką „Nie dotyczy” i rowerem: rowerzyści z przeciwka, dla Ciebie ulica dalej jednokierunkowa.",
    "Skręcając, przepuszczasz rowerzystę jadącego prosto. Na przejeździe przepuszczasz rowerzystę, który na nim jest.",
    "Na przejeździe i tuż przed nim nie wyprzedzasz, 10 m przed nim nie stajesz.",
  ],
  practice: "piesi",
};
