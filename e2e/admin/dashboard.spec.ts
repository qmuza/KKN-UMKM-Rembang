import { expect, test } from "@playwright/test";

test.describe("Admin dashboard", () => {
  test("shows KPI summary strip, filters via tiles, and opens quick-inspect drawer", async ({
    page,
  }) => {
    await page.goto("/admin");

    await expect(page.getByRole("heading", { name: "Daftar UMKM" })).toBeVisible();
    const summary = page.getByRole("region", { name: "Ringkasan UMKM" });
    await expect(summary).toBeVisible();

    const draftTile = summary.getByRole("button", { name: /Draft/ });
    await draftTile.click();
    await expect(draftTile).toHaveAttribute("aria-pressed", "true");

    // Clicking the active non-"all" tile toggles back to Total UMKM.
    await draftTile.click();
    await expect(summary.getByRole("button", { name: /Total UMKM/ })).toHaveAttribute(
      "aria-pressed",
      "true",
    );

    const firstBusinessLink = page.locator("tbody tr a").first();
    await expect(firstBusinessLink).toBeVisible();
    await firstBusinessLink.click();

    await expect(page.getByText("Kelengkapan data")).toBeVisible();
    await expect(page.getByRole("link", { name: "Buka editor lengkap" })).toBeVisible();
    await page.getByRole("button", { name: "Tutup pratinjau" }).click();
  });

  test("selects rows to reveal the floating bulk action bar and clears selection", async ({
    page,
  }) => {
    await page.goto("/admin");

    const firstCheckbox = page.locator("tbody tr").first().getByRole("checkbox");
    await expect(firstCheckbox).toBeVisible();
    await firstCheckbox.click();

    await expect(page.getByText("1 dipilih")).toBeVisible();
    await expect(page.getByRole("button", { name: "Tayangkan" })).toBeVisible();
    await expect(page.getByRole("button", { name: "Jadikan draft" })).toBeVisible();
    await expect(page.getByRole("button", { name: "Ubah kategori" })).toBeVisible();
    await expect(page.getByRole("link", { name: "Cetak QR" })).toBeVisible();
    await expect(page.getByRole("button", { name: "Hapus" })).toBeVisible();

    await page.getByRole("button", { name: "Batalkan pilihan" }).click();
    await expect(firstCheckbox).not.toBeChecked();
  });
});
