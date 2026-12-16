# OSK Piotr Janiczek: strona i platforma kursanta

Strona internetowa ośrodka szkolenia kierowców z Żegociny, panel kursanta (nauka i testy kat. B na oficjalnej bazie pytań) i panel administratora. Pełny plan: dokument „Plan strony OSK Piotr Janiczek” w projekcie.

## Zasady
- Język interfejsu i treści: polski. Kod, nazwy zmiennych i commity: angielski.
- Stack: Next.js (App Router) + TypeScript + Tailwind CSS + shadcn/ui, Supabase (Auth, Postgres w UE, Storage), hosting Vercel.
- Mobile first: kursanci uczą się głównie na telefonie. Każdy widok sprawdzaj na 390 px i 1440 px szerokości.
- Wygląd: nowoczesny, z klasą, bez „szablonowego AI” (żadnych fioletowych gradientów, emoji w nagłówkach, generycznych ikon). Kolory i typografia z logo OSK (pliki w `public/brand/`).
- Używaj wtyczki frontend-design przy każdej pracy nad UI.
- Po każdej zmianie UI użyj Playwright MCP: zrzuty ekranu na telefonie i komputerze, przejście formularza zapisów i logowania.
- Bezpieczeństwo: RLS włączone na każdej tabeli. Kursant widzi tylko swoje dane, instruktor swoich kursantów, admin wszystko. Żadnych kluczy w repo.
- RODO: zgody w formularzach, polityka prywatności, dane w regionie UE.
- Każda zmiana jako osobny PR z opisem i zrzutami ekranu.

## Koszty: zawsze darmowe plany (zasada właściciela, ważne)
- Nigdy nie dopuszczaj do przejścia na płatny plan ani do naliczenia opłat: Cloudflare R2, Supabase, Vercel. Dotyczy też wgrywania nowej bazy pytań i nowych filmów.
- Limity darmowe: R2 10 GB danych, 1 mln operacji zapisu (klasa A) i 10 mln odczytów (klasa B) miesięcznie; Supabase Free 500 MB bazy, 1 GB Storage, 5 GB transferu; Vercel Hobby.
- Przed każdym wgraniem plików policz rozmiar i liczbę operacji. Jeśli cokolwiek mogłoby przekroczyć 80% darmowego limitu, zatrzymaj się i zapytaj właściciela.
- Filmy i zdjęcia z bazy pytań: prywatny bucket R2 `osk-janiczek-media`, dostęp tylko przez krótkie podpisane linki dla zalogowanych kursantów (żadnego publicznego adresu, który ktoś mógłby podlinkować i nabić odczyty). Przy nowej bazie wgrywaj tylko pliki, których jeszcze nie ma, a stare usuwaj.
- W Cloudflare ustawiony jest alert budżetowy 1 USD na e-mail właściciela. Nie wyłączaj go.

## Egzamin państwowy kat. B (symulator ma to odwzorować 1:1)
- 32 pytania: 20 podstawowych (TAK/NIE) i 12 specjalistycznych (A/B/C), 25 minut, 74 punkty, zdaje się od 68.
- Podstawowe: 20 s na zapoznanie z materiałem, 15 s na odpowiedź. Specjalistyczne: 50 s łącznie. Bez powrotu do pytania.
