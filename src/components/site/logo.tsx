import { Link } from "@tanstack/react-router";
import { Wifi } from "lucide-react";
import { SITE } from "@/lib/site";
import { cn } from "@/lib/utils";

export function Logo({ inverse = false }: { inverse?: boolean }) {
  return (
    <Link to="/" className="group flex items-center gap-2.5" aria-label={`${SITE.name} beranda`}>
      <span className="grid size-9 place-items-center rounded-xl bg-gradient-primary text-primary-foreground shadow-elegant transition-transform group-hover:-rotate-6">
        <Wifi className="size-5" strokeWidth={2.5} />
      </span>
      <span
        className={cn(
          "font-display text-lg font-bold tracking-tight",
          inverse ? "text-ink-foreground" : "text-foreground",
        )}
      >
        Metro<span className={inverse ? "text-accent" : "text-primary"}>Network</span>
      </span>
    </Link>
  );
}
