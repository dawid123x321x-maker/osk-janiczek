"use client";

import { useCallback, useEffect, useRef, useState, useTransition } from "react";
import { useOffline } from "next/offline";
import { cn } from "@/lib/utils";
import { EXAM, type Choice, type ExamQuestion } from "@/lib/exam/types";

type Phase = "read" | "play" | "answer";

type Props = {
  questions: ExamQuestion[];
  /** Index of the first unanswered question (resuming after a refresh). */
  startIndex: number;
  /** Exam start, ms since epoch. The 25 minutes count from here. */
  startedAt: number;
  /** Saves one answer. May resolve to `{ ok: false }` or throw: the runner then retries. */
  submitAnswer: (idx: number, choice: Choice | null) => Promise<unknown>;
  /** Closes the exam. Same retry rules as `submitAnswer`. */
  finish: () => Promise<unknown>;
  /** Shown in the header, e.g. "Egzamin próbny" or "Demo egzaminu". */
  label: string;
};

/**
 * Repeats a server call until it succeeds, waiting 1, 2, 4, 8, 8… s between tries.
 * A phone losing signal for a moment must not lose an answer: the server accepts answers
 * strictly in order, so one lost answer would reject every answer after it.
 */
async function untilSaved(call: () => Promise<unknown>, setRetrying: (v: boolean) => void) {
  for (let attempt = 0; ; attempt++) {
    try {
      const r = await call();
      const failed = typeof r === "object" && r !== null && "ok" in r && r.ok === false;
      if (!failed) {
        setRetrying(false);
        return;
      }
    } catch {
      // Network error: try again below.
    }
    setRetrying(true);
    await new Promise((done) => setTimeout(done, Math.min(1000 * 2 ** attempt, 8000)));
  }
}

const pad = (n: number) => String(n).padStart(2, "0");
const clock = (s: number) => `${pad(Math.floor(s / 60))}:${pad(s % 60)}`;

export function ExamRunner({
  questions,
  startIndex,
  startedAt,
  submitAnswer,
  finish,
  label,
}: Props) {
  const [idx, setIdx] = useState(startIndex);
  const [now, setNow] = useState(() => Date.now());
  const [pending, startTransition] = useTransition();
  const lock = useRef(false);
  const timeUp = useRef(false);
  const [retrying, setRetrying] = useState(false);
  // Lost connection: Next.js holds the call and repeats it. Server errors are repeated by untilSaved.
  const noConnection = useOffline();

  const q = questions[idx];
  const left = Math.max(
    0,
    Math.round((startedAt + EXAM.totalSeconds * 1000 - now) / 1000),
  );

  useEffect(() => {
    const id = setInterval(() => setNow(Date.now()), 250);
    return () => clearInterval(id);
  }, []);

  const next = useCallback(
    (picked: Choice | null) => {
      if (lock.current) return;
      lock.current = true;
      const current = idx;
      startTransition(async () => {
        await untilSaved(() => submitAnswer(current, picked), setRetrying);
        if (current + 1 >= questions.length || timeUp.current) {
          await untilSaved(finish, setRetrying);
        } else {
          lock.current = false;
          setIdx(current + 1);
        }
      });
    },
    [idx, questions.length, submitAnswer, finish],
  );

  // Whole exam time is up. An answer still being saved closes the exam when it is done.
  useEffect(() => {
    if (left > 0) return;
    timeUp.current = true;
    if (lock.current) return;
    lock.current = true;
    startTransition(async () => {
      await untilSaved(finish, setRetrying);
    });
  }, [left, finish]);

  if (!q) return null;
  const isBasic = q.scope === "basic";
  const basicDone = Math.min(idx, EXAM.basicCount);
  const specialistDone = Math.max(0, idx - EXAM.basicCount);

  return (
    <div data-own-offline className="mx-auto flex min-h-dvh max-w-[1100px] flex-col">
      {/* Status bar, as on the WORD exam station */}
      <header className="sticky top-0 z-10 border-b border-navy-900/10 bg-white/95 backdrop-blur">
        <div className="flex items-center justify-between gap-3 px-4 py-3 sm:px-6">
          <div className="min-w-0">
            <p className="truncate text-[13px] font-medium text-slate-600">
              {label}, kategoria B
            </p>
            <p className="text-[14px] font-semibold text-navy-950">
              Wartość punktowa: {q.points}
            </p>
          </div>
          <div className="text-right">
            <p className="text-[12px] text-slate-600">Czas do końca</p>
            <p
              className={cn(
                "font-display text-[24px] leading-none font-extrabold tabular",
                left < 120 ? "text-red-700" : "text-navy-950",
              )}
            >
              {clock(left)}
            </p>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-px border-t border-navy-900/10 bg-navy-900/10 text-[13px]">
          <Counter
            label="Podstawowe"
            done={isBasic ? basicDone + 1 : EXAM.basicCount}
            total={EXAM.basicCount}
            active={isBasic}
          />
          <Counter
            label="Specjalistyczne"
            done={isBasic ? 0 : specialistDone + 1}
            total={EXAM.specialistCount}
            active={!isBasic}
          />
        </div>
        {(noConnection || retrying) && (
          <p
            role="status"
            className="border-t border-red-200 bg-red-50 px-4 py-2 text-[14px] font-medium text-red-800 sm:px-6"
          >
            {noConnection
              ? "Brak połączenia z internetem. Twoja odpowiedź zapisze się sama, gdy wróci zasięg."
              : "Nie udało się zapisać odpowiedzi. Jest zapamiętana, ponawiam zapis…"}
          </p>
        )}
      </header>
      <QuestionStep
        key={q.id}
        q={q}
        now={now}
        pending={pending}
        isLast={idx + 1 === questions.length}
        onNext={next}
      />
    </div>
  );
}

function QuestionStep({
  q,
  now,
  pending,
  isLast,
  onNext,
}: {
  q: ExamQuestion;
  now: number;
  pending: boolean;
  isLast: boolean;
  onNext: (choice: Choice | null) => void;
}) {
  const isBasic = q.scope === "basic";
  const [choice, setChoice] = useState<Choice | null>(null);
  const [phase, setPhase] = useState<Phase>(isBasic ? "read" : "answer");
  const [phaseEnds, setPhaseEnds] = useState(
    () =>
      Date.now() +
      (isBasic ? EXAM.basicReadSeconds : EXAM.specialistSeconds) * 1000,
  );
  const videoRef = useRef<HTMLVideoElement>(null);
  const fired = useRef(false);

  const phaseLeft = Math.max(0, Math.ceil((phaseEnds - now) / 1000));
  const phaseTotal =
    phase === "read"
      ? EXAM.basicReadSeconds
      : isBasic
        ? EXAM.basicAnswerSeconds
        : EXAM.specialistSeconds;

  const toAnswer = useCallback(() => {
    setPhase("answer");
    setPhaseEnds(Date.now() + EXAM.basicAnswerSeconds * 1000);
  }, []);

  const startPlayback = useCallback(() => {
    const v = videoRef.current;
    if (q.media?.kind === "video" && v) {
      setPhase("play");
      v.currentTime = 0;
      v.play().catch(toAnswer); // autoplay refused: go straight to answering
    } else {
      toAnswer();
    }
  }, [q, toAnswer]);

  const submit = useCallback(
    (picked: Choice | null) => {
      if (fired.current) return;
      fired.current = true;
      onNext(picked);
    },
    [onNext],
  );

  // Phase timers run off the parent clock.
  useEffect(() => {
    if (phase === "play" || now < phaseEnds) return;
    if (phase === "read") startPlayback();
    else submit(choice);
  }, [now, phase, phaseEnds, startPlayback, submit, choice]);

  const options: { value: Choice; label: string; text?: string }[] = q.answers
    ? (["A", "B", "C"] as const).map((k) => ({
        value: k,
        label: k,
        text: q.answers![k],
      }))
    : [
        { value: "T", label: "Tak" },
        { value: "N", label: "Nie" },
      ];

  return (
    <main className="flex flex-1 flex-col gap-5 px-4 pt-4 pb-32 sm:px-6 lg:grid lg:grid-cols-[1.35fr_1fr] lg:gap-8 lg:pt-8 lg:pb-12">
      <div>
        <Media
          question={q}
          videoRef={videoRef}
          phase={phase}
          // Start buffering the video only in the last seconds of reading time,
          // so questions skipped early never download the film.
          warm={phase !== "read" || phaseLeft <= VIDEO_WARMUP_SECONDS}
          onEnded={toAnswer}
        />
      </div>

      <div className="flex flex-col gap-5">
        <PhaseBar
          phase={phase}
          isBasic={isBasic}
          left={phaseLeft}
          total={phaseTotal}
          hasVideo={q.media?.kind === "video"}
        />

        <h1 className="text-[19px] leading-snug font-semibold text-navy-950 sm:text-[21px]">
          {q.text}
        </h1>

        <div
          className={cn(
            "grid gap-3",
            q.answers ? "grid-cols-1" : "grid-cols-2",
          )}
        >
          {options.map((o) => (
            <button
              key={o.value}
              type="button"
              onClick={() => setChoice(o.value)}
              aria-pressed={choice === o.value}
              className={cn(
                "flex min-h-14 items-center gap-3 rounded-2xl px-4 py-3 text-left text-[16px] font-medium ring-1 transition ring-inset",
                choice === o.value
                  ? "bg-navy-900 text-white ring-navy-900"
                  : "bg-white text-navy-950 ring-navy-900/15 hover:ring-navy-900/40",
                !q.answers && "justify-center text-[18px] font-bold",
              )}
            >
              {q.answers && (
                <span
                  className={cn(
                    "grid size-8 shrink-0 place-items-center rounded-full text-[14px] font-bold",
                    choice === o.value
                      ? "bg-gold-500 text-navy-950"
                      : "bg-navy-100 text-navy-900",
                  )}
                >
                  {o.label}
                </span>
              )}
              <span>{o.text ?? o.label}</span>
            </button>
          ))}
        </div>

        <div className="fixed inset-x-0 bottom-0 z-10 border-t border-navy-900/10 bg-white/95 px-4 py-3 backdrop-blur lg:static lg:border-0 lg:bg-transparent lg:p-0">
          <div className="mx-auto flex max-w-[1100px] gap-3">
            {phase === "read" && (
              <button
                type="button"
                onClick={startPlayback}
                className="h-13 flex-1 rounded-full px-5 text-[15px] font-semibold text-navy-900 ring-1 ring-navy-900/20 ring-inset hover:bg-navy-900/5"
              >
                {q.media?.kind === "video" ? "Start filmu" : "Do odpowiedzi"}
              </button>
            )}
            <button
              type="button"
              onClick={() => submit(choice)}
              disabled={pending}
              className="h-13 flex-1 rounded-full bg-gold-500 px-5 text-[15px] font-bold text-navy-950 shadow-[inset_0_-2px_0_rgba(15,29,56,0.18)] hover:bg-gold-400 disabled:opacity-60"
            >
              {isLast ? "Zakończ egzamin" : "Następne pytanie"}
            </button>
          </div>
        </div>
      </div>
    </main>
  );
}

function Counter({
  label,
  done,
  total,
  active,
}: {
  label: string;
  done: number;
  total: number;
  active: boolean;
}) {
  return (
    <div
      className={cn(
        "flex items-center justify-between px-4 py-2 sm:px-6",
        active ? "bg-gold-100" : "bg-white",
      )}
    >
      <span className="text-slate-600">{label}</span>
      <span className="font-semibold text-navy-950 tabular">
        {done} z {total}
      </span>
    </div>
  );
}

function PhaseBar({
  phase,
  isBasic,
  left,
  total,
  hasVideo,
}: {
  phase: Phase;
  isBasic: boolean;
  left: number;
  total: number;
  hasVideo: boolean;
}) {
  const label =
    phase === "read"
      ? "Czas na zapoznanie się z pytaniem"
      : phase === "play"
        ? "Trwa film"
        : isBasic
          ? "Czas na odpowiedź"
          : "Czas na pytanie";
  const pct =
    phase === "play" ? 100 : Math.max(0, Math.min(100, (left / total) * 100));
  return (
    <div>
      <div className="flex items-baseline justify-between text-[14px]">
        <span className="text-slate-600">{label}</span>
        {phase !== "play" && (
          <span className="font-semibold text-navy-950 tabular">{left} s</span>
        )}
      </div>
      <div className="mt-2 h-2 overflow-hidden rounded-full bg-navy-100">
        <div
          className={cn(
            "h-full rounded-full transition-[width] duration-300 ease-linear",
            phase === "read" ? "bg-navy-600" : "bg-gold-500",
          )}
          style={{ width: `${pct}%` }}
        />
      </div>
      {phase === "read" && hasVideo && (
        <p className="mt-2 text-[13px] text-slate-600">
          Film uruchomi się sam po 20 sekundach. Możesz go włączyć wcześniej
          przyciskiem „Start filmu”.
        </p>
      )}
    </div>
  );
}

/** Seconds before the end of reading time when the video starts buffering. */
const VIDEO_WARMUP_SECONDS = 8;

function Media({
  question,
  videoRef,
  phase,
  warm,
  onEnded,
}: {
  question: ExamQuestion;
  videoRef: React.RefObject<HTMLVideoElement | null>;
  phase: Phase;
  warm: boolean;
  onEnded: () => void;
}) {
  const m = question.media;
  const isBasic = question.scope === "basic";

  // Specialist questions with video play straight away.
  useEffect(() => {
    if (m?.kind === "video" && !isBasic && videoRef.current)
      void videoRef.current.play().catch(() => {});
  }, [m, isBasic, videoRef]);

  if (!m) {
    return (
      <div className="grid aspect-video place-items-center rounded-3xl bg-navy-100/60 text-[15px] text-slate-600">
        Pytanie bez zdjęcia i filmu
      </div>
    );
  }
  if (m.kind === "image") {
    return (
      // eslint-disable-next-line @next/next/no-img-element -- signed R2 link, not optimisable by next/image
      <img
        src={m.url}
        alt=""
        className="aspect-video w-full rounded-3xl bg-navy-950 object-contain"
      />
    );
  }
  return (
    <div className="relative">
      <video
        key={question.id}
        ref={videoRef}
        src={m.url}
        poster={m.poster ?? undefined}
        muted
        playsInline
        // The poster is the first frame, so nothing is lost before buffering starts.
        preload={warm ? "auto" : m.poster ? "none" : "metadata"}
        controls={false}
        onEnded={isBasic ? onEnded : undefined}
        className={cn(
          "aspect-video w-full rounded-3xl bg-navy-950 object-contain",
          phase === "read" && "opacity-90",
        )}
      />
      {phase === "read" && isBasic && (
        <p className="absolute inset-x-3 bottom-3 rounded-xl bg-navy-950/80 px-3 py-2 text-[13px] leading-snug text-white sm:inset-x-auto sm:left-4 sm:max-w-[60%]">
          To pierwsza klatka filmu. Sytuacja z pytania pojawi się po
          uruchomieniu filmu.
        </p>
      )}
    </div>
  );
}
