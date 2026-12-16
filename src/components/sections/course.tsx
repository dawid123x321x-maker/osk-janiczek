import { EnrollButton } from "@/components/enroll/enroll-button";
import { PhoneIcon } from "@/components/icons";
import { site } from "@/content/site";
import { formatPln, getOffer } from "@/lib/offer";
import { SectionHeading } from "./section-heading";

const includes = [
  { term: "Zajęcia teoretyczne", detail: "30 godzin, minimum wymagane przepisami" },
  { term: "Jazdy z instruktorem", detail: "30 godzin, minimum wymagane przepisami, po Nowym Sączu, samochodem z manualną skrzynią biegów" },
  { term: "2 godziny gratis", detail: "dodatkowe jazdy w prezencie, do każdego kursu" },
  { term: "Nauka teorii online", detail: "własne konto, oficjalna baza pytań, na telefonie i komputerze" },
  { term: "Egzamin próbny", detail: "tak jak w WORD: 32 pytania, 25 minut, próg 68 z 74 punktów" },
  { term: "Egzamin wewnętrzny", detail: "teoria i jazda na zakończenie kursu" },
];

export async function Course() {
  const offer = await getOffer();
  const askLabel =
    offer.pricePln === null ? (offer.instalments ? "Zapytaj o cenę i raty" : "Zapytaj o cenę") : offer.instalments ? "Zapytaj o raty" : "Zadzwoń";
  return (
    <section id="kurs" className="bg-white py-20 sm:py-28">
      <div className="mx-auto grid max-w-[1240px] gap-14 px-5 sm:px-8 lg:grid-cols-[1fr_1.15fr] lg:gap-24">
        <div>
          <SectionHeading
            title="Kurs kategorii B"
            lead="Pełne szkolenie na samochód osobowy, od pierwszej lekcji teorii po egzamin wewnętrzny. Do każdego kursu dokładamy 2 godziny jazdy gratis. Osobom po kursie lub z prawem jazdy proponujemy jazdy doszkalające."
          />
          {offer.pricePln !== null && (
            <div className="mt-8">
              <p className="text-[14px] text-slate-600">Cena kursu</p>
              <p className="font-display mt-1 text-[40px] leading-none font-extrabold text-navy-950 tabular">{formatPln(offer.pricePln)}</p>
              {(offer.instalments || offer.priceNote) && (
                <p className="mt-3 text-[15px] text-slate-600">
                  {[offer.instalments && "Możesz zapłacić w ratach.", offer.priceNote].filter(Boolean).join(" ")}
                </p>
              )}
            </div>
          )}
          <div className="mt-10 flex flex-col gap-3 sm:flex-row">
            <EnrollButton variant="navy" withArrow={false} />
            <a
              href={site.phoneHref}
              className="inline-flex h-11 items-center justify-center gap-2 rounded-full px-5 text-[15px] font-semibold text-navy-900 ring-1 ring-inset ring-navy-900/20 hover:bg-navy-900/5"
            >
              <PhoneIcon className="size-[18px]" />
              {askLabel}
            </a>
          </div>
        </div>

        <div>
          <h3 className="text-[15px] font-semibold text-navy-950">W kursie</h3>
          <dl className="mt-4 divide-y divide-navy-900/10 border-y border-navy-900/10">
            {includes.map((item) => (
              <div key={item.term} className="grid gap-1 py-5 sm:grid-cols-[13rem_1fr] sm:gap-6">
                <dt className="font-display text-[16px] font-bold text-navy-950">{item.term}</dt>
                <dd className="text-[15px] leading-relaxed text-slate-600">{item.detail}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-8 max-w-xl text-[15px] leading-relaxed text-slate-600">
            <strong className="font-semibold text-navy-950">Jazdy doszkalające.</strong> Masz już prawo jazdy albo
            skończony kurs i chcesz poczuć się pewniej przed egzaminem lub na drodze? Umówimy dodatkowe godziny z
            instruktorem.
          </p>
        </div>
      </div>
    </section>
  );
}
