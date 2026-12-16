import type { Metadata } from "next";
import { site } from "@/content/site";

export const metadata: Metadata = {
  alternates: { canonical: "/polityka-prywatnosci" },
  title: "Polityka prywatności",
  description: `Jak ${site.shortName} przetwarza dane osobowe kursantów i osób zapisujących się na kurs: administrator, cele, okres przechowywania i Twoje prawa.`,
};

// DRAFT: to be reviewed by the owner before launch (contact e-mail, processors, retention).
export default function PrivacyPage() {
  return (
    <>
      <div className="bg-navy-950 pt-32 pb-16 text-white sm:pt-40">
        <div className="mx-auto max-w-[760px] px-5 sm:px-8">
          <h1 className="font-display text-[34px] leading-[1.05] font-extrabold tracking-[-0.02em] sm:text-[48px]">
            Polityka prywatności
          </h1>
        </div>
      </div>
      <article className="mx-auto max-w-[760px] space-y-8 px-5 py-16 text-[16px] leading-[1.7] text-slate-600 sm:px-8 [&_h2]:font-display [&_h2]:text-xl [&_h2]:font-bold [&_h2]:text-navy-950 [&_ul]:list-disc [&_ul]:space-y-1 [&_ul]:pl-5">
        <section className="space-y-3">
          <h2>Administrator danych</h2>
          <p>
            Administratorem Twoich danych osobowych jest {site.legalName}, {site.address.postalCode}{" "}
            {site.address.street}, NIP {site.nip}, REGON {site.regon}. Kontakt: tel.{" "}
            <a href={site.phoneHref} className="text-navy-800 underline">
              {site.phone}
            </a>
            .
          </p>
        </section>
        <section className="space-y-3">
          <h2>Jakie dane i po co</h2>
          <ul>
            <li>
              Formularz zapisu: imię, nazwisko, telefon, e-mail, data urodzenia, informacja o PKK i uwagi. Przetwarzamy je,
              aby skontaktować się z Tobą i przygotować zapis na kurs (art. 6 ust. 1 lit. a i b RODO).
            </li>
            <li>
              Konto w panelu kursanta: dane logowania oraz wyniki nauki i testów, aby prowadzić szkolenie i pokazywać
              postępy Tobie i instruktorowi (art. 6 ust. 1 lit. b RODO).
            </li>
            <li>
              Informacje o nowych kursach wysyłamy tylko wtedy, gdy wyrazisz na to osobną zgodę (art. 6 ust. 1 lit. a RODO).
            </li>
          </ul>
        </section>
        <section className="space-y-3">
          <h2>Gdzie przechowujemy dane</h2>
          <p>
            Dane przechowujemy na serwerach zlokalizowanych w Unii Europejskiej. Korzystamy z usług dostawców hostingu i
            bazy danych, którzy przetwarzają dane wyłącznie na nasze polecenie.
          </p>
        </section>
        <section className="space-y-3">
          <h2>Jak długo</h2>
          <p>
            Dane ze zgłoszenia, które nie zakończyło się zapisem, usuwamy po 12 miesiącach. Dane kursantów przechowujemy
            przez okres szkolenia oraz tak długo, jak wymagają tego przepisy dotyczące szkolenia kierowców.
          </p>
        </section>
        <section className="space-y-3">
          <h2>Twoje prawa</h2>
          <p>
            Masz prawo dostępu do swoich danych, ich sprostowania, usunięcia, ograniczenia przetwarzania, przeniesienia oraz
            sprzeciwu. Zgodę możesz wycofać w każdej chwili, co nie wpływa na zgodność z prawem wcześniejszego
            przetwarzania. Możesz też złożyć skargę do Prezesa Urzędu Ochrony Danych Osobowych.
          </p>
        </section>
        <p className="text-sm">Wersja robocza z grudnia 2026 r.</p>
      </article>
    </>
  );
}
