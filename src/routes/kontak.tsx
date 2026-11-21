import { useState, type FormEvent } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { MapPin, MessageCircle, Phone, Send } from "lucide-react";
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
  "flex h-11 w-full rounded-xl border border-input bg-background px-3 text-sm shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring";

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
    <section className="bg-hero">
      <div className="mx-auto grid max-w-6xl gap-12 px-5 pb-20 pt-14 md:pt-20 lg:grid-cols-[1fr_1.1fr]">
        <div className="space-y-8">
          <SectionHeading
            eyebrow="Kontak"
            title="Daftar sekarang, kami bantu sampai online."
            description="Isi data singkat di formulir, lalu pesan otomatis terkirim ke WhatsApp kami. Atau hubungi kami langsung."
          />
          <div className="grid gap-3 sm:grid-cols-2">
            <a
              href={whatsappLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="group rounded-3xl border border-border bg-card p-5 shadow-soft transition-all hover:-translate-y-0.5"
            >
              <span className="grid size-11 place-items-center rounded-2xl bg-whatsapp text-whatsapp-foreground">
                <MessageCircle className="size-5" />
              </span>
              <p className="mt-4 text-sm text-muted-foreground">WhatsApp</p>
              <p className="font-bold">{SITE.phoneDisplay}</p>
            </a>
            <a
              href={`tel:${SITE.phoneTel}`}
              className="rounded-3xl border border-border bg-card p-5 shadow-soft transition-all hover:-translate-y-0.5"
            >
              <span className="grid size-11 place-items-center rounded-2xl bg-secondary text-primary">
                <Phone className="size-5" />
              </span>
              <p className="mt-4 text-sm text-muted-foreground">Telepon</p>
              <p className="font-bold">{SITE.phoneDisplay}</p>
            </a>
          </div>
          <div className="rounded-3xl border border-border bg-card p-6 shadow-soft">
            <p className="text-sm font-semibold">Area yang sudah terjangkau</p>
            <ul className="mt-3 space-y-2">
              {AREAS.map((a) => (
                <li key={a} className="flex items-center gap-2 text-sm text-muted-foreground">
                  <MapPin className="size-4 text-primary" /> {a}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <form
          onSubmit={handleSubmit}
          className="space-y-5 rounded-[2rem] border border-border bg-card p-7 shadow-float md:p-9"
        >
          <div>
            <h2 className="text-2xl font-bold">Formulir pendaftaran</h2>
            <p className="mt-1 text-sm text-muted-foreground">Butuh kurang dari 1 menit.</p>
          </div>
          <div className="space-y-2">
            <Label htmlFor="name">Nama lengkap</Label>
            <Input
              id="name"
              required
              maxLength={80}
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Contoh: Budi Santoso"
              className="h-11 rounded-xl"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="area">Area</Label>
            <select id="area" value={area} onChange={(e) => setArea(e.target.value)} className={selectClass}>
              {AREAS.map((a) => (
                <option key={a} value={a}>{a}</option>
              ))}
              <option value="Lainnya (mohon dicek)">Lainnya (mohon dicek)</option>
            </select>
          </div>
          <div className="space-y-2">
            <Label htmlFor="address">Alamat rumah</Label>
            <Input
              id="address"
              required
              maxLength={160}
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              placeholder="Blok, nomor rumah, RT/RW"
              className="h-11 rounded-xl"
            />
          </div>
          <div className="space-y-2">
            <Label>Pilih paket</Label>
            <div className="grid grid-cols-3 gap-2">
              {PACKAGES.map((p) => (
                <label
                  key={p.id}
                  className="cursor-pointer rounded-2xl border border-border p-3 text-center transition-colors has-[:checked]:border-primary has-[:checked]:bg-secondary"
                >
                  <input
                    type="radio"
                    name="package"
                    value={p.id}
                    checked={packageId === p.id}
                    onChange={() => setPackageId(p.id)}
                    className="sr-only"
                  />
                  <span className="block font-display text-xl font-bold">{p.speedMbps} Mbps</span>
                  <span className="block text-xs text-muted-foreground">{formatRupiah(p.pricePerMonth)}</span>
                </label>
              ))}
            </div>
          </div>
          <Button type="submit" variant="whatsapp" size="xl" className="w-full">
            <Send /> Kirim lewat WhatsApp
          </Button>
          <p className="text-center text-xs text-muted-foreground">
            Data hanya dikirim ke WhatsApp {SITE.name}, tidak disimpan di website.
          </p>
        </form>
      </div>
    </section>
  );
}
