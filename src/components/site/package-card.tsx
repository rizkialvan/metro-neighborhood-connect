import { Check, Gauge } from "lucide-react";
import { PACKAGE_INCLUDES, formatRupiah, packageMessage, type Package } from "@/lib/site";
import { cn } from "@/lib/utils";
import { WhatsAppButton } from "./whatsapp-button";

export function PackageCard({ pkg }: { pkg: Package }) {
  const popular = pkg.popular;
  return (
    <div
      className={cn(
        "relative flex flex-col rounded-3xl border p-7 transition-all hover:-translate-y-1",
        popular
          ? "border-transparent bg-ink text-ink-foreground shadow-float"
          : "border-border bg-card shadow-soft",
      )}
    >
      {popular && (
        <span className="absolute -top-3 left-7 rounded-full bg-accent px-3 py-1 text-xs font-bold text-accent-foreground">
          Paling banyak dipilih
        </span>
      )}
      <div className="flex items-center justify-between">
        <p className={cn("text-sm font-semibold", popular ? "text-ink-muted" : "text-muted-foreground")}>
          Paket {pkg.label}
        </p>
        <Gauge className={cn("size-5", popular ? "text-accent" : "text-primary")} />
      </div>
      <p className="mt-4 font-display text-6xl font-bold tracking-tight">
        {pkg.speedMbps}
        <span className="ml-1 text-2xl font-semibold">Mbps</span>
      </p>
      <p className="mt-5 flex items-baseline gap-1">
        <span className="text-2xl font-bold">{formatRupiah(pkg.pricePerMonth)}</span>
        <span className={cn("text-sm", popular ? "text-ink-muted" : "text-muted-foreground")}>/bulan</span>
      </p>
      <p className={cn("mt-3 text-sm leading-relaxed", popular ? "text-ink-muted" : "text-muted-foreground")}>
        {pkg.idealFor} · {pkg.devices}
      </p>
      <ul className="mt-6 space-y-2.5 text-sm">
        {PACKAGE_INCLUDES.map((item) => (
          <li key={item} className="flex items-center gap-2.5">
            <span
              className={cn(
                "grid size-5 place-items-center rounded-full",
                popular ? "bg-accent text-accent-foreground" : "bg-secondary text-primary",
              )}
            >
              <Check className="size-3" strokeWidth={3} />
            </span>
            {item}
          </li>
        ))}
      </ul>
      <WhatsAppButton
        message={packageMessage(pkg)}
        label="Pilih paket ini"
        variant={popular ? "inverse" : "hero"}
        className="mt-8 w-full"
      />
    </div>
  );
}
