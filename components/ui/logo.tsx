import { cn } from "@/lib/utils";

/** The client's own logo artwork; white version for dark backgrounds. */
export function Logo({ className, tone = "white" }: { className?: string; tone?: "white" | "color" }) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={tone === "white" ? "/img/logo-white.png" : "/img/logo-color.png"}
      alt="Kaja Precisions & Die Casting"
      width={900}
      height={487}
      className={cn("h-11 w-auto", className)}
    />
  );
}
