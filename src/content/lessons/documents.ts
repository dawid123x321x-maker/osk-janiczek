import { art, type Lesson, type LawRef } from "@/lib/learn/lesson-types";

const ukp6: LawRef = { label: "Art. 6 ustawy o kierujących pojazdami" };
const ukp102: LawRef = { label: "Art. 102 ustawy o kierujących pojazdami" };
const art81: LawRef = { label: "Art. 81 Prawa o ruchu drogowym" };
const art135: LawRef = { label: "Art. 135 Prawa o ruchu drogowym" };
const insurance: LawRef = { label: "Ustawa o ubezpieczeniach obowiązkowych" };

/** Lesson: category B entitlements, documents, owner's duties and licence retention. */
export const documentsLesson: Lesson = {
  slug: "dokumenty-uprawnienia",
  title: "Uprawnienia, dokumenty i obowiązki właściciela",
  lead: "Czym możesz jeździć z kategorią B, jakie dokumenty musisz mieć przy sobie, kiedy robisz badanie techniczne i za co policjant zatrzyma prawo jazdy.",
  minutes: 11,
  goals: [
    "wiesz, jakie pojazdy i zespoły obejmuje kategoria B",
    "wiesz, których dokumentów nie musisz wozić, a które musisz",
    "znasz obowiązki właściciela auta",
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
          text: "Okresowe badanie techniczne robisz przed upływem terminu wpisanego w dowodzie rejestracyjnym, w stacji kontroli pojazdów. Nowe auto bada się pierwszy raz przed upływem 3 lat od rejestracji, drugi przed upływem 5 lat, a potem co roku. Policjant może skierować auto na dodatkowe badanie.",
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
          title: "Ponad 50 km/h w obszarze zabudowanym",
          text: "Policjant zatrzymuje prawo jazdy za pokwitowaniem, które pozwala jechać jeszcze 24 godziny. Starosta zatrzymuje je na 3 miesiące. Jazda mimo zatrzymania wydłuża ten okres do 6 miesięcy, a kolejna kończy się cofnięciem uprawnień. Prawa jazdy nie zatrzymuje się, gdy przekroczenie było ratowaniem życia.",
          law: [art135, ukp102],
        },
        {
          kind: "list",
          items: [
            "Za wykroczenia dostajesz punkty karne. Po przekroczeniu 24 punktów starosta kieruje Cię na ponowny egzamin.",
            "Przez pierwsze 2 lata jesteś w okresie próbnym. Wykroczenia w tym czasie kończą się kursem reedukacyjnym, a kolejne cofnięciem uprawnień.",
          ],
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
        "Z kategorią B prowadzisz auto do 3,5 t z przyczepą lekką do 750 kg. Zespół osobówki z przyczepą o łącznej masie 4,5 t wymaga kodu 96 albo kategorii B+E.",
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
    "Pokwitowanie po przekroczeniu prędkości o ponad 50 km/h ważne jest 24 godziny.",
    "Kategoria B pozwala na ciągnik rolniczy i motocykl 125 cm³ tylko w Polsce.",
    "Zmiana właściciela nie wymaga dodatkowego badania technicznego.",
  ],
  quiz: [10093, 10108, 10090, 6419, 6416, 10892, 10887, 10822, 10930, 14064],
  summary: [
    "Kategoria B: do 3,5 t i 9 osób, przyczepa lekka albo zespół do 3,5 t.",
    "Wozisz tylko dokumenty, których policja nie sprawdzi w bazie.",
    "Właściciel dba o badanie techniczne i OC.",
    "Ponad 50 km/h w terenie zabudowanym to 3 miesiące bez prawa jazdy.",
  ],
  practice: "dokumenty",
};
