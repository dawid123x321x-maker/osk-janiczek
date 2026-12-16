"use client";

import { EnrollButton } from "@/components/enroll/enroll-button";
import { PhoneIcon } from "@/components/icons";
import { site } from "@/content/site";

/** Sticky bottom bar on phones: call + enroll always within thumb reach. */
export function MobileCtaBar() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-white/10 bg-navy-950/90 px-4 pt-3 pb-[max(12px,env(safe-area-inset-bottom))] backdrop-blur-xl sm:hidden">
      <div className="flex gap-2.5">
        <a
          href={site.phoneHref}
          className="flex h-12 flex-1 items-center justify-center gap-2 rounded-full text-[15px] font-semibold text-white ring-1 ring-inset ring-white/25"
        >
          <PhoneIcon className="size-[18px] text-gold-500" />
          Zadzwoń
        </a>
        <EnrollButton className="h-12 flex-[1.5]" withArrow={false}>
          Zapisz się na kurs
        </EnrollButton>
      </div>
    </div>
  );
}
