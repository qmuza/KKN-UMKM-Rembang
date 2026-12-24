import "server-only";
import { redirect } from "next/navigation";
import { cache } from "react";

import { isAdminCheckSkipped } from "@/config/dev";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import { createSessionClient } from "@/lib/supabase/server";

export async function getAdminProfile() {
  if (!isSupabaseConfigured()) return null;

  const supabase = await createSessionClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return null;

  const { data: profile } = await supabase
    .from("profiles")
    .select("full_name, role")
    .eq("id", user.id)
    .maybeSingle();

  return profile?.role === "admin" ? profile : null;
}

export const requireAdmin = cache(async () => {
  if (isAdminCheckSkipped()) return { full_name: null, role: "admin" };

  const profile = await getAdminProfile();
  if (!profile) redirect("/admin/login");

  return profile;
});
