import { art, type Lesson } from "@/lib/learn/lesson-types";

/** Lesson 1: uncontrolled intersection, the right-hand rule (art. 25 PoRD). */
export const equalIntersection: Lesson = {
  slug: "skrzyzowanie-rownorzedne",
  title: "Skrzyżowanie równorzędne",
  lead: "Zasada prawej ręki, skręt w lewo i tramwaj. Najczęstszy temat pytań o pierwszeństwo na egzaminie.",
  minutes: 15,
  goals: [
    "rozpoznasz skrzyżowanie, na którym pierwszeństwa nie ustalają znaki",
    "ustalisz kolejność przejazdu według zasady prawej ręki",
    "wiesz, komu ustąpić, gdy skręcasz w lewo",
    "pamiętasz, że tramwaj ma pierwszeństwo bez względu na kierunek",
  ],
  parts: [
    {
      id: "zasada",
      title: "Zasada prawej ręki",
      blocks: [
        {
          kind: "text",
          text: "Skrzyżowanie równorzędne to takie, na którym pierwszeństwa nie ustalają ani znaki, ani sygnalizacja świetlna, ani osoba kierująca ruchem. Często nie stoi przed nim żaden znak. Czasem kilkadziesiąt metrów wcześniej zobaczysz znak ostrzegawczy A-5 „skrzyżowanie dróg”.",
        },
        {
          kind: "signs",
          codes: ["A-5"],
          text: "Znak A-5 ostrzega o skrzyżowaniu, na którym pierwszeństwo nie jest określone znakami. Brak jakiegokolwiek znaku oznacza to samo.",
        },
        {
          kind: "rule",
          title: "Ustępujesz pojazdowi z prawej",
          text: "Zbliżając się do skrzyżowania, zachowujesz szczególną ostrożność i ustępujesz pierwszeństwa pojazdowi nadjeżdżającemu z prawej strony. Nie ma znaczenia, czy jedziesz prosto, w lewo czy w prawo.",
          law: [art("25", "1")],
        },
        {
          kind: "rule",
          title: "Skręcając w lewo, ustępujesz też jadącemu z przeciwka",
          text: "Jeśli skręcasz w lewo, przepuszczasz dodatkowo pojazd z kierunku przeciwnego, który jedzie prosto albo skręca w prawo.",
          law: [art("25", "1")],
        },
        {
          kind: "rule",
          title: "Tramwaj ma pierwszeństwo",
          text: "Na skrzyżowaniu równorzędnym pojazd szynowy ma pierwszeństwo przed innymi pojazdami, bez względu na to, z której strony nadjeżdża i dokąd skręca.",
          law: [art("25", "2")],
        },
        {
          kind: "text",
          text: "„Ustąpić pierwszeństwa” nie zawsze znaczy „zatrzymać się”. Chodzi o to, żeby Twoja jazda nie zmusiła drugiego kierującego do zmiany kierunku, pasa ruchu ani do wyraźnego zwolnienia. Jeśli pojazd z prawej jest daleko, możesz spokojnie przejechać.",
        },
      ],
    },
    {
      id: "schematy",
      title: "Schematy sytuacji",
      blocks: [
        {
          kind: "diagram",
          title: "Pojazd z prawej",
          diagram: {
            layout: "cross",
            vehicles: [
              { at: "S", you: true, move: "straight", order: 2 },
              { at: "E", move: "straight", order: 1 },
            ],
          },
          text: "Jedziesz prosto, z prawej nadjeżdża samochód. Ma pierwszeństwo, bo jest po Twojej prawej stronie. Ruszasz, gdy przejedzie.",
        },
        {
          kind: "diagram",
          title: "Pojazd z lewej",
          diagram: {
            layout: "cross",
            vehicles: [
              { at: "S", you: true, move: "left", order: 1 },
              { at: "W", move: "straight", order: 2 },
            ],
          },
          text: "Skręcasz w lewo, z lewej nadjeżdża samochód. Dla niego jesteś pojazdem z prawej, więc to on czeka. Skręt w lewo niczego tu nie zmienia.",
        },
        {
          kind: "diagram",
          title: "Skręt w lewo i pojazd z przeciwka",
          diagram: {
            layout: "cross",
            vehicles: [
              { at: "S", you: true, move: "left", order: 2 },
              { at: "N", move: "straight", order: 1 },
            ],
          },
          text: "Skręcasz w lewo, z naprzeciwka jedzie samochód na wprost. Przepuszczasz go, bo skręcający w lewo ustępuje jadącemu z kierunku przeciwnego.",
        },
        {
          kind: "diagram",
          title: "Tramwaj",
          diagram: {
            layout: "cross",
            tram: "NS",
            vehicles: [
              { at: "S", you: true, move: "straight", order: 2 },
              { at: "N", kind: "tram", move: "left", order: 1 },
            ],
          },
          text: "Jedziesz prosto, tramwaj z naprzeciwka skręca w lewo. Gdyby to był samochód, miałbyś pierwszeństwo. Tramwaj ma je jednak zawsze na takim skrzyżowaniu.",
        },
      ],
    },
  ],
  examples: [
    {
      question: 1337,
      watch:
        "Sprawdź, czy przed skrzyżowaniem stoi jakikolwiek znak pierwszeństwa, i skąd nadjeżdża drugi samochód.",
      commentary:
        "Przed skrzyżowaniem nie ma znaków ustalających pierwszeństwo, więc działa zasada prawej ręki. Samochód nadjeżdża z prawej, a Ty jedziesz prosto. Jazda na wprost nie daje pierwszeństwa, więc go przepuszczasz.",
      law: [art("25", "1")],
    },
    {
      question: 2921,
      watch: "Zwróć uwagę, z której strony jest drugi pojazd i dokąd skręcasz.",
      commentary:
        "Wielu kursantów odpowiada tu „nie”, bo kojarzy skręt w lewo z ustępowaniem. Ale pojazd nadjeżdża z lewej, czyli Ty jesteś po jego prawej stronie. To on musi Ci ustąpić.",
      law: [art("25", "1")],
    },
    {
      question: 1148,
      watch: "Obserwuj tramwaj z naprzeciwka i jego kierunkowskaz.",
      commentary:
        "Samochodowi skręcającemu w lewo nie musiałbyś ustępować, bo jedziesz prosto. Tramwaj na skrzyżowaniu równorzędnym ma jednak pierwszeństwo zawsze, także gdy skręca w lewo przed Tobą.",
      law: [art("25", "2")],
    },
    {
      question: 14060,
      watch:
        "To nie jest skrzyżowanie, tylko parking. Popatrz, gdzie przecinają się tory jazdy.",
      commentary:
        "Zasada prawej ręki obowiązuje też poza skrzyżowaniem, wszędzie tam, gdzie kierunki ruchu się przecinają, np. na parkingu albo placu. Kierujący ustępuje temu, kto jest po jego prawej stronie.",
      law: [art("25", "3")],
    },
  ],
  traps: [
    "Skręt w prawo albo jazda prosto nie dają pierwszeństwa. Liczy się tylko, z której strony jest drugi pojazd.",
    "Pojazd z lewej ustępuje Tobie także wtedy, gdy Ty skręcasz w lewo.",
    "Tramwaj na skrzyżowaniu równorzędnym ma pierwszeństwo zawsze, z każdej strony.",
    "Zasada prawej ręki działa również na parkingu i placu, gdy tory jazdy się przecinają.",
    "Wyjazd z drogi gruntowej na drogę o twardej nawierzchni, z drogi wewnętrznej albo z posesji to nie skrzyżowanie. Wtedy włączasz się do ruchu i ustępujesz wszystkim.",
  ],
  quiz: [1109, 1114, 1145, 2919, 2929, 3526, 6086, 13647, 6102, 3454],
  summary: [
    "Brak znaków albo znak A-5: ustępujesz pojazdowi z prawej.",
    "Skręcasz w lewo: dodatkowo przepuszczasz jadącego z przeciwka prosto lub w prawo.",
    "Tramwaj ma pierwszeństwo bez względu na kierunek.",
    "Szczególna ostrożność obowiązuje zawsze, także gdy masz pierwszeństwo.",
  ],
  practice: "pierwszenstwo",
};
