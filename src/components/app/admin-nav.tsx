"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";

const items = [
  { href: "/admin", label: "Pulpit" },
  { href: "/admin/zgloszenia", label: "Zgłoszenia" },
  { href: "/admin/kursanci", label: "Kursanci" },
  { href: "/admin/oferta", label: "Cennik i oferta" },
  { href: "/admin/ogloszenia", label: "Ogłoszenia" },
  { href: "/admin/baza-pytan", label: "Baza pytań" },
  { href: "/admin/wyjasnienia", label: "Wyjaśnienia" },
];

export function AdminNav() {
  const path = usePathname();
  return (
    <nav aria-label="Panel administratora" className="border-b border-navy-900/10 bg-white">
      <ul className="mx-auto flex max-w-[1240px] gap-1 overflow-x-auto px-3 sm:px-6 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden max-sm:[mask-image:linear-gradient(to_right,black_82%,transparent)]">
        {items.map((item) => {
          const active = item.href === "/admin" ? path === "/admin" : path.startsWith(item.href);
          return (
            <li key={item.href} className="shrink-0">
              <Link
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "relative block px-3 py-4 text-[15px] font-medium whitespace-nowrap transition",
                  active ? "text-navy-950" : "text-slate-600 hover:text-navy-900",
                )}
              >
                {item.label}
                {active && <span className="absolute inset-x-3 bottom-0 h-[3px] rounded-t bg-gold-500" />}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
