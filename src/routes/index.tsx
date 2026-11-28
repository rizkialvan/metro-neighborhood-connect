import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowRight,
  ArrowUpRight,
  Headphones,
  Infinity as InfinityIcon,
  MapPin,
  MessageCircle,
  ReceiptText,
  Router,
  ShieldCheck,
  Sparkles,
  Wifi,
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
import { cn } from "@/lib/utils";
import { AREAS, INSTALL_FEE, PACKAGES, SITE, formatRupiah } from "@/lib/site";

const startingPrice = Math.min(...PACKAGES.map((p) => p.pricePerMonth));

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Metro Network — WiFi Rumah Stabil Mulai Rp160rb/bulan" },
      {
        name: "description",
        content:
          "Internet rumah unlimited untuk Perum Metro Cikopo dan Kampung Tegal Jati. Paket 20–40 Mbps mulai Rp160.000/bulan, biaya pasang Rp350.000 — promo Desember Rp199.000. Daftar cukup lewat WhatsApp.",
      },
      { property: "og:title", content: "Metro Network — WiFi Rumah Stabil & Terjangkau" },
      {
        property: "og:description",
        content: "Paket WiFi 20–40 Mbps mulai Rp160.000/bulan. Biaya pasang promo Desember Rp199.000 (normal Rp350.000). Daftar langsung via WhatsApp.",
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

const TICKER_ITEMS = [
  "Unlimited tanpa FUP",
  "Harga transparan",
  ...(INSTALL_FEE.promoActive ? [`Biaya pasang ${formatRupiah(INSTALL_FEE.promo)}`] : []),
  "Teknisi lokal",
  "Daftar lewat WhatsApp",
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
    q: "Berapa biaya pasangnya?",
    a: INSTALL_FEE.promoActive
      ? `Biaya pasang normal ${formatRupiah(INSTALL_FEE.normal)} untuk semua paket. Khusus ${INSTALL_FEE.promoName} (${INSTALL_FEE.promoPeriod}), biaya pasang jadi ${formatRupiah(INSTALL_FEE.promo)}. Biaya ini sekali bayar di awal, terpisah dari tagihan bulanan.`
      : `Biaya pasang ${formatRupiah(INSTALL_FEE.normal)} untuk semua paket, sekali bayar di awal dan terpisah dari tagihan bulanan.`,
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
      <section className="relative overflow-hidden bg-ink text-ink-foreground">
        <div className="bg-grid-dark absolute inset-0 opacity-70" aria-hidden="true" />
        <div className="absolute -right-24 -top-24 size-96 rounded-full bg-primary/35 blur-3xl" aria-hidden="true" />
        <div className="absolute -bottom-28 left-1/3 size-72 rounded-full bg-primary-glow/15 blur-3xl" aria-hidden="true" />

        <div className="relative mx-auto grid max-w-7xl items-center gap-14 px-5 pb-24 pt-12 md:grid-cols-[1.08fr_0.92fr] md:pb-28 md:pt-16 lg:gap-20">
          <div className="fade-up space-y-7">
            <span className="inline-flex items-center gap-2 rounded-full border border-ink-foreground/15 bg-ink-foreground/5 px-3.5 py-2 text-[11px] font-bold uppercase tracking-[0.13em] text-ink-foreground backdrop-blur sm:text-xs">
              <span className="live-dot size-2 rounded-full bg-accent" />
              Wifi lokal, rasa premium
            </span>
            <div className="space-y-5">
              <h1 className="text-balance-tight text-[3.35rem] font-extrabold leading-[0.94] sm:text-6xl lg:text-[5.25rem]">
                WiFi ngebut.
                <span className="mt-2 block text-accent">Harga kalem.</span>
              </h1>
              <p className="max-w-lg text-base leading-relaxed text-ink-muted sm:text-lg">
                Internet rumah unlimited mulai {formatRupiah(startingPrice)}/bulan. Dipasang teknisi lokal,
                dibantu langsung lewat WhatsApp.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <WhatsAppButton label="Gas, pasang WiFi" />
              <Button asChild variant="inverse" size="xl">
                <Link to="/paket">
                  Cek paket <ArrowUpRight />
                </Link>
              </Button>
            </div>
            {INSTALL_FEE.promoActive && (
              <p className="flex flex-wrap items-center gap-2 rounded-2xl border border-accent/40 bg-accent/10 px-4 py-3 text-xs font-bold sm:text-sm">
                <Sparkles className="size-4 shrink-0 text-accent" />
                <span>{INSTALL_FEE.promoName}: biaya pasang</span>
                <s className="font-semibold text-ink-muted">{formatRupiah(INSTALL_FEE.normal)}</s>
                <span className="rounded-full bg-accent px-2.5 py-0.5 font-extrabold text-accent-foreground">
                  {formatRupiah(INSTALL_FEE.promo)}
                </span>
                <span className="font-semibold text-ink-muted">untuk semua paket · s.d. 31 Des 2026</span>
              </p>
            )}
            <ul className="flex flex-wrap gap-x-5 gap-y-3 border-t border-ink-foreground/15 pt-6 text-xs font-semibold text-ink-muted sm:text-sm">
              <li className="flex items-center gap-2">
                <InfinityIcon className="size-4 text-accent" /> Unlimited tanpa FUP
              </li>
              <li className="flex items-center gap-2">
                <ShieldCheck className="size-4 text-accent" /> Harga jelas
              </li>
              <li className="flex items-center gap-2">
                <Wrench className="size-4 text-accent" /> Teknisi lokal
              </li>
            </ul>
          </div>

          <div className="fade-up relative mx-auto w-full max-w-md [animation-delay:150ms] md:max-w-none">
            <div className="absolute inset-4 rotate-6 rounded-[2.25rem] bg-accent" aria-hidden="true" />
            <div className="absolute -inset-2 -rotate-3 rounded-[2.5rem] border border-primary-glow/40" aria-hidden="true" />
            <img
              src={heroImage}
              alt="Keluarga bersantai di rumah menggunakan WiFi Metro Network"
              width={1536}
              height={1024}
              className="relative aspect-[4/5] w-full rotate-2 rounded-[2rem] border-2 border-ink-foreground/15 object-cover object-center shadow-float sm:aspect-[5/6]"
            />
            <div className="absolute -left-2 top-7 -rotate-6 rounded-2xl bg-accent px-4 py-3 text-accent-foreground shadow-float sm:-left-5">
              <p className="flex items-center gap-2 font-display text-lg font-extrabold uppercase tracking-tight">
                <Sparkles className="size-5" /> Anti lemot
              </p>
            </div>
            <div className="absolute -bottom-6 -left-2 flex items-center gap-3 rounded-2xl border-2 border-foreground/10 bg-card px-4 py-3 text-foreground shadow-float sm:-left-6">
              <span className="grid size-10 place-items-center rounded-xl bg-secondary text-primary">
                <Wifi className="size-5" />
              </span>
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">Status jaringan</p>
                <p className="flex items-center gap-1.5 text-sm font-bold">
                  <span className="live-dot size-2 rounded-full bg-success" /> Online & stabil
                </p>
              </div>
            </div>
            <div className="absolute -bottom-5 right-1 rotate-3 rounded-2xl bg-primary px-5 py-4 text-primary-foreground shadow-float sm:-right-4">
              <p className="text-[11px] font-semibold uppercase tracking-wider text-primary-foreground/70">Mulai dari</p>
              <p className="font-display text-2xl font-extrabold">
                {formatRupiah(startingPrice)}
                <span className="text-sm font-medium text-primary-foreground/70">/bln</span>
              </p>
            </div>
          </div>
        </div>
      </section>

      <div className="overflow-hidden border-y-2 border-foreground/10 bg-accent py-3.5 text-accent-foreground" aria-label="Keunggulan Metro Network">
        <div className="marquee-track flex">
          {[0, 1].map((group) => (
            <div key={group} className="flex shrink-0 items-center" aria-hidden={group === 1}>
              {TICKER_ITEMS.map((item) => (
                <span key={`${group}-${item}`} className="flex items-center font-display text-sm font-extrabold uppercase tracking-wide sm:text-base">
                  <span className="px-6 sm:px-9">{item}</span>
                  <Zap className="size-4 fill-current" />
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      <section className="mx-auto max-w-7xl px-5 py-20 md:py-24">
        <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
          <SectionHeading
            eyebrow="Kenapa Metro Network"
            title="Internet andal, tanpa bikin dompet tegang."
          />
          <p className="max-w-xs text-sm leading-relaxed text-muted-foreground md:text-right">
            Semua yang rumah Anda butuhkan, dengan layanan yang gampang dihubungi.
          </p>
        </div>
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {BENEFITS.map(({ icon: Icon, title, text }, index) => (
            <div
              key={title}
              className={cn(
                "group rounded-[1.75rem] border-2 p-6 transition-transform duration-300 hover:-translate-y-1.5 hover:rotate-1",
                index === 0
                  ? "border-primary bg-primary text-primary-foreground shadow-elegant"
                  : "border-foreground/10 bg-card shadow-soft",
              )}
            >
              <span
                className={cn(
                  "grid size-12 place-items-center rounded-2xl transition-transform group-hover:-rotate-6",
                  index === 0 ? "bg-accent text-accent-foreground" : "bg-secondary text-primary",
                )}
              >
                <Icon className="size-5" strokeWidth={2.5} />
              </span>
              <p className={cn("mt-6 text-xs font-bold", index === 0 ? "text-primary-foreground/65" : "text-primary")}>
                0{index + 1}
              </p>
              <h3 className="mt-1 text-xl font-extrabold">{title}</h3>
              <p className={cn("mt-2 text-sm leading-relaxed", index === 0 ? "text-primary-foreground/75" : "text-muted-foreground")}>
                {text}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section className="relative overflow-hidden border-y-2 border-foreground/5 bg-secondary/60 py-20 md:py-24">
        <div className="bg-grid-light absolute inset-0" aria-hidden="true" />
        <div className="relative mx-auto max-w-7xl px-5">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <SectionHeading
              eyebrow="Paket & harga"
              title="Pilih speed-mu. Sisanya santai."
              description="Semua paket unlimited, harga per bulan, tanpa kontrak yang bikin pusing."
            />
            <Button asChild variant="link" className="self-start px-0 text-base font-bold md:self-auto">
              <Link to="/paket">
                Bandingkan paket <ArrowRight />
              </Link>
            </Button>
          </div>
          <div className="mt-14 grid gap-7 md:grid-cols-3">
            {PACKAGES.map((pkg) => (
              <PackageCard key={pkg.id} pkg={pkg} />
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-14 px-5 py-20 md:py-24 lg:grid-cols-2">
        <div>
          <SectionHeading
            eyebrow="Area layanan"
            title="Internet lokal, bantuan nggak jauh-jauh."
            description="Jaringan kami sudah menjangkau area berikut. Di dekat sana? Chat saja, kami bantu cek."
          />
          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            {AREAS.map((area, index) => (
              <div key={area} className="rounded-3xl border-2 border-foreground/10 bg-card p-5 shadow-soft transition-transform hover:-rotate-1">
                <span className={cn("grid size-11 place-items-center rounded-2xl", index === 0 ? "bg-accent text-accent-foreground" : "bg-secondary text-primary")}>
                  <MapPin className="size-5" />
                </span>
                <p className="mt-4 font-display text-lg font-extrabold">{area}</p>
                <p className="mt-1 flex items-center gap-1.5 text-xs font-semibold text-muted-foreground">
                  <span className="size-1.5 rounded-full bg-success" /> Siap dipasang
                </p>
              </div>
            ))}
          </div>
        </div>
        <div>
          <SectionHeading eyebrow="Cara berlangganan" title="Tiga langkah, langsung online." />
          <ol className="mt-8 space-y-4">
            {STEPS.map(({ icon: Icon, title, text }, i) => (
              <li key={title} className="group flex gap-4 rounded-3xl border-2 border-foreground/10 bg-card p-5 shadow-soft transition-colors hover:border-primary/30">
                <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-gradient-primary text-primary-foreground transition-transform group-hover:rotate-6">
                  <Icon className="size-5" />
                </span>
                <div>
                  <p className="text-xs font-extrabold uppercase tracking-wider text-primary">Langkah {i + 1}</p>
                  <p className="mt-0.5 font-display text-lg font-extrabold">{title}</p>
                  <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-10 px-5 pb-20 md:pb-24 lg:grid-cols-[1fr_1.4fr]">
        <SectionHeading
          eyebrow="Pertanyaan umum"
          title="Masih ada yang nyangkut di pikiran?"
          description="Masih ada yang mau ditanyakan? Tim kami siap jawab lewat WhatsApp."
        />
        <Faq items={FAQ_ITEMS} />
      </section>

      <CtaBand />
    </>
  );
}
