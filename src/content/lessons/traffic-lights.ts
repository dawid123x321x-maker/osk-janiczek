import { art, reg, type Lesson } from "@/lib/learn/lesson-types";

/** Lesson 4: traffic lights, green arrow, directional signals and a person directing traffic. */
export const trafficLights: Lesson = {
  slug: "sygnalizacja-i-kierujacy-ruchem",
  title: "Sygnalizacja świetlna i polecenia kierującego ruchem",
  lead: "Co znaczą poszczególne światła, kiedy wolno skręcić na zielonej strzałce i kogo słuchać, gdy na skrzyżowaniu stoi policjant.",
  minutes: 20,
  goals: [
    "znasz kolejność ważności: kierujący ruchem, światła, znaki",
    "wiesz, co oznacza każde światło sygnalizatora",
    "odróżnisz zieloną strzałkę warunkową od sygnalizatora kierunkowego",
    "odczytasz polecenia z postawy osoby kierującej ruchem",
  ],
  parts: [
    {
      id: "kolejnosc",
      title: "Kogo słuchać najpierw",
      blocks: [
        {
          kind: "text",
          text: "Na jednym skrzyżowaniu może być osoba kierująca ruchem, sygnalizacja i znaki. Przepisy ustalają jasną kolejność. Stosujesz się do niej nawet wtedy, gdy z ogólnych zasad wynikałoby coś innego.",
        },
        {
          kind: "rule",
          title: "1. Osoba kierująca ruchem",
          text: "Polecenia i sygnały policjanta albo innej osoby kierującej ruchem są ważniejsze od świateł i znaków. Dotyczy to też osoby, która przeprowadza dzieci przez jezdnię i podnosi tarczę „stop”.",
          law: [art("5", "2")],
        },
        {
          kind: "rule",
          title: "2. Sygnały świetlne",
          text: "Światła są ważniejsze od znaków, które ustalają pierwszeństwo. Przy zielonym nie zatrzymujesz się przed znakiem „stop” ani nie ustępujesz z powodu znaku A-7.",
          law: [art("5", "3")],
        },
        {
          kind: "rule",
          title: "3. Znaki, potem ogólne zasady",
          text: "Gdy nie ma ani kierującego ruchem, ani działającej sygnalizacji, pierwszeństwo ustalają znaki. Gdy nie ma też znaków, działa zasada prawej ręki.",
          law: [art("5", "1"), art("25", "1")],
        },
      ],
    },
    {
      id: "swiatla",
      title: "Światła sygnalizatora",
      blocks: [
        {
          kind: "rule",
          title: "Zielone: wolno wjechać, ale nie zawsze",
          text: "Zielone zezwala na wjazd za sygnalizator. Nie wjeżdżasz jednak, jeśli utrudniłbyś pieszym lub rowerzystom opuszczenie jezdni albo jeśli nie zdążysz opuścić skrzyżowania przed końcem zielonego, bo za nim stoi korek.",
          law: [reg("§ 95 ust. 1 pkt 1 i ust. 2"), art("25", "4")],
        },
        {
          kind: "rule",
          title: "Żółte: stój, chyba że musiałbyś gwałtownie hamować",
          text: "Żółte zabrania wjazdu i zapowiada czerwone. Jeśli w chwili zapalenia żółtego jesteś tak blisko, że zatrzymanie wymagałoby gwałtownego hamowania, możesz przejechać.",
          law: [reg("§ 95 ust. 1 pkt 2")],
        },
        {
          kind: "rule",
          title: "Czerwone oraz czerwone z żółtym: stój",
          text: "Czerwone zabrania wjazdu za sygnalizator, nawet gdy nikt nie jedzie. Czerwone razem z żółtym też zabrania wjazdu i zapowiada, że za chwilę zapali się zielone.",
          law: [reg("§ 95 ust. 1 pkt 3 i 4")],
        },
        {
          kind: "rule",
          title: "Gdzie się zatrzymać",
          text: "Przed linią zatrzymania. Jeśli jej nie ma, przed sygnalizatorem, a gdy sygnalizator wisi nad jezdnią, przed tą jezdnią.",
          law: [reg("§ 99")],
        },
        {
          kind: "rule",
          title: "Migające żółte",
          text: "Nie zabrania wjazdu. Ostrzega o niebezpieczeństwie lub utrudnieniu i nakazuje szczególną ostrożność. Pierwszeństwo ustalają wtedy znaki, a bez znaków zasada prawej ręki.",
          law: [reg("§ 98 ust. 6")],
        },
      ],
    },
    {
      id: "strzalki",
      title: "Strzałki i skręty",
      blocks: [
        {
          kind: "rule",
          title: "Zielona strzałka przy czerwonym (S-2)",
          text: "Pozwala skręcić we wskazanym kierunku w najbliższą jezdnię, ale dopiero po zatrzymaniu się przed sygnalizatorem i tylko wtedy, gdy nie utrudnisz ruchu innym, także pieszym. Strzałka w lewo pozwala też zawrócić z lewego skrajnego pasa, chyba że zabrania tego znak B-23.",
          law: [reg("§ 96")],
        },
        {
          kind: "rule",
          title:
            "Sygnalizator kierunkowy (S-3): zielona strzałka w kształcie światła",
          text: "To osobny sygnalizator, w którym samo światło ma kształt strzałki. Jego zielone oznacza, że jadąc we wskazanym kierunku, nie masz kolizji z nikim. Nie musisz się zatrzymywać.",
          law: [reg("§ 97 ust. 3")],
        },
        {
          kind: "rule",
          title: "Zwykłe zielone nie jest bezkolizyjne",
          text: "Skręcając w lewo na zwykłym zielonym, ustępujesz pojazdom z przeciwka jadącym prosto lub w prawo. Skręcając w prawo lub w lewo, ustępujesz pieszym i rowerzystom przechodzącym przez drogę, w którą wjeżdżasz.",
          law: [art("25", "1"), art("26", "2"), art("27", "1a")],
        },
        {
          kind: "rule",
          title: "Tramwaj na skrzyżowaniu ze światłami",
          text: "Inaczej niż na skrzyżowaniu równorzędnym, tramwaj, który skręca przy sygnalizacji, ustępuje pierwszeństwa jadącym na wprost. Ta zasada nie dotyczy ronda oznaczonego znakiem C-12.",
          law: [reg("§ 95 ust. 4")],
        },
      ],
    },
    {
      id: "kierujacy",
      title: "Osoba kierująca ruchem",
      blocks: [
        {
          kind: "rule",
          title: "Bokiem: jedziesz. Przodem lub tyłem: stoisz",
          text: "Gdy kierujący ruchem stoi do Ciebie bokiem, możesz wjechać na skrzyżowanie. Gdy stoi przodem albo tyłem, wjazd jest zabroniony. Ręka podniesiona do góry zapowiada zmianę sygnału. Ręka wyciągnięta poziomo w poprzek Twojego kierunku jazdy też oznacza zakaz wjazdu.",
          law: [reg("§ 108")],
        },
        {
          kind: "rule",
          title: "Tarcza osoby przeprowadzającej dzieci",
          text: "Osoba nadzorująca przejście dzieci podnosi żółtą tarczę ze znakiem „stop”. To nakaz zatrzymania, ważniejszy od zielonego światła.",
          law: [reg("§ 109 ust. 4"), art("5", "2")],
        },
      ],
    },
    {
      id: "schematy",
      title: "Schematy sytuacji",
      blocks: [
        {
          kind: "diagram",
          title: "Zielona strzałka w prawo",
          diagram: {
            layout: "cross",
            lights: [{ at: "S", signal: "red", arrow: "right" }],
            crossings: ["E"],
            walkers: [{ at: "E", offset: -1, order: 1 }],
            vehicles: [
              { at: "S", you: true, move: "right", order: 2, blink: "right" },
              { at: "W", move: "straight", order: 1 },
            ],
          },
          text: "Masz czerwone i zieloną strzałkę. Najpierw zatrzymujesz się przed sygnalizatorem. Przepuszczasz samochód z lewej, który ma zielone, i pieszego na przejściu. Dopiero potem skręcasz.",
        },
        {
          kind: "diagram",
          title: "Zielone i skręt w lewo",
          diagram: {
            layout: "cross",
            lights: [
              { at: "S", signal: "green" },
              { at: "N", signal: "green" },
            ],
            vehicles: [
              { at: "S", you: true, move: "left", order: 2, blink: "left" },
              { at: "N", move: "straight", order: 1 },
            ],
          },
          text: "Oboje macie zielone. Zwykłe zielone nie oznacza bezkolizyjnego skrętu, więc skręcając w lewo, przepuszczasz samochód jadący z przeciwka na wprost.",
        },
        {
          kind: "diagram",
          title: "Policjant ważniejszy od świateł",
          diagram: {
            layout: "cross",
            lights: [{ at: "S", signal: "red" }],
            officer: { open: "NS" },
            vehicles: [
              { at: "S", you: true, move: "straight", order: 1 },
              { at: "E", move: "straight", order: 2 },
            ],
          },
          text: "Sygnalizator pokazuje czerwone, ale na skrzyżowaniu stoi policjant zwrócony do Ciebie bokiem. Jego postawa oznacza zezwolenie na wjazd, więc jedziesz. Samochód z prawej ma policjanta przodem i czeka.",
        },
      ],
    },
  ],
  examples: [
    {
      question: 6123,
      watch: "Popatrz na sygnalizator: co świeci obok czerwonego?",
      commentary:
        "Zielona strzałka przy czerwonym pozwala skręcić w prawo, ale nie od razu. Najpierw musisz się zatrzymać przed sygnalizatorem, rozejrzeć i skręcić tylko wtedy, gdy nikomu nie utrudnisz ruchu.",
      law: [reg("§ 96 ust. 1 i 3")],
    },
    {
      question: 7319,
      watch:
        "Sprawdź, czy zielone ma kształt strzałki, czy jest zwykłym okrągłym światłem.",
      commentary:
        "To zwykłe zielone światło. Pozwala wjechać, ale nie gwarantuje, że nikt nie przetnie Ci drogi. Skręcając w lewo, ustępujesz jadącym z przeciwka i pieszym. Bezkolizyjny skręt oznacza dopiero zielona strzałka sygnalizatora kierunkowego.",
      law: [art("25", "1"), reg("§ 97 ust. 3")],
    },
    {
      question: 6082,
      watch:
        "Gdzie stoi policjant i jak jest do Ciebie zwrócony? Jakie światło świeci?",
      commentary:
        "Policjant stoi do Ciebie bokiem, a to oznacza zezwolenie na wjazd. Jego polecenia są ważniejsze od sygnalizacji, więc czerwone światło Cię nie zatrzymuje.",
      law: [reg("§ 108 ust. 2"), art("5", "2")],
    },
    {
      question: 6120,
      watch:
        "Zwróć uwagę, jak blisko sygnalizatora jesteś, gdy zapala się żółte.",
      commentary:
        "Żółte zabrania wjazdu, z jednym wyjątkiem. Jeśli jesteś tak blisko, że zatrzymanie wymagałoby gwałtownego hamowania, możesz przejechać. Gwałtowne hamowanie tuż przed linią grozi najechaniem przez jadącego za Tobą.",
      law: [reg("§ 95 ust. 1 pkt 2")],
    },
  ],
  traps: [
    "Zielona strzałka przy czerwonym (S-2) wymaga zatrzymania. Zielone światło w kształcie strzałki (S-3) nie wymaga.",
    "Zwykłe zielone nie zwalnia z ustępowania pieszym i jadącym z przeciwka przy skręcie.",
    "Przy działającej sygnalizacji znaki „stop” i „ustąp pierwszeństwa” nie obowiązują.",
    "Policjant bokiem znaczy „jedź”, nawet przy czerwonym. Przodem lub tyłem znaczy „stój”, nawet przy zielonym.",
    "Na zielonym nie wjeżdżasz na skrzyżowanie, jeśli nie zdążysz z niego zjechać.",
    "Na skrzyżowaniu ze światłami tramwaj skręcający ustępuje jadącym prosto.",
  ],
  quiz: [475, 480, 469, 3999, 3402, 3433, 6080, 3374, 3130, 6143],
  summary: [
    "Kolejność: kierujący ruchem, potem światła, potem znaki, na końcu zasada prawej ręki.",
    "Żółte: stój, chyba że musiałbyś gwałtownie hamować.",
    "Zielona strzałka przy czerwonym: zatrzymaj się, potem skręć bez utrudniania.",
    "Sygnalizator kierunkowy z zieloną strzałką: jazda bez kolizji.",
    "Kierujący ruchem bokiem: jedź. Przodem lub tyłem: stój.",
  ],
  practice: "znaki",
};
