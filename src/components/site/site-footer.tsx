import { Link } from "@tanstack/react-router";
import { MessageCircle, Phone } from "lucide-react";
import { SITE, whatsappLink } from "@/lib/site";
import { Logo } from "./logo";

export function SiteFooter() {
  return (
    <footer className="relative overflow-hidden bg-ink text-ink-foreground">
      <div className="bg-grid-dark absolute inset-0 opacity-50" aria-hidden="true" />
      <div className="relative mx-auto grid max-w-7xl gap-10 px-5 py-14 md:grid-cols-[1.4fr_1fr_1fr]">
        <div className="space-y-4">
          <Logo inverse />
          <p className="max-w-xs text-sm leading-relaxed text-ink-muted">{SITE.tagline}</p>
        </div>
        <div className="space-y-3 text-sm">
          <p className="font-extrabold">Jelajahi</p>
          <ul className="space-y-2 text-ink-muted">
            <li><Link to="/" className="transition-colors hover:text-accent">Beranda</Link></li>
            <li><Link to="/paket" className="transition-colors hover:text-accent">Paket & Harga</Link></li>
            <li><Link to="/kontak" className="transition-colors hover:text-accent">Kontak</Link></li>
          </ul>
        </div>
        <div className="space-y-3 text-sm">
          <p className="font-extrabold">Hubungi kami</p>
          <ul className="space-y-2 text-ink-muted">
            <li>
              <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 transition-colors hover:text-accent">
                <MessageCircle className="size-4" /> WhatsApp {SITE.phoneDisplay}
              </a>
            </li>
            <li>
              <a href={`tel:${SITE.phoneTel}`} className="inline-flex items-center gap-2 transition-colors hover:text-accent">
                <Phone className="size-4" /> Telepon {SITE.phoneDisplay}
              </a>
            </li>
          </ul>
        </div>
      </div>
      <div className="relative border-t border-ink-foreground/10">
        <p className="mx-auto max-w-7xl px-5 py-5 text-xs text-ink-muted">
          © {new Date().getFullYear()} {SITE.name}. Semua hak dilindungi.
        </p>
      </div>
    </footer>
  );
}
