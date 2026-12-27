import { expect, test } from "@playwright/test";

test.describe("Admin spreadsheet import", () => {
  test("validates uploaded CSV rows, flags errors, and toggles duplicate updates", async ({
    page,
  }) => {
    await page.goto("/admin/umkm/import");

    await expect(page.getByRole("heading", { name: "Impor data UMKM" })).toBeVisible();
    await expect(page.getByRole("button", { name: "Unduh template" })).toBeVisible();

    const csv = [
      "Nama usaha,Kategori,Nomor WhatsApp,Status",
      "Warung Uji E2E,Kuliner,0812-3456-7890,Tayang",
      "Demo · Dapur Roti Sendang,Kuliner,0812-0000-1111,Tayang",
      ",Kriya,invalid-phone,Draft",
    ].join("\n");

    await page.locator("#import-file").setInputFiles({
      name: "umkm-test.csv",
      mimeType: "text/csv",
      buffer: Buffer.from(csv),
    });

    await expect(page.getByText("1 baru")).toBeVisible();
    await expect(page.getByText("1 baris perlu diperbaiki")).toBeVisible();
    await expect(page.getByText("Warung Uji E2E")).toBeVisible();

    const updateCheckbox = page.getByRole("checkbox", {
      name: "Perbarui usaha dengan nama yang sama",
    });
    await expect(updateCheckbox).toBeChecked();
    await updateCheckbox.click();
    await expect(updateCheckbox).not.toBeChecked();
  });
});
