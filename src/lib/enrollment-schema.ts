import { z } from "zod";

export const startOptions = [
  { value: "asap", label: "Jak najszybciej" },
  { value: "1-3m", label: "W ciągu 1–3 miesięcy" },
  { value: "later", label: "Później" },
] as const;

export const courseOptions = [
  { value: "B", label: "Kurs kat. B", hint: "Teoria i jazdy, a do tego 2 h jazdy gratis" },
  { value: "B-extra", label: "Jazdy doszkalające", hint: "Dla osób po kursie lub z prawem jazdy" },
] as const;

/** Between 14 and 90 years old: catches typos like 2052 or 1205, lets in anyone who could start a course. */
function plausibleBirthDate(iso: string) {
  const age = (Date.now() - new Date(iso).getTime()) / (365.25 * 24 * 3600 * 1000);
  return age >= 14 && age <= 90;
}

const phoneRegex = /^(\+?48)?[\s-]?\d{3}[\s-]?\d{3}[\s-]?\d{3}$/;

export const enrollmentSchema = z.object({
  course: z.enum(["B", "B-extra"], { error: "Wybierz kurs" }),
  preferredStart: z.enum(["asap", "1-3m", "later"]),
  firstName: z.string().trim().min(2, "Podaj imię").max(60),
  lastName: z.string().trim().min(2, "Podaj nazwisko").max(80),
  phone: z.string().trim().regex(phoneRegex, "Podaj poprawny numer telefonu, np. 600 100 200"),
  email: z.email("Podaj poprawny adres e-mail").max(120),
  birthDate: z.iso.date("Podaj datę urodzenia").refine(plausibleBirthDate, "Sprawdź datę urodzenia"),
  hasPkk: z.enum(["yes", "no", "unknown"]),
  notes: z.string().trim().max(1000).optional().or(z.literal("")),
  consentData: z.literal("on", { error: "Zaznacz, abyśmy mogli się z Tobą skontaktować" }),
  consentMarketing: z.literal("on").optional(),
});

export type EnrollmentInput = z.infer<typeof enrollmentSchema>;

export type EnrollState =
  | { status: "idle" }
  | { status: "error"; message: string; fieldErrors?: Record<string, string> }
  | { status: "success"; firstName: string; preview?: boolean };
