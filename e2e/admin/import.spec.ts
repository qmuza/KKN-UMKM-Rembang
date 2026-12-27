import { expect, test } from "@playwright/test";

test.describe("Admin spreadsheet import", () => {
  test("validates an uploaded CSV and shows preview counts", async ({ page }) => {
    await page.goto("/admin/umkm/import");

    await expect(page.getByRole("heading", { name: "Impor data UMKM" })).toBeVisible();

    const csv = "Nama usaha,Kategori,Status\nWarung Uji E2E,Kuliner,Tayang\n,Kriya,Draft\n";
    await page.locator("#import-file").setInputFiles({
      name: "umkm-test.csv",
      mimeType: "text/csv",
      buffer: Buffer.from(csv),
    });

    await expect(page.getByText("1 baru")).toBeVisible();
    await expect(page.getByText("1 baris perlu diperbaiki")).toBeVisible();
    await expect(page.getByText("Warung Uji E2E")).toBeVisible();
  });
});
