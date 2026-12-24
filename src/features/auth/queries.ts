import "server-only";
import { redirect } from "next/navigation";
import { cache } from "react";

import { isAdminCheckSkipped } from "@/config/dev";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import { createSessionClient } from "@/lib/supabase/server";

type AdminStatus = "admin" | "forbidden" | "signed-out";

/** Who is signed in. Throws when Supabase cannot answer, so an outage never looks like a sign-out. */
export async function getAdminStatus(): Promise<AdminStatus> {
  if (!isSupabaseConfigured()) return "signed-out";

  const supabase = await createSessionClient();
  const { data, error: userError } = await supabase.auth.getUser();
  if (!data.user) {
    // Supabase answers a missing or expired session with a 4xx error.
    const status = userError?.status ?? 500;
    if (status < 400 || status >= 500)
      throw new Error("Failed to load the signed-in user", { cause: userError });
    return "signed-out";
  }

  const { data: profile, error: profileError } = await supabase
    .from("profiles")
    .select("role")
    .eq("id", data.user.id)
    .maybeSingle();
  if (profileError) throw new Error("Failed to load the admin profile", { cause: profileError });

  return profile?.role === "admin" ? "admin" : "forbidden";
}

/** Guards pages. Procedures use `adminProcedure` instead. */
export const requireAdmin = cache(async () => {
  if (isAdminCheckSkipped()) return;

  if ((await getAdminStatus()) !== "admin") redirect("/admin/login");
});
