import Link from "next/link";
import { BrandMark } from "@/components/brand-mark";
import { nav, site } from "@/content/site";

export function SiteFooter() {
  const year = 2026;
  return (
    <footer className="bg-navy-950 pb-28 text-white/70 sm:pb-0">
      <div className="mx-auto grid max-w-[1240px] gap-12 px-5 py-16 sm:px-8 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
        <div>
          <BrandMark />
          <p className="mt-6 max-w-xs text-sm leading-relaxed">
            {site.legalName}
            <br />
            {site.address.postalCode} {site.address.street}
            <br />
            NIP {site.nip}, REGON {site.regon}
          </p>
        </div>
        <FooterCol title="Ośrodek">
          {/* Same names as the main menu (contact has its own column). */}
          {nav
            .filter((item) => item.href !== "/#kontakt")
            .map((item) => (
              <FooterLink key={item.href} href={item.href}>
                {item.label}
              </FooterLink>
            ))}
          <FooterLink href="/demo-egzaminu">Darmowy egzamin próbny</FooterLink>
          <FooterLink href="/zapisy">Zapisy</FooterLink>
          <FooterLink href="/logowanie">Panel kursanta (logowanie)</FooterLink>
        </FooterCol>
        <FooterCol title="Przydatne">
          <FooterLink href="https://www.info-car.pl" external>
            info-car.pl (egzaminy WORD)
          </FooterLink>
          <FooterLink href="https://www.gov.pl/web/gov/uzyskaj-prawo-jazdy" external>
            Prawo jazdy na gov.pl
          </FooterLink>
          <FooterLink href="https://www.gov.pl/web/infrastruktura/prawo-jazdy" external>
            Pytania egzaminacyjne (gov.pl)
          </FooterLink>
        </FooterCol>
        <FooterCol title="Kontakt">
          <FooterLink href={site.phoneHref}>{site.phone}</FooterLink>
          <FooterLink href={site.facebook} external>
            Facebook
          </FooterLink>
          <FooterLink href="/polityka-prywatnosci">Polityka prywatności</FooterLink>
          <FooterLink href="/regulamin">Regulamin</FooterLink>
        </FooterCol>
      </div>
      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-[1240px] flex-col gap-2 px-5 py-6 text-xs text-white/60 sm:flex-row sm:justify-between sm:px-8">
          <p>
            © {year} {site.shortName}
          </p>
          <p>{site.award}</p>
        </div>
      </div>
    </footer>
  );
}

function FooterCol({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <p className="text-[15px] font-semibold text-white">{title}</p>
      <ul className="mt-5 space-y-1 text-sm">{children}</ul>
    </div>
  );
}

function FooterLink({ href, external, children }: { href: string; external?: boolean; children: React.ReactNode }) {
  return (
    <li>
      {external ? (
        <a href={href} target="_blank" rel="noreferrer" className="inline-block py-1.5 transition hover:text-white">
          {children}
        </a>
      ) : (
        <Link href={href} className="inline-block py-1.5 transition hover:text-white">
          {children}
        </Link>
      )}
    </li>
  );
}
