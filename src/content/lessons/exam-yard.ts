import { examReg, type Lesson } from "@/lib/learn/lesson-types";

/** Practical exam 2: manoeuvring area, table 1 items 1, 2, 6 and table 3 of annex 1 to the regulation on driving tests. */
export const examYard: Lesson = {
  slug: "plac-manewrowy",
  title:
    "Plac manewrowy: przygotowanie, czynności kontrolne, łuk i wzniesienie",
  lead: "Trzy zadania na placu krok po kroku: jak ustawić fotel i lusterka, jak sprawdzić płyny i światła w 5 minut, jak przejechać łuk i ruszyć pod górę bez błędu.",
  minutes: 15,
  goals: [
    "ustawisz fotel, lusterka i zagłówek tak, jak wymaga egzaminator",
    "wiesz, gdzie i czym sprawdza się olej, płyn chłodzący, płyn hamulcowy i płyn do spryskiwaczy",
    "sprawdzisz każde światło, także stop i cofania",
    "znasz kryteria łuku i ruszania na wzniesieniu",
  ],
  parts: [
    {
      id: "przygotowanie",
      title: "Przygotowanie do jazdy",
      blocks: [
        {
          kind: "rule",
          title: "Fotel, lusterka, zagłówek, pas, drzwi",
          text: "Ustawiasz fotel tak, żeby swobodnie sięgać pedałów i kierownicy, a potem lusterka i zagłówek. Zapinasz pas i upewniasz się, że wszystkie drzwi są zamknięte. Egzaminator patrzy, czy zrobiłeś każdą z tych rzeczy.",
          law: [examReg("tabela nr 3 załącznika nr 1, poz. 2")],
        },
        {
          kind: "list",
          items: [
            "Lewe lusterko: widzisz lewy bok auta i obszar z lewej za autem.",
            "Prawe lusterko: widzisz prawy bok auta i obszar z prawej za autem.",
            "Lusterko wewnętrzne: przez tylną szybę widzisz obszar za autem.",
            "Zagłówek: blisko za głową, na wysokości głowy.",
          ],
        },
      ],
    },
    {
      id: "kontrola",
      title: "Czynności kontrolne",
      blocks: [
        {
          kind: "rule",
          title: "Dwie losowane czynności, 5 minut",
          text: "Komputer WORD losuje jedną czynność z pierwszej grupy (olej, płyn chłodzący, płyn hamulcowy, płyn do spryskiwaczy, klakson) i jedno światło z drugiej (pozycyjne, mijania, drogowe, stop, cofania, kierunkowskazy, awaryjne, przeciwmgłowe). Na obie masz razem najwyżej 5 minut. Przy płynach wystarczy pokazać, gdzie i czym sprawdza się poziom. Niczego nie dolewasz.",
          law: [examReg("tabela nr 3 załącznika nr 1, poz. 1 i 1.1")],
        },
        {
          kind: "list",
          items: [
            "Olej silnikowy: wyciągasz bagnet (miarkę) w komorze silnika, wycierasz, wkładasz do końca i wyciągasz ponownie. Ślad oleju ma być między znakami MIN i MAX. Auto stoi na płaskim, silnik wyłączony.",
            "Płyn chłodzący: przezroczysty zbiornik wyrównawczy z kreskami MIN i MAX, poziom odczytujesz z boku. Korka nie odkręcasz, gdy silnik jest gorący.",
            "Płyn hamulcowy: mały zbiorniczek z kreskami MIN i MAX, zwykle przy szybie po stronie kierowcy. Poziom odczytujesz z boku, bez otwierania.",
            "Płyn do spryskiwaczy: zbiornik z symbolem szyby i strumienia wody. Pokazujesz go. Gdy zbiornik jest nieprzezroczysty, obecność płynu najprościej pokazać, włączając spryskiwacz.",
            "Klakson: naciskasz i słychać sygnał.",
          ],
        },
        {
          kind: "list",
          items: [
            "Pozycyjne, mijania, drogowe, przeciwmgłowe (jeśli auto je ma): włączasz przełącznikiem, sprawdzasz kontrolkę na desce i wysiadasz zobaczyć, czy świecą właściwe lampy (drogowe są tylko z przodu).",
            "Kierunkowskazy i awaryjne: włączasz i obchodzisz auto, wszystkie lampy mają migać.",
            "Stop: naciskasz hamulec. Cofania: zapłon, sprzęgło, wsteczny. Tych świateł sam nie zobaczysz z fotela, więc wolno poprosić egzaminatora, żeby powiedział, czy się świecą.",
          ],
        },
        {
          kind: "text",
          text: "W WORD w Nowym Sączu egzamin na kategorię B zdajesz Skodą Fabią najnowszej generacji. Zbiorniki są w każdym aucie gdzie indziej, więc na jazdach poproś instruktora, żeby otworzył maskę Fabii i pokazał Ci wszystkie cztery oraz przełączniki świateł, a potem przećwicz całość z zegarkiem.",
        },
      ],
    },
    {
      id: "luk",
      title: "Łuk: jazda pasem do przodu i do tyłu",
      blocks: [
        {
          kind: "figure",
          figure: "arc",
          title: "Łuk według rozporządzenia",
          text: "Pas ma 3 m szerokości, na obu końcach jest pole zatrzymania o długości 5 m. Ruszasz z pola na starcie, jedziesz do przodu przez zakręt do drugiego pola, a potem cofasz tą samą drogą na start.",
        },
        {
          kind: "list",
          items: [
            "Uruchamiasz silnik i włączasz światła mijania, jeśli nie włączają się same.",
            "Rozglądasz się i upewniasz, że możesz ruszyć.",
            "Ruszasz płynnie: zwalniasz hamulec postojowy, łagodnie puszczasz sprzęgło i dodajesz gazu.",
            "Jedziesz do przodu i zatrzymujesz auto w polu zatrzymania na końcu pasa.",
            "Cofasz, patrząc przez tylną szybę i w lusterka, i zatrzymujesz auto w polu zatrzymania na starcie.",
          ],
        },
        {
          kind: "rule",
          title: "Czego nie wolno",
          text: "Nie najeżdżasz kołem na linie wyznaczające zewnętrzne krawędzie pasa i nie dotykasz pachołków. Przejechanie kołem przez linię zewnętrzną albo najechanie lub potrącenie pachołka kończy egzamin od razu. Samo najechanie na linię jest błędem zadania, ale granicę między najechaniem a przejechaniem ocenia egzaminator, więc nie ryzykuj. Linie wewnętrzne, które wyznaczają pole zatrzymania, przy kategorii B nie są błędem. Zatrzymanie się przed polem albo za nim jest błędem zadania i oznacza drugą próbę.",
          law: [
            examReg("tabela nr 3 załącznika nr 1, poz. 6"),
            examReg("§ 12 ust. 2"),
          ],
        },
      ],
    },
    {
      id: "wzniesienie",
      title: "Ruszanie na wzniesieniu",
      blocks: [
        {
          kind: "figure",
          figure: "hill",
          title: "Ruszanie pod górę",
          text: "Zatrzymujesz się na wzniesieniu, zaciągasz hamulec postojowy, a potem ruszasz do przodu, zwalniając go. Auto może się stoczyć najwyżej 0,2 m, a silnik nie może zgasnąć.",
        },
        {
          kind: "rule",
          title: "Hamulec postojowy jest obowiązkowy",
          text: "Na egzaminie na kategorię B po zatrzymaniu na wzniesieniu musisz zaciągnąć albo włączyć hamulec postojowy i ruszyć, zwalniając go. Bez tego zadanie jest wykonane źle, nawet jeśli auto się nie stoczyło.",
          law: [examReg("tabela nr 3 załącznika nr 1, poz. 9")],
        },
        {
          kind: "list",
          items: [
            "Wrzucasz jedynkę i dodajesz trochę gazu.",
            "Powoli puszczasz sprzęgło, aż usłyszysz, że obroty lekko spadają, i poczujesz, że auto zaczyna „ciągnąć”.",
            "Dopiero wtedy zwalniasz hamulec postojowy i dodajesz gazu, puszczając sprzęgło do końca.",
            "Za wcześnie zwolniony hamulec: auto się stacza. Za mało gazu: silnik gaśnie.",
          ],
        },
      ],
    },
  ],
  examples: [],
  traps: [
    "Przy płynach nie musisz niczego dolewać. Wystarczy pokazać zbiornik i powiedzieć, jak odczytujesz poziom.",
    "Światła stop i cofania wolno sprawdzić, prosząc egzaminatora o potwierdzenie. Nie musisz kombinować z odbiciem w szybie.",
    "Przy kategorii B linia wewnętrzna pola zatrzymania nie jest błędem. Koło za linią zewnętrzną pasa kończy egzamin, a samo najechanie na nią jest już błędem.",
    "Na wzniesieniu hamulec postojowy jest obowiązkowy, nawet jeśli umiesz ruszyć bez niego.",
  ],
  quiz: [6368, 6371, 6372, 6378, 6441, 3722, 4484, 6336, 6373, 3861],
  checks: [
    {
      q: "Wylosowałeś „poziom płynu hamulcowego”. Co musisz zrobić?",
      options: [
        "Dolać płynu do poziomu MAX.",
        "Pokazać zbiorniczek i odczytać poziom między MIN i MAX.",
        "Nacisnąć kilka razy pedał hamulca.",
      ],
      correct: 1,
      why: "Rozporządzenie wymaga co najmniej wskazania, gdzie i przy użyciu jakich przyrządów lub wskaźników sprawdza się poziom płynu. Niczego się nie dolewa.",
    },
    {
      q: "Ile masz czasu na czynności kontrolne?",
      options: ["2 minuty", "5 minut", "10 minut"],
      correct: 1,
      why: "Na wylosowane czynności kontrolne masz nie więcej niż 5 minut (tabela nr 3, poz. 1.1).",
    },
    {
      q: "Wylosowałeś „światła cofania”. Jak je sprawdzisz?",
      options: [
        "Wrzucasz wsteczny przy włączonym zapłonie i prosisz egzaminatora o potwierdzenie.",
        "Wystarczy, że pokażesz przełącznik.",
        "Światła cofania nie są sprawdzane na egzaminie.",
      ],
      correct: 0,
      why: "Przy światłach stop i cofania możesz poprosić egzaminatora, żeby potwierdził, że świecą.",
    },
    {
      q: "Na wzniesieniu ruszasz i auto cofa się o około pół metra. Czy zadanie jest wykonane dobrze?",
      options: [
        "Tak, jeśli silnik nie zgasł.",
        "Tak, limit to 1 m.",
        "Nie, auto może cofnąć się najwyżej o 0,2 m.",
      ],
      correct: 2,
      why: "Przy ruszaniu na wzniesieniu auto nie może cofnąć się więcej niż 0,2 m, a silnik nie może zgasnąć.",
    },
    {
      q: "Co powinieneś widzieć w lewym lusterku?",
      options: [
        "Lewy bok auta i obszar z lewej za autem.",
        "Tylko drogę za autem, bez karoserii.",
        "Lewe tylne koło.",
      ],
      correct: 0,
      why: "Tak opisuje to rozporządzenie: w lewym lusterku widać lewy bok pojazdu i lewy obszar przestrzeni za nim.",
    },
  ],
  summary: [
    "Przygotowanie: fotel, lusterka, zagłówek na wysokości głowy, pas, zamknięte drzwi.",
    "Czynności kontrolne: jedna z pięciu (płyny albo klakson) i jedno z ośmiu świateł, razem 5 minut. Płynów nie dolewasz.",
    "Łuk: zatrzymanie w polu zatrzymania na końcu i na starcie. Koło za linią zewnętrzną albo pachołek kończą egzamin.",
    "Wzniesienie: hamulec postojowy obowiązkowy, najwyżej 0,2 m do tyłu, silnik nie gaśnie.",
  ],
  practice: "pojazd",
};
