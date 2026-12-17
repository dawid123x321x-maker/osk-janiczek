import type { Metadata } from "next";
import Link from "next/link";
import { LegalPage } from "@/components/legal/legal-page";
import { site } from "@/content/site";

export const metadata: Metadata = {
  alternates: { canonical: "/regulamin" },
  title: "Regulamin",
  description: `Regulamin strony i panelu kursanta ${site.shortName}: usługi online, konto kursanta, darmowy egzamin próbny i reklamacje.`,
};

const address = `${site.address.street}, ${site.address.postalCode} ${site.address.city}`;

function Contact() {
  return (
    <>
      telefonicznie: <a href={site.phoneHref} className="whitespace-nowrap">{site.phone}</a>, listownie: {address}
      {site.email ? (
        <>
          , e-mailem: <a href={`mailto:${site.email}`}>{site.email}</a>
        </>
      ) : null}
    </>
  );
}

export default function TermsPage() {
  return (
    <LegalPage title="Regulamin strony i panelu kursanta" updated="17 grudnia 2026 r.">
      <section className="space-y-3">
        <h2>1. Kto świadczy usługi</h2>
        <p>
          Usługi na tej stronie świadczy {site.legalName}, {address}, NIP {site.nip}, REGON {site.regon} (dalej: „ośrodek”).
          Kontakt: <Contact />. Regulamin wydajemy na podstawie ustawy o świadczeniu usług drogą elektroniczną.
        </p>
      </section>

      <section className="space-y-3">
        <h2>2. Jakie usługi oferujemy online</h2>
        <ul>
          <li>informacje o ośrodku i kursie prawa jazdy kat. B,</li>
          <li>formularz „Zapisz się na kurs”, po którym oddzwaniamy,</li>
          <li>darmowy egzamin próbny bez zakładania konta,</li>
          <li>
            panel kursanta: lekcje teorii, testy z działów, egzaminy próbne, atlas znaków, taryfikator mandatów, punkty
            karne i podgląd postępów.
          </li>
        </ul>
        <p>
          Wszystkie usługi online są bezpłatne. Umowa o kurs prawa jazdy (cena, harmonogram, jazdy) jest zawierana osobno z
          ośrodkiem i nie jest częścią tego regulaminu.
        </p>
      </section>

      <section className="space-y-3">
        <h2>3. Wymagania techniczne</h2>
        <p>
          Wystarczy urządzenie z dostępem do internetu i aktualną przeglądarką (np. Chrome, Safari, Firefox, Edge) z włączoną
          obsługą JavaScript i plików cookies. Panel jest przygotowany do nauki na telefonie i komputerze. Filmy z bazy pytań
          zużywają transfer danych, dlatego przy dłuższej nauce polecamy Wi-Fi.
        </p>
      </section>

      <section className="space-y-3">
        <h2>4. Konto w panelu kursanta</h2>
        <ol>
          <li>Konto zakłada ośrodek dla zapisanych kursantów. Nie ma publicznej rejestracji.</li>
          <li>
            Przy pierwszym logowaniu ustawiasz własne hasło. Nie udostępniaj go nikomu: konto jest osobiste i nie można go
            przekazać innej osobie.
          </li>
          <li>
            Umowa o korzystanie z panelu trwa od założenia konta do jego usunięcia. Możesz w każdej chwili poprosić o
            usunięcie konta. Po zakończeniu szkolenia ośrodek wyłącza dostęp, a konto wyłączone dłużej niż 12 miesięcy jest
            usuwane.
          </li>
          <li>
            Ośrodek może wyłączyć dostęp do panelu, jeśli konto jest używane niezgodnie z regulaminem (np. udostępnione innej
            osobie albo używane do kopiowania treści na masową skalę).
          </li>
        </ol>
      </section>

      <section className="space-y-3">
        <h2>5. Zasady korzystania</h2>
        <p>
          Zabronione jest dostarczanie treści o charakterze bezprawnym, próby obejścia zabezpieczeń, automatyczne pobieranie
          treści oraz działania, które utrudniają innym korzystanie ze strony.
        </p>
      </section>

      <section className="space-y-3">
        <h2>6. Treści i ich źródła</h2>
        <ul>
          <li>
            Pytania egzaminacyjne z filmami i zdjęciami pochodzą z oficjalnego katalogu Ministerstwa Infrastruktury. Są
            materiałem urzędowym i prezentujemy je bez zmian.
          </li>
          <li>
            Lekcje, omówienia, schematy i wyjaśnienia odpowiedzi przygotował ośrodek. Służą do nauki i nie zastępują
            przepisów. Wiążący jest tekst ustaw i rozporządzeń. Mogą je kopiować i rozpowszechniać tylko za zgodą ośrodka.
          </li>
          <li>
            Egzamin próbny odwzorowuje zasady egzaminu teoretycznego w WORD, ale jego wynik nie jest wynikiem egzaminu
            państwowego.
          </li>
        </ul>
      </section>

      <section className="space-y-3">
        <h2>7. Reklamacje</h2>
        <p>
          Jeśli coś nie działa albo widzisz błąd w treści, zgłoś to <Contact />. Opisz problem i podaj dane, po których Cię
          rozpoznamy. Odpowiemy w ciągu 14 dni.
        </p>
      </section>

      <section className="space-y-3">
        <h2>8. Dane osobowe i zmiany regulaminu</h2>
        <p>
          Zasady przetwarzania danych opisuje <Link href="/polityka-prywatnosci">polityka prywatności</Link>. O zmianie
          regulaminu poinformujemy na tej stronie z co najmniej 7-dniowym wyprzedzeniem, a kursantów z aktywnym kontem
          także w panelu. W sprawach nieuregulowanych stosuje się przepisy prawa polskiego, a konsumentom przysługują
          wszystkie prawa wynikające z bezwzględnie obowiązujących przepisów.
        </p>
      </section>
    </LegalPage>
  );
}
