import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowRight,
  Headphones,
  Infinity as InfinityIcon,
  MapPin,
  MessageCircle,
  ReceiptText,
  Router,
  ShieldCheck,
  Wrench,
  Zap,
} from "lucide-react";
import heroImage from "@/assets/hero-home.jpg";
import { Button } from "@/components/ui/button";
import { CtaBand } from "@/components/site/cta-band";
import { Faq } from "@/components/site/faq";
import { PackageCard } from "@/components/site/package-card";
import { SectionHeading } from "@/components/site/section-heading";
import { WhatsAppButton } from "@/components/site/whatsapp-button";
import { AREAS, PACKAGES, SITE, formatRupiah } from "@/lib/site";

const startingPrice = Math.min(...PACKAGES.map((p) => p.pricePerMonth));

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Metro Network — WiFi Rumah Stabil Mulai Rp160rb/bulan" },
      {
        name: "description",
        content:
          "Internet rumah unlimited untuk Perum Metro Cikopo dan Kampung Tegal Jati. Paket 20–40 Mbps mulai Rp160.000/bulan, daftar cukup lewat WhatsApp.",
      },
      { property: "og:title", content: "Metro Network — WiFi Rumah Stabil & Terjangkau" },
      {
        property: "og:description",
        content: "Paket WiFi 20–40 Mbps mulai Rp160.000/bulan. Daftar langsung via WhatsApp.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const BENEFITS = [
  {
    icon: Zap,
    title: "Stabil seharian",
    text: "Jaringan dijaga supaya tetap lancar dari pagi sampai jam sibuk malam.",
  },
  {
    icon: ReceiptText,
    title: "Harga jujur",
    text: "Harga paket jelas di depan. Bayar bulanan, tanpa biaya tersembunyi.",
  },
  {
    icon: Wrench,
    title: "Teknisi dekat rumah",
    text: "Tim kami tinggal di area yang sama, jadi gangguan cepat ditangani.",
  },
  {
    icon: Headphones,
    title: "Bantuan via WhatsApp",
    text: "Ada kendala? Cukup chat, tanpa antre call center berjam-jam.",
  },
];

const STEPS = [
  { icon: MessageCircle, title: "Chat WhatsApp", text: "Kirim nama, alamat, dan paket yang Anda pilih." },
  { icon: MapPin, title: "Cek area & jadwal", text: "Kami pastikan rumah Anda terjangkau lalu atur jadwal pasang." },
  { icon: Router, title: "Langsung online", text: "Teknisi memasang router dan memastikan WiFi lancar." },
];

const FAQ_ITEMS = [
  {
    q: "Apakah internetnya benar-benar unlimited?",
    a: "Ya. Semua paket unlimited tanpa FUP, jadi kecepatan tidak diturunkan meski pemakaian Anda banyak.",
  },
  {
    q: "Daerah mana saja yang sudah bisa dipasang?",
    a: `Saat ini kami melayani ${AREAS.join(" dan ")}. Kalau rumah Anda di sekitar area tersebut, chat kami untuk dicek.`,
  },
  {
    q: "Bagaimana cara pembayarannya?",
    a: "Pembayaran dilakukan setiap bulan. Detail cara bayar akan dijelaskan tim kami saat pendaftaran lewat WhatsApp.",
  },
  {
    q: "Kalau internet bermasalah, harus hubungi siapa?",
    a: `Langsung chat WhatsApp ${SITE.phoneDisplay}. Tim kami akan bantu cek dari jarak jauh atau mengirim teknisi ke rumah.`,
  },
];

function Index() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-hero">
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 pb-20 pt-12 md:grid-cols-[1.05fr_1fr] md:pt-20">
          <div className="fade-up space-y-7">
            <span className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-3.5 py-1.5 text-xs font-semibold text-muted-foreground shadow-soft">
              <span className="live-dot size-2 rounded-full bg-success" />
              Melayani {AREAS.join(" & ")}
            </span>
            <h1 className="text-balance-tight text-[2.75rem] font-bold md:text-6xl">
              Internet rumah yang <span className="text-primary">stabil</span>, tanpa ribet.
            </h1>
            <p className="max-w-lg text-lg leading-relaxed text-muted-foreground">
              Mulai {formatRupiah(startingPrice)}/bulan. Unlimited tanpa FUP, dipasang teknisi lokal, dan dibantu
              langsung lewat WhatsApp.
            </p>
            <div className="flex flex-wrap gap-3">
              <WhatsAppButton />
              <Button asChild variant="soft" size="xl">
                <Link to="/paket">
                  Lihat paket <ArrowRight />
                </Link>
              </Button>
            </div>
            <ul className="flex flex-wrap gap-x-6 gap-y-3 pt-2 text-sm font-medium text-muted-foreground">
              <li className="flex items-center gap-2">
                <InfinityIcon className="size-4 text-primary" /> Unlimited tanpa FUP
              </li>
              <li className="flex items-center gap-2">
                <ShieldCheck className="size-4 text-primary" /> Harga jelas
              </li>
              <li className="flex items-center gap-2">
                <Wrench className="size-4 text-primary" /> Teknisi lokal
              </li>
            </ul>
          </div>

          <div className="relative fade-up [animation-delay:150ms]">
            <img
              src={heroImage}
              alt="Keluarga bersantai di rumah menggunakan WiFi Metro Network"
              width={1536}
              height={1024}
              className="aspect-[4/5] w-full rounded-[2rem] object-cover shadow-float md:aspect-[5/6]"
            />
            <div className="absolute -left-4 top-8 flex items-center gap-3 rounded-2xl border border-border bg-card/95 px-4 py-3 shadow-float backdrop-blur md:-left-8">
              <span className="grid size-10 place-items-center rounded-xl bg-secondary text-primary">
                <Zap className="size-5" />
              </span>
              <div>
                <p className="text-xs text-muted-foreground">Status jaringan</p>
                <p className="flex items-center gap-1.5 text-sm font-bold">
                  <span className="live-dot size-2 rounded-full bg-success" /> Online & stabil
                </p>
              </div>
            </div>
            <div className="absolute -bottom-5 right-4 rounded-2xl bg-ink px-5 py-4 text-ink-foreground shadow-float md:-right-6">
              <p className="text-xs text-ink-muted">Paket mulai</p>
              <p className="font-display text-2xl font-bold">
                {formatRupiah(startingPrice)}
                <span className="text-sm font-medium text-ink-muted">/bln</span>
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="mx-auto max-w-6xl px-5 py-20">
        <SectionHeading
          eyebrow="Kenapa Metro Network"
          title="Dibuat untuk rumah yang butuh internet andal setiap hari."
        />
        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {BENEFITS.map(({ icon: Icon, title, text }) => (
            <div key={title} className="rounded-3xl border border-border bg-card p-6 shadow-soft">
              <span className="grid size-11 place-items-center rounded-2xl bg-secondary text-primary">
                <Icon className="size-5" />
              </span>
              <h3 className="mt-5 text-lg font-bold">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Packages */}
      <section className="bg-muted/60 py-20">
        <div className="mx-auto max-w-6xl px-5">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <SectionHeading
              eyebrow="Paket & harga"
              title="Pilih kecepatan sesuai kebutuhan rumah Anda."
              description="Semua paket unlimited, harga per bulan, tanpa kontrak yang bikin pusing."
            />
            <Button asChild variant="link" className="px-0 text-base font-semibold">
              <Link to="/paket">
                Bandingkan paket <ArrowRight />
              </Link>
            </Button>
          </div>
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {PACKAGES.map((pkg) => (
              <PackageCard key={pkg.id} pkg={pkg} />
            ))}
          </div>
        </div>
      </section>

      {/* Coverage + steps */}
      <section className="mx-auto grid max-w-6xl gap-12 px-5 py-20 lg:grid-cols-2">
        <div>
          <SectionHeading
            eyebrow="Area layanan"
            title="Sudah tersedia di lingkungan Anda."
            description="Jaringan kami sudah menjangkau area berikut. Di dekat sana? Chat saja, kami bantu cek."
          />
          <div className="mt-8 grid gap-3 sm:grid-cols-2">
            {AREAS.map((area) => (
              <div key={area} className="flex items-center gap-3 rounded-2xl border border-border bg-card p-4 shadow-soft">
                <span className="grid size-10 place-items-center rounded-xl bg-accent text-accent-foreground">
                  <MapPin className="size-5" />
                </span>
                <div>
                  <p className="font-semibold">{area}</p>
                  <p className="text-xs text-muted-foreground">Siap dipasang</p>
                </div>
              </div>
            ))}
          </div>
        </div>
        <div>
          <SectionHeading eyebrow="Cara berlangganan" title="Tiga langkah, langsung online." />
          <ol className="mt-8 space-y-4">
            {STEPS.map(({ icon: Icon, title, text }, i) => (
              <li key={title} className="flex gap-4 rounded-2xl border border-border bg-card p-5 shadow-soft">
                <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-gradient-primary text-primary-foreground">
                  <Icon className="size-5" />
                </span>
                <div>
                  <p className="text-xs font-bold text-primary">Langkah {i + 1}</p>
                  <p className="font-semibold">{title}</p>
                  <p className="mt-1 text-sm text-muted-foreground">{text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* FAQ */}
      <section className="mx-auto grid max-w-6xl gap-10 px-5 pb-20 lg:grid-cols-[1fr_1.4fr]">
        <SectionHeading
          eyebrow="Pertanyaan umum"
          title="Yang sering ditanyakan calon pelanggan."
          description="Masih ada yang mau ditanyakan? Tim kami siap jawab lewat WhatsApp."
        />
        <Faq items={FAQ_ITEMS} />
      </section>

      <CtaBand />
    </>
  );
}
