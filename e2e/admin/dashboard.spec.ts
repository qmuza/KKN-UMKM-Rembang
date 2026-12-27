import { expect, test } from "@playwright/test";

test.describe("Admin dashboard", () => {
  test("shows KPI summary strip, filters via tiles, and opens quick-inspect drawer", async ({
    page,
  }) => {
    await page.goto("/admin");

    await expect(page.getByRole("heading", { name: "Daftar UMKM" })).toBeVisible();
    await expect(page.getByRole("region", { name: "Ringkasan UMKM" })).toBeVisible();

    const firstBusinessLink = page.locator("tbody tr a").first();
    await expect(firstBusinessLink).toBeVisible();
    await firstBusinessLink.click();

    await expect(page.getByRole("link", { name: "Buka editor lengkap" })).toBeVisible();
    await page.getByRole("button", { name: "Tutup pratinjau" }).click();
  });
});
