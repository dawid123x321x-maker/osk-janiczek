/** Shared layout for the privacy policy and the terms: dark title band and a readable article column. */
export function LegalPage({ title, updated, children }: { title: string; updated: string; children: React.ReactNode }) {
  return (
    <>
      <div className="bg-navy-950 pt-32 pb-16 text-white sm:pt-40">
        <div className="mx-auto max-w-[760px] px-5 sm:px-8">
          <h1 className="font-display text-[34px] leading-[1.05] font-extrabold tracking-[-0.02em] sm:text-[48px]">{title}</h1>
          <p className="mt-4 text-[15px] text-white/70">Obowiązuje od {updated}</p>
        </div>
      </div>
      <article className="mx-auto max-w-[760px] space-y-8 px-5 py-16 text-[16px] leading-[1.7] text-slate-600 sm:px-8 [&_a]:text-navy-800 [&_a]:underline [&_h2]:font-display [&_h2]:text-xl [&_h2]:font-bold [&_h2]:text-navy-950 [&_ol]:list-decimal [&_ol]:space-y-1 [&_ol]:pl-5 [&_strong]:text-navy-950 [&_ul]:list-disc [&_ul]:space-y-1 [&_ul]:pl-5">
        {children}
      </article>
    </>
  );
}
