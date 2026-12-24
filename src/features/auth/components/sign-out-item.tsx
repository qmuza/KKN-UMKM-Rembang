"use client";

import { Logout01Icon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import { useMutation } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { useTransition } from "react";

import { DropdownMenuItem } from "@/components/ui/dropdown-menu";
import { rpc } from "@/rpc/client";

export function SignOutItem() {
  const router = useRouter();
  const [leaving, startLeaving] = useTransition();
  const signOut = useMutation(
    rpc.auth.deleteSession.mutationOptions({
      onSuccess: () =>
        startLeaving(() => {
          router.push("/admin/login");
          router.refresh();
        }),
    }),
  );

  return (
    <DropdownMenuItem
      variant="destructive"
      closeOnSelect={false}
      disabled={signOut.isPending || leaving}
      onSelect={() => signOut.mutate(undefined)}
    >
      <HugeiconsIcon icon={Logout01Icon} aria-hidden="true" strokeWidth={1.75} />
      <span>{signOut.isError ? "Gagal keluar. Coba lagi" : "Keluar"}</span>
    </DropdownMenuItem>
  );
}
