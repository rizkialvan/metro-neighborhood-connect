import { describe, expect, it } from "vitest";
import { INSTALL_FEE, PACKAGES, activeInstallFee, formatRupiah, packageMessage, whatsappLink } from "./site";

describe("Metro Network site rules", () => {
  it("sends WhatsApp sign-ups to 085156780107", () => {
    expect(whatsappLink()).toBe("https://wa.me/6285156780107");
  });

  it("offers 20, 30 and 40 Mbps at 160k, 200k and 250k per month", () => {
    expect(PACKAGES.map((p) => [p.speedMbps, p.pricePerMonth])).toEqual([
      [20, 160_000],
      [30, 200_000],
      [40, 250_000],
    ]);
  });

  it("formats prices in Rupiah with dot separators", () => {
    expect(formatRupiah(160_000)).toBe("Rp160.000");
  });

  it("pre-fills the chosen package in the WhatsApp message", () => {
    const pkg = PACKAGES[1]!;
    expect(decodeURIComponent(whatsappLink(packageMessage(pkg)))).toContain("30 Mbps (Rp200.000/bulan)");
  });

  it("charges Rp350.000 install for all packages, Rp199.000 during the December promo", () => {
    expect(INSTALL_FEE.normal).toBe(350_000);
    expect(INSTALL_FEE.promo).toBe(199_000);
    expect(INSTALL_FEE.promoActive).toBe(true);
    expect(activeInstallFee).toBe(199_000);
    const msg = decodeURIComponent(whatsappLink(packageMessage(PACKAGES[0]!)));
    expect(msg).toContain("Rp199.000");
    expect(msg).toContain("Rp350.000");
  });
});

describe("Metro Network coverage", () => {
  it("covers Perum Metro Cikopo and Kampung Tegal Jati", async () => {
    const { AREAS } = await import("./site");
    expect(AREAS).toEqual(["Perum Metro Cikopo", "Kampung Tegal Jati"]);
  });
});
