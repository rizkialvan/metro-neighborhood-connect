import { Link } from "@tanstack/react-router";
import { Wifi } from "lucide-react";
import { SITE } from "@/lib/site";
import { cn } from "@/lib/utils";

export function Logo({ inverse = false }: { inverse?: boolean }) {
  return (
    <Link to="/" className="group flex shrink-0 items-center gap-2.5" aria-label={`${SITE.name} beranda`}>
      <span className="grid size-10 place-items-center rounded-[0.9rem] bg-gradient-primary text-primary-foreground shadow-elegant transition-transform duration-300 group-hover:-rotate-12">
        <Wifi className="size-5" strokeWidth={2.7} />
      </span>
      <span
        className={cn(
          "font-display text-lg font-extrabold tracking-[-0.045em] sm:text-xl",
          inverse ? "text-ink-foreground" : "text-foreground",
        )}
      >
        Metro<span className={inverse ? "text-accent" : "text-primary"}>Network</span>
      </span>
    </Link>
  );
}
