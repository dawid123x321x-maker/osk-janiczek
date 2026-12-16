import { SectionHeading } from "./section-heading";

const steps = [
  {
    title: "Badanie lekarskie",
    text: "Orzeczenie lekarza uprawnionego do badań kierowców. Potrzebne do założenia profilu kandydata.",
  },
  {
    title: "Profil PKK",
    text: "Wniosek z badaniem i zdjęciem składasz w Starostwie Powiatowym w Bochni albo przez internet. Dostajesz numer PKK.",
  },
  {
    title: "Kurs w ośrodku",
    text: "Zapisujesz się u nas, uczysz się teorii (także w telefonie) i jeździsz z instruktorem. Kończysz egzaminem wewnętrznym.",
  },
  {
    title: "Egzamin w WORD",
    text: "Zdajesz w WORD w Nowym Sączu, termin rezerwujesz tam lub na info-car.pl. Najpierw teoria, potem praktyka, i odbierasz prawo jazdy.",
  },
];

export function Steps() {
  return (
    <section id="jak-zdobyc" className="bg-paper py-20 sm:py-28">
      <div className="mx-auto max-w-[1240px] px-5 sm:px-8">
        <SectionHeading
          title="Od zapisu do prawa jazdy w czterech krokach"
          lead="Przeprowadzimy Cię przez formalności. Jeśli nie masz jeszcze PKK, zapisz się mimo to, podpowiemy, od czego zacząć."
        />

        <ol className="relative mt-14 grid gap-10 md:grid-cols-4 md:gap-6">
          <div className="road-line absolute top-2 bottom-24 left-[19px] w-[2px] md:hidden" aria-hidden />
          <div className="road-line-x absolute top-[19px] right-[12%] left-[2%] hidden h-[2px] md:block" aria-hidden />
          {steps.map((s, i) => (
            <li key={s.title} className="relative flex gap-5 md:block">
              <span className="font-display relative z-10 grid size-10 shrink-0 place-items-center rounded-full bg-navy-800 text-sm font-bold text-gold-500 ring-[6px] ring-paper">
                {i + 1}
              </span>
              <div className="md:mt-6">
                <h3 className="font-display text-lg font-bold text-navy-950">{s.title}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-slate-600">{s.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
