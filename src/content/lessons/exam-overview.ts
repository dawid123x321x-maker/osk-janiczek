import { examReg, type Lesson } from "@/lib/learn/lesson-types";

/** Practical exam 1: how the practical part goes and how it is scored (regulation on driving tests, § 12, 16, 23, 26–28). */
export const examOverview: Lesson = {
  slug: "egzamin-praktyczny-przebieg",
  title: "Egzamin praktyczny: przebieg i ocena",
  lead: "Co dzieje się w WORD w Nowym Sączu od chwili, gdy podajesz dokument, do omówienia wyniku. Kiedy masz drugą próbę, a kiedy egzamin kończy się od razu.",
  minutes: 10,
  goals: [
    "wiesz, z jakich części składa się egzamin i w jakiej kolejności",
    "wiesz, które błędy na placu kończą egzamin od razu",
    "rozumiesz zasadę „dwa razy źle to samo zadanie”",
    "wiesz, ile trwa jazda w ruchu drogowym i kiedy egzaminator może ją skończyć wcześniej",
  ],
  parts: [
    {
      id: "start",
      title: "Zanim ruszysz",
      blocks: [
        {
          kind: "text",
          text: "Egzamin praktyczny zdajesz po zdanym egzaminie teoretycznym. Składa się z dwóch części: najpierw zadania na placu manewrowym, potem jazda w ruchu drogowym po mieście i okolicy. Egzamin jest nagrywany kamerą w aucie egzaminacyjnym.",
        },
        {
          kind: "rule",
          title: "Dokument i zasady",
          text: "Pokazujesz ważny dokument tożsamości: dowód osobisty, paszport, kartę pobytu albo dokument w aplikacji mObywatel. Egzaminator przedstawia się, sprawdza Twoje dane i upewnia się, że rozumiesz zasady egzaminu. Jeśli czegoś nie rozumiesz, pytasz wtedy, nie w trakcie zadania.",
          law: [examReg("§ 12 ust. 1 i § 26")],
        },
      ],
    },
    {
      id: "plac",
      title: "Plac manewrowy",
      blocks: [
        {
          kind: "list",
          items: [
            "Najpierw przygotowanie do jazdy i sprawdzenie stanu technicznego auta: ustawienie fotela, lusterek, zagłówka, pas, zamknięte drzwi oraz dwie wylosowane czynności kontrolne (płyn albo klakson i jedno światło).",
            "Potem ruszanie z miejsca oraz jazda pasem ruchu do przodu i do tyłu, czyli „łuk”.",
            "Na koniec ruszanie z miejsca do przodu na wzniesieniu.",
          ],
        },
        {
          kind: "rule",
          title: "Te błędy na placu kończą egzamin od razu",
          text: "Przejechanie kołem przez linię wyznaczającą zewnętrzną krawędź stanowiska, najechanie albo potrącenie pachołka lub tyczki oraz zachowanie, które mogłoby uszkodzić auto albo spowodować kolizję. Wtedy nie wyjeżdżasz już na miasto, a wynik jest negatywny.",
          law: [examReg("§ 12 ust. 2")],
        },
        {
          kind: "rule",
          title: "Inne błędy: druga próba",
          text: "Jeśli zadanie na placu wykonasz źle w inny sposób, na przykład zatrzymasz auto poza polem zatrzymania albo zgaśnie silnik na wzniesieniu, powtarzasz je. Drugi błąd w tym samym zadaniu kończy egzamin. Przy przygotowaniu i czynnościach kontrolnych w drugiej próbie sprawdzane są tylko te elementy, które za pierwszym razem były źle albo ich nie było.",
          law: [
            examReg("§ 12 ust. 2 pkt 3"),
            examReg("tabela nr 3 załącznika nr 1"),
          ],
        },
      ],
    },
    {
      id: "ruch",
      title: "Jazda w ruchu drogowym",
      blocks: [
        {
          kind: "rule",
          title: "Co najmniej 40 minut",
          text: "Jazda w ruchu drogowym dla kategorii B trwa co najmniej 40 minut. Egzaminator może ją zakończyć po 25 minutach, ale tylko wtedy, gdy wykonałeś już wszystkie wymagane zadania i wynik jest pozytywny.",
          law: [
            examReg("tabela nr 7 załącznika nr 1"),
            examReg("§ 23 ust. 1a"),
          ],
        },
        {
          kind: "rule",
          title: "Polecenia egzaminatora",
          text: "Egzaminator mówi, gdzie jechać i jakie zadanie wykonać. Jego polecenie nigdy nie zwalnia Cię z przepisów: jeśli każe skręcić w lewo, a stoi zakaz, nie skręcasz i mówisz dlaczego. Gdy popełnisz błąd, egzaminator podaje nazwę zadania, w którym się pomyliłeś, na przykład „zmiana pasa ruchu”.",
          law: [examReg("§ 27 pkt 3 i 6")],
        },
        {
          kind: "rule",
          title: "Dwa razy źle to samo zadanie",
          text: "Jeden błąd w zadaniu nie oblewa egzaminu. Wynik jest negatywny, gdy drugi raz źle wykonasz to samo zadanie, na przykład dwa razy źle zmienisz pas ruchu. Jeden błąd przy zmianie pasa i jeden przy skręcie w lewo to jeszcze nie koniec.",
          law: [examReg("§ 28 ust. 1 pkt 2 lit. a")],
        },
        {
          kind: "rule",
          title: "18 zachowań, które oblewają od razu",
          text: "Od 30 czerwca 2025 r. każde z 18 zachowań z tabeli nr 9, na przykład nieustąpienie pieszemu na przejściu albo przejazd na czerwonym świetle, daje wynik negatywny od razu, bez drugiej próby. Jeśli przy tym bezpośrednio zagroziłeś komuś, egzaminator przerywa egzamin na miejscu. Całą listę omawia lekcja „18 błędów, które kończą egzamin”.",
          law: [
            examReg("§ 28 ust. 1 pkt 2 lit. d"),
            examReg("§ 16 ust. 1 pkt 2"),
          ],
        },
        {
          kind: "list",
          items: [
            "Egzaminator zwraca szczególną uwagę na to, jak wykonujesz manewry i jak zachowujesz się wobec innych uczestników ruchu.",
            "Ocenia, czy dostrzegasz zagrożenia, zanim się pojawią, i czy skutecznie reagujesz, gdy już są.",
            "Patrzy, jak używasz kierownicy, pedałów, biegów i przełączników.",
            "Szczególnie patrzy, czy dbasz o bezpieczeństwo najsłabszych: pieszych, rowerzystów, dzieci, osób starszych.",
          ],
        },
      ],
    },
    {
      id: "po",
      title: "Po egzaminie",
      blocks: [
        {
          kind: "rule",
          title: "Omówienie wyniku",
          text: "Zaraz po egzaminie egzaminator szczegółowo omawia z Tobą wynik, a przy negatywnym podaje przyczyny. Słuchaj uważnie i przekaż to instruktorowi: na kolejnych jazdach przećwiczycie właśnie te sytuacje.",
          law: [examReg("§ 28 ust. 2")],
        },
      ],
    },
  ],
  examples: [],
  traps: [
    "Polecenie egzaminatora nie jest ważniejsze od znaku. Egzaminator nie może polecić czegoś niezgodnego z przepisami, a jeśli się przejęzyczy, Ty i tak jedziesz zgodnie ze znakami.",
    "Przejechanie kołem przez zewnętrzną linię łuku albo najechanie lub potrącenie pachołka kończy egzamin bez drugiej próby. Na linię zewnętrzną nie wolno nawet najechać, więc traktuj ją jak ścianę. Przy kategorii B nie liczą się linie wewnętrzne wyznaczające pole zatrzymania.",
    "Dwa błędy w różnych zadaniach to nie to samo co dwa błędy w jednym zadaniu. Oblewają dopiero dwa błędy w tym samym zadaniu albo jeden z 18 błędów z tabeli nr 9.",
  ],
  quiz: [],
  checks: [
    {
      q: "Na łuku cofasz i tylnym kołem przejeżdżasz przez zewnętrzną linię pasa. Co dalej?",
      options: [
        "Powtarzasz zadanie, bo to pierwszy błąd.",
        "Egzamin kończy się wynikiem negatywnym, nie wyjeżdżasz na miasto.",
        "Egzaminator odnotowuje błąd i przechodzicie do wzniesienia.",
      ],
      correct: 1,
      why: "Przejechanie kołem przez linię wyznaczającą zewnętrzną krawędź stanowiska kończy egzamin na placu i nie wyjeżdżasz na miasto (§ 12 ust. 2 pkt 1).",
    },
    {
      q: "Na wzniesieniu gaśnie Ci silnik. Co się dzieje?",
      options: [
        "Egzamin kończy się od razu.",
        "Masz drugą próbę tego zadania.",
        "Nic, to nie jest błąd.",
      ],
      correct: 1,
      why: "Zgaśnięcie silnika to błąd zadania, ale nie jest na liście błędów kończących egzamin od razu. Drugi błąd w tym samym zadaniu oznacza wynik negatywny.",
    },
    {
      q: "W mieście raz źle zmieniłeś pas, a potem raz źle skręciłeś w lewo. Jaki jest wynik?",
      options: [
        "Negatywny, bo były dwa błędy.",
        "Egzamin trwa dalej, bo to błędy w dwóch różnych zadaniach.",
        "Egzaminator każe wrócić na plac.",
      ],
      correct: 1,
      why: "Wynik negatywny daje dopiero drugi błąd w tym samym zadaniu (§ 28 ust. 1 pkt 2 lit. a), chyba że błąd jest jednym z 18 zachowań z tabeli nr 9.",
    },
    {
      q: "Ile co najmniej trwa jazda w ruchu drogowym na kategorię B?",
      options: ["25 minut", "40 minut", "60 minut"],
      correct: 1,
      why: "Co najmniej 40 minut (tabela nr 7). Po 25 minutach egzaminator może skończyć tylko wtedy, gdy wszystkie zadania są już wykonane, a wynik jest pozytywny.",
    },
    {
      q: "Egzaminator mówi „na najbliższym skrzyżowaniu w lewo”, a tam stoi znak zakazu skręcania w lewo. Co robisz?",
      options: [
        "Skręcasz, bo to polecenie egzaminatora.",
        "Nie skręcasz w lewo i jedziesz zgodnie ze znakiem.",
        "Zatrzymujesz się przed skrzyżowaniem i czekasz.",
      ],
      correct: 1,
      why: "Polecenia egzaminatora nie mogą być sprzeczne z przepisami (§ 27 pkt 3). Niezastosowanie się do zakazu skrętu w lewo to jeden z błędów kończących egzamin.",
    },
  ],
  summary: [
    "Egzamin praktyczny: najpierw plac (przygotowanie i czynności kontrolne, łuk, wzniesienie), potem co najmniej 40 minut w ruchu drogowym.",
    "Koło za zewnętrzną linią łuku albo pachołek: koniec egzaminu bez drugiej próby.",
    "Każde inne zadanie możesz raz wykonać źle. Drugi błąd w tym samym zadaniu oznacza wynik negatywny.",
    "18 zachowań z tabeli nr 9 oblewa od razu.",
    "Po egzaminie egzaminator omawia wynik i przyczyny.",
  ],
  practice: "manewry",
};
