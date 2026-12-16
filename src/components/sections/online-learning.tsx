import Link from "next/link";
import { buttonClass } from "@/components/ui/button";
import { SectionHeading } from "./section-heading";

const features = [
  {
    title: "Kurs teorii krok po kroku",
    text: "Cały program kat. B w kolejności z kursu: zasada z przepisów, schematy sytuacji, filmy z bazy pytań z omówieniem i krótki test po każdej lekcji.",
  },
  {
    title: "Nauka po działach",
    text: "Znaki, pierwszeństwo, skrzyżowania, pierwsza pomoc i pozostałe tematy. Bez limitu czasu, z natychmiastową informacją o poprawnej odpowiedzi.",
  },
  {
    title: "Egzamin próbny jak w WORD",
    text: "32 pytania, 25 minut, 74 punkty, próg 68. Te same limity czasu na pytanie i brak powrotu do poprzedniego.",
  },
  {
    title: "Twoje błędy wracają",
    text: "Pytania, na które odpowiadasz źle, pojawiają się w kolejnych seriach częściej, aż je opanujesz. Możesz też powtarzać same błędne.",
  },
  {
    title: "Znaki, mandaty i punkty karne",
    text: "Atlas znaków drogowych z tym, co mówią o nich przepisy, taryfikator mandatów i punkty karne w jednym miejscu.",
  },
  {
    title: "Postępy i gotowość",
    text: "Widzisz, ile już umiesz i czy jesteś gotowy na egzamin. Ośrodek też widzi Twoje postępy i wie, nad czym popracować.",
  },
];

export function OnlineLearning() {
  return (
    <section id="nauka-online" className="relative overflow-hidden bg-navy-900 py-20 text-white sm:py-28">
      <div className="relative mx-auto grid max-w-[1240px] items-center gap-16 px-5 sm:px-8 lg:grid-cols-[1.1fr_1fr]">
        <div>
          <SectionHeading
            tone="light"
            title="Teoria w kieszeni. Na oficjalnej bazie pytań."
            lead="Każdy kursant dostaje własne konto na naszej platformie. Uczysz się na tych samych pytaniach, które pojawiają się na egzaminie państwowym, w telefonie lub na komputerze."
          />
          <ul className="mt-12 grid gap-x-8 gap-y-9 sm:grid-cols-2">
            {features.map((f) => (
              <li key={f.title} className="border-t border-white/15 pt-5">
                <h3 className="text-[17px] font-semibold">{f.title}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-white/65">{f.text}</p>
              </li>
            ))}
          </ul>
          <div className="mt-12 flex flex-col gap-4 sm:flex-row sm:items-center">
            <Link href="/demo-egzaminu" className={buttonClass({ variant: "gold", size: "lg" })}>
              Sprawdź się w darmowym egzaminie
            </Link>
            <p className="text-[14px] text-white/60">32 oficjalne pytania, bez zakładania konta.</p>
          </div>
        </div>

        <PhoneMock />
      </div>
    </section>
  );
}

/** Illustrative exam screen, built in HTML (not a screenshot). */
function PhoneMock() {
  return (
    <div className="relative mx-auto w-full max-w-[330px]" aria-hidden>
            <div className="relative rounded-[46px] bg-navy-950 p-3 shadow-[0_40px_80px_-20px_rgba(0,0,0,0.6)] ring-1 ring-white/10">
        <div className="overflow-hidden rounded-[36px] bg-paper text-navy-950">
          <div className="flex items-center justify-between bg-navy-800 px-5 pt-7 pb-4 text-white">
            <div>
              <p className="text-[11px] text-white/60">Egzamin próbny</p>
              <p className="font-display mt-1 text-sm font-bold">Pytanie 14 z 32</p>
            </div>
            <div className="text-right">
              <p className="text-[11px] text-white/60">Pozostało</p>
              <p className="font-display tabular mt-1 text-sm font-bold text-gold-500">17:42</p>
            </div>
          </div>
          <div className="h-1 bg-navy-900/10">
            <div className="h-full w-[44%] bg-gold-500" />
          </div>
          <div className="p-5">
            <div className="relative aspect-[16/10] overflow-hidden rounded-2xl bg-[linear-gradient(180deg,#9fb6d1_0%,#c9d6e3_55%,#6b7785_55%,#59636f_100%)]">
              {/* simple road scene */}
              <div className="absolute bottom-0 left-1/2 h-[45%] w-[70%] -translate-x-1/2 bg-[#4b545f] [clip-path:polygon(42%_0,58%_0,100%_100%,0_100%)]" />
              <div className="absolute bottom-[6%] left-1/2 h-[30%] w-[3px] -translate-x-1/2 bg-[repeating-linear-gradient(to_bottom,#fff_0_8px,transparent_8px_16px)]" />
              <div className="absolute top-[14%] right-[16%] grid size-11 place-items-center rounded-full border-[5px] border-[#d33] bg-white text-[13px] font-black">
                50
              </div>
            </div>
            <p className="mt-4 text-[13px] leading-snug font-semibold">
              Czy w tej sytuacji możesz jechać z prędkością 60 km/h?
            </p>
            <div className="mt-4 grid grid-cols-2 gap-2">
              <span className="rounded-xl border border-navy-900/15 bg-white py-2.5 text-center text-xs font-semibold">
                TAK
              </span>
              <span className="rounded-xl bg-navy-800 py-2.5 text-center text-xs font-semibold text-white">NIE</span>
            </div>
            <div className="mt-4 flex items-center justify-between text-[10px] text-slate-600">
              <span>Czas na odpowiedź</span>
              <span className="font-display tabular font-bold text-navy-900">0:09</span>
            </div>
            <div className="mt-1.5 h-1 rounded-full bg-navy-900/10">
              <div className="h-full w-[60%] rounded-full bg-navy-800" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
