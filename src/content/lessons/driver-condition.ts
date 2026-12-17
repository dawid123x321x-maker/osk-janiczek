import { art, type Lesson, type LawRef } from "@/lib/learn/lesson-types";

const sobriety: LawRef = {
  label:
    "Art. 46 ustawy o wychowaniu w trzeźwości i przeciwdziałaniu alkoholizmowi",
};
const offences: LawRef = {
  label: "Art. 87 Kodeksu wykroczeń, art. 178a Kodeksu karnego",
};
const psycho: LawRef = { label: "Psychofizyka kierowcy, bez przepisu wprost" };

/** Lesson: driver's condition: alcohol, drugs, medicines, fatigue, emotions and phone use. */
export const driverCondition: Lesson = {
  slug: "alkohol-leki-zmeczenie",
  title: "Alkohol, leki, zmęczenie i telefon",
  lead: "Ile alkoholu to już za dużo, jakie są kary, jak leki, narkotyki, zmęczenie i emocje wpływają na reakcję oraz czego nie wolno robić z telefonem za kierownicą.",
  minutes: 10,
  goals: [
    "znasz granice stanu po użyciu alkoholu i stanu nietrzeźwości",
    "wiesz, że lek może działać jak alkohol",
    "rozpoznasz zmęczenie i wiesz, co wtedy zrobić",
    "wiesz, jak wolno korzystać z telefonu w czasie jazdy",
  ],
  parts: [
    {
      id: "alkohol",
      title: "Alkohol",
      blocks: [
        {
          kind: "rule",
          title: "Dwie granice",
          text: "Stan po użyciu alkoholu to od 0,2 do 0,5‰ we krwi albo od 0,1 do 0,25 mg w 1 dm³ wydychanego powietrza. Powyżej tych wartości jest stan nietrzeźwości. Kierowanie w żadnym z tych stanów nie jest dozwolone.",
          law: [art("45", "1"), sobriety],
        },
        {
          kind: "rule",
          title: "Okres próbny: 0,0 promila",
          text: "W okresie próbnym, czyli przez pierwsze 2 lata od zdobycia prawa jazdy (3 lata, ale najdłużej do 20. urodzin, jeśli zdobyłeś je przed 18. urodzinami), nie wolno prowadzić nawet po najmniejszej ilości alkoholu ani środka działającego podobnie. Policjant zatrzymuje wtedy prawo jazdy, a starosta cofa uprawnienia.",
          law: [{ label: "Art. 91 i 103 ustawy o kierujących pojazdami" }, { label: "Art. 135 Prawa o ruchu drogowym" }],
        },
        {
          kind: "rule",
          title: "Wykroczenie albo przestępstwo",
          text: "Jazda po użyciu alkoholu to wykroczenie: grzywna lub areszt i zakaz prowadzenia pojazdów. Jazda w stanie nietrzeźwości to przestępstwo: kara więzienia, wysoka grzywna i zakaz prowadzenia na co najmniej 3 lata. Nie wolno też holować auta, którym kieruje osoba po alkoholu.",
          law: [offences, art("45", "1", " pkt 2")],
        },
        {
          kind: "list",
          items: [
            "Alkohol zawęża pole widzenia, osłabia podzielność uwagi i wydłuża reakcję, a jednocześnie daje fałszywą pewność siebie.",
            "Organizm usuwa alkohol powoli. Po wieczornym piciu rano możesz nadal mieć go we krwi, więc rezygnujesz z jazdy.",
            "Kawa, zimny prysznic czy sen przez kilka godzin nie przyspieszają trzeźwienia.",
          ],
        },
      ],
    },
    {
      id: "leki",
      title: "Leki i narkotyki",
      blocks: [
        {
          kind: "rule",
          title: "Lek może działać jak alkohol",
          text: "Niektóre leki, także bez recepty, powodują senność albo spowalniają reakcję. Przed jazdą czytasz ulotkę lub pytasz lekarza. Kierowanie po środku działającym podobnie do alkoholu jest zakazane tak samo jak po alkoholu.",
          law: [art("45", "1")],
        },
        {
          kind: "list",
          items: [
            "Leki uspokajające i nasenne spowalniają reakcje i osłabiają koordynację.",
            "Nawet niewielka ilość narkotyku pogarsza jazdę. Amfetamina zwiększa skłonność do ryzyka i agresji.",
          ],
        },
      ],
    },
    {
      id: "zmeczenie",
      title: "Zmęczenie, emocje, czas reakcji",
      blocks: [
        {
          kind: "list",
          items: [
            "Z każdą godziną jazdy rośnie zmęczenie i później zauważasz znaki i zagrożenia.",
            "Gdy zaczynasz ziewać, mrugać i tracić koncentrację, zatrzymujesz się w bezpiecznym miejscu i odpoczywasz. Na długiej trasie robisz przerwę co około 2 godziny.",
            "Złość, pośpiech i stres odciągają uwagę od drogi i skłaniają do ryzyka. Gdy jesteś zdenerwowany, nie siadasz za kierownicę albo jedziesz wolniej.",
            "Czas reakcji wydłużają zmęczenie, alkohol, leki, rozmowa i złożona sytuacja na drodze. Im dłuższa reakcja, tym dłuższa droga zatrzymania.",
          ],
        },
      ],
    },
    {
      id: "telefon",
      title: "Telefon",
      blocks: [
        {
          kind: "rule",
          title: "Nie w ręku",
          text: "W czasie jazdy nie wolno korzystać z telefonu, który trzeba trzymać w ręku. Rozmawiać możesz tylko przez zestaw głośnomówiący. Zakaz dotyczy kierującego każdym pojazdem, także rowerem i hulajnogą. Nawigacja jest dozwolona, ale ustawiasz ją przed ruszeniem.",
          law: [art("45", "2", " pkt 1")],
        },
      ],
    },
  ],
  examples: [
    {
      question: 919,
      watch: "Jak zachowuje się kierowca?",
      commentary:
        "Silne emocje odciągają uwagę od drogi. Zdenerwowany kierowca później dostrzega zagrożenie i gorzej ocenia sytuację.",
      law: [psycho],
    },
    {
      question: 7235,
      watch: "Czy pośpiech poprawia decyzje?",
      commentary:
        "Złość i pośpiech nie zwiększają precyzji. Reakcje stają się mniej trafne, a decyzje bardziej ryzykowne.",
      law: [psycho],
    },
    {
      question: 6323,
      watch: "Jakie są oznaki zmęczenia?",
      commentary:
        "Senność wydłuża reakcję i grozi zaśnięciem za kierownicą. Zatrzymujesz się w bezpiecznym miejscu i odpoczywasz, zanim pojedziesz dalej.",
      law: [psycho],
    },
    {
      question: 11510,
      watch: "Ile czasu minęło od picia?",
      commentary:
        "Po dużej ilości alkoholu wieczorem rano możesz być nadal w stanie po użyciu alkoholu albo w stanie nietrzeźwości. Rezygnujesz z jazdy.",
      law: [art("45", "1")],
    },
  ],
  traps: [
    "0,2‰ we krwi i 0,1 mg/dm³ w wydychanym powietrzu to już stan po użyciu alkoholu.",
    "Lek przepisany przez lekarza nie zawsze pozwala prowadzić.",
    "Rozmowa przez telefon trzymany w ręku jest zakazana nawet wtedy, gdy dobrze panujesz nad autem.",
    "Z czasem jazdy uwaga się pogarsza, a nie poprawia.",
  ],
  quiz: [8416, 8417, 8419, 11506, 3187, 6390, 6322, 6316, 916, 8972],
  summary: [
    "Od 0,2‰ nie wolno prowadzić. Powyżej 0,5‰ to przestępstwo. W okresie próbnym obowiązuje 0,0‰.",
    "Przed jazdą po leku sprawdzasz ulotkę.",
    "Zmęczony robisz przerwę, zdenerwowany nie jedziesz.",
    "Telefon tylko przez zestaw głośnomówiący.",
  ],
  practice: "kierowca",
};
