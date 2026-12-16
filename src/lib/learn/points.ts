import data from "@/content/points.json";

export type PointsRow = {
  code: string;
  section: string;
  description: string;
  points: number | null;
  pointsText: string | null;
  provision: string;
};

export const POINTS_SOURCE: string = data.source;
export const POINTS = data.rows as PointsRow[];

export const POINT_SECTIONS = Array.from(
  new Set(POINTS.map((p) => p.section)),
).map((name) => ({
  id: name.split(".")[0],
  name,
  short:
    {
      A: "Szczególne",
      B: "Piesi",
      C: "Znaki i sygnały",
      D: "Skrzyżowania",
      E: "Prędkość",
      F: "Wyprzedzanie",
      G: "Światła",
      H: "Inne",
      J: "Przewóz osób",
    }[name.split(".")[0]] ?? name,
}));
