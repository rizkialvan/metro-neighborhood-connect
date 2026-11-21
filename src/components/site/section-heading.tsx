import { cn } from "@/lib/utils";

export function SectionHeading({
  eyebrow,
  title,
  description,
  center = false,
}: {
  eyebrow: string;
  title: string;
  description?: string;
  center?: boolean;
}) {
  return (
    <div className={cn("max-w-2xl space-y-4", center && "mx-auto text-center")}>
      <p
        className={cn(
          "inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-3 py-1.5 text-[11px] font-extrabold uppercase tracking-[0.15em] text-primary",
          center && "mx-auto",
        )}
      >
        <span className="size-1.5 rounded-full bg-primary" />
        {eyebrow}
      </p>
      <h2 className="text-balance-tight block text-3xl font-extrabold md:text-[2.75rem]">{title}</h2>
      {description && <p className="text-base leading-relaxed text-muted-foreground">{description}</p>}
    </div>
  );
}
