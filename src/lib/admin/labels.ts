export const enrollmentStatuses = [
  { value: "new", label: "Nowe" },
  { value: "contacted", label: "Po kontakcie" },
  { value: "enrolled", label: "Zapisany" },
  { value: "rejected", label: "Rezygnacja" },
] as const;

export type EnrollmentStatus = (typeof enrollmentStatuses)[number]["value"];

export const statusLabel = (s: string) => enrollmentStatuses.find((x) => x.value === s)?.label ?? s;

export const courseLabel: Record<string, string> = { B: "Kurs kat. B", "B-extra": "Jazdy doszkalające" };
export const startLabel: Record<string, string> = { asap: "Jak najszybciej", "1-3m": "Za 1–3 miesiące", later: "Później" };
export const pkkLabel: Record<string, string> = { yes: "Ma PKK", no: "Nie ma PKK", unknown: "Nie wie" };

export const audienceOptions = [
  { value: "both", label: "Strona i panel kursanta" },
  { value: "site", label: "Tylko strona" },
  { value: "students", label: "Tylko panel kursanta" },
] as const;

export function formatDate(iso: string, withTime = false) {
  return new Intl.DateTimeFormat("pl-PL", {
    day: "numeric",
    month: "short",
    year: "numeric",
    ...(withTime ? { hour: "2-digit", minute: "2-digit" } : {}),
    timeZone: "Europe/Warsaw",
  }).format(new Date(iso));
}
