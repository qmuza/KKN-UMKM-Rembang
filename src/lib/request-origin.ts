import "server-only";
import { headers } from "next/headers";

/** Resolves the public origin for absolute links (e.g. QR posters) from forwarded request headers. */
export async function resolveRequestOrigin(fallback: string) {
  const headerStore = await headers();
  const host = headerStore.get("x-forwarded-host") ?? headerStore.get("host");
  const proto = headerStore.get("x-forwarded-proto") ?? "https";
  return host ? `${proto}://${host}` : fallback;
}
