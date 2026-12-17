import { art, type Lesson } from "@/lib/learn/lesson-types";

/** Lesson: special care for vulnerable road users (art. 3, 4, 24, 26, 29, 57, 57a, 58 PoRD). */
export const vulnerable: Lesson = {
  slug: "dzieci-rowerzysci-niepelnosprawni",
  title: "Dzieci, rowerzyści, hulajnogi i osoby niepełnosprawne",
  lead: "Kiedy nie możesz liczyć na to, że inni przestrzegają przepisów, jak wyprzedzać rower i hulajnogę, jak mijać autobus z dziećmi i pojazd osoby niepełnosprawnej oraz kiedy wolno użyć klaksonu.",
  minutes: 12,
  goals: [
    "rozpoznasz sytuacje, w których zasada ograniczonego zaufania każe zwolnić",
    "wyprzedzisz rower i hulajnogę z właściwym odstępem",
    "wiesz, jak zachować się przy autobusie szkolnym i pojeździe osoby niepełnosprawnej",
    "wiesz, kiedy wolno użyć sygnału dźwiękowego",
  ],
  parts: [
    {
      id: "zaufanie",
      title: "Ograniczone zaufanie",
      blocks: [
        {
          kind: "rule",
          title: "Kiedy nie liczysz na innych",
          text: "Możesz liczyć, że inni przestrzegają przepisów, chyba że okoliczności wskazują inaczej. Dzieci przy jezdni, dziecko na rowerku, osoba starsza, nietrzeźwy rowerzysta, hulajnogista wyjeżdżający zza budynku: wtedy zwalniasz, zwiększasz odstęp i jesteś gotów do hamowania.",
          law: [art("4"), art("3", "1")],
        },
        {
          kind: "rule",
          title: "Osoba niepełnosprawna na jezdni",
          text: "Gdy przez jezdnię przechodzi osoba niepełnosprawna z białą laską lub inna osoba o widocznie ograniczonej sprawności ruchowej, zatrzymujesz się i pozwalasz jej przejść, także poza przejściem dla pieszych.",
          law: [art("26", "7")],
        },
      ],
    },
    {
      id: "rowery",
      title: "Rowery i hulajnogi",
      blocks: [
        {
          kind: "rule",
          title: "Co najmniej 1 m",
          text: "Wyprzedzając rower, motorower, motocykl, hulajnogę elektryczną albo kolumnę pieszych, zachowujesz odstęp co najmniej 1 m. Gdy nie da się go zachować bez przekroczenia linii ciągłej, jedziesz za rowerzystą i czekasz.",
          law: [art("24", "2")],
        },
        {
          kind: "rule",
          title: "Zakaz wyprzedzania ich nie obejmuje",
          text: "Znak B-25 zakazuje wyprzedzania pojazdów silnikowych wielośladowych. Rower i hulajnogę elektryczną możesz za nim wyprzedzić, jeśli masz widoczność i miejsce.",
          law: [art("24", "1")],
        },
        {
          kind: "rule",
          title: "Przejazdy i skręty",
          text: "Rowerzyście na przejeździe dla rowerów ustępujesz pierwszeństwa. Skręcając w drogę poprzeczną, przepuszczasz rowerzystę jadącego na wprost obok Ciebie, także po drodze dla rowerów.",
          law: [art("27", "1"), art("27", "1a")],
        },
        {
          kind: "rule",
          title: "Młodzi na rowerach i hulajnogach",
          text: "Hulajnogą elektryczną może jechać już 13-latek, a do 18 lat musi mieć kartę rowerową albo prawo jazdy. Dziecko poniżej 16 lat na rowerze, hulajnodze elektrycznej albo urządzeniu transportu osobistego musi mieć kask. Spodziewaj się ich przy szkołach i na osiedlach.",
          law: [art("33", "1b"), { label: "Art. 7 i 8 ustawy o kierujących pojazdami" }],
        },
      ],
    },
    {
      id: "pojazdy",
      title: "Autobus z dziećmi i pojazd osoby niepełnosprawnej",
      blocks: [
        {
          kind: "rule",
          title: "Żółte tablice z dziećmi i autobus szkolny",
          text: "Pojazd z żółtymi tablicami z symbolem dzieci przewozi zorganizowaną grupę dzieci. Gdy dzieci wsiadają lub wysiadają, omijasz go ze szczególną ostrożnością i w razie potrzeby się zatrzymujesz. Obok autobusu szkolnego zawsze przejeżdżasz ze szczególną ostrożnością.",
          law: [art("57", "2"), art("57a", "2")],
        },
        {
          kind: "rule",
          title: "Niebieskie tablice z wózkiem",
          text: "Pojazd przewożący osoby niepełnosprawne ma niebieskie tablice z symbolem wózka. Gdy osoba wsiada lub wysiada, omijasz go ze szczególną ostrożnością i w razie potrzeby się zatrzymujesz. Miejsce postojowe z symbolem wózka jest zastrzeżone dla pojazdu osoby niepełnosprawnej z kartą parkingową, bez względu na czas postoju.",
          law: [art("58", "2")],
        },
      ],
    },
    {
      id: "klakson",
      title: "Sygnał dźwiękowy",
      blocks: [
        {
          kind: "rule",
          title: "Tylko w razie niebezpieczeństwa",
          text: "Klakson służy do ostrzegania przed niebezpieczeństwem, a nie do poganiania rowerzysty czy zapowiadania wyprzedzania. W obszarze zabudowanym wolno go użyć tylko przy bezpośrednim niebezpieczeństwie. Wyjątek: we mgle poza obszarem zabudowanym dajesz krótkie sygnały, gdy wyprzedzasz lub omijasz.",
          law: [art("29", "1"), art("29", "2"), art("30", "1")],
        },
      ],
    },
  ],
  examples: [
    {
      question: 6271,
      watch: "Ile miejsca zostaje między autem a rowerzystą?",
      commentary:
        "Odstęp około 0,5 m jest za mały. Wyprzedzając rowerzystę, musisz zostawić co najmniej 1 m. Jeśli się nie da, zostajesz za nim.",
      law: [art("24", "2")],
    },
    {
      question: 2342,
      watch: "Jaka tablica jest na autobusie?",
      commentary:
        "Żółta tablica z symbolem dzieci oznacza przewóz zorganizowanej grupy dzieci. Gdy dzieci wsiadają lub wysiadają, omijasz autobus ze szczególną ostrożnością i jesteś gotów się zatrzymać.",
      law: [art("57", "2")],
    },
    {
      question: 10346,
      watch: "Czy dzieciom grozi bezpośrednie niebezpieczeństwo?",
      commentary:
        "Dzieci są przy drodze, ale nic im bezpośrednio nie grozi. W obszarze zabudowanym klaksonu używasz tylko przy bezpośrednim niebezpieczeństwie. Tu zwalniasz i obserwujesz.",
      law: [art("29", "2")],
    },
    {
      question: 13435,
      watch: "Skąd może wyjechać hulajnogista?",
      commentary:
        "Hulajnogista wyjeżdża z drogi wewnętrznej i może nie ustąpić Ci pierwszeństwa. Zasada ograniczonego zaufania każe zwolnić i być gotowym do hamowania.",
      law: [art("4")],
    },
  ],
  traps: [
    "Odstęp 1 m dotyczy wyprzedzania roweru, hulajnogi i jednośladów, nie wymijania.",
    "B-25 nie zakazuje wyprzedzania roweru ani hulajnogi.",
    "Klakson nie służy do zapowiadania wyprzedzania.",
    "Miejsce dla niepełnosprawnych nie jest dla Ciebie nawet na 15 minut.",
  ],
  quiz: [1068, 3124, 4391, 6235, 6272, 13392, 13654, 13662, 10756, 6267],
  summary: [
    "Gdy ktoś może zachować się nieprzewidywalnie, zwalniasz.",
    "Rower i hulajnogę wyprzedzasz z odstępem co najmniej 1 m.",
    "Przy wsiadaniu dzieci i osób niepełnosprawnych szczególna ostrożność i gotowość do zatrzymania.",
    "Klakson tylko w razie niebezpieczeństwa.",
  ],
  practice: "piesi",
};
