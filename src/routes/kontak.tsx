import { useState, type FormEvent } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { MapPin, MessageCircle, Phone, Send, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { SectionHeading } from "@/components/site/section-heading";
import { AREAS, PACKAGES, SITE, formatRupiah, whatsappLink } from "@/lib/site";

export const Route = createFileRoute("/kontak")({
  head: () => ({
    meta: [
      { title: "Kontak & Pendaftaran — Metro Network" },
      {
        name: "description",
        content: `Daftar WiFi Metro Network lewat WhatsApp ${SITE.phoneDisplay}. Melayani Perum Metro Cikopo dan Kampung Tegal Jati.`,
      },
      { property: "og:title", content: "Daftar WiFi Metro Network" },
      { property: "og:description", content: "Isi data singkat, lalu lanjutkan pendaftaran langsung di WhatsApp." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: KontakPage,
});

const selectClass =
  "flex h-12 w-full rounded-2xl border-2 border-input bg-background px-3 text-sm font-medium shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring";

function KontakPage() {
  const [name, setName] = useState("");
  const [address, setAddress] = useState("");
  const [area, setArea] = useState<string>(AREAS[0] ?? "");
  const [packageId, setPackageId] = useState(PACKAGES.find((p) => p.popular)?.id ?? PACKAGES[0]?.id ?? "");

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    const pkg = PACKAGES.find((p) => p.id === packageId);
    const lines = [
      `Halo ${SITE.name}, saya mau daftar WiFi.`,
      `Nama: ${name.trim()}`,
      `Area: ${area}`,
      `Alamat: ${address.trim()}`,
      pkg ? `Paket: ${pkg.label} ${pkg.speedMbps} Mbps (${formatRupiah(pkg.pricePerMonth)}/bulan)` : "",
    ].filter(Boolean);
    window.open(whatsappLink(lines.join("\n")), "_blank", "noopener,noreferrer");
  }

  return (
    <section className="relative overflow-hidden bg-hero">
      <div className="bg-grid-light absolute inset-0" aria-hidden="true" />
      <div className="relative mx-auto grid max-w-7xl gap-12 px-5 pb-20 pt-14 md:pt-20 lg:grid-cols-[1fr_1.1fr]">
        <div className="space-y-8">
          <SectionHeading
            eyebrow="Kontak"
            title="Satu langkah lagi menuju WiFi ngebut."
            description="Isi data singkat di formulir, lalu pesan otomatis terkirim ke WhatsApp kami. Atau hubungi kami langsung."
          />
          <div className="grid gap-4 sm:grid-cols-2">
            <a
              href={whatsappLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="group rounded-[1.75rem] border-2 border-foreground/10 bg-card p-5 shadow-soft transition-all hover:-translate-y-1 hover:shadow-sticker"
            >
              <span className="grid size-12 place-items-center rounded-2xl bg-whatsapp text-whatsapp-foreground transition-transform group-hover:-rotate-6">
                <MessageCircle className="size-5" />
              </span>
              <p className="mt-4 text-xs font-bold uppercase tracking-wider text-muted-foreground">WhatsApp</p>
              <p className="mt-1 font-display text-lg font-extrabold">{SITE.phoneDisplay}</p>
            </a>
            <a
              href={`tel:${SITE.phoneTel}`}
              className="group rounded-[1.75rem] border-2 border-foreground/10 bg-card p-5 shadow-soft transition-all hover:-translate-y-1 hover:shadow-sticker"
            >
              <span className="grid size-12 place-items-center rounded-2xl bg-secondary text-primary transition-transform group-hover:rotate-6">
                <Phone className="size-5" />
              </span>
              <p className="mt-4 text-xs font-bold uppercase tracking-wider text-muted-foreground">Telepon</p>
              <p className="mt-1 font-display text-lg font-extrabold">{SITE.phoneDisplay}</p>
            </a>
          </div>
          <div className="rounded-[1.75rem] border-2 border-primary/15 bg-secondary/70 p-6 shadow-soft">
            <p className="flex items-center gap-2 font-display font-extrabold">
              <MapPin className="size-5 text-primary" /> Area yang sudah terjangkau
            </p>
            <ul className="mt-4 space-y-3">
              {AREAS.map((a) => (
                <li key={a} className="flex items-center gap-2 text-sm font-medium text-secondary-foreground">
                  <span className="size-2 rounded-full bg-success" /> {a}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <form
          onSubmit={handleSubmit}
          className="relative space-y-5 rounded-[2rem] border-2 border-primary/20 bg-card p-7 shadow-sticker md:p-9"
        >
          <Sparkles className="absolute right-7 top-7 size-8 rotate-12 text-primary/25" aria-hidden="true" />
          <div>
            <p className="mb-3 inline-flex rounded-full bg-accent px-3 py-1 text-[11px] font-extrabold uppercase tracking-[0.14em] text-accent-foreground">
              Kurang dari 1 menit
            </p>
            <h2 className="pr-10 text-3xl font-extrabold">Gas daftar!</h2>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">Isi data di bawah, lanjut ngobrol di WhatsApp.</p>
          </div>
          <div className="space-y-2">
            <Label htmlFor="name" className="font-bold">Nama lengkap</Label>
            <Input
              id="name"
              required
              maxLength={80}
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Contoh: Budi Santoso"
              className="h-12 rounded-2xl border-2"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="area" className="font-bold">Area</Label>
            <select id="area" value={area} onChange={(e) => setArea(e.target.value)} className={selectClass}>
              {AREAS.map((a) => (
                <option key={a} value={a}>{a}</option>
              ))}
              <option value="Lainnya (mohon dicek)">Lainnya (mohon dicek)</option>
            </select>
          </div>
          <div className="space-y-2">
            <Label htmlFor="address" className="font-bold">Alamat rumah</Label>
            <Input
              id="address"
              required
              maxLength={160}
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              placeholder="Blok, nomor rumah, RT/RW"
              className="h-12 rounded-2xl border-2"
            />
          </div>
          <div className="space-y-2">
            <Label className="font-bold">Pilih paket</Label>
            <div className="grid grid-cols-3 gap-2">
              {PACKAGES.map((p) => (
                <label
                  key={p.id}
                  className="cursor-pointer rounded-2xl border-2 border-border p-3 text-center transition-all has-[:checked]:border-primary has-[:checked]:bg-secondary has-[:checked]:shadow-soft"
                >
                  <input
                    type="radio"
                    name="package"
                    value={p.id}
                    checked={packageId === p.id}
                    onChange={() => setPackageId(p.id)}
                    className="sr-only"
                  />
                  <span className="block font-display text-lg font-extrabold sm:text-xl">{p.speedMbps} Mbps</span>
                  <span className="mt-1 block text-[10px] text-muted-foreground sm:text-xs">{formatRupiah(p.pricePerMonth)}</span>
                </label>
              ))}
            </div>
          </div>
          <Button type="submit" variant="whatsapp" size="xl" className="w-full">
            <Send /> Kirim lewat WhatsApp
          </Button>
          <p className="text-center text-xs leading-relaxed text-muted-foreground">
            Data hanya dikirim ke WhatsApp {SITE.name}, tidak disimpan di website.
          </p>
        </form>
      </div>
    </section>
  );
}
