import data from "@/content/signs.json";

export type SignParagraph = { ref: string; text: string };
export type Sign = {
  code: string;
  group: string;
  groupName: string;
  name: string;
  meaning: SignParagraph[];
  image: boolean;
};

export const SIGNS_SOURCE: string = data.source;
export const SIGNS = data.signs as Sign[];

export const SIGN_GROUPS: { id: string; name: string; short: string }[] = [
  { id: "A", name: "Znaki ostrzegawcze", short: "Ostrzegawcze" },
  { id: "B", name: "Znaki zakazu", short: "Zakazu" },
  { id: "C", name: "Znaki nakazu", short: "Nakazu" },
  { id: "D", name: "Znaki informacyjne", short: "Informacyjne" },
  { id: "E", name: "Znaki kierunku i miejscowości", short: "Kierunku" },
  { id: "F", name: "Znaki uzupełniające", short: "Uzupełniające" },
  { id: "G", name: "Znaki przed przejazdami kolejowymi", short: "Przejazdy" },
  { id: "AT", name: "Znaki ostrzegawcze dla tramwajów", short: "Tramwajowe" },
  { id: "P", name: "Znaki poziome", short: "Poziome" },
  { id: "T", name: "Tabliczki do znaków", short: "Tabliczki" },
  { id: "S", name: "Sygnały świetlne", short: "Sygnalizatory" },
];

/** Plates and traffic lights have descriptions, not quoted names, in the regulation. */
export function hasQuotedName(s: Pick<Sign, "group">): boolean {
  return s.group !== "T" && s.group !== "S";
}

export function getSign(code: string): Sign | undefined {
  return SIGNS.find((s) => s.code.toLowerCase() === code.toLowerCase());
}

export function signNeighbours(code: string): { prev?: Sign; next?: Sign } {
  const i = SIGNS.findIndex((s) => s.code === code);
  return { prev: SIGNS[i - 1], next: SIGNS[i + 1] };
}

/** Text with the sign's own name in quotes, as written in the regulation. */
export function signTitle(s: Sign): string {
  return hasQuotedName(s) ? `${s.code} „${s.name}”` : `${s.code} ${s.name}`;
}
