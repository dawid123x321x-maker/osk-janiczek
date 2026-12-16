/**
 * Company data shown on the public site.
 * Source: /mnt/project-files/osk/branding/RAPORT-dane-i-branding.md (verified public registers).
 * Fields marked VERIFY still need confirmation from the owner before launch.
 */
export const site = {
  name: "Ośrodek Szkolenia Kierowców Piotr Janiczek",
  shortName: "OSK Piotr Janiczek",
  legalName: "Ośrodek Szkolenia Kierowców Janiczek Piotr",
  owner: "Piotr Janiczek",
  // VERIFY: phone from pkt.pl
  phone: "606 231 180",
  phoneHref: "tel:+48606231180",
  // VERIFY: registers say 245, Panorama Firm mentions 378
  address: {
    street: "Żegocina 245",
    postalCode: "32-731",
    city: "Żegocina",
    region: "pow. bocheński, woj. małopolskie",
  },
  geo: { lat: 49.80125, lng: 20.41697 },
  nip: "868-10-81-675",
  regon: "850475305",
  facebook: "https://www.facebook.com/783207881831432",
  // VERIFY: Orły Nauki Jazdy says training since April 1997
  since: 1997,
  rating: {
    score: "9,7",
    scale: "10",
    count: 64,
    source: "Orły Nauki Jazdy",
    url: "https://www.orlynaukijazdy.pl/profile-179459-osrodek-szkolenia-kierowcow-piotr-janiczek",
  },
  award: "Laureat konkursu Orły Nauki Jazdy 2024",
} as const;

export const nav = [
  { href: "/#kurs", label: "Kurs kat. B" },
  { href: "/#jak-zdobyc", label: "Krok po kroku" },
  { href: "/#nauka-online", label: "Nauka online" },
  { href: "/#faq", label: "Pytania" },
  { href: "/#kontakt", label: "Kontakt" },
] as const;
