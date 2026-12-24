import type { DataTableState } from "@/components/ui/data-table";
import type { AdminView } from "@/features/umkm/lib/dashboard";
import { createRememberedState } from "@/lib/remembered-state";

type DashboardState = { query: string; view: AdminView; table: DataTableState };

export const [useDashboardState, forgetDashboardState] = createRememberedState<DashboardState>({
  query: "",
  view: "all",
  table: { sorting: [{ id: "updated_at", desc: true }], pageIndex: 0 },
});
