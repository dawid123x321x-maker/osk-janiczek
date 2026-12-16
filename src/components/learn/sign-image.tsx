import { cn } from "@/lib/utils";

/** Official sign artwork from /public/znaki, or a neutral tile when we have no drawing (mostly road markings). */
export function SignImage({
  code,
  image,
  className,
}: {
  code: string;
  image: boolean;
  className?: string;
}) {
  if (!image) {
    return (
      <span
        className={cn(
          "grid aspect-square place-items-center rounded-2xl bg-navy-100/60 text-center font-display font-extrabold text-navy-800",
          className,
        )}
      >
        {code}
      </span>
    );
  }
  return (
    // eslint-disable-next-line @next/next/no-img-element -- small static SVGs, no optimisation needed
    <img
      src={`/znaki/${code}.svg`}
      alt=""
      loading="lazy"
      className={cn("aspect-square object-contain", className)}
    />
  );
}
