import { signOut } from "@/app/actions/auth";
import { BrandMark } from "@/components/brand-mark";
import type { CurrentUser } from "@/lib/auth";

export function AppHeader({ user, label }: { user: CurrentUser; label: string }) {
  return (
    <header className="bg-navy-950 text-white">
      <div className="mx-auto flex h-16 max-w-[1240px] items-center gap-4 px-5 sm:h-[72px] sm:px-8">
        <BrandMark className="[&>span:last-child]:hidden sm:[&>span:last-child]:block" />
        <span className="hidden h-6 w-px bg-white/15 sm:block" />
        <span className="text-[14px] font-medium text-white/70">{label}</span>
        <div className="ml-auto flex items-center gap-3">
          <span className="hidden text-[14px] text-white/80 md:block">
            {user.firstName} {user.lastName}
          </span>
          <form action={signOut}>
            <button
              type="submit"
              className="h-9 rounded-full px-4 text-[14px] font-semibold text-white ring-1 ring-white/25 ring-inset transition hover:bg-white/10"
            >
              Wyloguj
            </button>
          </form>
        </div>
      </div>
    </header>
  );
}
