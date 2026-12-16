import "server-only";
import { cacheLife, cacheTag } from "next/cache";
import { createAnonServerClient } from "@/lib/supabase/server";

export type Offer = { pricePln: number | null; instalments: boolean; priceNote: string | null };

const fallback: Offer = { pricePln: null, instalments: true, priceNote: null };

/** Course price and instalment info edited by the admin. Cached until the admin saves a change. */
export async function getOffer(): Promise<Offer> {
  "use cache";
  cacheTag("offer");
  cacheLife("days");
  const supabase = createAnonServerClient();
  if (!supabase) return fallback;
  const { data, error } = await supabase.from("offer").select("price_pln, instalments, price_note").eq("id", 1).maybeSingle();
  if (error || !data) return fallback;
  return { pricePln: data.price_pln, instalments: data.instalments, priceNote: data.price_note };
}

export function formatPln(value: number) {
  return `${new Intl.NumberFormat("pl-PL").format(value)} zł`;
}
