import { getAdminStatus } from "@/features/auth/queries";
import { sessionInput } from "@/features/auth/schema";
import { publicProcedure } from "@/rpc/base";

/** Signs in. An account without the admin role is signed out again. */
export const createSession = publicProcedure
  .input(sessionInput)
  .errors({ INVALID_CREDENTIALS: {}, TOO_MANY_REQUESTS: {} })
  .handler(async ({ input, context, errors }) => {
    const { error } = await context.db.auth.signInWithPassword(input);
    if (error?.code === "invalid_credentials") throw errors.INVALID_CREDENTIALS();
    if (error?.status === 429) throw errors.TOO_MANY_REQUESTS();
    if (error) throw error;

    if ((await getAdminStatus()) !== "admin") {
      await context.db.auth.signOut({ scope: "local" });
      throw errors.FORBIDDEN();
    }
  });

/** Signs out. */
export const deleteSession = publicProcedure.handler(async ({ context }) => {
  const { error } = await context.db.auth.signOut();
  if (error) throw error;
});
