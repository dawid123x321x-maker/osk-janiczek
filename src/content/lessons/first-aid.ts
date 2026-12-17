import { art, type Lesson, type LawRef } from "@/lib/learn/lesson-types";

const firstAid: LawRef = { label: "Zasady pierwszej pomocy" };
const penalCode: LawRef = { label: "Art. 162 § 1 Kodeksu karnego" };

/** Lesson: first aid at the scene of a road accident. */
export const firstAidLesson: Lesson = {
  slug: "pierwsza-pomoc",
  title: "Pierwsza pomoc na miejscu wypadku",
  lead: "Kolejność działań na miejscu wypadku: bezpieczeństwo, wezwanie pomocy, ocena oddechu, resuscytacja, pozycja boczna ustalona, krwotoki, złamania i oparzenia.",
  minutes: 14,
  goals: [
    "wiesz, że pomocy musisz udzielić także bez wykształcenia medycznego",
    "wezwiesz pomoc i podasz dyspozytorowi właściwe informacje",
    "ocenisz oddech i rozpoczniesz resuscytację",
    "zatamujesz krwotok, unieruchomisz złamanie i schłodzisz oparzenie",
  ],
  parts: [
    {
      id: "obowiazek",
      title: "Obowiązek pomocy",
      blocks: [
        {
          kind: "rule",
          title: "Pomagasz zawsze, jeśli możesz bez narażania siebie",
          text: "Każdy, kto widzi człowieka w niebezpieczeństwie utraty życia lub ciężkiego uszczerbku na zdrowiu, musi udzielić mu pomocy, jeśli może to zrobić bez narażania siebie. Nie trzeba być lekarzem: wystarczy zabezpieczyć miejsce, wezwać pomoc i zrobić to, co umiesz. Za nieudzielenie pomocy grozi odpowiedzialność karna, a uczestnik wypadku ma ten obowiązek także z Prawa o ruchu drogowym.",
          law: [penalCode, art("44", "2")],
        },
        {
          kind: "list",
          items: [
            "Najpierw własne bezpieczeństwo: światła awaryjne, kamizelka, trójkąt, wyłączony zapłon w rozbitym aucie.",
            "Szukasz wszystkich poszkodowanych, także w bagażniku i poza autem.",
            "Wzywasz pomoc pod 112 albo 999. Podajesz miejsce (droga, kilometr, miejscowość, kierunek), co się stało, ilu jest rannych i w jakim stanie, swoje dane. Nie rozłączasz się pierwszy.",
            "Rannego nie wieziesz sam do szpitala, czekasz na zespół ratownictwa.",
          ],
        },
      ],
    },
    {
      id: "oddech",
      title: "Przytomność, oddech, resuscytacja",
      blocks: [
        {
          kind: "list",
          items: [
            "Sprawdzasz przytomność: głośno mówisz i delikatnie potrząsasz za ramiona.",
            "Udrażniasz drogi oddechowe: dłoń na czole, odchylasz głowę, unosisz żuchwę.",
            "Przez nie dłużej niż 10 sekund patrzysz, słuchasz i czujesz, czy poszkodowany oddycha.",
            "Gdy nie oddycha: dzwonisz po pomoc, a potem zaczynasz resuscytację: 30 uciśnięć na środek klatki piersiowej na głębokość 5–6 cm i 2 oddechy ratownicze, w tempie 100–120 uciśnięć na minutę.",
            "Resuscytację prowadzisz bez przerw do przyjazdu ratowników, do powrotu oddechu albo do wyczerpania sił. Jeśli jest AED, włączasz go i wykonujesz polecenia.",
            "Nieprzytomnego, który oddycha, układasz w pozycji bocznej ustalonej, żeby język i wymiociny nie zatkały dróg oddechowych, i co chwilę sprawdzasz oddech.",
          ],
        },
        {
          kind: "rule",
          title: "Oddech ważniejszy niż kręgosłup",
          text: "Przy podejrzeniu urazu kręgosłupa nie ruszasz poszkodowanego i ręcznie stabilizujesz jego głowę do przejęcia przez ratowników. Wyjątek: gdy grozi mu pożar, uduszenie (twarz w wodzie) albo trzeba prowadzić resuscytację, przemieszczasz go mimo ryzyka.",
          law: [firstAid],
        },
      ],
    },
    {
      id: "urazy",
      title: "Krwotoki, złamania, oparzenia",
      blocks: [
        {
          kind: "list",
          items: [
            "Silne krwawienie tamujesz opatrunkiem uciskowym z gazy lub bandaża. Bez jałowego opatrunku używasz czystej odzieży.",
            "Złamanie unieruchamiasz razem z dwoma sąsiednimi stawami. Przy złamaniu otwartym najpierw zakrywasz ranę, kości nie nastawiasz.",
            "Oparzenie schładzasz czystą, chłodną wodą przez około 20 minut.",
            "Płonącą osobę przewracasz na ziemię i dusisz ogień kocem lub odzieżą.",
            "Koc termoizolacyjny kładziesz srebrną stroną do ciała, gdy chcesz chronić przed wychłodzeniem.",
          ],
        },
      ],
    },
  ],
  examples: [
    {
      question: 2445,
      watch: "Co dzieje się z samochodem?",
      commentary:
        "Z auta wydobywa się dym, więc grozi pożar. Najpierw oceniasz, czy możesz bezpiecznie podejść, a potem szybko wyciągasz poszkodowanego.",
      law: [firstAid, penalCode],
    },
    {
      question: 2476,
      watch: "Gdzie jest twarz poszkodowanego?",
      commentary:
        "Twarz jest w wodzie, więc poszkodowany może się udusić. Ratowanie oddychania jest ważniejsze niż ryzyko urazu kręgosłupa: odwracasz go.",
      law: [firstAid],
    },
    {
      question: 2430,
      watch: "Kto jedzie na miejsce zdarzenia?",
      commentary:
        "Ratownicy są w drodze. Przewożenie rannego prywatnym autem może pogorszyć jego stan, więc czekasz z nim na zespół ratownictwa.",
      law: [firstAid],
    },
    {
      question: 2438,
      watch: "Czy możesz pomóc bez narażania siebie?",
      commentary:
        "Ludzie w płonącym aucie są w niebezpieczeństwie utraty życia. Jeśli to możliwe, pomagasz im i wzywasz straż pożarną.",
      law: [penalCode],
    },
  ],
  traps: [
    "Najpierw wezwanie pomocy, potem resuscytacja.",
    "Resuscytacji nie przerywasz po 15 minutach, tylko prowadzisz do przyjazdu ratowników.",
    "Nieprzytomny, ale oddychający: pozycja boczna ustalona, nie na plecach.",
    "Rannego nie wieziesz sam do szpitala.",
  ],
  quiz: [2165, 2183, 7648, 7645, 6466, 6467, 2161, 2164, 7647, 7649],
  summary: [
    "Bezpieczeństwo, wezwanie pomocy, ocena oddechu.",
    "Brak oddechu: 30 uciśnięć i 2 oddechy do przyjazdu ratowników.",
    "Oddycha i jest nieprzytomny: pozycja boczna ustalona.",
    "Krwotok: opatrunek uciskowy. Oparzenie: chłodna woda.",
  ],
  practice: "pierwsza-pomoc",
};
