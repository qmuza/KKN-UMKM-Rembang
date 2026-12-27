import { expect, test } from "@playwright/test";

test.describe("Public catalog", () => {
  test("renders hero, search input, map, and catalog cards", async ({ page }) => {
    await page.goto("/");

    await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
    await expect(page.getByRole("searchbox", { name: "Cari UMKM" })).toBeVisible();
    await expect(page.getByRole("button", { name: "Terdekat" })).toBeVisible();
    await expect(page.locator("article").first()).toBeVisible();
  });

  test("filters by search query, syncs URL across reload, and resets from empty state", async ({
    page,
  }) => {
    await page.goto("/");

    const search = page.getByRole("searchbox", { name: "Cari UMKM" });
    await search.fill("tidak-ada-usaha-ini-xyz");

    await expect(page).toHaveURL(/\?q=tidak-ada-usaha-ini-xyz/);
    await expect(page.getByText("Tidak ada UMKM yang cocok")).toBeVisible();

    await page.reload();
    await expect(search).toHaveValue("tidak-ada-usaha-ini-xyz");
    await expect(page.getByText("Tidak ada UMKM yang cocok")).toBeVisible();

    await page.getByRole("button", { name: "Tampilkan semua" }).click();
    await expect(search).toHaveValue("");
    await expect(page.locator("article").first()).toBeVisible();
  });

  test("filters by category and syncs kategori query parameter", async ({ page }) => {
    await page.goto("/");

    await page.getByRole("button", { name: "Filter kategori" }).click();
    const kulinerOption = page.getByRole("menuitemradio", { name: "Kuliner" });
    await expect(kulinerOption).toBeVisible();
    await kulinerOption.click();

    await expect(page).toHaveURL(/kategori=Kuliner/);
    await expect(page.locator("article").first()).toBeVisible();
  });

  test("opens business detail preview on card click and closes cleanly", async ({ page }) => {
    await page.goto("/");

    const firstCardLink = page.locator("article a").first();
    await expect(firstCardLink).toBeVisible();
    await firstCardLink.click();

    const detailLink = page.getByRole("link", { name: "Lihat selengkapnya" });
    await expect(detailLink).toBeVisible();

    await page.getByRole("button", { name: "Tutup detail" }).click();
    await expect(detailLink).toBeHidden();
  });
});
