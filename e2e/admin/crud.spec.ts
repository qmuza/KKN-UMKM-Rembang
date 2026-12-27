import { expect, test } from "@playwright/test";

const hasRealAuth = Boolean(process.env.E2E_ADMIN_EMAIL && process.env.E2E_ADMIN_PASSWORD);

test.describe("Admin UMKM CRUD (requires local Supabase)", () => {
  test.skip(!hasRealAuth, "Set E2E_ADMIN_EMAIL and E2E_ADMIN_PASSWORD with local Supabase.");

  test("creates a new UMKM, inspects it in the drawer, and deletes it", async ({ page }) => {
    const uniqueName = `Warung E2E ${Date.now()}`;

    await page.goto("/admin/umkm/new");
    await page.getByLabel("Nama usaha").fill(uniqueName);
    await page.getByLabel("Kategori").fill("Kuliner");
    await page.getByLabel("Alamat (opsional)").fill("Dusun E2E RT 01");
    await page.getByRole("button", { name: "Tambah UMKM" }).click();

    await expect(page).toHaveURL(/\/admin$/);
    const createdRow = page.getByRole("link", { name: uniqueName });
    await expect(createdRow).toBeVisible();

    await createdRow.click();
    await expect(page.getByRole("link", { name: "Buka editor lengkap" })).toBeVisible();
    await page.getByRole("button", { name: "Tutup pratinjau" }).click();

    await page.getByRole("button", { name: `Aksi untuk ${uniqueName}` }).click();
    await page.getByRole("menuitem", { name: "Hapus" }).click();
    await page.getByRole("button", { name: "Hapus UMKM" }).click();

    await expect(createdRow).toBeHidden();
  });
});
