import { PlusIcon } from "@/components/icons";
import { formatPln, getOffer, type Offer } from "@/lib/offer";
import { SectionHeading } from "./section-heading";

const faqs = [
  {
    q: "Skąd przyjmujecie kursantów?",
    a: "Z Żegociny i całego powiatu bocheńskiego. Jeśli mieszkasz w okolicy i nie wiesz, czy dojazd na zajęcia będzie wygodny, zadzwoń, ustalimy to.",
  },
  {
    q: "Od ilu lat mogę zacząć kurs?",
    a: "Od marca 2026 r. prawo jazdy kat. B może uzyskać już osoba, która ukończyła 17 lat (za zgodą rodzica i z dodatkowymi zasadami do 18. urodzin). Kurs można zacząć 3 miesiące wcześniej, czyli od 16 lat i 9 miesięcy, za pisemną zgodą rodzica lub opiekuna, a egzamin państwowy zdać najwcześniej miesiąc przed 17. urodzinami. Do 18. urodzin prawo jazdy jest ważne tylko w Polsce, przez pierwsze pół roku jeździsz z doświadczonym kierowcą obok, a okres próbny trwa 3 lata. Przy zapisie sprawdzimy, kiedy w Twoim przypadku można ruszyć.",
  },
  {
    q: "Czym jest PKK i skąd go wziąć?",
    a: "PKK to Profil Kandydata na Kierowcę. Zakładasz go w Starostwie Powiatowym w Bochni albo przez internet: potrzebne są orzeczenie lekarskie, zdjęcie i wniosek (u osób niepełnoletnich także zgoda rodzica). Numer PKK przekazujesz nam przed rozpoczęciem jazd.",
  },
  {
    q: "Ile trwa kurs?",
    a: "Przepisy wymagają co najmniej 30 godzin teorii i 30 godzin jazd. Tempo jazd ustalamy indywidualnie, tak żeby pasowało do szkoły lub pracy.",
  },
  {
    q: "Czy mogę uczyć się teorii w telefonie?",
    a: "Tak. Każdy kursant dostaje własne konto na naszej platformie z oficjalną bazą pytań egzaminacyjnych, nauką po działach i egzaminem próbnym takim jak w WORD.",
  },
  {
    q: "Gdzie zdaję egzamin państwowy?",
    a: "Naszych kursantów przygotowujemy do egzaminu w WORD w Nowym Sączu, dlatego jazdy odbywają się właśnie tam. Termin rezerwujesz w WORD lub przez info-car.pl, a my pomożemy go wybrać.",
  },
];

function priceFaq(offer: Offer) {
  const price =
    offer.pricePln === null
      ? "Aktualny cennik podajemy telefonicznie."
      : `Kurs kat. B kosztuje ${formatPln(offer.pricePln)}.${offer.priceNote ? ` ${offer.priceNote}` : ""}`;
  const instalments = offer.instalments ? " Kurs można opłacić w ratach." : "";
  return {
    q: offer.instalments ? "Ile kosztuje kurs i czy są raty?" : "Ile kosztuje kurs?",
    a: `${price}${instalments} Do każdego kursu dokładamy 2 godziny jazdy gratis. Zadzwoń lub wyślij zgłoszenie, a oddzwonimy.`,
  };
}

export async function Faq() {
  const items = [...faqs, priceFaq(await getOffer())];
  return (
    <section id="faq" className="bg-paper py-20 sm:py-28">
      <div className="mx-auto grid max-w-[1240px] gap-12 px-5 sm:px-8 lg:grid-cols-[1fr_1.5fr] lg:gap-24">
        <SectionHeading title="Pytania przed zapisem" lead="Nie ma tu Twojego pytania? Zadzwoń." />
        <div className="divide-y divide-navy-900/10 border-y border-navy-900/10">
          {items.map((f) => (
            <details key={f.q} className="group py-1">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5 text-left [&::-webkit-details-marker]:hidden">
                <span className="font-display text-[17px] font-bold text-navy-950 sm:text-lg">{f.q}</span>
                <PlusIcon className="size-5 shrink-0 text-navy-600 transition-transform duration-300 group-open:rotate-45" />
              </summary>
              <p className="max-w-2xl pb-6 text-[15px] leading-relaxed text-slate-600">{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
