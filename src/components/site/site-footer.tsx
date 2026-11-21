import { Link } from "@tanstack/react-router";
import { MessageCircle, Phone } from "lucide-react";
import { SITE, whatsappLink } from "@/lib/site";
import { Logo } from "./logo";

export function SiteFooter() {
  return (
    <footer className="bg-ink text-ink-foreground">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-14 md:grid-cols-[1.4fr_1fr_1fr]">
        <div className="space-y-4">
          <Logo inverse />
          <p className="max-w-xs text-sm leading-relaxed text-ink-muted">{SITE.tagline}</p>
        </div>
        <div className="space-y-3 text-sm">
          <p className="font-semibold">Menu</p>
          <ul className="space-y-2 text-ink-muted">
            <li><Link to="/" className="hover:text-ink-foreground">Beranda</Link></li>
            <li><Link to="/paket" className="hover:text-ink-foreground">Paket & Harga</Link></li>
            <li><Link to="/kontak" className="hover:text-ink-foreground">Kontak</Link></li>
          </ul>
        </div>
        <div className="space-y-3 text-sm">
          <p className="font-semibold">Hubungi kami</p>
          <ul className="space-y-2 text-ink-muted">
            <li>
              <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 hover:text-ink-foreground">
                <MessageCircle className="size-4" /> WhatsApp {SITE.phoneDisplay}
              </a>
            </li>
            <li>
              <a href={`tel:${SITE.phoneTel}`} className="inline-flex items-center gap-2 hover:text-ink-foreground">
                <Phone className="size-4" /> Telepon {SITE.phoneDisplay}
              </a>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-ink-foreground/10">
        <p className="mx-auto max-w-6xl px-5 py-5 text-xs text-ink-muted">
          © {new Date().getFullYear()} {SITE.name}. Semua hak dilindungi.
        </p>
      </div>
    </footer>
  );
}
