import { art, type Lesson, type LawRef } from "@/lib/learn/lesson-types";

const tech: LawRef = {
  label: "Rozporządzenie w sprawie warunków technicznych pojazdów",
};
const build: LawRef = {
  label: "Budowa i obsługa pojazdu, bez przepisu wprost",
};

/** Lesson: technical condition, mandatory equipment, warning lights and basic checks. */
export const vehicleCondition: Lesson = {
  slug: "stan-techniczny-auta",
  title: "Stan techniczny auta, wyposażenie i kontrolki",
  lead: "Co musi być w aucie, co sprawdzasz przed jazdą, które kontrolki każą od razu się zatrzymać i po czym poznasz usterkę opon, hamulców i układu kierowniczego.",
  minutes: 11,
  goals: [
    "wiesz, jakie wyposażenie jest obowiązkowe",
    "sprawdzisz opony, olej, światła i wycieraczki",
    "rozpoznasz kontrolki, przy których trzeba się zatrzymać",
    "rozpoznasz objawy usterek, z którymi nie wolno jechać",
  ],
  parts: [
    {
      id: "wyposazenie",
      title: "Wyposażenie i sprawność",
      blocks: [
        {
          kind: "rule",
          title: "Obowiązkowe: gaśnica i trójkąt",
          text: "Każdy samochód osobowy musi mieć gaśnicę i ostrzegawczy trójkąt odblaskowy. Gaśnicę mocujesz tak, żeby nie latała po aucie i była łatwo dostępna. Apteczka, kamizelka i koło zapasowe nie są obowiązkowe w Polsce, ale warto je mieć.",
          law: [tech],
        },
        {
          kind: "rule",
          title: "Auto musi być sprawne",
          text: "Pojazd ma być tak utrzymany, żeby nie zagrażał nikomu i dawał Ci dobre pole widzenia. Bez działających świateł stop, z zużytymi hamulcami czy uszkodzonymi amortyzatorami nie wolno jechać. Niedziałająca klimatyzacja czy czujniki parkowania nie przeszkadzają.",
          law: [art("66", "1")],
        },
      ],
    },
    {
      id: "przeglad",
      title: "Co sprawdzasz sam",
      blocks: [
        {
          kind: "list",
          items: [
            "Opony: bieżnik co najmniej 1,6 mm. Ciśnienie sprawdzasz na zimnych oponach, tuż przed wyjazdem. Odkształcenie na boku opony oznacza wymianę.",
            "Olej: poziom sprawdzasz przed uruchomieniem zimnego silnika, na płaskim terenie.",
            "Światła i kierunkowskazy: szybko migający kierunkowskaz to zwykle przepalona żarówka.",
            "Wycieraczki: zużyte pióra smużą i pogarszają widoczność w deszczu.",
            "Koło dojazdowe służy tylko do krótkiej jazdy do warsztatu.",
          ],
        },
      ],
    },
    {
      id: "kontrolki",
      title: "Kontrolki",
      blocks: [
        {
          kind: "list",
          items: [
            "Czerwona kontrolka oznacza poważną usterkę: zatrzymujesz się w bezpiecznym miejscu i sprawdzasz.",
            "Ciśnienie oleju: natychmiast stajesz i wyłączasz silnik, bo jazda dalej może go zniszczyć.",
            "Układ hamulcowy: zatrzymujesz się i sprawdzasz poziom płynu hamulcowego.",
            "Temperatura płynu chłodniczego: silnik się przegrzewa.",
            "Ładowanie akumulatora: alternator nie ładuje, często przez zerwany pasek.",
            "Żółta kontrolka to ostrzeżenie: możesz dojechać, ale usterkę trzeba sprawdzić. Niebieska oznacza światła drogowe, zielone kontrolki to włączone światła i kierunkowskazy.",
          ],
        },
      ],
    },
    {
      id: "usterki",
      title: "Objawy usterek",
      blocks: [
        {
          kind: "list",
          items: [
            "Pedał hamulca wpada w podłogę bez oporu: wyciek albo pęknięty przewód hamulcowy.",
            "Auto ściąga w jedną stronę: najczęściej zła zbieżność kół albo za niskie ciśnienie w oponie po tej stronie.",
            "Duży luz na kierownicy: zużyte końcówki drążków kierowniczych.",
            "Drgania kierownicy i nierówne zużycie opon: niewyważone koła.",
            "Czarny dym z wydechu: silnik dostaje za dużo paliwa (zbyt bogata mieszanka). Niebieski dym: silnik spala olej.",
          ],
        },
      ],
    },
  ],
  examples: [
    {
      question: 9105,
      watch: "Która kontrolka jest czerwona i czego dotyczy?",
      commentary:
        "Czerwona kontrolka ciśnienia oleju oznacza, że silnik nie jest smarowany. Zatrzymujesz się od razu, bo dalsza jazda może go zniszczyć.",
      law: [build],
    },
    {
      question: 10104,
      watch: "Gdzie jest uszkodzenie opony?",
      commentary:
        "Odkształcenie na boku opony to uszkodzenie jej konstrukcji. Takiej opony nie naprawisz, trzeba ją wymienić.",
      law: [build],
    },
    {
      question: 6437,
      watch: "W którą stronę ściąga auto?",
      commentary:
        "Ściąganie przy jeździe na wprost najczęściej powoduje zła zbieżność kół. Za niskie ciśnienie w prawej oponie ściągałoby w prawo, nie w lewo.",
      law: [build],
    },
    {
      question: 7517,
      watch: "Jakiego koloru jest lampka?",
      commentary:
        "Niebieska kontrolka z reflektorem i poziomymi promieniami oznacza światła drogowe. Pamiętasz o ich wyłączeniu, gdy kogoś mijasz.",
      law: [build],
    },
  ],
  traps: [
    "Apteczka nie jest obowiązkowa, gaśnica i trójkąt tak.",
    "Ciśnienie w oponach sprawdzasz przed jazdą, nie po niej.",
    "Olej sprawdzasz przed uruchomieniem zimnego silnika.",
    "Przy czerwonej kontrolce nie czekasz, aż zgaśnie.",
  ],
  quiz: [3784, 3723, 3724, 6452, 4592, 7518, 10099, 3882, 3890, 7519],
  summary: [
    "W aucie zawsze gaśnica i trójkąt.",
    "Bieżnik co najmniej 1,6 mm, ciśnienie na zimnych oponach.",
    "Czerwona kontrolka: zatrzymujesz się i sprawdzasz.",
    "Bez świateł stop i ze zużytymi hamulcami nie jedziesz.",
  ],
  practice: "pojazd",
};
