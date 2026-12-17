import type { Metadata } from "next";
import Link from "next/link";
import { LegalPage } from "@/components/legal/legal-page";
import { site } from "@/content/site";

export const metadata: Metadata = {
  alternates: { canonical: "/polityka-prywatnosci" },
  title: "Polityka prywatności",
  description: `Jak ${site.shortName} przetwarza dane osobowe kursantów i osób zapisujących się na kurs: administrator, cele, odbiorcy, okres przechowywania i Twoje prawa.`,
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

export default function PrivacyPage() {
  return (
    <LegalPage title="Polityka prywatności" updated="17 grudnia 2026 r.">
      <section className="space-y-3">
        <h2>1. Kto jest administratorem danych</h2>
        <p>
          Administratorem Twoich danych osobowych jest {site.legalName}, {address}, NIP {site.nip}, REGON {site.regon}{" "}
          (dalej: „ośrodek”). We wszystkich sprawach dotyczących danych możesz się z nami skontaktować <Contact />. Ośrodek
          nie wyznaczył inspektora ochrony danych.
        </p>
      </section>

      <section className="space-y-3">
        <h2>2. Jakie dane, po co i na jakiej podstawie</h2>
        <ul>
          <li>
            <strong>Formularz „Zapisz się na kurs”:</strong> imię, nazwisko, telefon, e-mail, data urodzenia, informacja o PKK,
            wybrany kurs i termin oraz Twoje uwagi. Używamy ich, żeby oddzwonić, odpowiedzieć na pytania i przygotować zapis na
            kurs, czyli działania na Twoje żądanie przed zawarciem umowy (art. 6 ust. 1 lit. b RODO). Datę urodzenia
            potrzebujemy, bo od wieku zależy, kiedy można zacząć szkolenie.
          </li>
          <li>
            <strong>Konto w panelu kursanta:</strong> imię, nazwisko, e-mail, telefon, data egzaminu, odpowiedzi w testach i
            egzaminach próbnych oraz postępy w nauce. Służą do prowadzenia szkolenia teoretycznego online, czyli wykonania
            umowy (art. 6 ust. 1 lit. b RODO). Postępy widzisz Ty i ośrodek.
          </li>
          <li>
            <strong>Informacje o nowych kursach i terminach (SMS lub e-mail):</strong> wysyłamy je tylko, jeśli zaznaczysz
            osobną zgodę (art. 6 ust. 1 lit. a RODO oraz przepisy Prawa komunikacji elektronicznej). Zgodę możesz w każdej
            chwili wycofać, np. dzwoniąc do nas. Wycofanie nie wpływa na zgodność z prawem wcześniejszych wiadomości.
          </li>
          <li>
            <strong>Bezpieczeństwo:</strong> żeby chronić konta przed zgadywaniem haseł i formularz przed spamem, zapisujemy
            na 24 godziny skrót (hash) adresu IP i e-maila przy nieudanych logowaniach i wysłanych zgłoszeniach. Z samego
            skrótu nie da się odczytać adresu. To nasz prawnie uzasadniony interes (art. 6 ust. 1 lit. f RODO).
          </li>
          <li>
            <strong>Darmowy egzamin próbny</strong> na stronie nie wymaga podawania żadnych danych. Twoje odpowiedzi zostają w
            przeglądarce i nie są przez nas zapisywane.
          </li>
        </ul>
        <p>
          Podanie danych jest dobrowolne, ale bez danych kontaktowych nie oddzwonimy, a bez konta nie skorzystasz z panelu
          nauki. Nie podejmujemy wobec Ciebie decyzji w sposób zautomatyzowany. Wyniki testów i statystyki postępów są
          tylko pomocą w nauce.
        </p>
        <p>
          Dokumentację szkolenia wymaganą przepisami o kierujących pojazdami (np. przy zawarciu umowy o kurs) prowadzimy
          osobno i przechowujemy przez okres wskazany w tych przepisach (art. 6 ust. 1 lit. c RODO).
        </p>
      </section>

      <section className="space-y-3">
        <h2>3. Komu przekazujemy dane</h2>
        <p>Dane przetwarzają na nasze polecenie dostawcy usług technicznych, na warunkach swoich umów o świadczenie usług:</p>
        <ul>
          <li>Supabase Inc.: baza danych i logowanie, serwery we Frankfurcie (UE),</li>
          <li>Vercel Inc.: hosting strony, serwery we Frankfurcie (UE),</li>
          <li>Cloudflare Inc.: przechowywanie filmów i zdjęć z bazy pytań egzaminacyjnych.</li>
        </ul>
        <p>
          Vercel, Supabase i Cloudflare to firmy z siedzibą w USA. Jeśli w ramach obsługi technicznej dane trafią do USA,
          podstawą jest decyzja Komisji Europejskiej o odpowiednim stopniu ochrony (EU-US Data Privacy Framework) oraz
          standardowe klauzule umowne.
        </p>
        <p>
          Mapa dojazdu na stronie głównej pochodzi z OpenStreetMap. Gdy ją wyświetlasz, Twoja przeglądarka łączy się z
          serwerami OpenStreetMap Foundation (Wielka Brytania, kraj z decyzją Komisji o odpowiednim stopniu ochrony), które
          widzą Twój adres IP.
        </p>
        <p>Nie sprzedajemy danych i nie przekazujemy ich innym firmom do celów reklamowych.</p>
      </section>

      <section className="space-y-3">
        <h2>4. Jak długo przechowujemy dane</h2>
        <ul>
          <li>Zgłoszenie z formularza, z którego nie powstało konto kursanta: 12 miesięcy od wysłania, potem usuwa się samo.</li>
          <li>
            Konto w panelu kursanta: przez czas szkolenia. Po zakończeniu szkolenia wyłączamy dostęp, a konto wyłączone dłużej
            niż 12 miesięcy usuwa się samo razem z wynikami. Na Twoją prośbę usuniemy je wcześniej.
          </li>
          <li>Dane do informacji marketingowych: do wycofania zgody.</li>
          <li>Skróty IP i e-maili z zabezpieczeń: 24 godziny.</li>
        </ul>
      </section>

      <section className="space-y-3">
        <h2>5. Twoje prawa</h2>
        <p>
          Masz prawo dostępu do swoich danych, ich sprostowania, usunięcia, ograniczenia przetwarzania, przeniesienia oraz
          sprzeciwu wobec przetwarzania opartego na prawnie uzasadnionym interesie. Zgodę możesz wycofać w każdej chwili. Aby
          skorzystać z tych praw, skontaktuj się z nami <Contact />. Odpowiemy w ciągu miesiąca.
        </p>
        <p>
          Możesz też złożyć skargę do Prezesa Urzędu Ochrony Danych Osobowych (ul. Stawki 2, 00-193 Warszawa,{" "}
          <a href="https://uodo.gov.pl" target="_blank" rel="noreferrer">
            uodo.gov.pl
          </a>
          ).
        </p>
        <p>
          Osoby niepełnoletnie: zgodę na informacje marketingowe za osobę poniżej 16 lat wyraża rodzic lub opiekun prawny.
        </p>
      </section>

      <section className="space-y-3">
        <h2>6. Pliki cookies</h2>
        <p>
          Strona nie używa cookies analitycznych ani reklamowych. Po zalogowaniu do panelu zapisujemy wyłącznie niezbędne
          pliki cookies sesji, które utrzymują Cię zalogowanym. Bez nich panel nie działa, dlatego nie pytamy o zgodę na
          nie. Znikają po wylogowaniu lub wygaśnięciu sesji.
        </p>
      </section>

      <section className="space-y-3">
        <h2>7. Zmiany</h2>
        <p>
          Gdy zmienimy sposób przetwarzania danych, zaktualizujemy tę stronę i datę u góry. Zasady korzystania ze strony i
          panelu opisuje <Link href="/regulamin">regulamin</Link>.
        </p>
      </section>
    </LegalPage>
  );
}
