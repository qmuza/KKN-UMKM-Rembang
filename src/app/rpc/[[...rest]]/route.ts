import { RPCHandler } from "@orpc/server/fetch";

import { router } from "@/rpc/router";

const handler = new RPCHandler(router);

// POST only: the session cookie is SameSite=Lax, so other sites cannot send it with a POST.
export async function POST(request: Request) {
  const { response } = await handler.handle(request, { prefix: "/rpc", context: {} });

  return response ?? new Response("Not found", { status: 404 });
}
