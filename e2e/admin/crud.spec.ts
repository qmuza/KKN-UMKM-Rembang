import { expect, test } from "@playwright/test";

const hasRealAuth = Boolean(process.env.E2E_ADMIN_EMAIL && process.env.E2E_ADMIN_PASSWORD);

test.describe("Admin UMKM CRUD (requires local Supabase)", () => {
  test.skip(!hasRealAuth, "Set E2E_ADMIN_EMAIL and E2E_ADMIN_PASSWORD with local Supabase.");

  test("creates, toggles draft in drawer, edits, and deletes a UMKM", async ({ page }) => {
    const baseName = `Warung E2E ${Date.now()}`;
    const updatedName = `${baseName} Edit`;

    // Create
    await page.goto("/admin/umkm/new");
    await page.getByLabel("Nama usaha").fill(baseName);
    await page.getByLabel("Kategori").fill("Kuliner");
    await page.getByLabel("Alamat (opsional)").fill("Dusun E2E RT 01");
    await page.getByRole("button", { name: "Tambah UMKM" }).click();

    await expect(page).toHaveURL(/\/admin$/);
    const createdRow = page.getByRole("link", { name: baseName });
    await expect(createdRow).toBeVisible();

    // Quick-Inspect Drawer: toggle Tayang -> Draft, then open full editor
    await createdRow.click();
    await page.getByRole("button", { name: "Jadikan draft" }).click();
    await expect(page.getByRole("button", { name: "Tayangkan" })).toBeVisible();

    await page.getByRole("link", { name: "Buka editor lengkap" }).click();
    await expect(page).toHaveURL(/\/admin\/umkm\/[^/]+\/edit$/);

    // Edit
    await page.getByLabel("Nama usaha").fill(updatedName);
    await page.getByRole("button", { name: "Simpan perubahan" }).click();

    await expect(page).toHaveURL(/\/admin$/);
    const updatedRow = page.getByRole("link", { name: updatedName });
    await expect(updatedRow).toBeVisible();

    // Delete
    await page.getByRole("button", { name: `Aksi untuk ${updatedName}` }).click();
    await page.getByRole("menuitem", { name: "Hapus" }).click();
    await page.getByRole("button", { name: "Hapus UMKM" }).click();

    await expect(updatedRow).toBeHidden();
  });
});
