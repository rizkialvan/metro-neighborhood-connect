import { ArrowUpRight, Check, Gauge } from "lucide-react";
import { INSTALL_FEE, PACKAGE_INCLUDES, formatRupiah, packageMessage, type Package } from "@/lib/site";
import { cn } from "@/lib/utils";
import { WhatsAppButton } from "./whatsapp-button";

export function PackageCard({ pkg }: { pkg: Package }) {
  const popular = pkg.popular;
  return (
    <div
      className={cn(
        "relative flex flex-col rounded-[2rem] border-2 p-7 transition-all duration-300 hover:-translate-y-2",
        popular
          ? "border-primary bg-primary text-primary-foreground shadow-elegant md:-rotate-1"
          : "border-foreground/10 bg-card shadow-soft hover:shadow-sticker",
      )}
    >
      {popular && (
        <span className="absolute -top-4 left-6 rotate-2 rounded-full border-2 border-primary bg-accent px-4 py-1.5 text-xs font-extrabold uppercase tracking-wide text-accent-foreground shadow-soft">
          Paling laris
        </span>
      )}
      <div className="flex items-center justify-between">
        <p className={cn("text-xs font-extrabold uppercase tracking-[0.16em]", popular ? "text-primary-foreground/70" : "text-primary")}>
          Paket {pkg.label}
        </p>
        <span className={cn("grid size-10 place-items-center rounded-xl", popular ? "bg-primary-foreground/10 text-accent" : "bg-secondary text-primary")}>
          <Gauge className="size-5" />
        </span>
      </div>
      <p className="mt-5 font-display text-7xl font-extrabold leading-none tracking-[-0.06em]">
        {pkg.speedMbps}
        <span className="ml-1 text-xl font-bold tracking-tight">Mbps</span>
      </p>
      <div className={cn("my-6 h-px", popular ? "bg-primary-foreground/15" : "bg-border")} />
      <p className="flex items-baseline gap-1">
        <span className="font-display text-3xl font-extrabold">{formatRupiah(pkg.pricePerMonth)}</span>
        <span className={cn("text-sm", popular ? "text-primary-foreground/65" : "text-muted-foreground")}>/bulan</span>
      </p>
      <p className={cn("mt-3 flex flex-wrap items-center gap-x-2 gap-y-1 text-sm font-semibold", popular ? "text-primary-foreground/75" : "text-muted-foreground")}>
        Biaya pasang
        {INSTALL_FEE.promoActive ? (
          <>
            <s className={popular ? "text-primary-foreground/50" : "text-muted-foreground/70"}>{formatRupiah(INSTALL_FEE.normal)}</s>
            <span className="rounded-full bg-accent px-2 py-0.5 text-xs font-extrabold tracking-wide text-accent-foreground">
              {formatRupiah(INSTALL_FEE.promo)}
            </span>
          </>
        ) : (
          <span className="font-extrabold">{formatRupiah(INSTALL_FEE.normal)}</span>
        )}
      </p>
      {INSTALL_FEE.promoActive && (
        <p className={cn("mt-1 text-[11px] font-bold uppercase tracking-[0.12em]", popular ? "text-accent" : "text-primary")}>
          Promo {INSTALL_FEE.promoShort}
        </p>
      )}
      <p className={cn("mt-3 min-h-10 text-sm leading-relaxed", popular ? "text-primary-foreground/75" : "text-muted-foreground")}>
        {pkg.idealFor} · {pkg.devices}
      </p>
      <ul className="mt-6 space-y-3 text-sm font-medium">
        {PACKAGE_INCLUDES.map((item) => (
          <li key={item} className="flex items-center gap-2.5">
            <span
              className={cn(
                "grid size-5 shrink-0 place-items-center rounded-full",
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
        className="group mt-8 w-full"
      />
      <ArrowUpRight
        className={cn("absolute bottom-8 right-8 hidden size-5", popular ? "text-primary-foreground/50" : "text-primary/40")}
        aria-hidden="true"
      />
    </div>
  );
}
