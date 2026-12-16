import { EnrollButton } from "@/components/enroll/enroll-button";
import { PhoneIcon } from "@/components/icons";
import { site } from "@/content/site";

export function Contact() {
  const { lat, lng } = site.geo;
  const d = 0.012;
  const bbox = `${lng - d * 1.6},${lat - d},${lng + d * 1.6},${lat + d}`;
  return (
    <section id="kontakt" className="bg-navy-950 text-white">
      <div className="mx-auto grid max-w-[1240px] lg:grid-cols-2">
        <div className="px-5 py-20 sm:px-8 sm:py-28 lg:pr-16">
          <h2 className="font-display text-[30px] leading-[1.08] font-extrabold tracking-[-0.02em] sm:text-[44px]">
            Zadzwoń albo zapisz się online
          </h2>
          <p className="mt-5 max-w-md text-[17px] leading-relaxed text-white/70">
            Odpowiemy na pytania o kurs, terminy i formalności. Po wysłaniu zgłoszenia oddzwonimy.
          </p>

          <a
            href={site.phoneHref}
            className="font-display tabular mt-10 inline-flex items-center gap-4 text-[34px] font-extrabold tracking-tight text-gold-500 transition hover:text-gold-400 sm:text-5xl"
          >
            <PhoneIcon className="size-8 sm:size-10" strokeWidth={1.5} />
            {site.phone}
          </a>

          <dl className="mt-12 grid gap-8 text-[15px] sm:grid-cols-2">
            <div>
              <dt className="text-white/50">Adres</dt>
              <dd className="mt-1.5 leading-relaxed">
                {site.address.street}
                <br />
                {site.address.postalCode} {site.address.city}
              </dd>
            </div>
            <div>
              <dt className="text-white/50">W internecie</dt>
              <dd className="mt-1.5">
                <a href={site.facebook} target="_blank" rel="noreferrer" className="underline decoration-white/30 underline-offset-4 hover:decoration-gold-500">
                  Facebook
                </a>
              </dd>
            </div>
          </dl>

          <EnrollButton className="mt-12" size="lg" withArrow={false} />
        </div>

        <div className="relative min-h-[360px] bg-navy-900 lg:min-h-full">
          <iframe
            title="Mapa dojazdu do ośrodka w Żegocinie"
            src={`https://www.openstreetmap.org/export/embed.html?bbox=${bbox}&layer=mapnik&marker=${lat},${lng}`}
            className="absolute inset-0 h-full w-full border-0 grayscale-[35%]"
            loading="lazy"
          />
          <a
            href={`https://www.openstreetmap.org/?mlat=${lat}&mlon=${lng}#map=15/${lat}/${lng}`}
            target="_blank"
            rel="noreferrer"
            className="absolute right-4 bottom-4 rounded-full bg-white px-4 py-2 text-sm font-semibold text-navy-950 shadow-lg"
          >
            Otwórz większą mapę
          </a>
        </div>
      </div>
    </section>
  );
}
