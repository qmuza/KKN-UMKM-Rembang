import { expect, test } from "@playwright/test";

test.describe("Admin batch QR posters", () => {
  test("renders printable QR poster sheet for published businesses", async ({ page }) => {
    await page.goto("/admin/umkm/posters");

    await expect(page.getByRole("heading", { name: "Lembar poster QR" })).toBeVisible();
    await expect(page.getByRole("button", { name: "Cetak semua" })).toBeVisible();
    await expect(page.locator("article").first()).toBeVisible();
    await expect(page.getByText("Pindai untuk buka katalog").first()).toBeVisible();
  });

  test("opens filtered QR poster sheet from dashboard bulk selection", async ({ page }) => {
    await page.goto("/admin");

    const firstRow = page.locator("tbody tr").first();
    const firstName = await firstRow.locator("a").textContent();
    await firstRow.getByRole("checkbox").click();

    await page.getByRole("link", { name: "Cetak QR" }).click();
    await expect(page).toHaveURL(/\/admin\/umkm\/posters\?ids=/);
    await expect(page.locator("article")).toHaveCount(1);
    if (firstName) {
      await expect(page.getByRole("heading", { name: firstName.trim() })).toBeVisible();
    }
  });
});
