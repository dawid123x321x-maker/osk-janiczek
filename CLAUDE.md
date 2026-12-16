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

## Egzamin państwowy kat. B (symulator ma to odwzorować 1:1)
- 32 pytania: 20 podstawowych (TAK/NIE) i 12 specjalistycznych (A/B/C), 25 minut, 74 punkty, zdaje się od 68.
- Podstawowe: 20 s na zapoznanie z materiałem, 15 s na odpowiedź. Specjalistyczne: 50 s łącznie. Bez powrotu do pytania.
