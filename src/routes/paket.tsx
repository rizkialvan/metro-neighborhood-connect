import { createFileRoute } from "@tanstack/react-router";
import { Infinity as InfinityIcon, MessageCircle, Router, Wrench } from "lucide-react";
import { CtaBand } from "@/components/site/cta-band";
import { Faq } from "@/components/site/faq";
import { PackageCard } from "@/components/site/package-card";
import { SectionHeading } from "@/components/site/section-heading";
import { PACKAGES, SITE } from "@/lib/site";

export const Route = createFileRoute("/paket")({
  head: () => ({
    meta: [
      { title: "Paket & Harga WiFi — Metro Network" },
      {
        name: "description",
        content: "Paket WiFi Metro Network: 20 Mbps Rp160.000, 30 Mbps Rp200.000, dan 40 Mbps Rp250.000 per bulan. Unlimited tanpa FUP.",
      },
      { property: "og:title", content: "Paket & Harga WiFi Metro Network" },
      { property: "og:description", content: "20, 30, dan 40 Mbps mulai Rp160.000/bulan. Unlimited tanpa FUP." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: PaketPage,
});

const INCLUDED = [
  { icon: InfinityIcon, title: "Unlimited tanpa FUP", text: "Pakai sepuasnya, kecepatan tidak diturunkan." },
  { icon: Router, title: "Router dipinjamkan", text: "Perangkat WiFi disiapkan oleh tim kami." },
  { icon: Wrench, title: "Dipasang teknisi", text: "Pemasangan rapi oleh teknisi area Anda." },
  { icon: MessageCircle, title: "Bantuan WhatsApp", text: "Kendala apa pun cukup chat kami." },
];

const FAQ_ITEMS = [
  {
    q: "Paket mana yang cocok untuk saya?",
    a: "Untuk 3–5 perangkat dan pemakaian ringan, paket 20 Mbps sudah cukup. Keluarga dengan anak sekolah biasanya memilih 30 Mbps. Kalau ada yang kerja dari rumah atau suka gaming, pilih 40 Mbps.",
  },
  {
    q: "Apakah bisa ganti paket nanti?",
    a: "Bisa. Cukup chat kami lewat WhatsApp untuk naik atau turun paket di bulan berikutnya.",
  },
  {
    q: "Harga sudah termasuk apa saja?",
    a: "Harga per bulan sudah termasuk internet unlimited dan bantuan teknis. Tim kami akan menjelaskan rincian pemasangan saat Anda mendaftar.",
  },
];

function PaketPage() {
  return (
    <>
      <section className="bg-hero">
        <div className="mx-auto max-w-6xl px-5 pb-16 pt-14 md:pt-20">
          <SectionHeading
            center
            eyebrow="Paket & harga"
            title="Harga jelas, internet lancar."
            description={`Tiga pilihan paket ${SITE.name}. Semua unlimited dan dibayar per bulan.`}
          />
          <div className="mt-14 grid gap-6 md:grid-cols-3">
            {PACKAGES.map((pkg) => (
              <PackageCard key={pkg.id} pkg={pkg} />
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-20">
        <SectionHeading eyebrow="Sudah termasuk" title="Semua paket mendapatkan ini." />
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {INCLUDED.map(({ icon: Icon, title, text }) => (
            <div key={title} className="rounded-3xl border border-border bg-card p-6 shadow-soft">
              <Icon className="size-6 text-primary" />
              <h3 className="mt-4 font-bold">{title}</h3>
              <p className="mt-1.5 text-sm text-muted-foreground">{text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto grid max-w-6xl gap-10 px-5 pb-20 lg:grid-cols-[1fr_1.4fr]">
        <SectionHeading eyebrow="Seputar paket" title="Bingung pilih paket?" />
        <Faq items={FAQ_ITEMS} />
      </section>

      <CtaBand />
    </>
  );
}
