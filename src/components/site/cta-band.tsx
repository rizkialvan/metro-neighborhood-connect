import { Phone, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SITE } from "@/lib/site";
import { WhatsAppButton } from "./whatsapp-button";

export function CtaBand() {
  return (
    <section className="px-5 pb-20 md:pb-24">
      <div className="bg-grid-dark relative mx-auto max-w-7xl overflow-hidden rounded-[2rem] border-2 border-primary bg-primary px-7 py-12 text-primary-foreground shadow-elegant md:px-12 md:py-14">
        <div className="absolute -right-10 -top-16 size-52 rounded-full bg-accent/20 blur-2xl" aria-hidden="true" />
        <Sparkles className="absolute right-8 top-7 size-14 rotate-12 text-accent/60 md:size-20" aria-hidden="true" />
        <div className="relative flex flex-col items-start justify-between gap-8 md:flex-row md:items-center">
          <div className="max-w-xl space-y-4">
            <p className="inline-flex rounded-full bg-accent px-3 py-1 text-[11px] font-extrabold uppercase tracking-[0.15em] text-accent-foreground">
              Rumahmu berikutnya?
            </p>
            <h2 className="text-balance-tight text-4xl font-extrabold md:text-5xl">
              Siap internetan tanpa drama?
            </h2>
            <p className="leading-relaxed text-primary-foreground/75">
              Chat kami sekarang, tim kami bantu cek area dan jadwalkan pemasangan di rumah Anda.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <WhatsAppButton label="Chat sekarang" />
            <Button asChild variant="inverse" size="xl">
              <a href={`tel:${SITE.phoneTel}`}>
                <Phone /> Telepon
              </a>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
