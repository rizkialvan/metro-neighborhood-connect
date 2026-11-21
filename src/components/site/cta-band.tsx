import { Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SITE } from "@/lib/site";
import { WhatsAppButton } from "./whatsapp-button";

export function CtaBand() {
  return (
    <section className="px-5 pb-20">
      <div className="mx-auto max-w-6xl overflow-hidden rounded-[2rem] bg-ink-glow px-8 py-14 text-ink-foreground md:px-14">
        <div className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-center">
          <div className="max-w-xl space-y-3">
            <h2 className="text-balance-tight text-3xl font-bold md:text-4xl">
              Siap internetan tanpa drama?
            </h2>
            <p className="text-ink-muted">
              Chat kami sekarang, tim kami bantu cek area dan jadwalkan pemasangan di rumah Anda.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <WhatsAppButton />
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
