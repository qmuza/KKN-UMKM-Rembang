import { createClient, type SupabaseClient } from "@supabase/supabase-js";
import { getSupabaseConfig } from "@/lib/supabase/config";

let publicClient: SupabaseClient | null = null;

export function createPublicClient() {
  if (publicClient) return publicClient;

  const { url, anonKey } = getSupabaseConfig();
  publicClient = createClient(url, anonKey, {
    auth: { persistSession: false, autoRefreshToken: false },
  });

  return publicClient;
}
