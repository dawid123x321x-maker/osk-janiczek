"use client";

import { useState } from "react";

/** Shows a freshly generated temporary password once, with a copy button. */
export function TempPassword({ email, password }: { email?: string; password: string }) {
  const [copied, setCopied] = useState(false);
  const text = email ? `Login: ${email}\nHasło tymczasowe: ${password}` : password;
  return (
    <div className="rounded-3xl bg-navy-950 p-6 text-white">
      <p className="text-[14px] text-white/70">Przekaż kursantowi te dane. Hasło widać tylko teraz, przy pierwszym logowaniu kursant ustawi własne.</p>
      <dl className="mt-4 space-y-2">
        {email && (
          <div className="flex flex-wrap gap-x-3">
            <dt className="text-white/60">Login</dt>
            <dd className="font-semibold break-all">{email}</dd>
          </div>
        )}
        <div className="flex flex-wrap items-baseline gap-x-3">
          <dt className="text-white/60">Hasło</dt>
          <dd className="font-mono text-[22px] font-semibold tracking-wider text-gold-500">{password}</dd>
        </div>
      </dl>
      <button
        type="button"
        onClick={async () => {
          await navigator.clipboard.writeText(text);
          setCopied(true);
        }}
        className="mt-5 h-10 rounded-full bg-white/10 px-4 text-[14px] font-semibold hover:bg-white/15"
      >
        {copied ? "Skopiowano" : "Kopiuj dane"}
      </button>
    </div>
  );
}
