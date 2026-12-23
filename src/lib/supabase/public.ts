import { createClient, type SupabaseClient } from "@supabase/supabase-js";

import { getSupabaseConfig } from "@/lib/supabase/config";
import type { Database } from "@/lib/supabase/database.types";

let publicClient: SupabaseClient<Database> | null = null;

export function getPublicClient() {
  if (publicClient) return publicClient;

  const { url, anonKey } = getSupabaseConfig();
  publicClient = createClient<Database>(url, anonKey, {
    auth: { persistSession: false, autoRefreshToken: false },
  });

  return publicClient;
}
