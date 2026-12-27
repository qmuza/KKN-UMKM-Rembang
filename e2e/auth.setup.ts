import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";

import { expect, test as setup } from "@playwright/test";

const authFile = path.join(process.cwd(), "e2e/.auth/admin.json");

setup("authenticate admin session", async ({ page }) => {
  await mkdir(path.dirname(authFile), { recursive: true });

  const email = process.env.E2E_ADMIN_EMAIL;
  const password = process.env.E2E_ADMIN_PASSWORD;

  // Without local Supabase credentials, keep an empty state for DEV_SKIP_ADMIN_CHECK mode.
  if (!email || !password) {
    await writeFile(authFile, JSON.stringify({ cookies: [], origins: [] }));
    return;
  }

  await page.goto("/admin/login");
  await page.getByLabel("Email").fill(email);
  await page.getByLabel("Kata sandi").fill(password);
  await page.getByRole("button", { name: "Masuk" }).click();

  await expect(page).toHaveURL(/\/admin$/);
  await expect(page.getByRole("heading", { name: "Daftar UMKM" })).toBeVisible();
  await page.context().storageState({ path: authFile });
});
