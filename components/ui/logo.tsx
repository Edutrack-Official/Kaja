import { cn } from "@/lib/utils";

/** The client's logo exactly as supplied (original colours), on its own white card so it reads on dark backgrounds. */
export function Logo({ className }: { className?: string }) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src="/img/logo.png"
      alt="Kaja Precisions & Die Casting — an ISO 9001:2015 certified company"
      width={1000}
      height={668}
      className={cn("h-14 w-auto rounded-xl bg-white shadow-[0_10px_30px_-12px_rgb(0_0_0/0.6)]", className)}
    />
  );
}
