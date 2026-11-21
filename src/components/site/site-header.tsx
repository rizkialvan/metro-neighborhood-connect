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
    <header className="sticky top-0 z-40 border-b border-border/60 bg-background/80 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-5">
        <Logo />
        <nav className="flex items-center gap-1 text-sm font-medium">
          {NAV.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              activeOptions={{ exact: true }}
              className={`${item.mobile ? "" : "hidden sm:inline-block "}rounded-full px-3 py-1.5 text-muted-foreground transition-colors hover:text-foreground data-[status=active]:bg-secondary data-[status=active]:text-secondary-foreground`}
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
