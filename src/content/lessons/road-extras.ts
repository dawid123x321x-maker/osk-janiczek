import {
  art,
  reg,
  sign,
  type Lesson,
  type LawRef,
} from "@/lib/learn/lesson-types";

const art129: LawRef = { label: "Art. 129 Prawa o ruchu drogowym" };
const art129a: LawRef = { label: "Art. 129a Prawa o ruchu drogowym" };
const art129b: LawRef = { label: "Art. 129b Prawa o ruchu drogowym" };
const art148a: LawRef = { label: "Art. 148a Prawa o ruchu drogowym" };
const control = (where: string): LawRef => ({
  label: `${where} rozporządzenia w sprawie kontroli ruchu drogowego`,
});

/** Lesson: traffic zones, bus lanes, doors, warning signals, joining a motorway and roadside checks (art. 1, 2, 6, 17, 22, 26, 29, 45, 129–129b, 148a PoRD; § 26, 49, 58, 60c of the signs regulation; § 2–4 of Dz.U. 2019 poz. 2141). */
export const roadExtras: Lesson = {
  slug: "strefy-buspas-kontrola",
  title: "Strefy, buspas, drzwi, klakson, wjazd na autostradę i kontrola",
  lead: "Przepisy, które łatwo przeoczyć, a które spotkasz na egzaminie praktycznym i zaraz po nim: parking w strefie ruchu, pas dla autobusów, otwieranie drzwi, sygnały ostrzegawcze, wjazd z pasa włączania i zachowanie podczas kontroli drogowej.",
  minutes: 16,
  goals: [
    "odróżnisz strefę ruchu, strefę zamieszkania i zwykłą drogę wewnętrzną",
    "wiesz, kto może jechać pasem dla autobusów",
    "otwierasz drzwi i wysiadasz bez zagrożenia dla innych",
    "wiesz, kiedy wolno użyć klaksonu i świateł",
    "wjeżdżasz na autostradę z pasa włączania bez wymuszenia",
    "wiesz, kto może Cię zatrzymać do kontroli i jak się zachować",
  ],
  parts: [
    {
      id: "strefy",
      title: "Strefa ruchu, strefa zamieszkania i droga wewnętrzna",
      blocks: [
        {
          kind: "signs",
          codes: ["D-52", "D-53", "D-40", "D-41", "D-46", "D-47"],
          text: "D-52 i D-53 oznaczają wjazd do strefy ruchu i wyjazd z niej, D-40 i D-41 strefę zamieszkania, a D-46 i D-47 drogę wewnętrzną, na przykład dojazd do osiedla albo parkingu.",
        },
        {
          kind: "rule",
          title: "Strefa ruchu: jak na drodze publicznej",
          text: "Strefa ruchu to obszar z co najmniej jedną drogą wewnętrzną, oznaczony na wjazdach i wyjazdach znakami D-52 i D-53. Zwykle jest to parking przy sklepie albo osiedle. Obowiązują tam przepisy ruchu drogowego tak samo jak na drodze publicznej: znaki, pierwszeństwo, zasady zatrzymania i postoju.",
          law: [art("2", undefined, " pkt 16a"), art("1", "1"), reg("§ 60c")],
        },
        {
          kind: "rule",
          title: "Droga wewnętrzna bez strefy ruchu",
          text: "Na drodze wewnętrznej bez znaku D-52 przepisy obowiązują tylko w dwóch zakresach: musisz stosować się do znaków i sygnałów, które tam stoją, i nie możesz nikogo narazić na niebezpieczeństwo. Ostrożność obowiązuje więc wszędzie, a pełne przepisy w strefie ruchu.",
          law: [art("1", "2")],
        },
        {
          kind: "rule",
          title: "Parking bez chodników",
          text: "Na placu, na którym nie ma osobnej jezdni i chodników, piesi i auta poruszają się po tej samej powierzchni. Jedziesz tam powoli i ustępujesz pieszym pierwszeństwa.",
          law: [art("26", "4"), art("26", "5")],
        },
        {
          kind: "rule",
          title: "Strefa zamieszkania: pieszy przede wszystkim",
          text: "W strefie zamieszkania pieszy korzysta z całej szerokości drogi i ma pierwszeństwo przed autami. Jedziesz najwyżej 20 km/h, a parkujesz tylko w wyznaczonych miejscach.",
          law: [art("11", "5"), art("20", "2"), art("49", "2", " pkt 4")],
        },
        {
          kind: "rule",
          title: "Wyjazd na drogę publiczną to włączanie się do ruchu",
          text: "Wyjeżdżając na drogę publiczną z drogi wewnętrznej, w tym ze strefy ruchu, albo ze strefy zamieszkania, włączasz się do ruchu. Zachowujesz szczególną ostrożność i ustępujesz pierwszeństwa wszystkim pojazdom i innym uczestnikom ruchu, także pieszym.",
          law: [art("17", "1", " pkt 1"), art("17", "2")],
        },
      ],
    },
    {
      id: "buspas",
      title: "Pas ruchu dla autobusów",
      blocks: [
        {
          kind: "signs",
          codes: ["D-11", "D-12"],
          text: "D-11 oznacza początek pasa dla autobusów, D-12 jego dalszy ciąg. Na nawierzchni pas jest zwykle oznaczony napisem BUS (znak poziomy P-22).",
        },
        {
          kind: "figure",
          figure: "bus-lane",
          title: "Jedziesz swoim pasem, nie buspasem",
          text: "Pas dla autobusów służy autobusom i pojazdom, które przewożą pasażerów na regularnych liniach. Zwykłym samochodem spalinowym ani hybrydą nim nie jedziesz.",
        },
        {
          kind: "rule",
          title: "Kto jeszcze może jechać buspasem",
          text: "Taksówka i inny pojazd tylko wtedy, gdy jego napis lub symbol jest na znaku D-11 albo D-12. Do 1 stycznia 2028 r. buspasem mogą jechać też samochody elektryczne, czyli napędzane wyłącznie prądem z akumulatora ładowanego z zewnątrz, samochody na wodór i motocykle. Zarządca drogi może uzależnić wjazd aut elektrycznych i motocykli na buspas od liczby osób w pojeździe.",
          law: [reg("§ 49 ust. 1 i 2"), reg("§ 91 ust. 1"), art148a],
        },
        {
          kind: "text",
          text: "Linie przy buspasie działają jak wszędzie: przez ciągłą nie przejeżdżasz i na nią nie najeżdżasz.",
        },
      ],
    },
    {
      id: "drzwi",
      title: "Otwieranie drzwi i wysiadanie",
      blocks: [
        {
          kind: "rule",
          title: "Najpierw lusterko, potem drzwi",
          text: "Nie wolno otwierać drzwi, zostawiać ich otwartych ani wysiadać, dopóki nie upewnisz się, że nie stworzysz zagrożenia ani nie utrudnisz ruchu. Przed otwarciem patrzysz w lusterko i oglądasz się przez ramię, bo z tyłu może jechać rowerzysta albo auto blisko krawędzi.",
          law: [art("45", "1", " pkt 3")],
        },
        {
          kind: "figure",
          figure: "door-zone",
          title: "Mijając zaparkowane auta",
          text: "Ktoś w zaparkowanym aucie może otworzyć drzwi, nie patrząc. Zostawiasz taki odstęp, żeby otwarte nagle drzwi nie trafiły w Twoje auto, a gdy się nie da, zwalniasz.",
        },
      ],
    },
    {
      id: "sygnaly",
      title: "Klakson i światła jako ostrzeżenie",
      blocks: [
        {
          kind: "rule",
          title: "Tylko żeby ostrzec przed niebezpieczeństwem",
          text: "Sygnału dźwiękowego albo świetlnego używasz, gdy trzeba ostrzec przed niebezpieczeństwem. Nie wolno ich nadużywać, czyli na przykład poganiać nimi innych, witać się ani wyrażać złości.",
          law: [
            art("29", "1"),
            art("29", "2"),
            reg("§ 24 ust. 1"),
            art("30", "1", " pkt 1 lit. b"),
          ],
        },
        {
          kind: "list",
          items: [
            "W obszarze zabudowanym klaksonu używasz tylko przy bezpośrednim niebezpieczeństwie, na przykład gdy pieszy zatacza się na jezdnię albo auto zaczyna zjeżdżać na Twój pas.",
            "Światłami drogowymi nie ostrzegasz, gdy mogą oślepić innych kierujących.",
            "Znak B-29 zakazuje klaksonu, chyba że trzeba ostrzec przed bezpośrednim zagrożeniem.",
            "Poza obszarem zabudowanym we mgle dajesz krótkie sygnały dźwiękowe, gdy wyprzedzasz albo omijasz.",
          ],
        },
        {
          kind: "signs",
          codes: ["B-29"],
          text: "Klakson nie zastępuje hamowania. Gdy widzisz zagrożenie, najpierw zwalniasz i jesteś gotów się zatrzymać.",
        },
      ],
    },
    {
      id: "wezel",
      title: "Wjazd na autostradę i drogę ekspresową",
      blocks: [
        {
          kind: "figure",
          figure: "motorway-merge",
          title: "Z łącznicy przez pas włączania",
          text: "Na węźle zjeżdżasz łącznicą na pas włączania. Na nim rozpędzasz się do prędkości, z jaką jadą auta na prawym pasie, i szukasz w lusterku luki.",
        },
        {
          kind: "rule",
          title: "Przejście na jezdnię główną to zmiana pasa ruchu",
          text: "Z pasa włączania na prawy pas jezdni przechodzisz jak przy każdej zmianie pasa: zawczasu włączasz lewy kierunkowskaz i ustępujesz pierwszeństwa pojazdom jadącym pasem, na który wjeżdżasz. Nie zatrzymujesz się na końcu pasa włączania, jeśli nie musisz, bo ruszanie z miejsca na autostradę jest bardzo niebezpieczne.",
          law: [art("22", "4"), art("22", "5")],
        },
        {
          kind: "signs",
          codes: ["A-6d", "A-6e"],
          text: "A-6d i A-6e ostrzegają kierujących na jezdni głównej, że z prawej albo z lewej dołączają auta, na przykład z łącznicy zakończonej pasem włączania. Jadąc prawym pasem, ułatwiasz im wjazd, jeśli możesz bezpiecznie zmienić pas albo dostosować prędkość.",
        },
      ],
    },
    {
      id: "kontrola",
      title: "Kontrola drogowa",
      blocks: [
        {
          kind: "rule",
          title: "Kto może Cię zatrzymać",
          text: "Kontrola ruchu drogowego to przede wszystkim zadanie Policji. Sygnały i polecenia mogą Ci dawać także między innymi inspektor Inspekcji Transportu Drogowego, funkcjonariusz Straży Granicznej, umundurowany funkcjonariusz Służby Celno-Skarbowej i strażnik gminny. Polecenia osoby uprawnionej do kontroli są ważniejsze od świateł i znaków.",
          law: [art129, art("6", "1"), art("5", "2")],
        },
        {
          kind: "rule",
          title: "Inspekcja Transportu Drogowego i straż gminna",
          text: "Inspektor Inspekcji Transportu Drogowego może zatrzymać kierowcę auta osobowego między innymi do badania trzeźwości, za naruszenie zarejestrowane urządzeniem, na przykład pomiarem prędkości, i za rażące naruszenie przepisów. Strażnik gminny kontroluje kierowców tylko w wąskim zakresie, między innymi przy zakazie ruchu w obu kierunkach oraz zatrzymaniu i postoju. Za prędkość auta strażnik Cię nie zatrzyma.",
          law: [art129a, art129b],
        },
        {
          kind: "rule",
          title: "Jak policjant daje sygnał",
          text: "Policjant w mundurze zatrzymuje Cię tarczą do zatrzymywania pojazdów albo ręką, a w nocy i przy słabej widoczności latarką z czerwonym światłem albo tarczą ze światłem odblaskowym lub czerwonym. Policjant bez munduru może zatrzymać kierowcę tylko w obszarze zabudowanym i tylko tarczą albo latarką. Z radiowozu polecenia daje się głośnikiem albo sygnałami świetlnymi.",
          law: [control("§ 2 ust. 1–4")],
        },
        {
          kind: "signs",
          codes: ["B-32"],
          text: "Miejsce kontroli może wskazywać znak B-32 z napisem „Kontrola drogowa”. Zatrzymujesz się w wyznaczonym miejscu, a jeśli go nie ma, przed znakiem. Jedziesz dalej dopiero za zgodą kontrolującego.",
        },
        {
          kind: "rule",
          title: "Po zatrzymaniu",
          text: "Zatrzymujesz auto tam, gdzie wskazał policjant, i zostajesz w środku z rękami na kierownicy. Policjant podaje stopień, imię i nazwisko oraz przyczynę zatrzymania, a przy zorganizowanej kontroli trzeźwości wielu kierowców tylko przyczynę. Policjant w mundurze pokazuje legitymację, gdy o to poprosisz, a policjant bez munduru zawsze, bez proszenia. Policjant może polecić wyłączyć silnik, wysiąść z auta albo pojechać za radiowozem do bezpiecznego miejsca kontroli.",
          law: [control("§ 3 ust. 1 i 2"), control("§ 4 ust. 1, 3, 5 i 6")],
        },
        {
          kind: "text",
          text: "Jakie dokumenty musisz mieć przy sobie, a których nie musisz wozić, i za co policjant zabiera prawo jazdy na miejscu, opisuje lekcja „Uprawnienia, dokumenty i obowiązki właściciela”.",
        },
      ],
    },
  ],
  examples: [
    {
      question: 7388,
      watch: "Gdzie jesteś: na parkingu w strefie ruchu.",
      commentary:
        "Prawo o ruchu drogowym obejmuje drogi publiczne, strefy zamieszkania i strefy ruchu. Parking w strefie ruchu podlega więc tym samym zasadom co ulica.",
      law: [art("1", "1"), art("2", undefined, " pkt 16a")],
    },
    {
      question: 8555,
      watch: "Jaki znak stoi przy wyjeździe?",
      commentary:
        "Znak D-47 oznacza koniec drogi wewnętrznej. Wyjeżdżając z niej na drogę publiczną, włączasz się do ruchu, więc zachowujesz szczególną ostrożność i ustępujesz pierwszeństwa.",
      law: [
        art("17", "1", " pkt 1"),
        art("17", "2"),
        sign("D-47", "koniec drogi wewnętrznej"),
      ],
    },
    {
      question: 2403,
      watch: "Co dzieje się za autem, zanim otworzysz drzwi?",
      commentary:
        "Drzwi otwierasz dopiero wtedy, gdy masz pewność, że nikomu nie zagrozisz ani nie utrudnisz jazdy. Najpierw lusterko i spojrzenie przez ramię.",
      law: [art("45", "1", " pkt 3")],
    },
    {
      question: 10030,
      watch: "Kto decyduje, czy wysiadasz?",
      commentary:
        "Podczas kontroli zostajesz w aucie. Policjant może polecić Ci wysiąść, ale bez jego polecenia albo zgody nie wysiadasz.",
      law: [control("§ 4 ust. 6")],
    },
  ],
  traps: [
    "Parking przy sklepie ze znakiem D-52 to strefa ruchu. Obowiązują tam wszystkie przepisy, także o zatrzymaniu i postoju.",
    "Wyjazd ze strefy ruchu, z drogi wewnętrznej albo ze strefy zamieszkania to włączanie się do ruchu, nawet gdy nie ma żadnego znaku.",
    "Hybryda to nie samochód elektryczny w rozumieniu przepisów o buspasach. Buspasem jedzie tylko auto napędzane wyłącznie prądem.",
    "Klakson nie służy do poganiania. W obszarze zabudowanym tylko przy bezpośrednim niebezpieczeństwie.",
    "Na końcu pasa włączania nie stajesz, jeśli nie musisz. Rozpędzasz się i zmieniasz pas, ustępując jadącym.",
    "Policjant bez munduru może zatrzymać Cię tylko w obszarze zabudowanym i sam pokazuje legitymację.",
  ],
  quiz: [
    7388, 7467, 8555, 2403, 8220, 6217, 3653, 13763, 7471, 9255, 6257, 10030,
    10032, 7428, 10224, 9261, 13764,
  ],
  checksIntro:
    "Części tych sytuacji baza pytań egzaminacyjnych nie pokazuje, więc dodaliśmy własne pytania, oparte na Prawie o ruchu drogowym i rozporządzeniach o znakach i o kontroli ruchu. Odpowiedzi nie zapisują się w postępach.",
  checks: [
    {
      q: "Jedziesz zwykłym samochodem z silnikiem benzynowym. Na znaku D-12 nie ma żadnych dodatkowych symboli. Czy wolno Ci jechać buspasem?",
      options: [
        "Tak, jeśli wiozę co najmniej dwie osoby.",
        "Nie.",
        "Tak, ale tylko poza godzinami szczytu.",
      ],
      correct: 1,
      why: "Pas oznaczony znakiem D-11 lub D-12 jest dla autobusów i pojazdów przewożących pasażerów na regularnych liniach (§ 49 ust. 1). Inne pojazdy tylko wtedy, gdy ich symbol jest na znaku (§ 49 ust. 2), a do 1 stycznia 2028 r. także auta elektryczne, wodorowe i motocykle (art. 148a).",
    },
    {
      q: "Parking przy sklepie nie ma na wjeździe znaku D-52. Czy obowiązują Cię tam przepisy ruchu drogowego?",
      options: [
        "Nie, żadne.",
        "Tak, wszystkie, tak samo jak na ulicy.",
        "Tak, ale tylko znaki, które tam stoją, i obowiązek unikania zagrożenia.",
      ],
      correct: 2,
      why: "Poza drogami publicznymi, strefami zamieszkania i strefami ruchu przepisy stosuje się w zakresie potrzebnym do uniknięcia zagrożenia i wynikającym ze znaków i sygnałów (art. 1 ust. 2).",
    },
    {
      q: "Jedziesz pasem włączania na autostradę. Prawym pasem autostrady jedzie auto tuż obok Ciebie. Co robisz?",
      options: [
        "Wjeżdżam, bo ono musi mnie wpuścić.",
        "Ustępuję mu i wjeżdżam w lukę za nim albo przed nim, gdy mogę zrobić to bezpiecznie.",
        "Zatrzymuję się na pasie włączania i czekam, aż autostrada będzie pusta.",
      ],
      correct: 1,
      why: "Wjazd z pasa włączania na pas ruchu to zmiana pasa, przy której ustępujesz pojazdowi jadącemu pasem, na który wjeżdżasz (art. 22 ust. 4). Zatrzymanie się bez potrzeby na pasie włączania tworzy zagrożenie, bo ruszasz potem z miejsca w szybki ruch.",
    },
    {
      q: "Poza miastem macha do Ciebie tarczą człowiek bez munduru, który mówi, że jest policjantem. Czy przepisy pozwalają mu Cię tam zatrzymać?",
      options: [
        "Tak, w każdym miejscu.",
        "Nie, policjant bez munduru zatrzymuje kierowców tylko w obszarze zabudowanym.",
        "Tak, ale tylko w nocy.",
      ],
      correct: 1,
      why: "Policjant nieumundurowany jest uprawniony do zatrzymania kierującego wyłącznie na obszarze zabudowanym (§ 2 ust. 2 rozporządzenia w sprawie kontroli ruchu drogowego).",
    },
    {
      q: "Strażnik miejski daje Ci znak do zatrzymania, bo zatrzymałeś się w miejscu, gdzie obowiązuje zakaz. Czy może Cię skontrolować?",
      options: [
        "Tak, zatrzymanie i postój są w zakresie kontroli straży gminnej.",
        "Nie, straż miejska nie może kontrolować kierowców.",
        "Tylko w obecności policjanta.",
      ],
      correct: 0,
      why: "Strażnicy gminni (miejscy) mogą kontrolować uczestnika ruchu, który narusza przepisy o zatrzymaniu lub postoju (art. 129b ust. 2 pkt 2 lit. a).",
    },
  ],
  summary: [
    "D-52: strefa ruchu, obowiązują wszystkie przepisy. Wyjazd z niej i z drogi wewnętrznej to włączanie się do ruchu.",
    "Strefa zamieszkania: pieszy ma pierwszeństwo, 20 km/h, postój w wyznaczonych miejscach.",
    "Buspas: autobusy, pojazdy z symbolu na znaku, a do 1 stycznia 2028 r. auta elektryczne, wodorowe i motocykle.",
    "Drzwi otwierasz po spojrzeniu w lusterko i przez ramię.",
    "Klakson i światła tylko jako ostrzeżenie. W obszarze zabudowanym klakson tylko przy bezpośrednim niebezpieczeństwie.",
    "Z pasa włączania: rozpędzasz się, kierunkowskaz, ustępujesz jadącym na pasie, na który wjeżdżasz.",
    "Kontrola: stajesz, gdzie wskazano, zostajesz w aucie z rękami na kierownicy, wysiadasz na polecenie.",
  ],
  practice: "inne",
};
