import { expect, test } from "@playwright/test";

test.describe("Public catalog", () => {
  test("renders hero, search input, and catalog cards", async ({ page }) => {
    await page.goto("/");

    await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
    await expect(page.getByRole("searchbox", { name: "Cari UMKM" })).toBeVisible();
    await expect(page.locator("article").first()).toBeVisible();
  });

  test("filters by search query, syncs URL, and resets from empty state", async ({ page }) => {
    await page.goto("/");

    const search = page.getByRole("searchbox", { name: "Cari UMKM" });
    await search.fill("tidak-ada-usaha-ini-xyz");

    await expect(page).toHaveURL(/\?q=tidak-ada-usaha-ini-xyz/);
    await expect(page.getByText("Tidak ada UMKM yang cocok")).toBeVisible();

    await page.getByRole("button", { name: "Tampilkan semua" }).click();
    await expect(search).toHaveValue("");
    await expect(page.locator("article").first()).toBeVisible();
  });
});
