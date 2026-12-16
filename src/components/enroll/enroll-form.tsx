"use client";

import { startTransition, useActionState, useEffect, useRef, useState, type ReactNode } from "react";
import Link from "next/link";
import { submitEnrollment } from "@/app/actions/enroll";
import {
  courseOptions,
  startOptions,
  transmissionOptions,
  type EnrollState,
} from "@/lib/enrollment-schema";
import { Button } from "@/components/ui/button";
import { ArrowIcon, CheckIcon } from "@/components/icons";
import { site } from "@/content/site";
import { cn } from "@/lib/utils";

const steps = ["Kurs", "Dane", "Zgody"] as const;
const fieldStep: Record<string, number> = {
  course: 0,
  transmission: 0,
  preferredStart: 0,
  firstName: 1,
  lastName: 1,
  phone: 1,
  email: 1,
  birthDate: 1,
  hasPkk: 1,
  notes: 2,
  consentData: 2,
};

const initial: EnrollState = { status: "idle" };

export function EnrollForm({ onDone, layout = "sheet" }: { onDone?: () => void; layout?: "sheet" | "page" }) {
  const [state, formAction, pending] = useActionState(submitEnrollment, initial);
  const [step, setStep] = useState(0);
  const [clientErrors, setClientErrors] = useState<Record<string, string>>({});
  const startedAtRef = useRef(0);
  useEffect(() => {
    startedAtRef.current = Date.now();
  }, []);
  const formRef = useRef<HTMLFormElement>(null);
  const stepRefs = useRef<(HTMLFieldSetElement | null)[]>([]);

  const serverErrors = state.status === "error" ? state.fieldErrors ?? {} : {};
  const errors = { ...serverErrors, ...clientErrors };

  // Jump to the first step that has a server-side error (state adjusted during render).
  const [seenState, setSeenState] = useState(state);
  if (seenState !== state) {
    setSeenState(state);
    if (state.status === "error" && state.fieldErrors) {
      const stepsWithErrors = Object.keys(state.fieldErrors).map((k) => fieldStep[k] ?? 2);
      if (stepsWithErrors.length) setStep(Math.min(...stepsWithErrors));
    }
  }

  function validateStep(i: number) {
    const fs = stepRefs.current[i];
    if (!fs) return true;
    const next: Record<string, string> = {};
    fs.querySelectorAll<HTMLInputElement>("input, select, textarea").forEach((el) => {
      if (!el.name || el.checkValidity()) return;
      if (next[el.name]) return;
      next[el.name] = el.dataset.error || el.validationMessage;
    });
    setClientErrors(next);
    if (Object.keys(next).length) {
      fs.querySelector<HTMLElement>(":invalid")?.focus();
      return false;
    }
    return true;
  }

  function goNext() {
    if (validateStep(step)) setStep((s) => Math.min(s + 1, steps.length - 1));
  }

  function clearError(name: string) {
    if (clientErrors[name]) {
      setClientErrors((prev) => {
        const next = { ...prev };
        delete next[name];
        return next;
      });
    }
  }

  if (state.status === "success") {
    return <SuccessView firstName={state.firstName} preview={state.preview} onDone={onDone} layout={layout} />;
  }

  return (
    <form
      ref={formRef}
      noValidate
      onSubmit={(e) => {
        // Submit manually so React does not reset the fields when the server returns an error.
        e.preventDefault();
        if (step < steps.length - 1) return goNext();
        if (!validateStep(step)) return;
        const data = new FormData(e.currentTarget);
        data.set("startedAt", String(startedAtRef.current));
        startTransition(() => formAction(data));
      }}
      onChange={(e) => clearError((e.target as unknown as HTMLInputElement).name)}
      className={cn("flex min-h-0 flex-1 flex-col", layout === "page" && "rounded-[28px] bg-white ring-1 ring-navy-900/10")}
    >
      {/* Honeypot: hidden from people, tempting for bots */}
      <div className="absolute -left-[9999px] h-0 overflow-hidden" aria-hidden>
        <label>
          Firma
          <input type="text" name="company" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      <Stepper step={step} onJump={(i) => i < step && setStep(i)} padded={layout === "page"} />

      <div className={cn("min-h-0 flex-1 overflow-y-auto overscroll-contain px-6 pb-6 sm:px-8", layout === "page" && "pt-2")}>
        {/* Step 1: course */}
        <fieldset ref={(el) => { stepRefs.current[0] = el; }} hidden={step !== 0} className="space-y-7">
          <legend className="sr-only">Wybór kursu</legend>
          <Group label="Kurs" error={errors.course}>
            <div className="grid gap-2.5">
              {courseOptions.map((o, i) => (
                <ChoiceCard key={o.value} name="course" value={o.value} defaultChecked={i === 0} autoFocus={i === 0}>
                  <span className="block font-semibold text-navy-950">{o.label}</span>
                  <span className="mt-0.5 block text-sm text-slate-600">{o.hint}</span>
                </ChoiceCard>
              ))}
            </div>
          </Group>
          <Group label="Skrzynia biegów">
            <Segmented name="transmission" options={transmissionOptions} defaultValue="manual" />
          </Group>
          <Group label="Kiedy chcesz zacząć?">
            <Segmented name="preferredStart" options={startOptions} defaultValue="asap" />
          </Group>
        </fieldset>

        {/* Step 2: personal data */}
        <fieldset ref={(el) => { stepRefs.current[1] = el; }} hidden={step !== 1} className="space-y-4">
          <legend className="sr-only">Dane kontaktowe</legend>
          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="Imię" name="firstName" error={errors.firstName} autoComplete="given-name" minLength={2} required data-error="Podaj imię" />
            <Field label="Nazwisko" name="lastName" error={errors.lastName} autoComplete="family-name" minLength={2} required data-error="Podaj nazwisko" />
          </div>
          <Field
            label="Telefon"
            name="phone"
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            placeholder="600 100 200"
            pattern="^(\+?48)?[\s\-]?\d{3}[\s\-]?\d{3}[\s\-]?\d{3}$"
            required
            data-error="Podaj poprawny numer telefonu, np. 600 100 200"
            error={errors.phone}
          />
          <Field label="E-mail" name="email" type="email" autoComplete="email" required data-error="Podaj poprawny adres e-mail" error={errors.email} />
          <Field label="Data urodzenia" name="birthDate" type="date" autoComplete="bday" required data-error="Podaj datę urodzenia" error={errors.birthDate} />
          <Group label="Czy masz już numer PKK?" hint="Profil Kandydata na Kierowcę zakładany w starostwie. Nie masz? Pomożemy.">
            <Segmented
              name="hasPkk"
              defaultValue="no"
              options={[
                { value: "yes", label: "Tak" },
                { value: "no", label: "Nie" },
                { value: "unknown", label: "Nie wiem" },
              ]}
            />
          </Group>
        </fieldset>

        {/* Step 3: consents */}
        <fieldset ref={(el) => { stepRefs.current[2] = el; }} hidden={step !== 2} className="space-y-5">
          <legend className="sr-only">Uwagi i zgody</legend>
          <label className="block">
            <span className="mb-1.5 block text-sm font-medium text-navy-900">
              Uwagi <span className="font-normal text-slate-600">(opcjonalnie)</span>
            </span>
            <textarea
              name="notes"
              rows={3}
              maxLength={1000}
              placeholder="Np. preferowane godziny kontaktu"
              className="w-full resize-none rounded-2xl border border-navy-900/15 bg-white px-4 py-3 text-[15px] text-navy-950 placeholder:text-slate-600/60 focus:border-navy-600 focus:outline-none focus:ring-4 focus:ring-navy-600/10"
            />
          </label>
          <Consent
            name="consentData"
            required
            data-error="Ta zgoda jest wymagana, abyśmy mogli się z Tobą skontaktować"
            error={errors.consentData}
          >
            Wyrażam zgodę na przetwarzanie moich danych osobowych przez {site.legalName} w celu kontaktu i obsługi
            zapisu na kurs. Szczegóły w{" "}
            <Link href="/polityka-prywatnosci" target="_blank" className="font-medium text-navy-800 underline underline-offset-2">
              polityce prywatności
            </Link>
            . <span className="text-navy-950">*</span>
          </Consent>
          <Consent name="consentMarketing">
            Chcę otrzymywać informacje o nowych kursach i terminach (SMS lub e-mail). Zgodę mogę wycofać w każdej chwili.
          </Consent>
        </fieldset>
      </div>

      <div
        className={cn(
          "shrink-0 border-t border-navy-900/10 bg-paper/95 px-6 py-4 backdrop-blur sm:px-8",
          layout === "page" && "rounded-b-[28px] bg-white",
        )}
      >
        {state.status === "error" && (
          <p role="alert" className="mb-3 rounded-xl bg-red-50 px-3.5 py-2.5 text-sm text-red-700">
            {state.message}
          </p>
        )}
        <div className="flex items-center gap-3">
          {step > 0 && (
            <Button type="button" variant="ghost-dark" onClick={() => setStep((s) => s - 1)}>
              Wstecz
            </Button>
          )}
          <span className="ml-auto text-xs text-slate-600 tabular">
            Krok {step + 1} z {steps.length}
          </span>
          {step < steps.length - 1 ? (
            <Button type="button" variant="navy" onClick={goNext} className="group">
              Dalej <ArrowIcon className="size-4" />
            </Button>
          ) : (
            <Button type="submit" variant="gold" disabled={pending}>
              {pending ? "Wysyłanie…" : "Wyślij zgłoszenie"}
            </Button>
          )}
        </div>
      </div>
    </form>
  );
}

function Stepper({ step, onJump, padded }: { step: number; onJump: (i: number) => void; padded?: boolean }) {
  return (
    <ol className={cn("flex shrink-0 gap-2 px-6 pt-3 pb-6 sm:px-8", padded && "pt-6")} aria-label="Postęp formularza">
      {steps.map((label, i) => (
        <li key={label} className="flex-1">
          <button
            type="button"
            onClick={() => onJump(i)}
            disabled={i >= step}
            aria-current={i === step ? "step" : undefined}
            className="w-full text-left disabled:cursor-default"
          >
            <span className={cn("block h-1 rounded-full transition-colors", i <= step ? "bg-navy-800" : "bg-navy-900/10")} />
            <span className={cn("mt-2 block text-xs font-medium", i <= step ? "text-navy-900" : "text-slate-600/70")}>
              {i + 1}. {label}
            </span>
          </button>
        </li>
      ))}
    </ol>
  );
}

function Group({ label, hint, error, children }: { label: string; hint?: string; error?: string; children: ReactNode }) {
  return (
    <div role="group" aria-label={label}>
      <p className="mb-2.5 text-sm font-medium text-navy-900">{label}</p>
      {children}
      {hint && <p className="mt-2 text-xs leading-relaxed text-slate-600">{hint}</p>}
      {error && <p className="mt-2 text-sm text-red-700">{error}</p>}
    </div>
  );
}

function ChoiceCard({
  name,
  value,
  defaultChecked,
  autoFocus,
  children,
}: {
  name: string;
  value: string;
  defaultChecked?: boolean;
  autoFocus?: boolean;
  children: ReactNode;
}) {
  return (
    <label className="group relative flex cursor-pointer items-center gap-4 rounded-2xl border border-navy-900/12 bg-white px-4 py-3.5 transition hover:border-navy-900/30 has-[:checked]:border-navy-800 has-[:checked]:ring-4 has-[:checked]:ring-navy-800/10">
      <input
        type="radio"
        name={name}
        value={value}
        defaultChecked={defaultChecked}
        required
        className="peer sr-only"
        data-autofocus={autoFocus ? "" : undefined}
      />
      <span className="min-w-0 flex-1">{children}</span>
      <span className="grid size-6 shrink-0 place-items-center rounded-full border border-navy-900/20 text-transparent transition peer-checked:border-navy-800 peer-checked:bg-navy-800 peer-checked:text-gold-500 peer-focus-visible:ring-2 peer-focus-visible:ring-gold-500">
        <CheckIcon className="size-3.5" strokeWidth={2.5} />
      </span>
    </label>
  );
}

function Segmented({
  name,
  options,
  defaultValue,
}: {
  name: string;
  options: readonly { value: string; label: string }[];
  defaultValue: string;
}) {
  return (
    <div className="flex flex-wrap gap-2">
      {options.map((o) => (
        <label key={o.value} className="cursor-pointer">
          <input type="radio" name={name} value={o.value} defaultChecked={o.value === defaultValue} className="peer sr-only" />
          <span className="block rounded-full border border-navy-900/15 bg-white px-4 py-2 text-sm font-medium text-navy-900 transition peer-checked:border-navy-800 peer-checked:bg-navy-800 peer-checked:text-white peer-focus-visible:ring-2 peer-focus-visible:ring-gold-500 hover:border-navy-900/35">
            {o.label}
          </span>
        </label>
      ))}
    </div>
  );
}

function Field({
  label,
  name,
  error,
  className,
  ...props
}: React.ComponentProps<"input"> & { label: string; name: string; error?: string; "data-error"?: string }) {
  const id = `f-${name}`;
  return (
    <div className={className}>
      <label htmlFor={id} className="mb-1.5 block text-sm font-medium text-navy-900">
        {label}
      </label>
      <input
        id={id}
        name={name}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? `${id}-err` : undefined}
        className={cn(
          "h-12 w-full rounded-2xl border bg-white px-4 text-[16px] text-navy-950 placeholder:text-slate-600/50 focus:outline-none focus:ring-4",
          error
            ? "border-red-600/60 focus:ring-red-600/10"
            : "border-navy-900/15 focus:border-navy-600 focus:ring-navy-600/10",
        )}
        {...props}
      />
      {error && (
        <p id={`${id}-err`} className="mt-1.5 text-sm text-red-700">
          {error}
        </p>
      )}
    </div>
  );
}

function Consent({
  name,
  error,
  children,
  ...props
}: React.ComponentProps<"input"> & { name: string; error?: string; children: ReactNode; "data-error"?: string }) {
  return (
    <div>
      <label className="flex cursor-pointer gap-3 text-[13px] leading-relaxed text-slate-600">
        <input
          type="checkbox"
          name={name}
          className="peer sr-only"
          aria-invalid={error ? true : undefined}
          {...props}
        />
        <span
          aria-hidden
          className={cn(
            "mt-0.5 grid size-5 shrink-0 place-items-center rounded-md border bg-white text-transparent transition peer-checked:border-navy-800 peer-checked:bg-navy-800 peer-checked:text-gold-500 peer-focus-visible:ring-2 peer-focus-visible:ring-gold-500",
            error ? "border-red-600/70" : "border-navy-900/25",
          )}
        >
          <CheckIcon className="size-3.5" strokeWidth={2.75} />
        </span>
        <span>{children}</span>
      </label>
      {error && <p className="mt-1.5 pl-8 text-sm text-red-700">{error}</p>}
    </div>
  );
}

function SuccessView({
  firstName,
  preview,
  onDone,
  layout,
}: {
  firstName: string;
  preview?: boolean;
  onDone?: () => void;
  layout: "sheet" | "page";
}) {
  return (
    <div
      role="status"
      className={cn("flex-1 overflow-y-auto px-6 pt-4 pb-8 sm:px-8", layout === "page" && "rounded-[28px] bg-white py-10 ring-1 ring-navy-900/10")}
    >
      <span className="grid size-14 place-items-center rounded-full bg-gold-500 text-navy-950">
        <CheckIcon className="size-7" strokeWidth={2.25} />
      </span>
      <h3 className="font-display mt-6 text-2xl font-bold text-navy-950">
        Dziękujemy{firstName ? `, ${firstName}` : ""}!
      </h3>
      <p className="mt-3 text-[15px] leading-relaxed text-slate-600">
        Zgłoszenie dotarło do ośrodka. Oddzwonimy, żeby ustalić szczegóły i termin startu.
      </p>
      {preview && (
        <p className="mt-4 rounded-xl bg-gold-100 px-3.5 py-2.5 text-xs text-navy-900">
          Tryb podglądu: baza danych nie jest jeszcze podłączona, zgłoszenie nie zostało zapisane.
        </p>
      )}
      <div className="mt-8 rounded-2xl bg-navy-900 p-5 text-white">
        <p className="font-display text-[15px] font-bold text-gold-500">Co dalej</p>
        <ol className="mt-4 space-y-4 text-[14px] leading-relaxed text-white/85">
          <li className="flex gap-3">
            <span className="font-display text-gold-500">1</span>
            Zrób badanie lekarskie u lekarza uprawnionego do badań kierowców.
          </li>
          <li className="flex gap-3">
            <span className="font-display text-gold-500">2</span>
            Złóż wniosek o PKK w Starostwie Powiatowym w Bochni lub przez internet (gov.pl).
          </li>
          <li className="flex gap-3">
            <span className="font-display text-gold-500">3</span>
            Przekaż nam numer PKK, a my zaplanujemy start kursu.
          </li>
        </ol>
      </div>
      <p className="mt-6 text-sm text-slate-600">
        Pytania? Zadzwoń:{" "}
        <a href={site.phoneHref} className="font-semibold text-navy-900 underline underline-offset-2">
          {site.phone}
        </a>
      </p>
      {onDone && (
        <Button type="button" variant="navy" className="mt-8 w-full" onClick={onDone}>
          Zamknij
        </Button>
      )}
    </div>
  );
}
