import type { Metadata } from "next";
import { EnrollForm } from "@/components/enroll/enroll-form";
import { site } from "@/content/site";

export const metadata: Metadata = {
  alternates: { canonical: "/zapisy" },
  title: "Zapisz się na kurs",
  description: "Formularz zapisu na kurs prawa jazdy kat. B w OSK Piotr Janiczek w Żegocinie.",
};

export default function EnrollPage() {
  return (
    <>
      <div className="bg-navy-950 pt-32 pb-24 text-white sm:pt-40">
        <div className="mx-auto max-w-[1240px] px-5 sm:px-8">
          <h1 className="font-display max-w-3xl text-[36px] leading-[1.05] font-extrabold tracking-[-0.02em] sm:text-[56px]">
            Zapisz się na kurs
          </h1>
          <p className="mt-5 max-w-xl text-[17px] leading-relaxed text-white/70">
            Wypełnienie zajmuje około dwóch minut. Wolisz porozmawiać? Zadzwoń:{" "}
            <a href={site.phoneHref} className="font-semibold text-gold-500">
              {site.phone}
            </a>
          </p>
        </div>
      </div>
      <div className="mx-auto -mt-14 max-w-[640px] px-4 pb-24 sm:px-8">
        <EnrollForm layout="page" />
      </div>
    </>
  );
}
