import { expect, test } from "@playwright/test";

test.describe("Public UMKM detail, QR poster, and SEO routes", () => {
  test("opens a business page with LocalBusiness JSON-LD and navigates to its QR poster", async ({
    page,
  }) => {
    await page.goto("/");

    const firstHref = await page.locator("article a").first().getAttribute("href");
    expect(firstHref).toMatch(/^\/umkm\//);

    await page.goto(firstHref ?? "/");
    await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
    await expect(page.getByRole("button", { name: "Bagikan" })).toBeVisible();

    const jsonLdRaw = await page
      .locator('script[type="application/ld+json"]')
      .first()
      .textContent();
    expect(jsonLdRaw).toContain('"@type":"LocalBusiness"');

    await page.getByRole("link", { name: "Poster QR" }).click();
    await expect(page).toHaveURL(/\/poster$/);
    await expect(page.getByText("Pindai untuk buka katalog")).toBeVisible();
    await expect(page.getByRole("button", { name: "Salin tautan" })).toBeVisible();
    await expect(page.getByRole("button", { name: "Unduh SVG" })).toBeVisible();
    await expect(page.getByRole("button", { name: "Cetak poster" })).toBeVisible();
  });

  test("serves sitemap, robots, and web app manifest", async ({ request }) => {
    const [sitemap, robots, manifest] = await Promise.all([
      request.get("/sitemap.xml"),
      request.get("/robots.txt"),
      request.get("/manifest.webmanifest"),
    ]);

    expect(sitemap.status()).toBe(200);
    expect(await sitemap.text()).toContain("<urlset");

    expect(robots.status()).toBe(200);
    const robotsText = await robots.text();
    expect(robotsText).toContain("Disallow: /admin");
    expect(robotsText).toContain("Sitemap:");

    expect(manifest.status()).toBe(200);
    const manifestJson = await manifest.text();
    expect(manifestJson).toContain('"display":"standalone"');
  });
});
