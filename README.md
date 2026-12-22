# OSK Piotr Janiczek

Strona internetowa, panel kursanta i panel administratora ośrodka szkolenia kierowców OSK Piotr Janiczek (Żegocina).

## Uruchomienie lokalne
```bash
npm install
cp .env.example .env.local   # uzupełnij klucze Supabase (bez nich formularz działa w trybie podglądu)
npm run dev                  # http://localhost:3000
```
`npm run build` wymaga uzupełnionych kluczy Supabase w `.env.local` (bez nich prerender panelu admina się nie uda).
`npm run test:e2e` uruchamia testy Playwright (domyślnie na produkcji, inny adres: `BASE_URL=...`) na telefonie i komputerze. Strony publiczne tylko czytają, formularza zapisów nie wysyłają. Z ustawionymi `E2E_STUDENT_EMAIL`, `E2E_STUDENT_PASSWORD`, `E2E_ADMIN_EMAIL`, `E2E_ADMIN_PASSWORD` testują też panele na kontach testowych `e2e-student@osk-janiczek.test` i `e2e-admin@osk-janiczek.test`: cały egzamin próbny, testy z działów, każdą lekcję i strony admina (admina tylko odczyt). GitHub uruchamia je codziennie i po każdym wdrożeniu produkcji (sygnałem jest status commita z hostingu), hasła bierze z sekretów repozytorium, a przy błędzie zakłada zgłoszenie w Issues. Po zmianie hostingu wystarczy ustawić zmienne repozytorium `SITE_URL` (adres strony) i `DEPLOY_STATUS` (nazwa statusu commita).

## Utrzymanie
- Codziennie o 3:00 UTC Vercel Cron wywołuje `/api/cron/porzadki` (usuwanie danych po okresie z polityki prywatności, przy okazji Supabase nie usypia projektu). Zalecana zmienna `CRON_SECRET` w Vercelu.
- Co tydzień GitHub Actions robi zaszyfrowaną kopię bazy do prywatnego bucketu R2 (`.github/workflows/backup.yml`, opis sekretów w pliku). Bez sekretów krok jest pomijany.
- Migracje z `supabase/migrations/` uruchamia się ręcznie w Supabase → SQL Editor, po kolei i dopiero po wdrożeniu kodu, który ich wymaga.

## Struktura
- `src/app/(site)/` – strona publiczna: start, `/zapisy`, `/polityka-prywatnosci`, `/logowanie`
- `src/app/(app)/admin/` – panel administratora: zgłoszenia, kursanci (przełącznik dostępu), cennik i oferta, ogłoszenia
- `src/app/(app)/panel/` – panel kursanta
- `src/app/actions/` – akcje serwera (zapis zgłoszenia, logowanie, akcje admina)
- `src/lib/auth.ts` – odczyt zalogowanego użytkownika i sprawdzanie roli (`requireUser`, `requireAdmin`)
- `src/components/enroll/` – formularz „Zapisz się na kurs” (3 kroki, panel z boku / od dołu na telefonie)
- `src/app/actions/enroll.ts` – zapis zgłoszenia do Supabase (tabela `enrollments`, RLS)
- `src/content/site.ts` – dane firmy w jednym miejscu
- `supabase/migrations/` – schemat bazy z RLS
- `public/brand/` – logo i paleta z oryginalnego logo OSK

## Narzędzia dla Claude Code
- `.claude/settings.json` włącza wtyczkę **frontend-design** (oficjalny marketplace Anthropic).
- `.mcp.json` dodaje serwer **Playwright MCP** (wymaga Node.js LTS).
- Przy pierwszym otwarciu repo w Claude Code zaakceptuj zaufanie do folderu, potem sprawdź `/plugin` i `/mcp`.
- 21st.dev MCP (opcjonalny) dodaj tylko lokalnie, bo wymaga prywatnego klucza API: `npx @21st-dev/cli@latest init --client claude --write`.

## Publikacja
- Hosting: Vercel (projekt `osk-janiczek`), automatyczny podgląd dla każdej gałęzi i PR, produkcja z `main`.
- Zmienne środowiskowe w Vercelu: `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY` (klucz publishable), `SUPABASE_SECRET_KEY` (klucz secret, tylko serwer: zakładanie kont i reset haseł). Po zmianie zmiennych potrzebne jest nowe wdrożenie.

## Konta i role
- Publiczna rejestracja w Supabase jest wyłączona. Konta kursantów zakłada admin w panelu (`/admin/kursanci/nowy`), system generuje hasło tymczasowe, kursant zmienia je przy pierwszym logowaniu.
- Nowy administrator: konto w Supabase (Authentication, Users, Create new user), potem w SQL Editor: `insert into public.profiles (id, role, email, first_name) select id, 'admin', email, 'Imię' from auth.users where email = '...' on conflict (id) do update set role = 'admin', is_active = true;`
- Wyłączenie dostępu (`is_active = false`) odbiera wszystkie uprawnienia w RLS i blokuje logowanie.
