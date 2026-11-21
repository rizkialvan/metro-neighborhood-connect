import { Link } from "@tanstack/react-router";
import { Logo } from "./logo";
import { WhatsAppButton } from "./whatsapp-button";

const NAV = [
  { to: "/", label: "Beranda", mobile: false },
  { to: "/paket", label: "Paket", mobile: true },
  { to: "/kontak", label: "Kontak", mobile: true },
] as const;

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b-2 border-foreground/5 bg-background/90 backdrop-blur-xl">
      <div className="mx-auto flex h-[4.5rem] max-w-7xl items-center justify-between gap-3 px-5">
        <Logo />
        <nav className="flex items-center gap-1 rounded-full border border-foreground/5 bg-card p-1 text-sm font-semibold shadow-soft">
          {NAV.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              activeOptions={{ exact: true }}
              className={`${item.mobile ? "" : "hidden sm:inline-block "}rounded-full px-3 py-1.5 text-muted-foreground transition-all hover:text-foreground data-[status=active]:bg-accent data-[status=active]:text-accent-foreground sm:px-4`}
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <WhatsAppButton size="default" label="Daftar" className="hidden md:inline-flex" />
      </div>
    </header>
  );
}
