import { createFileRoute } from "@tanstack/react-router";
import { Infinity as InfinityIcon, MessageCircle, Router, Tag, Wrench, Zap } from "lucide-react";
import { CtaBand } from "@/components/site/cta-band";
import { Faq } from "@/components/site/faq";
import { PackageCard } from "@/components/site/package-card";
import { SectionHeading } from "@/components/site/section-heading";
import { INSTALL_FEE, PACKAGES, SITE, formatRupiah } from "@/lib/site";

export const Route = createFileRoute("/paket")({
  head: () => ({
    meta: [
      { title: "Paket & Harga WiFi — Metro Network" },
      {
        name: "description",
        content:
          "Paket WiFi Metro Network: 20 Mbps Rp160.000, 30 Mbps Rp200.000, dan 40 Mbps Rp250.000 per bulan. Unlimited tanpa FUP. Biaya pasang Rp350.000, promo Desember Rp199.000.",
      },
      { property: "og:title", content: "Paket & Harga WiFi Metro Network" },
      {
        property: "og:description",
        content: "20, 30, dan 40 Mbps mulai Rp160.000/bulan. Unlimited tanpa FUP. Biaya pasang promo Desember Rp199.000 (normal Rp350.000).",
      },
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
    q: "Berapa biaya pasangnya?",
    a: INSTALL_FEE.promoActive
      ? `Biaya pasang normal ${formatRupiah(INSTALL_FEE.normal)} untuk semua paket, sekali bayar di awal. Khusus ${INSTALL_FEE.promoName} (${INSTALL_FEE.promoPeriod}), biaya pasang jadi ${formatRupiah(INSTALL_FEE.promo)}.`
      : `Biaya pasang ${formatRupiah(INSTALL_FEE.normal)} untuk semua paket, sekali bayar di awal dan terpisah dari tagihan bulanan.`,
  },
  {
    q: "Harga bulanan sudah termasuk apa saja?",
    a: "Harga per bulan sudah termasuk internet unlimited tanpa FUP, router WiFi pinjaman, dan bantuan teknis lewat WhatsApp. Biaya pasang dibayar sekali di awal, terpisah dari tagihan bulanan.",
  },
];

function PaketPage() {
  return (
    <>
      <section className="relative overflow-hidden bg-hero">
        <div className="bg-grid-light absolute inset-0" aria-hidden="true" />
        <div className="relative mx-auto max-w-7xl px-5 pb-20 pt-14 md:pt-20">
          <SectionHeading
            center
            eyebrow="Paket & harga"
            title="Speed naik, harga tetap masuk akal."
            description={`Tiga pilihan paket ${SITE.name}. Semua unlimited dan dibayar per bulan.`}
          />
          <p className="mx-auto mt-5 flex w-fit -rotate-2 items-center gap-2 rounded-xl bg-accent px-4 py-2 font-display text-sm font-extrabold uppercase tracking-wide text-accent-foreground shadow-soft">
            <Zap className="size-4 fill-current" /> Pilih yang paling cocok
          </p>

          {INSTALL_FEE.promoActive && (
            <div className="mx-auto mt-7 flex max-w-2xl flex-col items-center gap-2 rounded-[1.5rem] border-2 border-foreground/10 bg-card px-6 py-4 text-center shadow-soft sm:flex-row sm:gap-4 sm:text-left">
              <span className="grid size-11 shrink-0 place-items-center rounded-2xl bg-accent text-accent-foreground">
                <Tag className="size-5" />
              </span>
              <div className="flex flex-col items-center gap-1 sm:items-start">
                <p className="font-display text-base font-extrabold">
                  {INSTALL_FEE.promoName}: biaya pasang <s className="font-semibold text-muted-foreground">{formatRupiah(INSTALL_FEE.normal)}</s>{" "}
                  <span className="rounded-full bg-accent px-2 py-0.5 text-accent-foreground">{formatRupiah(INSTALL_FEE.promo)}</span>
                </p>
                <p className="text-xs font-semibold text-muted-foreground">
                  Berlaku untuk semua paket · {INSTALL_FEE.promoPeriod} · sekali bayar di awal
                </p>
              </div>
            </div>
          )}
          <div className="mt-14 grid gap-7 md:grid-cols-3">
            {PACKAGES.map((pkg) => (
              <PackageCard key={pkg.id} pkg={pkg} />
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-20 md:py-24">
        <SectionHeading eyebrow="Sudah termasuk" title="Satu harga, semua ini kebagian." />
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {INCLUDED.map(({ icon: Icon, title, text }, index) => (
            <div key={title} className="group rounded-[1.75rem] border-2 border-foreground/10 bg-card p-6 shadow-soft transition-transform hover:-translate-y-1">
              <span className="grid size-12 place-items-center rounded-2xl bg-secondary text-primary transition-transform group-hover:-rotate-6">
                <Icon className="size-5" />
              </span>
              <p className="mt-5 text-xs font-extrabold text-primary">0{index + 1}</p>
              <h3 className="mt-1 text-lg font-extrabold">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{text}</p>
            </div>
          ))}
        </div>
        <p className="mt-8 rounded-2xl border-2 border-dashed border-foreground/15 bg-secondary/50 px-5 py-4 text-center text-sm font-semibold text-muted-foreground">
          Biaya pasang{" "}
          {INSTALL_FEE.promoActive ? (
            <>
              <s className="opacity-70">{formatRupiah(INSTALL_FEE.normal)}</s>{" "}
              <span className="font-extrabold text-foreground">{formatRupiah(INSTALL_FEE.promo)}</span> ({INSTALL_FEE.promoName},{" "}
              {INSTALL_FEE.promoPeriod})
            </>
          ) : (
            <span className="font-extrabold text-foreground">{formatRupiah(INSTALL_FEE.normal)}</span>
          )}{" "}
          · sekali bayar di awal untuk semua paket.
        </p>
      </section>

      <section className="mx-auto grid max-w-7xl gap-10 px-5 pb-20 md:pb-24 lg:grid-cols-[1fr_1.4fr]">
        <SectionHeading eyebrow="Seputar paket" title="Bingung pilih paket?" description="Cek jawaban singkat ini atau langsung tanya tim kami." />
        <Faq items={FAQ_ITEMS} />
      </section>

      <CtaBand />
    </>
  );
}
