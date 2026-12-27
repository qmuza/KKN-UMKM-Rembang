import { createClient } from "@supabase/supabase-js";

const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
const email = process.env.E2E_ADMIN_EMAIL || "admin@e2e.local";
const password = process.env.E2E_ADMIN_PASSWORD || "e2e-admin-password";

if (!url || !serviceRoleKey) {
  throw new Error("Set NEXT_PUBLIC_SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY before seeding.");
}

const admin = createClient(url, serviceRoleKey, {
  auth: { autoRefreshToken: false, persistSession: false },
});

async function ensureAdminUser() {
  const { data: list, error: listError } = await admin.auth.admin.listUsers();
  if (listError) throw listError;

  const existing = list.users.find((user) => user.email === email);
  let userId = existing?.id;

  if (!userId) {
    const { data: created, error: createError } = await admin.auth.admin.createUser({
      email,
      password,
      email_confirm: true,
      user_metadata: { full_name: "Admin E2E" },
    });
    if (createError) throw createError;
    userId = created.user.id;
  }

  const { error: profileError } = await admin
    .from("profiles")
    .upsert({ id: userId, full_name: "Admin E2E", role: "admin" });
  if (profileError) throw profileError;
}

await ensureAdminUser();
