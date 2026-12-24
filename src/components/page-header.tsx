import { ArrowRight01Icon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import Link from "next/link";

import { Skeleton } from "@/components/ui/skeleton";
import { Typography } from "@/components/ui/typography";

type PageHeaderProps = {
  title?: string;
  parent?: { href: string; label: string };
  children?: React.ReactNode;
};

/** The title row of an admin page. `parent` turns it into a breadcrumb; children are its actions. Omit `title` while it loads. */
export function PageHeader({ title, parent, children }: PageHeaderProps) {
  return (
    <div className="flex min-h-9 flex-wrap items-center justify-between gap-x-4 gap-y-3">
      <div className="flex min-w-0 flex-wrap items-center gap-x-2">
        {parent && (
          <>
            <Link
              href={parent.href}
              className="font-heading text-base text-muted-foreground transition-colors duration-150 hover:text-foreground max-sm:w-full sm:text-2xl sm:tracking-tight"
            >
              {parent.label}
            </Link>
            <HugeiconsIcon
              icon={ArrowRight01Icon}
              aria-hidden="true"
              className="size-5 shrink-0 text-muted-foreground max-sm:hidden"
              strokeWidth={1.75}
            />
          </>
        )}
        {title === undefined ? (
          <Skeleton className="h-8 w-48" />
        ) : (
          <Typography variant="h1" clamp={2} className="min-w-0">
            {title}
          </Typography>
        )}
      </div>
      {children}
    </div>
  );
}
