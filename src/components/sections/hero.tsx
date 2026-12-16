import { Logo } from "@/components/logo";
import { EnrollButton } from "@/components/enroll/enroll-button";
import { PhoneIcon } from "@/components/icons";
import { buttonClass } from "@/components/ui/button";
import { site } from "@/content/site";

/**
 * The OSK logo is the signature element: its inverted double-stroke triangle is
 * also the shape of the "give way" sign. Everything else on the page stays quiet.
 */
export function Hero() {
  return (
    <section className="relative overflow-hidden bg-navy-800 text-white">
      <div className="relative mx-auto grid max-w-[1240px] gap-10 px-5 pt-24 pb-14 sm:px-8 sm:pt-36 sm:pb-24 lg:min-h-[720px] lg:grid-cols-[1.1fr_1fr] lg:items-center lg:gap-16 lg:pt-28">
        <Logo className="rise mx-auto w-[230px] sm:w-[300px] lg:order-2 lg:w-full lg:max-w-[500px]" />

        <div className="lg:order-1">
          <h1 className="font-display rise rise-1 text-balance text-[34px] leading-[1.05] font-extrabold tracking-[-0.02em] sm:text-[48px] lg:text-[56px]">
            Kurs prawa jazdy kat.&nbsp;B
          </h1>
          <p className="rise rise-2 mt-5 max-w-[32rem] text-[17px] leading-relaxed text-white/80 sm:text-[19px]">
            Ośrodek z Żegociny dla całego powiatu bocheńskiego. Jazdy
            szkoleniowe w Nowym Sączu, tam gdzie zdajesz egzamin.
          </p>

          <p className="rise rise-2 mt-6 inline-flex items-center gap-3 rounded-full bg-gold-500 py-2 pr-5 pl-2 text-[15px] font-semibold text-navy-950">
            <span className="font-display rounded-full bg-navy-950 px-3 py-1 text-[13px] text-gold-500">
              2 h
            </span>
            jazdy gratis do każdego kursu
          </p>

          <div className="rise rise-3 mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
            <EnrollButton size="lg" withArrow={false} />
            <a
              href={site.phoneHref}
              className={buttonClass({ variant: "ghost-light", size: "lg" })}
            >
              <PhoneIcon className="size-[18px] text-gold-500" />
              <span className="tabular">Zadzwoń: {site.phone}</span>
            </a>
          </div>

          <p className="rise rise-4 mt-10 max-w-md border-l-2 border-gold-500 pl-4 text-[15px] leading-relaxed text-white/75">
            Laureat konkursu Orły Nauki Jazdy 2024. Kursanci oceniają nas na{" "}
            <a
              href={site.rating.url}
              target="_blank"
              rel="noreferrer"
              className="font-semibold text-white underline decoration-white/30 underline-offset-4 hover:decoration-gold-500"
            >
              {site.rating.score}/{site.rating.scale}
            </a>{" "}
            ({site.rating.count} {opinionsWord(site.rating.count)}).
          </p>
        </div>
      </div>
    </section>
  );
}

/** Polish plural: 1 opinia, 2-4 opinie (not 12-14), else opinii. */
function opinionsWord(n: number) {
  if (n === 1) return "opinia";
  const d = n % 10,
    t = n % 100;
  return d >= 2 && d <= 4 && (t < 12 || t > 14) ? "opinie" : "opinii";
}
