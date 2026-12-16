import { art, sign, type Lesson } from "@/lib/learn/lesson-types";

/** Lesson 2: priority set by signs A-7, B-20, D-1 and plates T-6. */
export const priorityRoad: Lesson = {
  slug: "droga-z-pierwszenstwem",
  title: "Droga z pierwszeństwem i znaki A-7, B-20, D-1",
  lead: "Kiedy znaki ustalają pierwszeństwo, kiedy trzeba się zatrzymać i co pokazuje tabliczka z grubą linią.",
  minutes: 20,
  goals: [
    "odróżnisz drogę z pierwszeństwem od drogi podporządkowanej",
    "wiesz, czym różni się znak „ustąp pierwszeństwa” od znaku „stop”",
    "odczytasz przebieg drogi z pierwszeństwem z tabliczki pod znakiem",
    "ustalisz kolejność, gdy oba pojazdy jadą drogami podporządkowanymi",
  ],
  parts: [
    {
      id: "znaki",
      title: "Znaki, które ustalają pierwszeństwo",
      blocks: [
        {
          kind: "signs",
          codes: ["D-1", "A-6a", "A-7", "B-20"],
          text: "D-1 i A-6 mówią: masz pierwszeństwo. A-7 i B-20 mówią: ustępujesz. Kliknij znak, żeby zobaczyć jego opis z rozporządzenia.",
        },
        {
          kind: "rule",
          title: "D-1 „droga z pierwszeństwem”",
          text: "Oznacza początek albo dalszy ciąg drogi z pierwszeństwem. Pojazdy wjeżdżające z dróg podporządkowanych, z lewej i z prawej, muszą Ci ustąpić. Znaki A-6a, A-6b i A-6c ostrzegają, z której strony jest droga podporządkowana.",
          law: [
            sign("D-1", "droga z pierwszeństwem"),
            sign(
              "A-6a",
              "skrzyżowanie z drogą podporządkowaną występującą po obu stronach",
            ),
          ],
        },
        {
          kind: "rule",
          title: "A-7 „ustąp pierwszeństwa”",
          text: "Ustępujesz wszystkim jadącym drogą z pierwszeństwem, z lewej i z prawej. Zatrzymujesz się tylko wtedy, gdy rzeczywiście ktoś nią jedzie. Jeśli droga jest pusta, możesz przejechać bez zatrzymania.",
          law: [sign("A-7", "ustąp pierwszeństwa")],
        },
        {
          kind: "rule",
          title: "B-20 „stop”",
          text: "Zatrzymujesz się zawsze, nawet gdy drogą z pierwszeństwem nic nie jedzie. Stajesz przed linią zatrzymania P-12. Jeśli jej nie ma, stajesz w miejscu, z którego dobrze widzisz drogę z pierwszeństwem, niekoniecznie przy samym słupku ze znakiem.",
          law: [sign("B-20", "stop")],
        },
        {
          kind: "rule",
          title: "Sygnalizacja jest ważniejsza od znaków",
          text: "Gdy na skrzyżowaniu działa sygnalizacja świetlna, jej sygnały mają pierwszeństwo przed znakami regulującymi pierwszeństwo. Przy zielonym nie musisz zatrzymywać się przed znakiem „stop”.",
          law: [art("5", "3")],
        },
      ],
    },
    {
      id: "tabliczki",
      title: "Tabliczki z grubą linią",
      blocks: [
        {
          kind: "text",
          text: "Pod znakami D-1, A-7 i B-20 może wisieć tabliczka z rysunkiem skrzyżowania. Gruba linia to droga z pierwszeństwem, cienkie linie to drogi podporządkowane. Na schematach poniżej droga z pierwszeństwem ma żółty pas, tak jak gruba linia na tabliczce.",
        },
        {
          kind: "rule",
          title: "Droga z pierwszeństwem może skręcać",
          text: "Jeśli jedziesz drogą z pierwszeństwem, która na skrzyżowaniu skręca, i chcesz nią jechać dalej, zmieniasz kierunek jazdy. Włączasz więc kierunkowskaz. Jeśli zjeżdżasz z niej prosto, wjeżdżasz na drogę podporządkowaną i ustępujesz pojazdom na drodze z pierwszeństwem.",
          law: [art("22", "5"), sign("D-1", "droga z pierwszeństwem")],
        },
        {
          kind: "rule",
          title: "Między drogami tej samej rangi: zasada ogólna",
          text: "Gdy dwa pojazdy wjeżdżają z dróg podporządkowanych albo oba jadą drogą z pierwszeństwem, między nimi obowiązuje art. 25: pojazd z prawej ma pierwszeństwo, a skręcający w lewo ustępuje jadącemu z przeciwka.",
          law: [art("25", "1")],
        },
      ],
    },
    {
      id: "schematy",
      title: "Schematy sytuacji",
      blocks: [
        {
          kind: "diagram",
          title: "Wjazd na drogę z pierwszeństwem",
          diagram: {
            layout: "cross",
            priority: ["W", "E"],
            signs: [{ at: "S", codes: ["A-7"] }],
            vehicles: [
              { at: "S", you: true, move: "straight", order: 2 },
              { at: "W", move: "straight", order: 1 },
              { at: "E", move: "straight", order: 1 },
            ],
          },
          text: "Masz znak A-7. Przepuszczasz oba samochody na drodze z pierwszeństwem, ten z lewej i ten z prawej. Jedziesz, gdy droga jest wolna.",
        },
        {
          kind: "diagram",
          title: "Droga z pierwszeństwem skręca w lewo",
          diagram: {
            layout: "cross",
            priority: ["S", "W"],
            signs: [
              { at: "S", codes: ["D-1"] },
              { at: "N", codes: ["A-7"] },
              { at: "E", codes: ["A-7"] },
            ],
            vehicles: [
              { at: "S", you: true, move: "left", order: 1 },
              { at: "N", move: "straight", order: 2 },
              { at: "E", move: "straight", order: 3 },
            ],
          },
          text: "Jedziesz drogą z pierwszeństwem, która skręca w lewo, i skręcasz razem z nią z lewym kierunkowskazem. Jedziesz pierwszy. Potem rozstrzygają między sobą kierujący z dróg podporządkowanych. Dla samochodu z prawej samochód z góry jest po jego prawej stronie, więc go przepuszcza.",
        },
        {
          kind: "diagram",
          title: "Oba pojazdy z dróg podporządkowanych",
          diagram: {
            layout: "cross",
            priority: ["W", "E"],
            signs: [
              { at: "S", codes: ["B-20"] },
              { at: "N", codes: ["B-20"] },
            ],
            vehicles: [
              { at: "S", you: true, move: "straight", order: 1 },
              { at: "N", move: "left", order: 2 },
            ],
          },
          text: "Ty i samochód z przeciwka stoicie przy znakach „stop”. Drogą z pierwszeństwem nic nie jedzie. Między Wami działa zasada ogólna: on skręca w lewo, więc ustępuje Tobie, bo jedziesz prosto.",
        },
      ],
    },
  ],
  examples: [
    {
      question: 6114,
      watch: "Wypatrz znak nad drogą przed skrzyżowaniem.",
      commentary:
        "Przed skrzyżowaniem stoi znak D-1, więc jedziesz drogą z pierwszeństwem. Samochód z lewej wyjeżdża z drogi podporządkowanej i musi Ci ustąpić.",
      law: [sign("D-1", "droga z pierwszeństwem")],
    },
    {
      question: 8565,
      watch:
        "Jaki znak stoi przy wjeździe i czy na drodze poprzecznej ktoś jedzie?",
      commentary:
        "Znak A-7 to obowiązek ustąpienia pierwszeństwa, a nie zatrzymania. Jeśli drogą z pierwszeństwem nikt nie jedzie albo pojazdy są daleko, przejeżdżasz bez zatrzymania. Bezwzględne zatrzymanie nakazuje dopiero znak „stop”.",
      law: [sign("A-7", "ustąp pierwszeństwa")],
    },
    {
      question: 8400,
      watch: "Porównaj ten znak z poprzednim przykładem.",
      commentary:
        "To znak B-20 „stop”. Zatrzymujesz się zawsze, nawet przy pustej drodze.",
      law: [sign("B-20", "stop")],
    },
    {
      question: 8614,
      watch: "Przyjrzyj się tabliczce pod znakiem: gdzie biegnie gruba linia?",
      commentary:
        "Gruba linia na tabliczce skręca w lewo, więc droga z pierwszeństwem skręca w lewo. Jadąc nią dalej, zmieniasz kierunek jazdy i włączasz lewy kierunkowskaz, choć nadal masz pierwszeństwo.",
      law: [art("22", "5")],
    },
  ],
  traps: [
    "A-7 nie każe się zatrzymać. Zatrzymanie jest potrzebne tylko, gdy trzeba kogoś przepuścić.",
    "B-20 każe zatrzymać się zawsze. Raz, przed linią zatrzymania, a bez linii tam, skąd widać drogę.",
    "Przy A-7 i B-20 ustępujesz pojazdom z obu stron, także z lewej.",
    "Droga z pierwszeństwem może skręcać. Jadąc nią dalej, używasz kierunkowskazu.",
    "Jeśli działa sygnalizacja, liczą się światła, a nie znaki pierwszeństwa.",
    "Znaki A-7 i B-20 w obrębie skrzyżowania dotyczą tylko najbliższej jezdni, przed którą stoją.",
  ],
  quiz: [3466, 7352, 8070, 8588, 13555, 8497, 6119, 8627, 6115, 1421],
  summary: [
    "D-1 i A-6: masz pierwszeństwo przed pojazdami z dróg podporządkowanych.",
    "A-7: ustępujesz wszystkim na drodze z pierwszeństwem, zatrzymujesz się tylko w razie potrzeby.",
    "B-20: zawsze pełne zatrzymanie, potem ustępujesz.",
    "Tabliczka z grubą linią pokazuje przebieg drogi z pierwszeństwem.",
    "Między pojazdami na drogach tej samej rangi: prawa ręka i skręt w lewo ustępuje jadącemu z przeciwka.",
  ],
  practice: "pierwszenstwo",
};
