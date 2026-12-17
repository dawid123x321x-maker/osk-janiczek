"use client";

import { useRouter } from "next/navigation";
import { answerExam, finishExam } from "@/app/actions/exam";
import type { ExamQuestion } from "@/lib/exam/types";
import { ExamRunner } from "./exam-runner";

export function ExamSession({
  attemptId,
  questions,
  startIndex,
  startedAt,
}: {
  attemptId: string;
  questions: ExamQuestion[];
  startIndex: number;
  startedAt: number;
}) {
  const router = useRouter();
  return (
    <ExamRunner
      label="Egzamin próbny"
      questions={questions}
      startIndex={startIndex}
      startedAt={startedAt}
      submitAnswer={(idx, choice) => answerExam(attemptId, idx, choice)}
      finish={async () => {
        const r = await finishExam(attemptId);
        if (r.ok) router.push(`/panel/egzamin/${attemptId}/wynik`);
        return r;
      }}
    />
  );
}
