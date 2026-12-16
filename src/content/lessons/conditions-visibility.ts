import { art, type Lesson } from "@/lib/learn/lesson-types";

/** Lesson: driving in difficult conditions, field of view and blind spot (art. 19, 22, 30, 66 PoRD). */
export const conditionsVisibility: Lesson = {
  slug: "trudne-warunki-martwe-pole",
  title: "Trudne warunki, pole widzenia i martwe pole",
  lead: "Jak jechać w deszczu, mgle, na śniegu i w nocy, jak ustawić lusterka i dlaczego przed zmianą pasa trzeba obejrzeć się przez ramię.",
  minutes: 12,
  goals: [
    "dopasujesz prędkość i odstęp do pogody i nawierzchni",
    "wiesz, kiedy wolno włączyć tylne światło przeciwmgłowe",
    "ustawisz lusterka i sprawdzisz martwe pole",
    "przygotujesz auto zimą, zanim ruszysz",
  ],
  parts: [
    {
      id: "pogoda",
      title: "Deszcz, mgła, śnieg i noc",
      blocks: [
        {
          kind: "rule",
          title: "Prędkość według warunków",
          text: "Limit na znaku to górna granica. Jedziesz tak, żeby panować nad autem, z uwzględnieniem widoczności, stanu nawierzchni i pogody. Na mokrej, oblodzonej albo pokrytej liśćmi jezdni droga hamowania jest dużo dłuższa, więc zwalniasz i zwiększasz odstęp.",
          law: [art("19", "1"), art("19", "2")],
        },
        {
          kind: "list",
          items: [
            "Asfalt jest najbardziej śliski na początku deszczu: woda miesza się z kurzem i olejem.",
            "Przed kałużą zwalniasz, bo koła mogą stracić przyczepność, a obok mogą iść piesi.",
            "Na śniegu ruszasz, skręcasz i hamujesz płynnie, bez gwałtownych ruchów kierownicą.",
            "W nocy widzisz mniej i później, więc zwiększasz uwagę i zwalniasz.",
            "Im szybciej jedziesz, tym węższe pole widzenia: mniej widzisz po bokach drogi.",
          ],
        },
        {
          kind: "rule",
          title: "Mgła i opady",
          text: "Przy zmniejszonej przejrzystości powietrza włączasz światła mijania lub przednie przeciwmgłowe, albo oba. Tylne przeciwmgłowe możesz włączyć dopiero, gdy widzisz na mniej niż 50 m, i wyłączasz je zaraz po poprawie widoczności. Poza obszarem zabudowanym we mgle dajesz krótkie sygnały dźwiękowe przy wyprzedzaniu i omijaniu.",
          law: [art("30", "1"), art("30", "3")],
        },
        {
          kind: "rule",
          title: "Zanim ruszysz zimą",
          text: "Usuwasz śnieg i lód ze wszystkich szyb, lusterek, świateł, maski i dachu. Śnieg z dachu może zsunąć się na szybę przy hamowaniu albo spaść na auto za Tobą. Pojazd musi dawać Ci dostateczne pole widzenia.",
          law: [art("66", "1", " pkt 1 i 5")],
        },
      ],
    },
    {
      id: "lusterka",
      title: "Lusterka i martwe pole",
      blocks: [
        {
          kind: "list",
          items: [
            "Lusterko wewnętrzne: widzisz całą tylną szybę i drogę za autem.",
            "Lusterka zewnętrzne: fragment boku własnego auta i drogę za nim po tej stronie.",
            "Martwe pole to obszar obok i lekko za Tobą, którego nie widać w żadnym lusterku.",
            "Zmniejszasz je, pochylając głowę i tułów, a przed zmianą pasa zawsze patrzysz przez ramię.",
          ],
        },
        {
          kind: "diagram",
          title: "Auto w martwym polu",
          diagram: {
            layout: "road",
            lanes: ["up", "up"],
            vehicles: [
              { at: { lane: 1, y: 170 }, you: true, blink: "left" },
              { at: { lane: 0, y: 212 } },
            ],
          },
          text: "Chcesz zjechać na lewy pas, ale tuż obok, lekko za Tobą, jedzie auto. W lusterku może go nie być widać. Zmieniając pas, ustępujesz jadącym po pasie, na który wjeżdżasz, więc najpierw patrzysz przez ramię, a gdy ktoś tam jest, zostajesz na swoim pasie.",
        },
        {
          kind: "rule",
          title: "Zmiana pasa",
          text: "Przed zmianą pasa sprawdzasz lusterka i martwe pole, włączasz kierunkowskaz i ustępujesz pierwszeństwa pojazdom jadącym po pasie, na który chcesz wjechać.",
          law: [art("22", "1"), art("22", "4")],
        },
      ],
    },
  ],
  examples: [
    {
      question: 8203,
      watch: "Jaka jest nawierzchnia i widoczność?",
      commentary:
        "Jezdnia jest zaśnieżona, a ciężarówka ogranicza widoczność i rzuca śniegiem spod kół. Wyprzedzanie w takich warunkach grozi poślizgiem przy zmianie toru jazdy i zderzeniem z autem z przeciwka.",
      law: [art("19", "1")],
    },
    {
      question: 10066,
      watch: "Co widać w lewym lusterku?",
      commentary:
        "Na lewym pasie, tuż obok, jedzie auto. Zmieniając pas, ustępujesz jadącym po tym pasie, więc zostajesz na swoim.",
      law: [art("22", "4")],
    },
    {
      question: 6254,
      watch: "Kto idzie chodnikiem obok kałuży?",
      commentary:
        "Przejeżdżając szybko przez kałużę, ochlapałbyś pieszych i naraził ich na szkodę. Zwalniasz, zanim wjedziesz w wodę.",
      law: [art("3", "1")],
    },
    {
      question: 7230,
      watch: "Jak szeroki jest chodnik i co robią piesi?",
      commentary:
        "Pada deszcz, chodnik jest wąski, a piesi z parasolami mogą nagle zejść na jezdnię. Zasada ograniczonego zaufania każe zwolnić i obserwować.",
      law: [art("4")],
    },
  ],
  traps: [
    "Tylne światło przeciwmgłowe tylko przy widoczności poniżej 50 m, nie przy zwykłym deszczu.",
    "Najbardziej ślisko jest na początku deszczu, nie na końcu.",
    "W lusterku zewnętrznym powinien być widoczny fragment boku auta.",
    "Odśnieżasz cały samochód, a nie tylko przednią szybę.",
  ],
  quiz: [10064, 7458, 6357, 11307, 6360, 10073, 6368, 7709, 4534, 7823],
  summary: [
    "Prędkość i odstęp dopasowujesz do warunków, nie tylko do znaku.",
    "We mgle światła mijania lub przeciwmgłowe przednie, tylne przy widoczności poniżej 50 m.",
    "Przed zmianą pasa lusterka i spojrzenie przez ramię.",
    "Przed jazdą zimą odśnieżasz całe auto.",
  ],
  practice: "predkosc",
};
