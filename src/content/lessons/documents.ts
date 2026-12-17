import { art, type Lesson, type LawRef } from "@/lib/learn/lesson-types";

const ukp6: LawRef = { label: "Art. 6 ustawy o kierujących pojazdami" };
const ukp8a: LawRef = { label: "Art. 8a ustawy o kierujących pojazdami" };
const ukp91: LawRef = { label: "Art. 91 i 92 ustawy o kierujących pojazdami" };
const ukp98: LawRef = { label: "Art. 98 i 98a ustawy o kierujących pojazdami" };
const ukp102: LawRef = { label: "Art. 102 ustawy o kierujących pojazdami" };
const ukp103: LawRef = { label: "Art. 103 ustawy o kierujących pojazdami" };
const art81: LawRef = { label: "Art. 81 Prawa o ruchu drogowym" };
const art135: LawRef = { label: "Art. 135 Prawa o ruchu drogowym" };
const insurance: LawRef = { label: "Ustawa o ubezpieczeniach obowiązkowych" };

/** Lesson: category B entitlements, documents, owner's duties and licence retention. */
export const documentsLesson: Lesson = {
  slug: "dokumenty-uprawnienia",
  title: "Uprawnienia, dokumenty i obowiązki właściciela",
  lead: "Czym możesz jeździć z kategorią B, jak wygląda okres próbny, jakie dokumenty musisz mieć przy sobie, kiedy robisz badanie techniczne i za co traci się prawo jazdy na 3 miesiące.",
  minutes: 14,
  goals: [
    "wiesz, jakie pojazdy i zespoły obejmuje kategoria B",
    "wiesz, których dokumentów nie musisz wozić, a które musisz",
    "znasz obowiązki właściciela auta",
    "znasz zasady okresu próbnego i jazdy przed 18. urodzinami",
    "wiesz, kiedy traci się prawo jazdy",
  ],
  parts: [
    {
      id: "kategoria-b",
      title: "Co obejmuje kategoria B",
      blocks: [
        {
          kind: "list",
          items: [
            "Samochód o dopuszczalnej masie całkowitej do 3,5 t, przeznaczony do przewozu najwyżej 9 osób łącznie z kierowcą.",
            "Taki samochód z przyczepą lekką (do 750 kg) albo z cięższą przyczepą, jeśli łączna dopuszczalna masa całkowita zespołu nie przekracza 3,5 t.",
            "Zespół do 4250 kg z przyczepą cięższą niż 750 kg tylko po dodatkowym egzaminie praktycznym, czyli z kodem 96 w prawie jazdy. Cięższy zespół wymaga kategorii B+E.",
            "Motorower i czterokołowiec lekki (kategoria AM) oraz czterokołowiec (B1).",
            "Ciągnik rolniczy, ale tylko w Polsce.",
            "Po co najmniej 3 latach z kategorią B: motocykl do 125 cm³ i 11 kW, też tylko w Polsce.",
          ],
        },
        {
          kind: "rule",
          title: "Liczba osób z dowodu rejestracyjnego",
          text: "Ile osób możesz przewieźć, mówi dowód rejestracyjny, a nie prawo jazdy. Gdy przewozisz o więcej niż 2 osoby za dużo, policjant zatrzymuje prawo jazdy.",
          law: [ukp6, art("63", "1"), art135],
        },
      ],
    },
    {
      id: "okres-probny",
      title: "Prawo jazdy od 17 lat i okres próbny",
      blocks: [
        {
          kind: "rule",
          title: "Prawo jazdy przed 18. urodzinami",
          text: "Kategorię B możesz zdobyć od 17 lat. Do 18. urodzin prawo jazdy jest ważne tylko w Polsce. Przez pierwsze 6 miesięcy, najdłużej do 18. urodzin, jeździsz z pasażerem obok, który ma co najmniej 25 lat, prawo jazdy kategorii B od co najmniej 5 lat, nie miał zakazu prowadzenia w ostatnich 5 latach i jest trzeźwy. Instruktor i egzaminator mogą być takim pasażerem, nawet jeśli nie spełniają warunku wieku i stażu. Jazda bez takiego pasażera to jazda bez uprawnień, bo prawo jazdy w tym czasie uprawnia tylko do jazdy z nim.",
          law: [ukp8a],
        },
        {
          kind: "rule",
          title: "Okres próbny",
          text: "Okres próbny trwa 2 lata od zdobycia pierwszego prawa jazdy kategorii B, a jeśli zdobyłeś je przed 18. urodzinami, 3 lata, ale najdłużej do 20. urodzin. W tym czasie obowiązuje 0,0 promila alkoholu. Kierowca poniżej 18 lat nie przewozi osób poniżej 18 lat bez pasażera, który spełnia warunki opiekuna, i nie pracuje jako kurier ani taksówkarz.",
          law: [ukp91],
        },
        {
          kind: "list",
          items: [
            "Ponad 12 punktów karnych w okresie próbnym: w ciągu 12 miesięcy musisz przejść praktyczne szkolenie w ośrodku doskonalenia techniki jazdy (płyta poślizgowa). Bez niego starosta zatrzymuje prawo jazdy.",
            "2 wykroczenia przeciwko bezpieczeństwu ruchu (np. prędkość, pierwszeństwo, czerwone światło) przedłużają okres próbny o 2 lata.",
            "3 takie wykroczenia, przestępstwo przeciwko bezpieczeństwu w komunikacji, jazda z alkoholem powyżej 0,0 promila albo złamanie zakazów dla kierowcy poniżej 18 lat (przewóz osób poniżej 18 lat bez opiekuna, praca kuriera lub taksówkarza) kończą się cofnięciem uprawnień.",
            "Nie ma obowiązkowego zielonego listka ani niższych limitów prędkości dla nowych kierowców.",
          ],
        },
      ],
    },
    {
      id: "dokumenty",
      title: "Dokumenty przy kontroli",
      blocks: [
        {
          kind: "rule",
          title: "Czego nie musisz wozić",
          text: "Polskiego prawa jazdy, dowodu rejestracyjnego auta zarejestrowanego w Polsce ani potwierdzenia OC nie musisz mieć przy sobie: policja sprawdza je w bazach. Prawo jazdy po upływie terminu ważności nie uprawnia do jazdy, nawet przez jeden dzień.",
          law: [art("38", "1")],
        },
        {
          kind: "list",
          items: [
            "Musisz mieć zagraniczne prawo jazdy, jeśli nie masz polskiego.",
            "Musisz mieć pokwitowanie zatrzymania prawa jazdy albo dowodu rejestracyjnego, dopóki uprawnia ono do jazdy.",
            "Przy aucie zarejestrowanym za granicą musisz mieć jego dokument rejestracyjny i potwierdzenie ubezpieczenia OC.",
            "Podczas kontroli zostajesz w aucie z rękami na kierownicy i wysiadasz tylko na polecenie policjanta.",
          ],
        },
      ],
    },
    {
      id: "wlasciciel",
      title: "Obowiązki właściciela",
      blocks: [
        {
          kind: "rule",
          title: "Badanie techniczne",
          text: "Okresowe badanie techniczne robisz przed upływem terminu wpisanego w dowodzie rejestracyjnym, w stacji kontroli pojazdów. Nowe auto bada się pierwszy raz przed upływem 3 lat od rejestracji, drugi przed upływem 5 lat, a potem co roku. Auto z instalacją gazową, taksówka i auto do nauki jazdy badają się co roku od początku. Policjant może skierować auto na dodatkowe badanie.",
          law: [art81],
        },
        {
          kind: "rule",
          title: "Ubezpieczenie OC",
          text: "Ubezpieczenie odpowiedzialności cywilnej jest obowiązkowe dla każdego zarejestrowanego auta, także stojącego w garażu. Autocasco i NNW są dobrowolne. Uczestnik wypadku na żądanie innego uczestnika podaje swoje dane, dane właściciela i ubezpieczyciela OC.",
          law: [insurance, art("44", "1", " pkt 4")],
        },
      ],
    },
    {
      id: "utrata",
      title: "Zatrzymanie prawa jazdy i punkty karne",
      blocks: [
        {
          kind: "rule",
          title: "Trzy miesiące bez prawa jazdy",
          text: "Za pięć zachowań policjant zatrzymuje prawo jazdy na miejscu, a starosta zatrzymuje je na 3 miesiące. Policjant wydaje pokwitowanie, które pozwala jechać jeszcze 24 godziny. Jazda mimo zatrzymania to cofnięcie uprawnień na 5 lat.",
          law: [art135, ukp102, ukp103],
        },
        {
          kind: "list",
          items: [
            "Przekroczenie prędkości o ponad 50 km/h w obszarze zabudowanym albo na jednojezdniowej drodze dwukierunkowej poza nim.",
            "Przewożenie autem osobowym o więcej niż 2 osoby ponad liczbę miejsc z dowodu rejestracyjnego.",
            "Celowy poślizg kół (drift) albo celowe oderwanie choćby jednego koła od nawierzchni.",
            "Objeżdżanie opuszczonych zapór lub półzapór, wjazd na przejazd kolejowy, gdy zapory opadają albo jeszcze się nie podniosły, i wjazd przy czerwonym lub czerwonym migającym sygnale.",
            "Wjazd na przejazd kolejowy, gdy za nim nie ma miejsca, żeby zjechać z torów.",
          ],
        },
        {
          kind: "text",
          text: "Dwa ostatnie punkty, czyli przejazd kolejowy, obowiązują od 21 listopada 2026 r. Za prędkość i za nadmiar pasażerów prawa jazdy nie zatrzymuje się, gdy kierowca ratował w ten sposób kogoś przed bezpośrednim niebezpieczeństwem, którego nie dało się uniknąć inaczej.",
        },
        {
          kind: "rule",
          title: "Punkty karne",
          text: "Za wykroczenia dostajesz punkty karne, które znikają rok po zapłaceniu mandatu. Po przekroczeniu 24 punktów musisz przejść badanie psychologiczne i kurs reedukacyjny, a ponowne przekroczenie 24 punktów w ciągu 5 lat kończy się cofnięciem uprawnień. W pierwszym roku od zdobycia prawa jazdy cofnięciem uprawnień kończy się już przekroczenie 20 punktów.",
          law: [ukp98, ukp103],
        },
        {
          kind: "text",
          text: "Dokładna liczba punktów za poszczególne wykroczenia nie pojawia się na egzaminie, ale warto wiedzieć, że się sumują.",
        },
      ],
    },
  ],
  examples: [
    {
      question: 6391,
      watch: "Ile miejsc ma auto na kategorię B?",
      commentary:
        "Kategoria B to auto dla najwyżej 9 osób razem z kierowcą. 10 osób to już autobus, czyli kategoria D.",
      law: [ukp6],
    },
    {
      question: 6401,
      watch: "Ile wynosi łączna masa zespołu?",
      commentary:
        "Z kategorią B prowadzisz auto do 3,5 t z przyczepą lekką do 750 kg albo zespół do 3,5 t. Kod 96 pozwala na zespół do 4250 kg, więc zespół o łącznej masie 4,5 t wymaga kategorii B+E.",
      law: [ukp6],
    },
    {
      question: 6414,
      watch: "Czy prawo jazdy jest ważne?",
      commentary:
        "Po upływie terminu ważności prawo jazdy nie uprawnia do kierowania. Nie ma żadnego okresu przejściowego, więc wymieniasz je wcześniej.",
      law: [ukp102],
    },
    {
      question: 6413,
      watch: "Gdzie sprawdzisz termin badania?",
      commentary:
        "Termin następnego badania jest wpisany w dowodzie rejestracyjnym. Odstęp między badaniami zależy od wieku auta, więc nie jest zawsze taki sam.",
      law: [art81],
    },
  ],
  traps: [
    "Polskiego prawa jazdy i dowodu rejestracyjnego nie musisz wozić, ale pokwitowanie ich zatrzymania tak.",
    "Pokwitowanie po przekroczeniu prędkości o ponad 50 km/h, driftowaniu albo wjeździe na przejazd przy opuszczonych zaporach ważne jest 24 godziny.",
    "Prawo jazdy traci się za ponad 50 km/h nie tylko w mieście, ale też na zwykłej drodze dwukierunkowej poza nim. Na autostradzie i drodze dwujezdniowej ta zasada nie działa.",
    "W okresie próbnym nawet 0,1 promila to złamanie zakazu i cofnięcie uprawnień.",
    "Kategoria B pozwala na ciągnik rolniczy i motocykl 125 cm³ tylko w Polsce.",
    "Zmiana właściciela nie wymaga dodatkowego badania technicznego.",
  ],
  quiz: [10093, 10108, 10090, 6419, 6416, 10892, 10887, 10822, 10930, 14064],
  summary: [
    "Kategoria B: do 3,5 t i 9 osób, przyczepa lekka albo zespół do 3,5 t.",
    "Wozisz tylko dokumenty, których policja nie sprawdzi w bazie.",
    "Właściciel dba o badanie techniczne i OC.",
    "Okres próbny: 2 lata (3 lata dla 17-latków), 0,0 promila, ponad 12 punktów to szkolenie na płycie poślizgowej.",
    "3 miesiące bez prawa jazdy: ponad 50 km/h w obszarze zabudowanym albo na drodze jednojezdniowej dwukierunkowej, o 3 i więcej osoby za dużo, drift, przejazd przy zaporach lub czerwonym sygnale i wjazd na przejazd bez miejsca za nim.",
    "Ponad 24 punkty: badanie psychologiczne i kurs reedukacyjny. Jazda mimo zatrzymania: 5 lat bez uprawnień.",
  ],
  practice: "dokumenty",
};
