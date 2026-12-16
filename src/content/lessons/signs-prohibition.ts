import { art, reg, sign, type Lesson } from "@/lib/learn/lesson-types";

/** Lesson: prohibition and mandatory signs (groups B and C). */
export const signsProhibition: Lesson = {
  slug: "znaki-zakazu-i-nakazu",
  title: "Znaki zakazu i nakazu",
  lead: "Od kiedy i do kiedy obowiązuje zakaz, czym różni się zakaz skręcania od zakazu zawracania, kogo dotyczy zakaz wyprzedzania i jak czytać znaki nakazu.",
  minutes: 15,
  goals: [
    "wiesz, gdzie zaczyna się i kończy zakaz",
    "rozróżnisz zakazy skręcania i zawracania",
    "wiesz, co dokładnie zabrania znak zakazu wyprzedzania",
    "wiesz, gdzie obowiązuje znak nakazu kierunku",
  ],
  parts: [
    {
      id: "zasieg",
      title: "Gdzie obowiązuje zakaz",
      blocks: [
        {
          kind: "rule",
          title: "Od znaku",
          text: "Znaki zakazu to okrągłe tarcze z czerwonym obramowaniem. Zakaz obowiązuje od miejsca, w którym stoi znak, chyba że tabliczka podaje odległość, od której zacznie obowiązywać. Inna tabliczka może podać długość odcinka objętego zakazem albo godziny jego obowiązywania.",
          law: [reg("§ 15 ust. 2, 5 i 6")],
        },
        {
          kind: "rule",
          title: "Do najbliższego skrzyżowania",
          text: "Zakaz wyprzedzania, ograniczenie prędkości, zakaz używania sygnałów dźwiękowych, zakaz postoju i zakaz zatrzymywania się kończą się na najbliższym skrzyżowaniu, jeśli wcześniej nie odwoła ich znak. Znak B-42 „koniec zakazów” odwołuje m.in. zakaz wyprzedzania, zawracania i ograniczenie prędkości.",
          law: [reg("§ 32")],
        },
        {
          kind: "rule",
          title: "Pod nazwą miejscowości lub obszarem zabudowanym",
          text: "Znak zakazu umieszczony pod tablicą z nazwą miejscowości obowiązuje w całej miejscowości. Pod znakiem D-42 obowiązuje do końca obszaru zabudowanego, chyba że inny znak go zmieni.",
          law: [reg("§ 15 ust. 3 i 4")],
        },
      ],
    },
    {
      id: "zakazy",
      title: "Najważniejsze zakazy",
      blocks: [
        {
          kind: "signs",
          codes: ["B-1", "B-2", "B-3", "B-5"],
          text: "B-1 zamyka drogę dla ruchu w obu kierunkach. B-2 zakazuje wjazdu od strony, po której stoi, także w drogę do myjni czy na parking. B-3 i znaki z symbolem pojazdu zakazują wjazdu tylko pojazdom pokazanym na znaku.",
        },
        {
          kind: "signs",
          codes: ["B-21", "B-22", "B-23"],
          text: "B-21 zakazuje skrętu w lewo i zawracania, B-22 skrętu w prawo, oba na najbliższym skrzyżowaniu. B-23 zakazuje tylko zawracania, do najbliższego skrzyżowania włącznie. Skręcić w lewo za B-23 możesz.",
        },
        {
          kind: "signs",
          codes: ["B-25", "B-31", "B-33"],
          text: "B-25 zabrania kierującym pojazdami silnikowymi wyprzedzania pojazdów silnikowych wielośladowych: samochodów, autobusów, ciągników. Motocykl jednośladowy czy rower wyprzedzić wolno. B-31 każe przepuścić jadących z przeciwka na zwężonym odcinku. B-33 to ograniczenie prędkości.",
        },
        {
          kind: "signs",
          codes: ["B-16", "B-18", "B-35", "B-36"],
          text: "B-16 ogranicza wysokość pojazdu z ładunkiem, B-18 rzeczywistą masę całkowitą. B-35 zakazuje postoju, B-36 także zatrzymania. Oba dotyczą tylko tej strony drogi, po której stoją, razem z chodnikiem i poboczem.",
        },
      ],
    },
    {
      id: "nakazy",
      title: "Znaki nakazu",
      blocks: [
        {
          kind: "rule",
          title: "Kierunek jazdy",
          text: "Znaki nakazu to niebieskie koła z białym symbolem. Znaki z kierunkiem jazdy obowiązują na najbliższym skrzyżowaniu albo w najbliższym miejscu, w którym da się zmienić kierunek. „Przed znakiem” znaczy, że skręcasz przed nim, a „za znakiem”, że za nim.",
          law: [reg("§ 35")],
        },
        {
          kind: "signs",
          codes: ["C-2", "C-5", "C-9", "C-12", "C-13", "C-16"],
          text: "C-2 każe skręcić w prawo za znakiem, C-5 jechać prosto, C-9 objechać znak z prawej. C-12 oznacza ruch okrężny. C-13 to droga dla rowerów, C-16 droga dla pieszych: samochodem nie wolno po nich jechać ani się na nich zatrzymywać.",
        },
        {
          kind: "rule",
          title: "Nakaz nie zwalnia z kierunkowskazu",
          text: "Nawet gdy znak każe skręcić w prawo, sygnalizujesz skręt kierunkowskazem.",
          law: [art("22", "5")],
        },
      ],
    },
  ],
  examples: [
    {
      question: 1427,
      watch: "Jaki znak stoi przed skrzyżowaniem?",
      commentary:
        "To B-21 „zakaz skręcania w lewo”. Obowiązuje na najbliższym skrzyżowaniu i zabrania tam także zawracania.",
      law: [sign("B-21", "zakaz skręcania w lewo"), reg("§ 22 ust. 1 i 2")],
    },
    {
      question: 8393,
      watch: "Co dokładnie jest przekreślone na znaku?",
      commentary:
        "To B-23 „zakaz zawracania”. Zabrania tylko zawracania, do najbliższego skrzyżowania włącznie. Skręt w lewo jest dozwolony.",
      law: [sign("B-23", "zakaz zawracania"), reg("§ 22 ust. 5")],
    },
    {
      question: 13752,
      watch: "Jaki pojazd jedzie przed Tobą?",
      commentary:
        "Znak B-25 zabrania wyprzedzania pojazdów silnikowych wielośladowych. Autobus jest takim pojazdem, więc za tym znakiem nie wolno go wyprzedzić.",
      law: [sign("B-25", "zakaz wyprzedzania"), reg("§ 23 ust. 1")],
    },
    {
      question: 1531,
      watch: "Czy z przeciwka ktoś jedzie i czy musiałby się zatrzymać?",
      commentary:
        "B-31 nie każe zawsze stawać. Zabrania wjazdu na zwężony odcinek tylko wtedy, gdy zmusiłbyś jadących z przeciwka do zatrzymania. Gdy nikogo nie ma, jedziesz.",
      law: [
        sign("B-31", "pierwszeństwo dla nadjeżdżających z przeciwka"),
        reg("§ 25"),
      ],
    },
  ],
  traps: [
    "B-23 nie zabrania skrętu w lewo, a B-21 zabrania także zawracania.",
    "B-25 nie dotyczy wyprzedzania motocykla jednośladowego ani roweru.",
    "Zakaz wyprzedzania i ograniczenie prędkości kończą się na skrzyżowaniu, jeśli nikt ich wcześniej nie odwołał.",
    "B-36 obejmuje też chodnik i pobocze po tej stronie drogi.",
  ],
  quiz: [1368, 1471, 2841, 6017, 7283, 7248, 9634, 10293, 10340, 9652],
  summary: [
    "Zakaz obowiązuje od znaku, chyba że tabliczka mówi inaczej.",
    "Wiele zakazów kończy się na najbliższym skrzyżowaniu.",
    "B-21 i B-22 obowiązują na najbliższym skrzyżowaniu, B-23 do niego włącznie.",
    "Znaki nakazu kierunku obowiązują w najbliższym miejscu, gdzie można skręcić.",
  ],
  practice: "znaki",
};
