# OSK Piotr Janiczek

Strona internetowa, panel kursanta i panel administratora ośrodka szkolenia kierowców OSK Piotr Janiczek (Żegocina).

## Uruchomienie lokalne
```bash
npm install
cp .env.example .env.local   # uzupełnij klucze Supabase (bez nich formularz działa w trybie podglądu)
npm run dev                  # http://localhost:3000
```

## Struktura
- `src/app/(site)/` – strona publiczna: start, `/zapisy`, `/polityka-prywatnosci`, `/logowanie` (panel kursanta w etapie 2)
- `src/components/enroll/` – formularz „Zapisz się na kurs” (3 kroki, panel z boku / od dołu na telefonie)
- `src/app/actions/enroll.ts` – zapis zgłoszenia do Supabase (tabela `enrollments`, RLS)
- `src/content/site.ts` – dane firmy w jednym miejscu (pola `VERIFY` do potwierdzenia u właściciela)
- `supabase/migrations/` – schemat bazy z RLS
- `public/brand/` – logo i paleta z oryginalnego logo OSK

## Narzędzia dla Claude Code
- `.claude/settings.json` włącza wtyczkę **frontend-design** (oficjalny marketplace Anthropic).
- `.mcp.json` dodaje serwer **Playwright MCP** (wymaga Node.js LTS).
- Przy pierwszym otwarciu repo w Claude Code zaakceptuj zaufanie do folderu, potem sprawdź `/plugin` i `/mcp`.
- 21st.dev MCP (opcjonalny) dodaj tylko lokalnie, bo wymaga prywatnego klucza API: `npx @21st-dev/cli@latest init --client claude --write`.

## Publikacja
- Hosting: Vercel (projekt `osk-janiczek`), automatyczny podgląd dla każdej gałęzi i PR, produkcja z `main`.
- Zmienne środowiskowe w Vercelu: `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY` (klucz publishable).
