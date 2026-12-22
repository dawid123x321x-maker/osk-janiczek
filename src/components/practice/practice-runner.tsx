"use client";

import Link from "next/link";
import { unstable_rethrow, useRouter } from "next/navigation";
import { useOffline } from "next/offline";
import { useState, useTransition, type ReactNode } from "react";
import { answerPractice, freshMedia } from "@/app/actions/practice";
import { Explanation } from "@/components/learn/explanation";
import type { Choice, ExamQuestion } from "@/lib/exam/types";
import type { LearnLink } from "@/lib/learn/links";
import { cn } from "@/lib/utils";

type Done = {
  given: Choice;
  correct: Choice;
  explanation: string | null;
  source: string | null;
  links: LearnLink[];
};

const label = (c: Choice) => (c === "T" ? "Tak" : c === "N" ? "Nie" : c);

/**
 * Practice by section: answer, see the correct answer at once, move on. No timer.
 * With `finish` (lesson mini-test) the end screen shows those actions instead of the section ones.
 */
export function PracticeRunner({
  questions,
  sectionId,
  sectionName,
  finish,
}: {
  questions: ExamQuestion[];
  sectionId: string;
  sectionName: string;
  finish?: ReactNode;
}) {
  const [idx, setIdx] = useState(0);
  const [results, setResults] = useState<(Done | null)[]>(() =>
    questions.map(() => null),
  );
  // The answer on its way to the server, or the one that could not be saved.
  const [sent, setSent] = useState<Choice | null>(null);
  const [failed, setFailed] = useState(false);
  const offline = useOffline();
  // Signed media links last about an hour; a long series asks for a fresh one once per question.
  const [renewed, setRenewed] = useState<
    Record<number, { media: ExamQuestion["media"]; ready: boolean }>
  >({});
  const [pending, start] = useTransition();
  const router = useRouter();
  const go = (mode: string) => {
    router.push(`/panel/nauka/dzialy/${sectionId}?tryb=${mode}`);
    router.refresh();
  };
  const finished = idx >= questions.length;
  const q = questions[idx];
  const done = results[idx];
  const media = (q && renewed[q.id]?.media) ?? q?.media;
  // The new link can be identical (photo lost with the connection), so the key also changes.
  const mediaKey = q && `${q.id}-${media?.url}-${renewed[q.id]?.ready ?? false}`;
  const renewMedia = () => {
    if (!q || q.id in renewed) return;
    const id = q.id;
    setRenewed((m) => ({ ...m, [id]: { media: q.media, ready: false } }));
    freshMedia(id)
      .then((m) => {
        if (m) setRenewed((x) => ({ ...x, [id]: { media: m, ready: true } }));
      })
      .catch(() => {});
  };

  function answer(c: Choice) {
    if (done || pending) return;
    setFailed(false);
    setSent(c);
    start(async () => {
      // Without a connection this waits and is repeated by Next.js. It throws on server errors.
      const r = await answerPractice(q.id, c).catch((e: unknown) => {
        unstable_rethrow(e); // e.g. redirect to the login page
        return { error: true as const };
      });
      if ("error" in r) return setFailed(true);
      setResults((xs) =>
        xs.map((x, i) => (i === idx ? { given: c, ...r } : x)),
      );
    });
  }

  const good = results.filter((r) => r && r.given === r.correct).length;
  const answered = results.filter(Boolean).length;

  const track = (
    <ol className="flex gap-1" aria-label="Postęp serii">
      {questions.map((x, i) => {
        const r = results[i];
        return (
          <li
            key={x.id}
            className={cn(
              "h-1.5 flex-1 rounded-full",
              r
                ? r.given === r.correct
                  ? "bg-emerald-600"
                  : "bg-red-600"
                : i === idx
                  ? "bg-navy-700"
                  : "bg-navy-900/12",
            )}
          />
        );
      })}
    </ol>
  );

  if (finished) {
    const wrong = answered - good;
    return (
      <section className="space-y-6">
        {track}
        <div className="rounded-3xl bg-navy-950 p-6 text-white sm:p-8">
          <p className="text-[14px] font-semibold tracking-wide text-gold-400 uppercase">
            {finish ? "Test zakończony" : "Seria zakończona"}
          </p>
          <p className="mt-2 font-display text-[44px] leading-none font-extrabold tabular">
            {good}
            <span className="text-white/50"> / {questions.length}</span>
          </p>
          <p className="mt-3 text-[16px] text-white/80">
            {wrong === 0
              ? "Bez błędu. Te pytania masz opanowane."
              : finish
                ? `Błędne odpowiedzi: ${wrong}. Wrócą w kolejnych seriach testu z działu, aż odpowiesz dobrze.`
                : `Błędne odpowiedzi: ${wrong}. Wrócą w kolejnych seriach, aż odpowiesz dobrze. Możesz też od razu je powtórzyć.`}
          </p>
        </div>
        {finish ?? (
          <div className="flex flex-col gap-3 sm:flex-row">
            <button
              type="button"
              onClick={() => go("wszystkie")}
              className="flex h-13 items-center justify-center rounded-full bg-gold-500 px-7 text-[16px] font-bold text-navy-950 hover:bg-gold-400"
            >
              Kolejna seria
            </button>
            {wrong > 0 && (
              <button
                type="button"
                onClick={() => go("bledne")}
                className="flex h-13 items-center justify-center rounded-full bg-white px-7 text-[16px] font-bold text-navy-950 ring-1 ring-navy-900/15 hover:ring-navy-900/35"
              >
                Powtórz błędne
              </button>
            )}
            <Link
              href="/panel/nauka/dzialy"
              className="flex h-13 items-center justify-center rounded-full px-7 text-[16px] font-semibold text-navy-800 hover:underline"
            >
              Wszystkie działy
            </Link>
          </div>
        )}
      </section>
    );
  }

  const choices: Choice[] = q.answers ? ["A", "B", "C"] : ["T", "N"];

  return (
    <section className="space-y-4">
      <div className="space-y-2">
        <div className="flex items-baseline justify-between text-[14px] text-slate-600">
          <span>
            {sectionName}: pytanie{" "}
            <span className="font-semibold text-navy-950 tabular">
              {idx + 1}
            </span>{" "}
            z {questions.length}
          </span>
          <span className="shrink-0 whitespace-nowrap tabular">
            {good} dobrze
          </span>
        </div>
        {track}
      </div>

      <article className="overflow-hidden rounded-3xl bg-white ring-1 ring-navy-900/10">
        {media &&
          (media.kind === "video" ? (
            <video
              key={mediaKey}
              src={media.url}
              poster={media.poster ?? undefined}
              muted
              playsInline
              controls
              preload={media.poster ? "none" : "metadata"}
              onError={renewMedia}
              className="aspect-video w-full bg-navy-950 object-contain"
            />
          ) : (
            // eslint-disable-next-line @next/next/no-img-element -- signed R2 link
            <img
              key={mediaKey}
              src={media.url}
              alt=""
              onError={renewMedia}
              className="aspect-video w-full bg-navy-950 object-contain"
            />
          ))}
        <div className="space-y-4 p-5 sm:p-6">
          <h2 className="text-[18px] leading-snug font-semibold text-navy-950 sm:text-[19px]">
            {q.text}
          </h2>

          <div
            className={cn(q.answers ? "space-y-2" : "grid grid-cols-2 gap-3")}
          >
            {choices.map((c) => {
              const isCorrect = done && c === done.correct;
              const isWrongPick =
                done && c === done.given && c !== done.correct;
              return (
                <button
                  key={c}
                  type="button"
                  disabled={!!done || pending}
                  onClick={() => answer(c)}
                  className={cn(
                    "flex w-full items-start gap-3 rounded-2xl px-4 text-left text-[16px] transition",
                    q.answers
                      ? "py-3.5"
                      : "h-14 items-center justify-center font-bold",
                    pending && c === sent && "ring-2 ring-navy-700",
                    !done &&
                      "bg-navy-100/50 text-navy-950 ring-1 ring-navy-900/10 hover:bg-navy-100 hover:ring-navy-900/30 disabled:opacity-60",
                    isCorrect &&
                      "bg-emerald-50 text-emerald-950 ring-2 ring-emerald-600",
                    isWrongPick && "bg-red-50 text-red-950 ring-2 ring-red-600",
                    done &&
                      !isCorrect &&
                      !isWrongPick &&
                      "bg-navy-100/30 text-slate-500",
                  )}
                >
                  <span className="font-bold">{label(c)}</span>
                  {q.answers && (
                    <span className="flex-1">
                      {q.answers[c as "A" | "B" | "C"]}
                    </span>
                  )}
                </button>
              );
            })}
          </div>

          {pending && offline && sent && (
            <p
              role="status"
              data-own-offline
              className="rounded-2xl bg-gold-100 px-4 py-3 text-[15px] leading-relaxed text-navy-950"
            >
              <span className="font-bold">Twoja odpowiedź: {label(sent)}.</span>{" "}
              Zapisze się sama, gdy wróci internet.
            </p>
          )}

          {failed && sent && (
            <div role="alert" className="rounded-2xl bg-red-50 p-4">
              <p className="text-[15px] leading-relaxed text-red-800">
                Nie udało się zapisać odpowiedzi „{label(sent)}”.
              </p>
              <button
                type="button"
                onClick={() => answer(sent)}
                className="mt-3 h-11 rounded-full bg-navy-950 px-6 text-[15px] font-bold text-white hover:bg-navy-800"
              >
                Spróbuj ponownie
              </button>
            </div>
          )}

          {done && (
            <div
              className={cn(
                "rounded-2xl p-4",
                done.given === done.correct ? "bg-emerald-50" : "bg-red-50",
              )}
            >
              <p
                className={cn(
                  "text-[16px] font-bold",
                  done.given === done.correct
                    ? "text-emerald-800"
                    : "text-red-800",
                )}
              >
                {done.given === done.correct
                  ? "Dobrze"
                  : `Źle. Poprawna odpowiedź: ${label(done.correct)}`}
              </p>
              <Explanation
                text={done.explanation}
                source={done.source}
                links={done.links}
              />
            </div>
          )}

          <p className="text-[13px] text-slate-500">
            {q.points} pkt na egzaminie, nr {q.id} w oficjalnej bazie
          </p>
        </div>
        {done && (
          <div className="border-t border-navy-900/10 p-4 sm:px-6">
            <button
              type="button"
              onClick={() => setIdx(idx + 1)}
              className="h-12 w-full rounded-full bg-navy-950 text-[16px] font-bold text-white hover:bg-navy-800 sm:w-auto sm:px-8"
            >
              {idx + 1 < questions.length
                ? "Następne pytanie"
                : "Zobacz wynik serii"}
            </button>
          </div>
        )}
      </article>
    </section>
  );
}
