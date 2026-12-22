"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { BrandMark } from "@/components/brand-mark";
import { EnrollButton } from "@/components/enroll/enroll-button";
import { CloseIcon, MenuIcon, PhoneIcon, UserIcon } from "@/components/icons";
import { nav, site } from "@/content/site";
import { cn } from "@/lib/utils";

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
  }, [menuOpen]);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-[background-color,box-shadow,backdrop-filter] duration-300",
        scrolled || menuOpen
          ? "bg-navy-950/85 shadow-[0_1px_0_rgba(255,255,255,0.06)] backdrop-blur-xl backdrop-saturate-150"
          : "bg-transparent",
      )}
    >
      <div className="mx-auto flex h-[72px] max-w-[1240px] items-center gap-6 px-5 sm:px-8 2xl:max-w-[1400px]">
        <BrandMark />

        <nav aria-label="Główna nawigacja" className="hidden xl:block">
          <ul className="flex items-center gap-1">
            {nav.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="rounded-full px-2 py-2 text-[14px] font-medium whitespace-nowrap text-white/75 transition hover:text-white"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="ml-auto flex items-center gap-2 sm:gap-3">
          {/* Laptops: icon alone, so the menu, the login link and the button fit in one row. */}
          <a
            href={site.phoneHref}
            aria-label={`Zadzwoń: ${site.phone}`}
            className="hidden items-center gap-2.5 rounded-full px-3 py-2 text-white transition hover:bg-white/5 md:flex"
          >
            <PhoneIcon className="size-[18px] text-gold-500" />
            <span className="tabular text-[15px] font-semibold tracking-wide whitespace-nowrap xl:hidden 2xl:inline">{site.phone}</span>
          </a>
          <span className="hidden h-6 w-px bg-white/15 2xl:block" aria-hidden />
          <Link
            href="/logowanie"
            className="hidden items-center gap-2 rounded-full px-3 py-2 text-[14px] font-medium whitespace-nowrap text-white/75 transition hover:text-white lg:flex"
          >
            <UserIcon className="size-[18px] xl:hidden 2xl:block" />
            Panel kursanta
          </Link>
          <EnrollButton size="sm" className="hidden sm:inline-flex" withArrow={false} />
          <button
            type="button"
            onClick={() => setMenuOpen((v) => !v)}
            className="grid size-11 place-items-center rounded-full text-white hover:bg-white/10 xl:hidden"
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            aria-label={menuOpen ? "Zamknij menu" : "Otwórz menu"}
          >
            {menuOpen ? <CloseIcon /> : <MenuIcon />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <div id="mobile-menu" className="h-[calc(100dvh-72px)] overflow-y-auto border-t border-white/10 bg-navy-950 px-5 pb-10 xl:hidden">
          <ul className="divide-y divide-white/10">
            {nav.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  className="font-display block py-5 text-xl font-semibold text-white"
                >
                  {item.label}
                </Link>
              </li>
            ))}
            <li>
              <Link
                href="/logowanie"
                onClick={() => setMenuOpen(false)}
                className="font-display block py-5 text-xl font-semibold text-white"
              >
                Panel kursanta
              </Link>
            </li>
          </ul>
          <a
            href={site.phoneHref}
            className="mt-8 flex items-center gap-3 rounded-2xl bg-white/5 px-5 py-4 text-white ring-1 ring-white/10"
          >
            <PhoneIcon className="text-gold-500" />
            <span>
              <span className="block text-xs text-white/60">Zadzwoń do ośrodka</span>
              <span className="tabular text-lg font-semibold">{site.phone}</span>
            </span>
          </a>
        </div>
      )}
    </header>
  );
}
