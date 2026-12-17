import { art, examReg, sign, type Lesson } from "@/lib/learn/lesson-types";

const table9 = examReg("tabela nr 9 załącznika nr 1");

/** Practical exam 4: the 18 behaviours of table 9 that end the exam with a negative result (since 2025). */
export const examFailList: Lesson = {
  slug: "bledy-konczace-egzamin",
  title: "18 błędów, które kończą egzamin",
  lead: "Lista z rozporządzenia, po której egzamin jest od razu negatywny, bez drugiej próby. Każdy punkt z przepisem, który za nim stoi, i z tym, jak zwykle się go łamie.",
  minutes: 14,
  goals: [
    "znasz na pamięć 18 zachowań, które oblewają egzamin od razu",
    "wiesz, w jakich sytuacjach kursanci najczęściej je popełniają",
    "rozpoznasz pieszego, rowerzystę i pojazd szynowy, którym musisz ustąpić",
  ],
  parts: [
    {
      id: "zasada",
      title: "Jak to działa",
      blocks: [
        {
          kind: "rule",
          title: "Bez drugiej próby",
          text: "Od 30 czerwca 2025 r. wystąpienie któregokolwiek zachowania z tabeli nr 9 oznacza negatywny wynik egzaminu. Gdy przy tym bezpośrednio zagroziłeś czyjemuś życiu albo zdrowiu, egzaminator przerywa egzamin od razu. Inne błędy możesz popełnić raz w danym zadaniu, te nie.",
          law: [
            examReg("§ 28 ust. 1 pkt 2 lit. d"),
            examReg("§ 16 ust. 1 pkt 2"),
            table9,
          ],
        },
        {
          kind: "rule",
          title: "1. Kolizja albo zachowanie, które mogło do niej doprowadzić",
          text: "Nie musi dojść do stłuczki. Wystarczy, że egzaminator musiał hamować za Ciebie albo ktoś inny musiał gwałtownie zareagować, żeby uniknąć zderzenia.",
          law: [table9],
        },
      ],
    },
    {
      id: "piesi",
      title: "Piesi (punkty 2–7)",
      blocks: [
        {
          kind: "list",
          items: [
            "2. Omijanie auta, które jechało w tym samym kierunku i zatrzymało się, żeby przepuścić pieszego. Gdy auto obok staje przed przejściem, stajesz i Ty, nawet jeśli nie widzisz pieszego.",
            "3. Wyprzedzanie na przejściu dla pieszych i bezpośrednio przed nim. Wyjątek: przejście z sygnalizacją albo kierującym ruchem.",
            "4. Nieustąpienie pieszemu, który jest na przejściu albo na nie wchodzi.",
            "5. Nieustąpienie pieszemu przy skręcie, gdy przechodzi przez jezdnię drogi, w którą wjeżdżasz, także przy zielonej strzałce i zielonym świetle.",
            "6. Niezatrzymanie się, gdy przez jezdnię przechodzi osoba niepełnosprawna ze specjalnym znakiem (na przykład z białą laską) albo osoba, która wyraźnie słabo się porusza. Musisz się zatrzymać, nawet poza przejściem.",
            "7. Nieustąpienie pieszemu przy cofaniu, przy włączaniu się do ruchu (na przykład przy wyjeździe z bramy przez chodnik) i w strefie zamieszkania.",
          ],
        },
        {
          kind: "rule",
          title: "Przepisy",
          text: "Wszystkie te obowiązki są w Prawie o ruchu drogowym. Szczegóły omawia lekcja „Piesi i rowerzyści na przejściach”.",
          law: [
            art("26", "1"),
            art("26", "2"),
            art("26", "3"),
            art("26", "7"),
            art("23", "1", " pkt 3"),
            art("17", "2"),
            art("11", "5"),
          ],
        },
      ],
    },
    {
      id: "sygnaly",
      title: "Sygnały i znaki (punkty 8–9)",
      blocks: [
        {
          kind: "list",
          items: [
            "8. Niezastosowanie się do sygnałów świetlnych (na przykład wjazd na czerwonym albo na żółtym, gdy można było się zatrzymać), do poleceń osoby kierującej ruchem i do poleceń policjanta albo innej osoby uprawnionej do kontroli ruchu.",
            "9. Niezastosowanie się do znaków: B-20 „stop” (zatrzymanie w miejscu, gdzie widać drogę, nie tylko zwolnienie), zakazów wjazdu, zakazów skrętu w lewo i w prawo, nakazów jazdy, strzałek na pasach ruchu, linii podwójnej ciągłej i zakazu ruchu.",
          ],
        },
        {
          kind: "signs",
          codes: [
            "B-20",
            "B-1",
            "B-2",
            "B-21",
            "B-22",
            "C-2",
            "C-5",
            "P-4",
            "P-8a",
          ],
          text: "Najczęstsze na trasach egzaminacyjnych. Strzałka na pasie ruchu nakazuje kierunek: z pasa ze strzałką „w prawo” nie pojedziesz prosto.",
        },
        {
          kind: "rule",
          title: "Kolejność ważności",
          text: "Polecenia osoby kierującej ruchem są ważniejsze od świateł, a światła od znaków regulujących pierwszeństwo.",
          law: [art("5", "2"), art("5", "3"), sign("B-20", "stop")],
        },
      ],
    },
    {
      id: "pierwszenstwo",
      title: "Pierwszeństwo (punkt 10)",
      blocks: [
        {
          kind: "list",
          items: [
            "10.1. Na skrzyżowaniu: prawa ręka na równorzędnym, znaki A-7, B-20 i D-1, pojazd z przeciwka przy skręcie w lewo.",
            "10.2. Pojazdom szynowym: tramwaj na skrzyżowaniu równorzędnym ma pierwszeństwo, pociąg zawsze.",
            "10.3. Rowerzystom: na przejeździe dla rowerów i przy skręcie, gdy rowerzysta jedzie prosto drogą dla rowerów, pasem rowerowym albo jezdnią obok Ciebie.",
            "10.4. Przy zmianie pasa ruchu: jadącemu pasem, na który wjeżdżasz, i wjeżdżającemu na ten pas z prawej.",
            "10.5. Gdy kierunki ruchu albo tory jazdy przecinają się poza skrzyżowaniem. Wtedy obowiązują te same zasady co na skrzyżowaniu równorzędnym.",
            "10.6. Przy włączaniu się do ruchu: z parkingu, z bramy, z pobocza, ze stacji paliw, z drogi wewnętrznej.",
            "10.7. Przy cofaniu: wszystkim.",
          ],
        },
        {
          kind: "rule",
          title: "Rowerzysta przy skręcie",
          text: "Skręcając w prawo, sprawdzasz prawe lusterko i martwe pole: rowerzysta jadący prosto drogą dla rowerów obok jezdni ma pierwszeństwo na przejeździe. Skręcając w lewo, ustępujesz też rowerzyście jadącemu z przeciwka.",
          law: [
            art("27", "1"),
            art("27", "1a"),
            art("25", "1"),
            art("25", "2"),
            art("25", "3"),
            art("22", "4"),
          ],
        },
      ],
    },
    {
      id: "predkosc",
      title: "Zawracanie i prędkość (punkty 11–12)",
      blocks: [
        {
          kind: "list",
          items: [
            "11. Zawracanie tam, gdzie jest to zabronione: za znakiem B-23, na moście, wiadukcie, w tunelu, na drodze jednokierunkowej. Zawracanie przez linię podwójną ciągłą to dodatkowo punkt 9.",
            "12. Przekroczenie dopuszczalnej prędkości o więcej niż 20 km/h. Pilnuj zmian limitu: koniec obszaru zabudowanego, znaki B-33 i strefy z ograniczeniem prędkości.",
          ],
        },
        {
          kind: "rule",
          title: "Przepisy",
          text: "Mniejsze przekroczenie prędkości też jest błędem, ale w zadaniu jazdy, a nie z tabeli nr 9.",
          law: [
            art("22", "6"),
            art("20", "1"),
            sign("B-23", "zakaz zawracania"),
          ],
        },
      ],
    },
    {
      id: "wyprzedzanie",
      title: "Wyprzedzanie (punkty 13–16)",
      blocks: [
        {
          kind: "list",
          items: [
            "13. Nieupewnienie się, czy możesz wyprzedzać: lusterko, martwe pole, widoczność z przodu, czy nikt nie zaczął wyprzedzać Ciebie i czy auto przed Tobą nie sygnalizuje skrętu, zmiany pasa albo wyprzedzania.",
            "14. Wyprzedzanie na przejeździe dla rowerów i bezpośrednio przed nim, przy dojeżdżaniu do wierzchołka wzniesienia, na zakręcie oznaczonym znakami ostrzegawczymi, na skrzyżowaniu, na przejeździe kolejowym i tramwajowym oraz bezpośrednio przed nimi.",
            "15. Wyprzedzanie mimo znaku B-25 „zakaz wyprzedzania”.",
            "16. Wyprzedzanie z niewłaściwej strony: z prawej, gdy nie pozwalają na to przepisy, albo z lewej auta, które sygnalizuje skręt w lewo. Takie auto wyprzedzasz tylko z prawej.",
          ],
        },
        {
          kind: "rule",
          title: "Przepisy",
          text: "Wyjątki (ronda, skrzyżowania z sygnalizacją, jezdnie z wyznaczonymi pasami) omawia lekcja „Wyprzedzanie”.",
          law: [
            art("24", "1"),
            art("24", "5"),
            art("24", "7"),
            art("27", "4"),
            art("28", "3"),
            sign("B-25", "zakaz wyprzedzania"),
          ],
        },
      ],
    },
    {
      id: "inne",
      title: "Panowanie nad autem i przejazdy (punkty 17–18)",
      blocks: [
        {
          kind: "list",
          items: [
            "17. Znaczne utrudnienie ruchu przez utratę panowania nad autem, na przykład auto gaśnie i stacza się na skrzyżowaniu albo wjeżdżasz w poślizg.",
            "18. Nieupewnienie się przed wjazdem na przejazd kolejowy albo tramwajowy, czy nie zbliża się pojazd szynowy. Patrzysz w obie strony, także gdy zapory są podniesione, a światła nie migają. Obracaj głowę wyraźnie, żeby egzaminator widział, że sprawdzasz.",
          ],
        },
        {
          kind: "rule",
          title: "Przepisy",
          text: "Przed wjazdem na tory zawsze sam sprawdzasz, czy nic nie jedzie. Sygnalizacja i zapory nie zwalniają z tego obowiązku.",
          law: [art("28", "1"), art("19", "1")],
        },
      ],
    },
  ],
  examples: [],
  traps: [
    "Auto obok zatrzymało się przed przejściem, a pieszego nie widzisz? Zatrzymujesz się. Omijanie go kończy egzamin, nawet jeśli nikt nie wszedł na jezdnię.",
    "Przy B-20 „stop” zatrzymujesz auto całkowicie, przy linii zatrzymania albo tam, skąd widać drogę. Toczenie się bez zatrzymania kończy egzamin.",
    "Rowerzysta na drodze dla rowerów obok jezdni, gdy skręcasz w prawo, ma pierwszeństwo. To najczęstsza sytuacja z punktu 10.3.",
    "Na przejeździe kolejowym z podniesionymi zaporami i tak patrzysz w lewo i w prawo, wyraźnie obracając głowę.",
  ],
  quiz: [
    13156, 10229, 13754, 13171, 13761, 13113, 9554, 13528, 2392, 13402, 2429,
    2467, 3667, 6094, 1482,
  ],
  checks: [
    {
      q: "Jedziesz lewym pasem. Auto na prawym pasie zatrzymuje się przed przejściem dla pieszych. Pieszego nie widzisz. Co robisz?",
      options: [
        "Jedziesz dalej ostrożnie, bo pieszego nie ma.",
        "Zatrzymujesz się i ruszasz, gdy upewnisz się, że nikt nie przechodzi.",
        "Używasz klaksonu i jedziesz.",
      ],
      correct: 1,
      why: "Omijanie pojazdu, który zatrzymał się, żeby ustąpić pieszemu, jest zabronione (art. 26 ust. 3 pkt 2) i jest na liście błędów kończących egzamin (punkt 2).",
    },
    {
      q: "O ile trzeba przekroczyć dopuszczalną prędkość, żeby egzamin zakończył się od razu?",
      options: [
        "O więcej niż 10 km/h",
        "O więcej niż 20 km/h",
        "O więcej niż 30 km/h",
      ],
      correct: 1,
      why: "Punkt 12 tabeli nr 9: przekroczenie dopuszczalnej prędkości o więcej niż 20 km/h.",
    },
    {
      q: "Skręcasz w prawo. Obok jezdni biegnie droga dla rowerów, a rowerzysta jedzie prosto. Kto ma pierwszeństwo?",
      options: [
        "Rowerzysta.",
        "Ty, bo jedziesz jezdnią.",
        "Ten, kto pierwszy dojedzie do przejazdu.",
      ],
      correct: 0,
      why: "Skręcając w drogę poprzeczną, ustępujesz rowerzyście (art. 27 ust. 1a). Nieustąpienie rowerzyście jest w tabeli nr 9 (punkt 10.3).",
    },
    {
      q: "Zapory na przejeździe kolejowym są podniesione, światła nie migają. Co musisz zrobić przed wjazdem na tory?",
      options: [
        "Nic, skoro zapory są w górze.",
        "Zatrzymać się przed każdym przejazdem.",
        "Upewnić się, czy nie zbliża się pociąg.",
      ],
      correct: 2,
      why: "Przed wjazdem na tory zawsze upewniasz się, czy nie zbliża się pojazd szynowy (art. 28 ust. 1). Brak tego sprawdzenia kończy egzamin (punkt 18).",
    },
    {
      q: "Który z tych błędów NIE kończy egzaminu od razu?",
      options: [
        "Jednorazowa zmiana biegu przy za wysokich obrotach.",
        "Wjazd na czerwonym świetle.",
        "Wyprzedzanie bezpośrednio przed przejściem dla pieszych.",
      ],
      correct: 0,
      why: "Zła zmiana biegu to błąd w zadaniu jazdy ekonomicznej, który możesz popełnić raz. Czerwone światło (punkt 8) i wyprzedzanie przed przejściem (punkt 3) są w tabeli nr 9.",
    },
  ],
  summary: [
    "18 zachowań z tabeli nr 9 oblewa egzamin od razu, bez drugiej próby.",
    "Piesi: przejście, skręt, cofanie, włączanie się do ruchu, strefa zamieszkania, osoba niepełnosprawna. I nie omijasz auta, które stoi przed przejściem.",
    "Sygnały i znaki: światła, policjant, stop, zakazy wjazdu i skrętu, nakazy, strzałki na pasach, podwójna ciągła.",
    "Pierwszeństwo: skrzyżowanie, tramwaj i pociąg, rowerzysta, zmiana pasa, włączanie się do ruchu, cofanie.",
    "Zawracanie pod zakazem, prędkość o ponad 20 km/h, wyprzedzanie w zakazanych miejscach i z prawej, przejazd bez upewnienia się.",
  ],
  practice: "piesi",
};
