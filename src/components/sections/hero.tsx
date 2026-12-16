import { EnrollButton } from "@/components/enroll/enroll-button";
import { PhoneIcon } from "@/components/icons";
import { buttonClass } from "@/components/ui/button";
import { site } from "@/content/site";

/**
 * Signature element: the inverted double-stroke triangle from the logo, which is also
 * the shape of the "give way" sign. Shown from tablet width up; phones get a clean,
 * text-first hero. Everything else on the page stays quiet.
 */
export function Hero() {
  return (
    <section className="relative overflow-hidden bg-navy-950 text-white">
      <svg
        aria-hidden
        className="pointer-events-none absolute hidden sm:block sm:top-24 sm:-right-[30%] sm:w-[95%] sm:opacity-40 lg:top-[132px] lg:-right-[3%] lg:w-[50%] lg:opacity-100"
        viewBox="0 0 900 780"
        fill="none"
      >
        <path className="hero-stroke" d="M30 30H870L450 750Z" stroke="#E6D023" strokeWidth="14" strokeLinejoin="round" />
        <path className="hero-stroke hero-stroke-2" d="M118 76H782L450 646Z" stroke="#fff" strokeWidth="3.5" strokeLinejoin="round" />
      </svg>

      <div className="relative mx-auto grid max-w-[1240px] gap-12 px-5 pt-32 pb-16 sm:px-8 sm:pt-44 sm:pb-24 lg:min-h-[760px] lg:grid-cols-[1.15fr_1fr] lg:items-center lg:pt-32">
        <div>
          <h1 className="font-display rise text-[40px] leading-[1.02] font-extrabold tracking-[-0.025em] sm:text-[64px] lg:text-[78px]">
            Kurs prawa jazdy kat.&nbsp;B w&nbsp;Żegocinie
          </h1>
          <p className="rise rise-1 mt-7 max-w-[32rem] text-[17px] leading-relaxed text-white/75 sm:text-[19px]">
            Jeździsz z instruktorem po drogach, które znasz, a teorii uczysz się w telefonie na oficjalnych pytaniach
            egzaminacyjnych.
          </p>
          <div className="rise rise-2 mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
            <EnrollButton size="lg" withArrow={false} />
            <a href={site.phoneHref} className={buttonClass({ variant: "ghost-light", size: "lg" })}>
              <PhoneIcon className="size-[18px] text-gold-500" />
              <span className="tabular">Zadzwoń: {site.phone}</span>
            </a>
          </div>

          <p className="rise rise-3 mt-12 max-w-md border-l-2 border-gold-500 pl-4 text-[15px] leading-relaxed text-white/70">
            Laureat konkursu Orły Nauki Jazdy 2024. Kursanci oceniają nas na{" "}
            <a href={site.rating.url} target="_blank" rel="noreferrer" className="font-semibold text-white underline decoration-white/30 underline-offset-4 hover:decoration-gold-500">
              {site.rating.score}/{site.rating.scale}
            </a>{" "}
            ({site.rating.count} opinii).
          </p>
        </div>

      </div>
    </section>
  );
}
