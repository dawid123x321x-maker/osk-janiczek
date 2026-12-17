import { art, reg, sign, type Lesson } from "@/lib/learn/lesson-types";

/** Lesson 7: railway and tram crossings (art. 28 PoRD). */
export const railway: Lesson = {
  slug: "przejazdy-kolejowe",
  title: "Przejazdy kolejowe i tory tramwajowe",
  lead: "Jak rozpoznać przejazd po znakach, kiedy wolno wjechać na tory, czego nie wolno robić przed przejazdem i co zrobić, gdy auto stanie na torach.",
  minutes: 15,
  goals: [
    "rozpoznasz rodzaj przejazdu po znakach i słupkach",
    "wiesz, że zapory nie zwalniają Cię z patrzenia na tory",
    "znasz cztery zakazy przed przejazdem",
    "wiesz, co zrobić, gdy pojazd unieruchomi się na torach",
  ],
  parts: [
    {
      id: "znaki",
      title: "Jak rozpoznać przejazd",
      blocks: [
        {
          kind: "signs",
          codes: ["A-9", "A-10", "G-1a", "G-3", "G-4"],
          text: "A-9 zapowiada przejazd z zaporami lub półzaporami, A-10 przejazd bez zapór. Pod znakiem ostrzegawczym stoi słupek z trzema kreskami, dalej z dwiema i z jedną. Krzyż św. Andrzeja stoi przy przejeździe bez zapór: G-3 przed jednym torem, G-4 przed kilkoma torami.",
        },
        {
          kind: "rule",
          title: "Krzyż św. Andrzeja to miejsce zatrzymania",
          text: "Znaki G-3 i G-4 wyznaczają miejsce, w którym zatrzymujesz się, gdy jedzie pociąg. Same w sobie nie nakazują zatrzymania za każdym razem. Zatrzymać musisz się zawsze tylko wtedy, gdy przed przejazdem stoi znak B-20 „stop”.",
          law: [reg("§ 78 ust. 5"), sign("B-20", "stop")],
        },
      ],
    },
    {
      id: "zasady",
      title: "Zanim wjedziesz na tory",
      blocks: [
        {
          kind: "rule",
          title: "Szczególna ostrożność i własne sprawdzenie",
          text: "Zbliżając się do przejazdu i przejeżdżając przez niego, zachowujesz szczególną ostrożność. Przed wjechaniem na tory sam upewniasz się, że nie zbliża się pociąg. Dotyczy to także przejazdu z podniesionymi zaporami i jazdy tuż za innym autem.",
          law: [art("28", "1")],
        },
        {
          kind: "rule",
          title: "Prędkość",
          text: "Jedziesz tak, żeby móc zatrzymać się w bezpiecznym miejscu, gdy nadjeżdża pociąg albo sygnał lub zapory zabraniają wjazdu.",
          law: [art("28", "2")],
        },
        {
          kind: "rule",
          title: "Czerwone światła migające",
          text: "Dwa na przemian migające czerwone światła oznaczają zakaz wjazdu. Szczególna ostrożność niczego tu nie zmienia, czekasz, aż sygnał zgaśnie.",
          law: [reg("§ 98 ust. 5")],
        },
        {
          kind: "rule",
          title: "Cztery zakazy",
          text: "Nie wolno: objeżdżać opuszczonych zapór i wjeżdżać, gdy zapory zaczęły opadać albo jeszcze się podnoszą; wjeżdżać, gdy za przejazdem nie ma miejsca dla Twojego auta; wyprzedzać na przejeździe i tuż przed nim; omijać auta czekającego przed przejazdem, jeśli musiałbyś zjechać na lewą stronę jezdni.",
          law: [art("28", "3")],
        },
        {
          kind: "rule",
          title: "Od 21 listopada 2026 r.: 3 miesiące bez prawa jazdy",
          text: "Objechanie opuszczonych zapór lub półzapór, wjazd, gdy zapory opadają albo jeszcze się podnoszą, wjazd przy czerwonym lub dwóch migających czerwonych sygnałach i wjazd, gdy za przejazdem nie ma miejsca, to zatrzymanie prawa jazdy na 3 miesiące. Policjant zabiera je na miejscu, a pokwitowanie pozwala jechać jeszcze 24 godziny.",
          law: [
            {
              label: "Art. 135 ust. 1 pkt 2 lit. d i e Prawa o ruchu drogowym",
            },
            {
              label:
                "Art. 102 ust. 1 pkt 10 i 11 ustawy o kierujących pojazdami",
            },
          ],
        },
        {
          kind: "rule",
          title: "Zatrzymanie i postój",
          text: "Na przejeździe i bliżej niż 10 m od niego, zarówno przed nim, jak i za nim, nie wolno się zatrzymać, chyba że czekasz na otwarcie przejazdu albo stoisz w korku. Postój jest zabroniony po obu stronach drogi od przejazdu do słupka z jedną kreską.",
          law: [art("49", "1", " pkt 1"), art("49", "2", " pkt 3")],
        },
      ],
    },
    {
      id: "awaria",
      title: "Auto stanęło na torach",
      blocks: [
        {
          kind: "rule",
          title: "Najpierw usuń auto, potem ostrzegaj",
          text: "Gdy pojazd unieruchomi się na przejeździe, najpierw niezwłocznie usuwasz go z torów, na przykład przepychając. Dopiero gdy to niemożliwe, ostrzegasz maszynistę o niebezpieczeństwie.",
          law: [art("28", "4")],
        },
        {
          kind: "rule",
          title: "Tory tramwajowe",
          text: "Te same zasady stosujesz przy przejeżdżaniu przez tory tramwajowe. Zakaz wyprzedzania nie dotyczy tylko skrzyżowania lub przejazdu tramwajowego, na którym ruch jest kierowany.",
          law: [art("28", "6")],
        },
      ],
    },
    {
      id: "schematy",
      title: "Schematy sytuacji",
      blocks: [
        {
          kind: "diagram",
          title: "Zapory opadają",
          diagram: {
            layout: "road",
            lanes: ["down", "up"],
            rail: { y: 120, barriers: "down" },
            vehicles: [{ at: { lane: 1, y: 250 }, you: true }],
            dims: [{ y0: 150, y1: 210, text: "10 m", side: "right" }],
          },
          text: "Zapory są opuszczone albo właśnie opadają. Zatrzymujesz się przed nimi i czekasz. Nie objeżdżasz ich, nawet gdy pociągu nie widać. Na ostatnich 10 m przed przejazdem nie wolno się zatrzymywać w innym celu niż czekanie na przejazd.",
        },
        {
          kind: "diagram",
          title: "Za przejazdem nie ma miejsca",
          diagram: {
            layout: "road",
            lanes: ["down", "up"],
            rail: { y: 150 },
            vehicles: [
              { at: { lane: 1, y: 30 } },
              { at: { lane: 1, y: 82 } },
              { at: { lane: 1, y: 260 }, you: true },
            ],
          },
          text: "Za torami stoi korek i nie zmieścisz się za ostatnim autem. Czekasz przed przejazdem, aż zrobi się miejsce. Wjechać na tory wolno dopiero wtedy, gdy możesz je od razu opuścić.",
        },
        {
          kind: "diagram",
          title: "Kolejka przed przejazdem",
          diagram: {
            layout: "road",
            lanes: ["down", "up"],
            rail: { y: 70, barriers: "down" },
            vehicles: [
              { at: { lane: 1, y: 150 } },
              { at: { lane: 1, y: 210 } },
              { at: { lane: 1, y: 272 }, you: true },
            ],
          },
          text: "Przed zamkniętym przejazdem czeka kilka aut. Ustawiasz się za nimi. Nie omijasz ich lewą stroną jezdni, żeby podjechać bliżej torów.",
        },
      ],
    },
  ],
  examples: [
    {
      question: 2458,
      watch: "Co dzieje się z półzaporami po zgaśnięciu czerwonego światła?",
      commentary:
        "Czerwone światło już nie świeci, ale półzapory jeszcze się podnoszą. Dopóki podnoszenie się nie skończy, wjazd na przejazd jest zabroniony. Zapory mogą zacząć opadać ponownie, bo nadjeżdża kolejny pociąg.",
      law: [art("28", "3", " pkt 1")],
    },
    {
      question: 6283,
      watch: "Czy widać pociąg? Czy to coś zmienia?",
      commentary:
        "Objeżdżanie opuszczonych zapór lub półzapór jest zabronione zawsze, bez względu na to, czy widzisz pociąg. Upewnienie się, że nic nie jedzie, tego zakazu nie znosi.",
      law: [art("28", "3", " pkt 1")],
    },
    {
      question: 3661,
      watch: "Jaki znak stoi przed torami? Czy są zapory?",
      commentary:
        "To krzyż św. Andrzeja przed przejazdem bez zapór. Wyznacza miejsce, w którym zatrzymujesz się, gdy jedzie pociąg. Nie nakazuje zatrzymania za każdym razem, to robi tylko znak „stop”.",
      law: [
        reg("§ 78 ust. 5"),
        sign(
          "G-4",
          "krzyż św. Andrzeja przed przejazdem kolejowym wielotorowym",
        ),
      ],
    },
    {
      question: 2475,
      watch: "Silnik nie zapala, a auta nie da się zepchnąć z torów.",
      commentary:
        "Przepis wymaga najpierw usunięcia auta z przejazdu. Skoro to niemożliwe, Twoim obowiązkiem jest ostrzec kierującego pojazdem szynowym o niebezpieczeństwie.",
      law: [art("28", "4")],
    },
  ],
  traps: [
    "Podniesione zapory nie oznaczają, że nic nie jedzie. Przed torami zawsze patrzysz sam.",
    "Na przejeździe wielotorowym za pierwszym pociągiem może jechać drugi po innym torze.",
    "Zgaszone czerwone światło nie wystarczy, zapory muszą skończyć się podnosić.",
    "Najpierw usuwasz auto z torów, a ostrzegasz maszynistę dopiero, gdy usunąć się nie da.",
    "Wjazd przy opadających zaporach albo na przejazd, za którym nie ma miejsca, to nie tylko mandat. Od 21 listopada 2026 r. tracisz prawo jazdy na 3 miesiące.",
  ],
  quiz: [2436, 2440, 6072, 6280, 8316, 8333, 9549, 13461, 13465, 6282],
  summary: [
    "Przed torami zawsze upewniasz się, że nie jedzie pociąg.",
    "Migające czerwone światła i opadające lub podnoszące się zapory zabraniają wjazdu.",
    "Nie wjeżdżasz, gdy za przejazdem nie ma dla Ciebie miejsca.",
    "Nie wyprzedzasz na przejeździe i tuż przed nim.",
    "Unieruchomione auto najpierw usuwasz, a gdy się nie da, ostrzegasz maszynistę.",
  ],
  practice: "kolej-tramwaj",
};
