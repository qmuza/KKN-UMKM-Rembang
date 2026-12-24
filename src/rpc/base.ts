import "server-only";
import { ORPCError, os } from "@orpc/server";
import { z } from "zod";

import { isAdminCheckSkipped } from "@/config/dev";
import { getAdminStatus } from "@/features/auth/queries";
import { createSessionClient } from "@/lib/supabase/server";

export type SessionClient = Awaited<ReturnType<typeof createSessionClient>>;

/**
 * Callable without signing in. `context.db` runs as the visitor, so Row Level Security applies.
 *
 * Every procedure can fail with these errors. A procedure declares its own with `.errors()`.
 *
 * Anything else a handler throws is logged here and reaches the client only as a reference ID.
 */
export const publicProcedure = os
  .errors({
    UNAUTHORIZED: {},
    FORBIDDEN: {},
    INTERNAL_SERVER_ERROR: { data: z.object({ referenceId: z.string() }) },
  })
  .use(async ({ next, path, errors }) => {
    try {
      return await next({ context: { db: await createSessionClient() } });
    } catch (error) {
      if (error instanceof ORPCError) throw error;

      const referenceId = crypto.randomUUID().slice(0, 8);
      console.error(`[${referenceId}] ${path.join(".")} failed`, error);
      throw errors.INTERNAL_SERVER_ERROR({ data: { referenceId } });
    }
  });

/** Requires an administrator. */
export const adminProcedure = publicProcedure.use(async ({ next, errors }) => {
  if (!isAdminCheckSkipped()) {
    const status = await getAdminStatus();
    if (status === "signed-out") throw errors.UNAUTHORIZED();
    if (status === "forbidden") throw errors.FORBIDDEN();
  }

  return next();
});
