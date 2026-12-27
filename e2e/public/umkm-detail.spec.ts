import { expect, test } from "@playwright/test";

test.describe("Public UMKM detail and QR poster", () => {
  test("opens a business page and navigates to its printable QR poster", async ({ page }) => {
    await page.goto("/");

    const firstHref = await page.locator("article a").first().getAttribute("href");
    expect(firstHref).toMatch(/^\/umkm\//);

    await page.goto(firstHref ?? "/");
    await expect(page.getByRole("heading", { level: 1 })).toBeVisible();

    await page.getByRole("link", { name: "Poster QR" }).click();
    await expect(page).toHaveURL(/\/poster$/);
    await expect(page.getByText("Pindai untuk buka katalog")).toBeVisible();
    await expect(page.getByRole("button", { name: "Cetak poster" })).toBeVisible();
  });
});
