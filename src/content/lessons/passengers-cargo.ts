import { art, type LawRef, type Lesson } from "@/lib/learn/lesson-types";

const ukp: LawRef = { label: "Art. 6 ustawy o kierujących pojazdami" };

/** Lesson: seat belts, child seats, passengers, cargo, trailers and towing (art. 31, 39, 61, 63 PoRD). */
export const passengersCargo: Lesson = {
  slug: "przewoz-osob-ladunku-holowanie",
  title: "Pasy, foteliki, ładunek, przyczepa i holowanie",
  lead: "Kto musi zapinać pasy, jak wozić dzieci, ile osób zmieścisz w aucie, jak zabezpieczyć i oznaczyć ładunek, jaką przyczepę pociągniesz z kategorią B i jak holować.",
  minutes: 15,
  goals: [
    "wiesz, kto musi zapinać pasy i kto jest zwolniony",
    "przewieziesz dziecko zgodnie z przepisami",
    "zabezpieczysz i oznaczysz ładunek",
    "znasz zasady jazdy z przyczepą i holowania",
  ],
  parts: [
    {
      id: "pasy",
      title: "Pasy i zagłówki",
      blocks: [
        {
          kind: "rule",
          title: "Wszyscy w pasach",
          text: "Kierujący i każdy pasażer, z przodu i z tyłu, zapinają pasy podczas jazdy, na każdej drodze. Zwolnieni są m.in.: kobieta w widocznej ciąży, osoba z zaświadczeniem lekarskim, instruktor i egzaminator podczas szkolenia lub egzaminu, taksówkarz wiozący pasażera.",
          law: [art("39", "1"), art("39", "2")],
        },
        {
          kind: "rule",
          title: "Zagłówek",
          text: "Zagłówek chroni kręgosłup szyjny. Jego górna krawędź powinna być na wysokości czubka głowy, a sam zagłówek blisko tyłu głowy. Uszkodzony pas (przetarty, nadcięty) trzeba wymienić.",
          law: [],
        },
      ],
    },
    {
      id: "dzieci",
      title: "Dzieci i pasażerowie",
      blocks: [
        {
          kind: "rule",
          title: "Fotelik do 150 cm",
          text: "Dziecko mające mniej niż 150 cm wzrostu jedzie w foteliku lub innym urządzeniu przytrzymującym, dobranym do jego masy i wzrostu i zamontowanym zgodnie z zaleceniami producenta. Nigdy na kolanach dorosłego. Z tyłu dziecko mające co najmniej 135 cm może jechać w samych pasach, gdy fotelika nie da się dopasować.",
          law: [art("39", "3"), art("39", "3a"), art("39", "3b")],
        },
        {
          kind: "rule",
          title: "Tyłem do kierunku jazdy",
          text: "Fotelika ustawionego tyłem do kierunku jazdy nie wolno montować z przodu, jeśli poduszka powietrzna pasażera jest włączona.",
          law: [art("45", "2", " pkt 4")],
        },
        {
          kind: "rule",
          title: "Ile osób",
          text: "Przewozisz najwyżej tyle osób, ile miejsc wpisano w dowodzie rejestracyjnym, wliczając siebie. W przyczepie ciągniętej przez samochód nie wolno wozić ludzi.",
          law: [art("63", "1"), art("63", "3")],
        },
      ],
    },
    {
      id: "ladunek",
      title: "Ładunek",
      blocks: [
        {
          kind: "rule",
          title: "Jak umieścić",
          text: "Ładunek nie może przekraczać dopuszczalnej masy, naruszać stateczności auta, utrudniać kierowania, ograniczać widoczności ani zasłaniać świateł i tablicy rejestracyjnej. Zabezpieczasz go przed przesuwaniem, a pasy i liny tak, żeby nie zwisały. Ładunek sypki tylko w szczelnej, zakrytej skrzyni.",
          law: [
            art("61", "1"),
            art("61", "2"),
            art("61", "3"),
            art("61", "4"),
            art("61", "5"),
          ],
        },
        {
          kind: "rule",
          title: "Ładunek wystający",
          text: "Z tyłu może wystawać najwyżej 2 m, z przodu najwyżej 0,5 m od przodu auta i nie dalej niż 1,5 m od siedzenia kierowcy. Ładunek wystający z przodu lub z boku oznaczasz zawsze, a wystający z tyłu, gdy wystaje dalej niż 0,5 m. Przy samochodzie osobowym i jego przyczepie wystarczy czerwona chorągiewka co najmniej 50 × 50 cm na końcu ładunku. Rowery wozisz np. na dachu albo w uchwycie, który nie zasłania świateł i tablicy.",
          law: [art("61", "6"), art("61", "8"), art("61", "9")],
        },
      ],
    },
    {
      id: "przyczepa",
      title: "Przyczepa i holowanie",
      blocks: [
        {
          kind: "rule",
          title: "Przyczepa z kategorią B",
          text: "Z kategorią B pociągniesz przyczepę lekką (do 750 kg dopuszczalnej masy całkowitej) albo cięższą, jeśli cały zespół ma najwyżej 3,5 t. Rzeczywista masa przyczepy nie może przekraczać rzeczywistej masy auta. Zespół jedzie najwyżej 80 km/h na autostradzie, drodze ekspresowej i drodze dwujezdniowej z co najmniej dwoma pasami w każdym kierunku, 70 km/h na innych drogach poza obszarem zabudowanym i 50 km/h w obszarze zabudowanym.",
          law: [ukp, art("20", "3")],
        },
        {
          kind: "rule",
          title: "Holowanie",
          text: "Holujący jedzie najwyżej 30 km/h w obszarze zabudowanym i 60 km/h poza nim, z włączonymi światłami mijania. W holowanym siedzi kierowca z uprawnieniami, a z tyłu po lewej jest trójkąt ostrzegawczy. Odległość między autami: do 3 m na sztywnym holu, 4–6 m na lince. Na lince holowane auto musi mieć sprawne dwa układy hamulcowe. Auta z niesprawnym układem kierowniczym albo hamulcami nie holujesz, chyba że w sposób, który wyklucza kierowanie nim i hamowanie. Samochodem osobowym nie holujesz na autostradzie.",
          law: [art("31", "1"), art("31", "2")],
        },
      ],
    },
    {
      id: "schematy",
      title: "Schematy sytuacji",
      blocks: [
        {
          kind: "diagram",
          title: "Holowanie na lince",
          diagram: {
            layout: "road",
            lanes: ["down", "up"],
            vehicles: [
              { at: { lane: 1, y: 110 }, move: "straight" },
              { at: { lane: 1, y: 200 }, you: true },
            ],
            dims: [{ y0: 128, y1: 182, text: "4–6 m", side: "right" }],
          },
          text: "Holujesz zepsute auto na lince. Odstęp między autami ma 4–6 m, linka jest oznaczona chorągiewkami, a holowane auto ma z tyłu po lewej trójkąt ostrzegawczy. Holujący jedzie na światłach mijania.",
        },
      ],
    },
  ],
  examples: [
    {
      question: 3722,
      watch: "Na jakiej wysokości jest górna krawędź zagłówka?",
      commentary:
        "Prawidłowo ustawiony zagłówek ma górną krawędź na wysokości czubka głowy i jest blisko jej tyłu. Ustawiony za nisko przy uderzeniu w tył auta nie chroni kręgosłupa szyjnego.",
      law: [],
    },
    {
      question: 6397,
      watch: "Ile ma dziecko wzrostu?",
      commentary:
        "Przedszkolak ma mniej niż 150 cm wzrostu, więc jedzie w foteliku lub innym urządzeniu przytrzymującym. Na kolanach dorosłego nie wolno go wozić, nawet z tyłu i w pasach.",
      law: [art("39", "3")],
    },
    {
      question: 6386,
      watch: "Gdzie sprawdzisz liczbę miejsc?",
      commentary:
        "Przewozisz tyle osób, ile miejsc wpisano w dowodzie rejestracyjnym, razem z sobą. Nie ma dodatkowego miejsca dla małego dziecka.",
      law: [art("63", "1")],
    },
    {
      question: 10085,
      watch: "Czy ładunek na przyczepie jest przymocowany?",
      commentary:
        "Ładunek musi być zabezpieczony przed przesuwaniem się bez względu na prędkość. Jazda 30 km/h nie zwalnia z mocowania.",
      law: [art("61", "3")],
    },
  ],
  traps: [
    "Pasażer z tyłu też zapina pasy.",
    "Na kolanach nie wolno wozić żadnego dziecka.",
    "Fotelik tyłem do kierunku jazdy z przodu tylko przy wyłączonej poduszce.",
    "Ładunek wystający z tyłu auta osobowego oznaczasz czerwoną chorągiewką.",
    "Na autostradzie samochodem osobowym nie holujesz.",
  ],
  quiz: [4483, 6388, 6389, 7441, 10840, 10806, 6402, 7451, 7454, 7512],
  summary: [
    "Pasy zapinają wszyscy, z nielicznymi wyjątkami.",
    "Dziecko do 150 cm w foteliku dobranym do masy i wzrostu.",
    "Tyle osób, ile miejsc w dowodzie rejestracyjnym.",
    "Ładunek zabezpieczony, niezasłaniający świateł i tablic, wystający oznaczony.",
    "Holowanie: 30 lub 60 km/h, mijania, trójkąt na holowanym, nie na autostradzie.",
  ],
  practice: "pojazd",
};
