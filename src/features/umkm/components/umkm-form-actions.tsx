import { cn } from "cn";
import Link from "next/link";

import { FormError } from "@/components/form-error";
import { Button } from "@/components/ui/button";

type UmkmFormActionsProps = {
  submitLabel: string;
  /** The button that started the save, while it runs. */
  saving: "submit" | "another" | false;
  canAddAnother: boolean;
  error?: string;
};

/** Stays at the bottom of the screen, so a small edit does not need a scroll to save. */
export function UmkmFormActions({
  submitLabel,
  saving,
  canAddAnother,
  error,
}: UmkmFormActionsProps) {
  return (
    <div className="sticky bottom-0 z-10 -mx-px border-t bg-background safe-bottom">
      <div className="space-y-3 py-3">
        <FormError message={error} />
        {/* Enter in a field presses the first submit button, so the main one comes first here. */}
        <div className="flex flex-row-reverse flex-wrap gap-2">
          <Button type="submit" loading={saving === "submit"}>
            {submitLabel}
          </Button>
          {canAddAnother && (
            <Button type="submit" value="another" variant="outline" loading={saving === "another"}>
              Simpan dan tambah lagi
            </Button>
          )}
          {/* A phone has no room for three buttons, and the breadcrumb also leads back. */}
          <Button
            variant="outline"
            className={cn(canAddAnother && "max-sm:hidden")}
            render={<Link href="/admin" />}
          >
            Batal
          </Button>
        </div>
      </div>
    </div>
  );
}
