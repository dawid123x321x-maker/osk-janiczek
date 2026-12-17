import type { Metadata } from "next";
import Link from "next/link";
import { PageTitle } from "@/components/app/page-title";
import { SignTrainer, type TrainerSign } from "@/components/learn/sign-trainer";
import {
  hasQuotedName,
  SIGN_GROUPS,
  SIGNS,
  type Sign,
} from "@/lib/learn/signs";

export const metadata: Metadata = { title: "Nauka znaków" };

const HINT_MAX = 320;

/** The part of the first regulation unit that speaks about this sign, short enough for a card. */
function hint(s: Sign): string {
  const text = s.meaning[0]?.text ?? "";
  const plain = (t: string) =>
    t.startsWith(`${s.code} – `) ? "" : t.replace(/;$/, ".");
  if (text.length <= HINT_MAX) return plain(text);
  const parts = text.split(/(?<=[;.])\s+(?=\d+\)\s|[A-ZŁŚŻ])/);
  const own = parts.find((p) => p.includes(s.code));
  if (own && own.length <= HINT_MAX && !/:\s*1\)/.test(own))
    return plain(own.replace(/^\d+\)\s*/, ""));
  return "";
}

export default function SignTrainerPage() {
  const signs: TrainerSign[] = SIGNS.filter((s) => s.image).map((s) => ({
    code: s.code,
    group: s.group,
    name: s.name,
    quoted: hasQuotedName(s),
    hint: hint(s),
  }));
  const groups = SIGN_GROUPS.filter((g) => signs.some((s) => s.group === g.id));
  return (
    <div className="space-y-8">
      <Link
        href="/panel/nauka/znaki"
        className="text-[14px] font-semibold text-navy-700 hover:text-navy-950"
      >
        ← Atlas znaków
      </Link>
      <PageTitle
        title="Nauka znaków"
        lead="Fiszki ze wszystkich znaków, także tych, których nie ma w pytaniach egzaminacyjnych, a które spotkasz na egzaminie praktycznym. Zobacz znak, odpowiedz w myślach i sprawdź. Znaki, których jeszcze nie znasz, wracają po kilku kartach."
      />
      <SignTrainer signs={signs} groups={groups} />
      <p className="text-[13px] text-slate-500">
        Postęp zapisuje się na tym urządzeniu. Znaki poziome bez rysunku są
        tylko w atlasie.
      </p>
    </div>
  );
}
