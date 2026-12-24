import { createORPCClient } from "@orpc/client";
import { RPCLink } from "@orpc/client/fetch";
import type { RouterClient } from "@orpc/server";
import { createTanstackQueryUtils } from "@orpc/tanstack-query";

import type { Router } from "@/rpc/router";

const client: RouterClient<Router> = createORPCClient(new RPCLink({ url: "/rpc" }));

/** Calls procedures from client components. Server components read through `queries.ts`. */
export const rpc = createTanstackQueryUtils(client);
