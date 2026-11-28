export const SITE = {
  name: "Metro Network",
  tagline: "Internet rumah yang stabil, jujur, dan dekat dengan Anda.",
  whatsappNumber: "6285156780107",
  phoneDisplay: "0851-5678-0107",
  phoneTel: "+6285156780107",
} as const;

/** Wilayah yang sudah terjangkau jaringan. */
export const AREAS: string[] = ["Perum Metro Cikopo", "Kampung Tegal Jati"];

export type Package = {
  id: string;
  speedMbps: number;
  pricePerMonth: number;
  label: string;
  idealFor: string;
  devices: string;
  popular?: boolean;
};

export const PACKAGES: Package[] = [
  {
    id: "hemat",
    speedMbps: 20,
    pricePerMonth: 160_000,
    label: "Hemat",
    idealFor: "Browsing, sosmed, dan YouTube santai",
    devices: "3–5 perangkat",
  },
  {
    id: "keluarga",
    speedMbps: 30,
    pricePerMonth: 200_000,
    label: "Keluarga",
    idealFor: "Sekolah online, streaming HD, video call",
    devices: "5–8 perangkat",
    popular: true,
  },
  {
    id: "kencang",
    speedMbps: 40,
    pricePerMonth: 250_000,
    label: "Kencang",
    idealFor: "Kerja dari rumah, gaming, streaming bareng",
    devices: "8–12 perangkat",
  },
];

/**
 * Biaya pasang (sekali bayar, berlaku untuk semua paket).
 * Promo Desember 2026: Rp199.000 dari normal Rp350.000.
 * Saat promo berakhir, set promoActive = false — seluruh halaman ikut menyesuaikan.
 */
export const INSTALL_FEE = {
  normal: 350_000,
  promo: 199_000,
  promoActive: true,
  promoName: "Promo Desember",
  promoPeriod: "1–31 Desember 2026",
  promoShort: "s.d. 31 Des 2026",
} as const;

/** Biaya pasang yang sedang berlaku. */
export const activeInstallFee: number = INSTALL_FEE.promoActive ? INSTALL_FEE.promo : INSTALL_FEE.normal;

export const PACKAGE_INCLUDES = [
  "Unlimited tanpa FUP",
  "Router WiFi dipinjamkan",
  "Bantuan teknisi lewat WhatsApp",
];

export function formatRupiah(value: number): string {
  return "Rp" + value.toLocaleString("id-ID").replace(/,/g, ".");
}

export function whatsappLink(message?: string): string {
  const base = `https://wa.me/${SITE.whatsappNumber}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}

export function packageMessage(pkg: Package): string {
  const fee =
    INSTALL_FEE.promoActive
      ? ` Biaya pasang ${INSTALL_FEE.promoName} ${formatRupiah(INSTALL_FEE.promo)} (normal ${formatRupiah(INSTALL_FEE.normal)}).`
      : ` Biaya pasang ${formatRupiah(INSTALL_FEE.normal)}.`;
  return `Halo ${SITE.name}, saya mau daftar paket ${pkg.label} ${pkg.speedMbps} Mbps (${formatRupiah(pkg.pricePerMonth)}/bulan).${fee} Apakah alamat saya sudah terjangkau?`;
}

export const DEFAULT_MESSAGE = `Halo ${SITE.name}, saya mau tanya soal pemasangan WiFi di rumah saya.`;
