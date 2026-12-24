const rawUrl = process.env.NEXT_PUBLIC_SUPABASE_URL?.trim();
// Only the origin, because a trailing slash or `/rest/v1/` breaks photos and queries.
const url = rawUrl ? URL.parse(rawUrl)?.origin : undefined;
const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY?.trim();

if (rawUrl && !url) {
  throw new Error(
    `NEXT_PUBLIC_SUPABASE_URL tidak valid: ${rawUrl}. Contoh yang benar: https://abcdefgh.supabase.co`,
  );
}

export function getSupabaseUrl() {
  return url;
}

export function isSupabaseConfigured() {
  return Boolean(url && anonKey);
}

export function getSupabaseConfig() {
  if (!url || !anonKey) {
    throw new Error(
      "Supabase belum dikonfigurasi. Isi NEXT_PUBLIC_SUPABASE_URL dan NEXT_PUBLIC_SUPABASE_ANON_KEY di .env.local.",
    );
  }

  return { url, anonKey };
}
