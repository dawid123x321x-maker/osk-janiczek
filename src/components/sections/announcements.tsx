import { getSiteAnnouncements } from "@/lib/announcements";

/** Announcements added in the admin panel. Renders nothing when there are none. */
export async function Announcements() {
  const items = await getSiteAnnouncements();
  if (items.length === 0) return null;
  return (
    <section aria-label="Ogłoszenia" className="bg-gold-500 text-navy-950">
      <div className="mx-auto max-w-[1240px] divide-y divide-navy-950/15 px-5 sm:px-8">
        {items.map((a) => (
          <div key={a.id} className="flex flex-col gap-1 py-4 sm:flex-row sm:items-baseline sm:gap-6">
            <p className="font-display text-[17px] font-extrabold">{a.title}</p>
            {a.body && <p className="text-[15px] leading-relaxed text-navy-950/80">{a.body}</p>}
          </div>
        ))}
      </div>
    </section>
  );
}
