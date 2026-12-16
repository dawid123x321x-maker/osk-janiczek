import { saveOffer } from "@/app/actions/admin";
import { PageTitle } from "@/components/app/page-title";
import { SaveForm } from "@/components/app/save-form";
import { Input, Label } from "@/components/ui/field";
import { requireAdmin } from "@/lib/auth";
import { formatPln, getOffer } from "@/lib/offer";

export default async function OfferPage() {
  await requireAdmin();
  const offer = await getOffer();

  return (
    <div className="space-y-8">
      <PageTitle
        title="Cennik i oferta"
        lead="To, co tu zapiszesz, od razu pojawia się na stronie w sekcji kursu i w pytaniach. Puste pole ceny oznacza „Zapytaj o cenę”."
      />
      <div className="grid gap-6 lg:grid-cols-[1.2fr_1fr]">
        <SaveForm action={saveOffer} className="space-y-6 rounded-3xl bg-white p-6 ring-1 ring-navy-900/10 sm:p-8">
          <div>
            <Label htmlFor="price" hint="(w złotych, np. 3200)">
              Cena kursu kat. B
            </Label>
            <div className="relative max-w-xs">
              <Input id="price" name="price" inputMode="numeric" defaultValue={offer.pricePln ?? ""} placeholder="np. 3200" className="pr-12 tabular" />
              <span className="pointer-events-none absolute inset-y-0 right-4 grid place-items-center text-slate-600">zł</span>
            </div>
          </div>
          <label className="flex cursor-pointer items-start gap-3">
            <input type="checkbox" name="instalments" defaultChecked={offer.instalments} className="mt-1 size-5 accent-navy-800" />
            <span>
              <span className="block text-[15px] font-medium text-navy-950">Kurs można opłacić w ratach</span>
              <span className="block text-[14px] text-slate-600">Strona pokaże informację o ratach przy cenie.</span>
            </span>
          </label>
          <div>
            <Label htmlFor="priceNote" hint="(opcjonalnie)">
              Dopisek przy cenie
            </Label>
            <Input id="priceNote" name="priceNote" defaultValue={offer.priceNote ?? ""} maxLength={200} placeholder="np. cena zawiera badanie lekarskie" />
          </div>
        </SaveForm>

        <aside className="rounded-3xl bg-navy-950 p-6 text-white sm:p-8">
          <p className="text-[14px] text-white/60">Teraz na stronie</p>
          <p className="font-display mt-2 text-[34px] leading-none font-extrabold tabular">
            {offer.pricePln === null ? "Zapytaj o cenę" : formatPln(offer.pricePln)}
          </p>
          {offer.instalments && <p className="mt-3 text-gold-500">Możliwość płatności w ratach</p>}
          {offer.priceNote && <p className="mt-2 text-[15px] text-white/70">{offer.priceNote}</p>}
        </aside>
      </div>
    </div>
  );
}
