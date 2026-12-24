/**
 * Lets `next dev` open /admin without signing in, when DEV_SKIP_ADMIN_CHECK=true.
 *
 * It creates no Supabase session, so Row Level Security still hides drafts and rejects writes.
 * Production builds always run with NODE_ENV=production and ignore the variable.
 */
export function isAdminCheckSkipped() {
  return process.env.NODE_ENV === "development" && process.env.DEV_SKIP_ADMIN_CHECK === "true";
}
