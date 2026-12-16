import data from "@/content/fines.json";

export type Fine = {
  lp: string;
  part: string;
  subpart: string | null;
  description: string;
  fine: string;
  amount: number | null;
  repeatAmount: number | null;
  provision: string;
};

export const FINES_SOURCE: string = data.source;
export const FINES = data.rows as Fine[];

export const FINE_PARTS = Array.from(new Set(FINES.map((f) => f.part))).map(
  (name) => ({
    id: name.split(".")[0],
    name,
    short:
      {
        I: "Piesi",
        II: "Bezpieczeństwo pieszych",
        III: "Ruch pojazdów",
        IV: "Kierujący",
        V: "Inne",
        VI: "Znaki i sygnały",
        VII: "Zagrożenie bezpieczeństwa",
      }[name.split(".")[0]] ?? name,
  }),
);
