import { art, type Lesson } from "@/lib/learn/lesson-types";

/** Lesson 12: vehicle lights and visibility (art. 30, 51 PoRD). */
export const vehicleLights: Lesson = {
  slug: "swiatla-pojazdu",
  title: "Światła pojazdu i widoczność",
  lead: "Kiedy wystarczą światła do jazdy dziennej, kiedy włączyć mijania, drogowe i przeciwmgłowe oraz jak jechać we mgle i w ulewie.",
  minutes: 12,
  goals: [
    "wiesz, kiedy wolno jechać na światłach do jazdy dziennej",
    "wiesz, kiedy wolno używać świateł drogowych i kiedy je wyłączyć",
    "znasz zasady przednich i tylnych świateł przeciwmgłowych",
  ],
  parts: [
    {
      id: "codzienne",
      title: "Mijania i do jazdy dziennej",
      blocks: [
        {
          kind: "rule",
          title: "Przez cały rok",
          text: "Podczas jazdy w normalnej przejrzystości powietrza używasz świateł mijania, przez cały rok, nie tylko zimą. Od świtu do zmierzchu możesz zamiast nich używać świateł do jazdy dziennej.",
          law: [art("51", "1"), art("51", "2")],
        },
        {
          kind: "rule",
          title: "Po zmierzchu",
          text: "Po zmierzchu światła do jazdy dziennej nie wystarczą, nawet na dobrze oświetlonej ulicy. Same światła pozycyjne też nie. Włączasz mijania.",
          law: [art("51", "1"), art("51", "2")],
        },
      ],
    },
    {
      id: "drogowe",
      title: "Światła drogowe",
      blocks: [
        {
          kind: "rule",
          title: "Kiedy wolno",
          text: "Od zmierzchu do świtu, na drodze nieoświetlonej, zamiast mijania lub razem z nimi, o ile nikogo nie oślepiasz. W dzień i na oświetlonej drodze ich nie używasz.",
          law: [art("51", "3")],
        },
        {
          kind: "rule",
          title: "Kiedy przełączyć na mijania",
          text: "Gdy z przeciwka zbliża się pojazd. Gdy jedziesz za innym autem i możesz oślepić jego kierowcę przez lusterka. Gdy w pobliżu jedzie pociąg lub tramwaj. Jeśli kierujący z przeciwka wyłączył drogowe, Ty też musisz. Po wyminięciu możesz znów je włączyć.",
          law: [art("51", "3")],
        },
      ],
    },
    {
      id: "mgla",
      title: "Mgła, deszcz i przeciwmgłowe",
      blocks: [
        {
          kind: "rule",
          title: "Zmniejszona przejrzystość powietrza",
          text: "We mgle, w ulewie, przy śnieżycy zachowujesz szczególną ostrożność i włączasz światła mijania albo przednie przeciwmgłowe, albo oba naraz. Światła do jazdy dziennej wtedy nie wystarczą. Poza obszarem zabudowanym we mgle, wyprzedzając lub omijając, dajesz krótkie sygnały dźwiękowe.",
          law: [art("30", "1")],
        },
        {
          kind: "rule",
          title: "Przednie przeciwmgłowe przy dobrej pogodzie",
          text: "Tylko na drodze krętej oznaczonej znakami i tylko od zmierzchu do świtu. W dzień przy dobrej pogodzie ich nie włączasz.",
          law: [art("51", "5")],
        },
        {
          kind: "rule",
          title: "Tylne przeciwmgłowe",
          text: "Możesz je włączyć, gdy widoczność spadnie poniżej 50 m. Gdy wzrośnie powyżej 50 m, niezwłocznie je wyłączasz, bo oślepiają jadących za Tobą.",
          law: [art("30", "3")],
        },
      ],
    },
  ],
  examples: [
    {
      question: 3544,
      watch: "Jaka jest pora dnia?",
      commentary:
        "Jest noc, a powietrze przejrzyste. Światła do jazdy dziennej wolno używać tylko od świtu do zmierzchu, więc teraz musisz włączyć mijania.",
      law: [art("51", "1"), art("51", "2")],
    },
    {
      question: 6213,
      watch: "Co pojawia się z przeciwka?",
      commentary:
        "Nadjeżdża samochód. Światła drogowe oślepiłyby jego kierowcę, więc przełączasz je na mijania. Po wyminięciu, jeśli droga jest nieoświetlona, możesz wrócić do drogowych.",
      law: [art("51", "3")],
    },
    {
      question: 1558,
      watch: "Jaka jest pogoda i czy droga jest kręta?",
      commentary:
        "Powietrze jest przejrzyste, a droga nie jest oznaczona jako kręta. W takich warunkach przednich świateł przeciwmgłowych nie wolno używać.",
      law: [art("30", "1"), art("51", "5")],
    },
    {
      question: 7466,
      watch: "Jak daleko widać w tej ulewie?",
      commentary:
        "Ulewa zmniejsza przejrzystość powietrza. Światła do jazdy dziennej wolno używać tylko przy normalnej przejrzystości, więc włączasz mijania lub przednie przeciwmgłowe.",
      law: [art("30", "1"), art("51", "2")],
    },
  ],
  traps: [
    "Na oświetlonej ulicy po zmierzchu też potrzebujesz mijania, nie świateł dziennych.",
    "Drogowe oślepiają także kierowcę przed Tobą, przez lusterka.",
    "Tylne przeciwmgłowe tylko przy widoczności poniżej 50 m.",
    "Przednie przeciwmgłowe na krętej drodze przy dobrej pogodzie tylko od zmierzchu do świtu.",
  ],
  quiz: [1319, 1323, 3759, 4242, 4354, 6211, 6226, 6361, 6362, 6363],
  summary: [
    "Zawsze jedziesz na światłach: mijania albo w dzień do jazdy dziennej.",
    "Drogowe tylko w nocy na nieoświetlonej drodze i nikogo nie oślepiając.",
    "We mgle i w ulewie: mijania lub przednie przeciwmgłowe.",
    "Tylne przeciwmgłowe poniżej 50 m widoczności.",
  ],
  practice: "swiatla",
};
