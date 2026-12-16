import { reg, sign, type Lesson } from "@/lib/learn/lesson-types";

/** Lesson: information, direction and supplementary signs (groups D, E, F and plates T). */
export const signsInformation: Lesson = {
  slug: "znaki-informacyjne",
  title: "Znaki informacyjne, kierunku i tabliczki",
  lead: "Które niebieskie znaki zmieniają zasady jazdy, a które tylko informują, jak czytać znaki kierunku i pasów ruchu oraz co mówią tabliczki pod znakami.",
  minutes: 12,
  goals: [
    "odróżnisz znak informacyjny, który zmienia zasady, od zwykłej informacji",
    "wiesz, co wolno na drodze jednokierunkowej i drodze bez przejazdu",
    "odczytasz znaki kierunków na pasach ruchu",
    "wiesz, co znaczą tabliczki z odległością i długością odcinka",
  ],
  parts: [
    {
      id: "informacyjne",
      title: "Znaki informacyjne",
      blocks: [
        {
          kind: "signs",
          codes: ["D-3", "D-4a", "D-5", "D-14"],
          text: "D-3 to droga jednokierunkowa: nie zawracasz na niej i nie wjeżdżasz od drugiej strony, ale skręcać na skrzyżowaniu możesz. D-4a to droga bez przejazdu, na której zawracać wolno. D-5 daje Ci pierwszeństwo na zwężonym odcinku. D-14 mówi, który pas się kończy.",
        },
        {
          kind: "signs",
          codes: ["D-2", "D-48", "D-15", "D-37"],
          text: "D-2 kończy drogę z pierwszeństwem. D-48 „zmiana pierwszeństwa” tylko uprzedza, że zasady na skrzyżowaniu niedawno się zmieniły. O tym, kto ma pierwszeństwo, decydują znaki przy skrzyżowaniu. D-15 to przystanek autobusowy, D-37 tunel.",
        },
        {
          kind: "rule",
          title: "Strefy i drogi szybkiego ruchu",
          text: "Znaki D-40 i D-41 to początek i koniec strefy zamieszkania, D-42 i D-43 obszaru zabudowanego, D-7 i D-9 drogi ekspresowej i autostrady. Szczegóły są w lekcjach o prędkości i autostradach. Zielona tablica z nazwą miejscowości oznacza tylko wjazd do miejscowości, a przekreślona wyjazd z niej.",
          law: [reg("§ 44–46, § 58, § 66")],
        },
      ],
    },
    {
      id: "kierunki",
      title: "Znaki kierunku i pasy ruchu",
      blocks: [
        {
          kind: "signs",
          codes: ["F-10", "E-17a", "E-18a"],
          text: "F-10 pokazuje, w którą stronę wolno jechać z każdego pasa przed skrzyżowaniem. Jeśli chcesz skręcić, a Twój pas prowadzi gdzie indziej, zmieniasz pas zawczasu. Na autostradzie tablice z ukośnymi kreskami odliczają odległość do zjazdu.",
        },
        {
          kind: "rule",
          title: "Kolory drogowskazów",
          text: "Niebieskie drogowskazy prowadzą po autostradzie lub do niej, zielone po innych drogach.",
          law: [reg("§ 67a")],
        },
      ],
    },
    {
      id: "tabliczki",
      title: "Tabliczki pod znakami",
      blocks: [
        {
          kind: "list",
          items: [
            "Pod znakiem ostrzegawczym liczba metrów to odległość do niebezpiecznego miejsca, a strzałka w górę z długością to odcinek, na którym niebezpieczeństwo trwa.",
            "Pod znakiem zakazu strzałka w górę z długością to odcinek, na którym zakaz obowiązuje, a sama odległość mówi, że zakaz zacznie obowiązywać dopiero dalej.",
            "Napis „Koniec” zamyka odcinek niebezpieczny.",
            "Tabliczka z dniami lub godzinami ogranicza czas obowiązywania znaku.",
            "Tabliczka z grubą linią pokazuje przebieg drogi z pierwszeństwem, a z holownikiem, że pojazd może zostać usunięty na koszt właściciela.",
          ],
        },
      ],
    },
  ],
  examples: [
    {
      question: 6026,
      watch: "Jaki kształt ma znak i co jest na nim narysowane?",
      commentary:
        "To prostokątny niebieski znak D-3 „droga jednokierunkowa”. Mówi, że ruch odbywa się tu w jednym kierunku. To nie jest znak nakazu, więc na skrzyżowaniu możesz skręcić.",
      law: [sign("D-3", "droga jednokierunkowa"), reg("§ 44")],
    },
    {
      question: 8464,
      watch: "Która strzałka na znaku jest większa?",
      commentary:
        "Znak D-5 daje pierwszeństwo Tobie. Kierujący z przeciwka ma przed sobą znak B-31 i to on czeka.",
      law: [
        sign("D-5", "pierwszeństwo na zwężonym odcinku jezdni"),
        reg("§ 46"),
      ],
    },
    {
      question: 2842,
      watch: "Co jest napisane na tabliczce pod znakiem?",
      commentary:
        "Tabliczka z odległością pod znakiem zakazu mówi, że zakaz zacznie obowiązywać dopiero w tej odległości, tu za 100 m, a nie od miejsca, w którym stoi znak.",
      law: [reg("§ 15 ust. 5")],
    },
    {
      question: 13572,
      watch: "Jakie znaki stoją na samym skrzyżowaniu?",
      commentary:
        "D-48 tylko uprzedza, że zasady pierwszeństwa zmieniły się niedawno albo zaraz się zmienią. O tym, kto ma pierwszeństwo, decydują znaki ustawione przy skrzyżowaniu.",
      law: [sign("D-48", "zmiana pierwszeństwa"), reg("§ 59")],
    },
  ],
  traps: [
    "D-3 nie jest nakazem jazdy prosto. Na skrzyżowaniu możesz skręcić.",
    "Na drodze bez przejazdu zawracać wolno, na jednokierunkowej nie.",
    "Tablica z nazwą miejscowości nie oznacza obszaru zabudowanego.",
    "D-48 niczego nie rozstrzyga, tylko uprzedza o zmianie.",
  ],
  quiz: [352, 3414, 6034, 6180, 6036, 10509, 13237, 994, 1092, 3439],
  summary: [
    "Niektóre znaki informacyjne zmieniają zasady: D-3, D-5, strefy, autostrada.",
    "F-10 pokazuje kierunki z każdego pasa.",
    "Tabliczki dopowiadają odległość, długość odcinka i czas obowiązywania.",
  ],
  practice: "znaki",
};
