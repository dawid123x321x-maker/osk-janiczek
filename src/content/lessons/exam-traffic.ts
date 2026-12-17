import { art, examReg, type Lesson } from "@/lib/learn/lesson-types";

/** Practical exam 3: tasks in road traffic, table 6 of annex 1 to the regulation on driving tests. */
export const examTraffic: Lesson = {
  slug: "zadania-w-ruchu-drogowym",
  title: "Egzamin praktyczny: zadania w ruchu drogowym",
  lead: "Co musisz wykonać na mieście: lista zadań z rozporządzenia, trzy rodzaje parkowania, zawracanie, hamowanie we wskazanym miejscu i jazda ekonomiczna z obrotami 1800–2600.",
  minutes: 16,
  goals: [
    "znasz wszystkie zadania, które egzaminator musi Ci zlecić w ruchu drogowym",
    "wiesz, jak egzaminator ocenia parkowanie prostopadłe, skośne i równoległe",
    "zawrócisz z użyciem wstecznego, wykorzystując bramę albo wjazd",
    "wiesz, przy jakich obrotach zmieniać bieg i kiedy hamować silnikiem",
  ],
  parts: [
    {
      id: "trasa",
      title: "Co egzaminator musi sprawdzić",
      blocks: [
        {
          kind: "text",
          text: "Rozporządzenie wymienia zadania, które muszą się znaleźć na trasie. Kolejność i trasę wybiera egzaminator. Każde z nich jest osobnym zadaniem, więc jeden błąd w jednym z nich jeszcze nie oblewa.",
        },
        {
          kind: "list",
          items: [
            "Włączanie się do ruchu.",
            "Jazda drogami jedno- i dwujezdniowymi oraz jednokierunkowymi, z zakrętami, wzniesieniami, spadkami i różnymi limitami prędkości.",
            "Skrzyżowania: równorzędne, ze znakami A-7, B-20 i D-1 (także z tabliczkami T-6a i T-6c), z sygnalizacją świetlną i ronda.",
            "Przejścia dla pieszych i przystanki autobusowe.",
            "Wyprzedzanie i omijanie, jeśli sytuacja na to pozwala, wymijanie, zmiana pasa ruchu, skręt w prawo i w lewo, zawracanie na skrzyżowaniu.",
            "Jedno parkowanie i zawracanie z użyciem wstecznego.",
            "Hamowanie do zatrzymania we wskazanym miejscu.",
            "Jazda ekonomiczna: zmiana biegów i hamowanie silnikiem.",
            "Węzeł drogowy (wjazd i zjazd), przejazd kolejowy i tunel, jeśli są dostępne. Gdy są dalej niż 2,5 km od placu, o przejeździe przez nie decyduje egzaminator. Torowisko tramwajowe tylko w miastach z tramwajami, więc w Nowym Sączu go nie ma.",
          ],
        },
        {
          kind: "rule",
          title: "Źródło",
          text: "Pełna lista to tabela nr 6 załącznika nr 1. Hamowanie awaryjne jest dla kategorii B nieobowiązkowe, a zadań z przyczepą na kategorię B nie ma.",
          law: [examReg("tabela nr 6 załącznika nr 1")],
        },
      ],
    },
    {
      id: "parkowanie",
      title: "Parkowanie",
      blocks: [
        {
          kind: "rule",
          title: "Jedno z trzech, miejsce wskazuje egzaminator",
          text: "Egzaminator wybiera jeden z trzech sposobów parkowania i wskazuje miejsce. Masz jedną korektę toru jazdy. Parkujesz zgodnie z przepisami, czyli tam, gdzie wolno, i nie utrudniasz ruchu. Jeśli się nie uda, możesz spróbować w innym miejscu wskazanym przez egzaminatora.",
          law: [examReg("tabela nr 6 załącznika nr 1, poz. 11"), art("46")],
        },
        {
          kind: "figure",
          figure: "park-perpendicular",
          title: "Prostopadłe: wjazd przodem, wyjazd tyłem",
          text: "Po zaparkowaniu kierowca i pasażer muszą móc wysiąść z obu stron auta. Egzaminator to sprawdza, więc stań na środku miejsca.",
        },
        {
          kind: "figure",
          figure: "park-angled",
          title: "Skośne: wjazd przodem, wyjazd tyłem",
          text: "Jak przy prostopadłym: jedna korekta i swobodne wysiadanie z obu stron. Miejsca są pochylone w kierunku Twojej jazdy, więc skręcasz w nie łagodniej niż o 90 stopni.",
        },
        {
          kind: "figure",
          figure: "park-parallel",
          title: "Równoległe: wjazd tyłem, wyjazd przodem",
          text: "Między dwoma autami, w miejscu o długości około dwóch długości auta. Nie wolno najechać na krawężnik. Po zaparkowaniu auto nie może stwarzać zagrożenia.",
        },
      ],
    },
    {
      id: "zawracanie",
      title: "Zawracanie",
      blocks: [
        {
          kind: "figure",
          figure: "u-turn",
          title: "Zawracanie z użyciem wstecznego",
          text: "Na drodze dwukierunkowej egzaminator wskazuje miejsce. Możesz wykorzystać bramę, wjazd albo zatokę, ale zawracanie musi odbyć się z użyciem wstecznego. Najprostszy sposób: mijasz wjazd po prawej stronie, cofasz do niego, skręcając w prawo, i wyjeżdżasz przodem w lewo. Cofając, ustępujesz pierwszeństwa wszystkim.",
        },
        {
          kind: "rule",
          title: "Zawracanie zgodnie z przepisami",
          text: "Sygnalizujesz zamiar, ustępujesz pierwszeństwa i nie zawracasz tam, gdzie jest to zabronione: na moście, w tunelu, na drodze jednokierunkowej, za znakiem B-23. Wyjeżdżając z bramy na drogę, włączasz się do ruchu i ustępujesz wszystkim, także pieszym.",
          law: [art("22", "6"), art("23", "1", " pkt 3"), art("17", "2")],
        },
        {
          kind: "text",
          text: "Osobnym zadaniem jest zawracanie na skrzyżowaniu, z lewego pasa, z ustąpieniem pierwszeństwa jadącym z przeciwka tak jak przy skręcie w lewo.",
        },
      ],
    },
    {
      id: "hamowanie",
      title: "Hamowanie i jazda ekonomiczna",
      blocks: [
        {
          kind: "rule",
          title: "Zatrzymanie we wskazanym miejscu",
          text: "Egzaminator wskazuje miejsce, na przykład „proszę zatrzymać się przy tym słupku”. Hamujesz płynnie i zatrzymujesz auto dokładnie tam, bez gwałtownego szarpnięcia na końcu. Zadanie może być wykonane na placu.",
          law: [examReg("tabela nr 6 załącznika nr 1, poz. 23")],
        },
        {
          kind: "rule",
          title: "Biegi przy 1800–2600 obrotach",
          text: "Na wyższy bieg wrzucasz, gdy silnik osiągnie od 1800 do 2600 obrotów na minutę. Pierwsze cztery biegi powinny być włączone, zanim auto osiągnie 50 km/h. Za wczesna i za późna zmiana to błąd zadania „zmiana biegów właściwa dla energooszczędnej jazdy”.",
          law: [examReg("tabela nr 6 załącznika nr 1, poz. 26")],
        },
        {
          kind: "rule",
          title: "Hamowanie silnikiem",
          text: "Gdy widzisz, że trzeba zwolnić, na przykład przed skrzyżowaniem albo czerwonym światłem, zdejmujesz nogę z gazu i jedziesz na biegu. Silnik hamuje auto i nie zużywa przy tym paliwa. Sprzęgło wciskasz dopiero tuż przed zatrzymaniem, kiedy obroty spadają w okolice biegu jałowego.",
          law: [examReg("tabela nr 6 załącznika nr 1, poz. 27")],
        },
      ],
    },
  ],
  examples: [],
  traps: [
    "Przy parkowaniu prostopadłym i skośnym egzaminator sprawdza, czy można wysiąść z obu stron. Auto dosunięte do jednej linii może zostać uznane za błąd, nawet jeśli mieści się w miejscu.",
    "Zawracanie z użyciem wstecznego nie zwalnia z przepisów. Nie cofasz do bramy, jeśli zakazuje tego znak, jesteś na moście albo w tunelu, a pieszy na chodniku ma pierwszeństwo.",
    "Toczenie się na luzie albo z wciśniętym sprzęgłem przed skrzyżowaniem egzaminator może uznać za błąd w zadaniu „hamowanie silnikiem”.",
    "Czwórka przed 50 km/h. Jazda po mieście na trójce przy 50 km/h to błąd w zadaniu „zmiana biegów”, nawet jeśli obroty wydają się w porządku.",
  ],
  quiz: [10076, 10077, 1696, 4596, 6054, 2501, 6199, 6201, 1466, 1497],
  checks: [
    {
      q: "Przy jakich obrotach powinieneś zmienić bieg na wyższy na egzaminie na kategorię B?",
      options: ["1000–1500", "1800–2600", "3000–3500"],
      correct: 1,
      why: "Tak mówi tabela nr 6, poz. 26: zmiana biegu na wyższy, gdy silnik osiągnie od 1800 do 2600 obrotów na minutę.",
    },
    {
      q: "Do jakiej prędkości powinieneś włączyć czwarty bieg?",
      options: ["Do 40 km/h", "Zanim osiągniesz 50 km/h", "Do 70 km/h"],
      correct: 1,
      why: "Pierwsze cztery biegi powinny być włączone, zanim auto osiągnie 50 km/h.",
    },
    {
      q: "Zaparkowałeś prostopadle tak blisko auta obok, że pasażer nie otworzy drzwi. Czy zadanie jest wykonane dobrze?",
      options: [
        "Nie, kierowca i pasażer muszą móc wysiąść z obu stron.",
        "Tak, bo auto jest w całości w miejscu.",
        "Tak, jeśli kierowca może wysiąść.",
      ],
      correct: 0,
      why: "Po parkowaniu prostopadłym i skośnym musi być możliwe opuszczenie auta przez kierowcę i pasażera z obu stron (tabela nr 6, poz. 11).",
    },
    {
      q: "Jak zawracasz na drodze dwukierunkowej w miejscu wskazanym przez egzaminatora?",
      options: [
        "Zawsze jednym łukiem, bez cofania.",
        "Na chodniku.",
        "Z użyciem biegu wstecznego, wykorzystując bramę, wjazd albo zatokę.",
      ],
      correct: 2,
      why: "Zadanie zawracania na drodze jednojezdniowej dwukierunkowej musi odbyć się z użyciem biegu wstecznego (tabela nr 6, poz. 12).",
    },
    {
      q: "Parkujesz równolegle i tylnym kołem najeżdżasz na krawężnik. Co to oznacza?",
      options: [
        "Nic, krawężnik nie ma znaczenia.",
        "Błąd zadania: przy parkowaniu równoległym nie wolno najechać na krawężnik.",
        "Egzamin kończy się od razu.",
      ],
      correct: 1,
      why: "Przy parkowaniu równoległym do krawężnika nie wolno na niego najechać. To błąd zadania, możesz spróbować jeszcze raz w innym miejscu.",
    },
  ],
  summary: [
    "Trasę i kolejność zadań wybiera egzaminator, ale lista zadań jest stała (tabela nr 6).",
    "Parkowanie: prostopadłe lub skośne przodem albo równoległe tyłem, jedna korekta, swobodne wysiadanie, bez krawężnika.",
    "Zawracanie na drodze dwukierunkowej: zawsze z użyciem wstecznego, najłatwiej z bramą albo wjazdem po prawej.",
    "Biegi: zmiana przy 1800–2600 obrotach, cztery biegi przed 50 km/h, przed zatrzymaniem hamujesz silnikiem.",
  ],
  practice: "manewry",
};
